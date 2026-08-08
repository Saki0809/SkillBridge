from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from db.session import get_db
from db.models import Candidate, Application
from schemas.user import CandidateResponse, CandidateUpdate
from schemas.application import ApplicationResponse
from api.deps import get_current_candidate

router = APIRouter()

@router.get("/profile", response_model=CandidateResponse)
async def get_profile(current_user: Candidate = Depends(get_current_candidate)):
    return current_user

@router.put("/profile", response_model=CandidateResponse)
async def update_profile(
    update_data: CandidateUpdate, 
    current_user: Candidate = Depends(get_current_candidate), 
    db: AsyncSession = Depends(get_db)
):
    current_user.skills = update_data.skills
    current_user.projects = update_data.projects
    if update_data.full_name is not None:
        current_user.full_name = update_data.full_name
    if update_data.profile_picture_url is not None:
        current_user.profile_picture_url = update_data.profile_picture_url
    await db.commit()
    await db.refresh(current_user)
    return current_user

@router.get("/applications", response_model=list[ApplicationResponse])
async def get_my_applications(current_user: Candidate = Depends(get_current_candidate), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Application).where(Application.candidate_id == current_user.id))
    return result.scalars().all()
