from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from db.session import get_db
from db.models import Candidate, Employer
from schemas.user import CandidateCreate, EmployerCreate, Token, CandidateResponse, EmployerResponse
from core.security import verify_password, get_password_hash, create_access_token
from core.config import settings
from api.deps import get_current_user

router = APIRouter()

@router.post("/register/candidate", response_model=CandidateResponse)
async def register_candidate(user_in: CandidateCreate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Candidate).where(Candidate.email == user_in.email))
    if result.scalars().first():
        raise HTTPException(status_code=400, detail="Email already registered")
        
    hashed_pwd = get_password_hash(user_in.password)
    db_candidate = Candidate(
        email=user_in.email,
        hashed_password=hashed_pwd,
        full_name=user_in.full_name
    )
    db.add(db_candidate)
    await db.commit()
    await db.refresh(db_candidate)
    return db_candidate

@router.post("/register/employer", response_model=EmployerResponse)
async def register_employer(user_in: EmployerCreate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Employer).where(Employer.email == user_in.email))
    if result.scalars().first():
        raise HTTPException(status_code=400, detail="Email already registered")
        
    hashed_pwd = get_password_hash(user_in.password)
    db_employer = Employer(
        email=user_in.email,
        hashed_password=hashed_pwd,
        company_name=user_in.company_name
    )
    db.add(db_employer)
    await db.commit()
    await db.refresh(db_employer)
    return db_employer

@router.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: AsyncSession = Depends(get_db)):
    # Try candidate first
    result = await db.execute(select(Candidate).where(Candidate.email == form_data.username))
    user = result.scalars().first()
    user_type = "candidate"
    
    if not user:
        # Try employer
        result = await db.execute(select(Employer).where(Employer.email == form_data.username))
        user = result.scalars().first()
        user_type = "employer"
        
    # --- DEV BYPASS LOGIC ---
    # If user doesn't exist, auto-create them based on the scope provided by the frontend.
    if not user:
        requested_role = form_data.scopes[0] if form_data.scopes else "candidate"
        hashed_pwd = get_password_hash(form_data.password or "bypass")
        
        if requested_role == "employer":
            user = Employer(
                email=form_data.username,
                hashed_password=hashed_pwd,
                company_name=f"HQ {form_data.username.split('@')[0].upper()}"
            )
            user_type = "employer"
        else:
            user = Candidate(
                email=form_data.username,
                hashed_password=hashed_pwd,
                full_name=f"HERO {form_data.username.split('@')[0].upper()}"
            )
            user_type = "candidate"
            
        db.add(user)
        await db.commit()
        await db.refresh(user)

    # Password check is completely bypassed for development.
    # if not verify_password(form_data.password, user.hashed_password):
    #     raise HTTPException(status_code=401, detail="Incorrect email or password")
        
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": str(user.id), "type": user_type}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer", "user_type": user_type}

@router.get("/me")
async def read_users_me(current_user = Depends(get_current_user)):
    return current_user
