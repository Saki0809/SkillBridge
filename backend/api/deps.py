from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
import jwt
from jwt.exceptions import InvalidTokenError
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from db.session import get_db
from db.models import Candidate, Employer
from core.config import settings

oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_V1_STR}/auth/login")

async def get_current_user(token: str = Depends(oauth2_scheme), db: AsyncSession = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        user_id: str = payload.get("sub")
        user_type: str = payload.get("type")
        if user_id is None or user_type is None:
            raise credentials_exception
    except InvalidTokenError:
        raise credentials_exception
        
    if user_type == "candidate":
        result = await db.execute(select(Candidate).where(Candidate.id == int(user_id)))
        user = result.scalars().first()
    elif user_type == "employer":
        result = await db.execute(select(Employer).where(Employer.id == int(user_id)))
        user = result.scalars().first()
    else:
        raise credentials_exception

    if user is None:
        raise credentials_exception
    
    # attach type to user object for route checking
    user.user_type = user_type
    return user

async def get_current_candidate(current_user = Depends(get_current_user)):
    if current_user.user_type != "candidate":
        raise HTTPException(status_code=403, detail="Not enough permissions")
    return current_user

async def get_current_employer(current_user = Depends(get_current_user)):
    if current_user.user_type != "employer":
        raise HTTPException(status_code=403, detail="Not enough permissions")
    return current_user
