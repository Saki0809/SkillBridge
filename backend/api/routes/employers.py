from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from sqlalchemy.orm import joinedload

from db.session import get_db
from db.models import Employer, Job, Application
from schemas.user import EmployerResponse, EmployerUpdate
from schemas.job import JobResponse
from schemas.application import ApplicationResponse, ApplicationWithDetails, ApplicationStatusUpdate
from api.deps import get_current_employer

router = APIRouter()

@router.get("/profile", response_model=EmployerResponse)
async def get_profile(current_user: Employer = Depends(get_current_employer)):
    return current_user

@router.put("/profile", response_model=EmployerResponse)
async def update_profile(
    update_data: EmployerUpdate,
    current_user: Employer = Depends(get_current_employer),
    db: AsyncSession = Depends(get_db)
):
    current_user.company_name = update_data.company_name
    if update_data.profile_picture_url is not None:
        current_user.profile_picture_url = update_data.profile_picture_url
    await db.commit()
    await db.refresh(current_user)
    return current_user

@router.get("/jobs", response_model=list[JobResponse])
async def get_my_jobs(current_user: Employer = Depends(get_current_employer), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Job).where(Job.employer_id == current_user.id))
    return result.scalars().all()

@router.get("/jobs/{job_id}/applications", response_model=list[ApplicationWithDetails])
async def get_job_applications(job_id: int, current_user: Employer = Depends(get_current_employer), db: AsyncSession = Depends(get_db)):
    # Verify job belongs to employer
    job_result = await db.execute(select(Job).where(Job.id == job_id, Job.employer_id == current_user.id))
    if not job_result.scalars().first():
        raise HTTPException(status_code=404, detail="Job not found")
        
    result = await db.execute(
        select(Application)
        .options(joinedload(Application.candidate), joinedload(Application.job))
        .where(Application.job_id == job_id)
    )
    return result.scalars().all()

@router.put("/applications/{app_id}/status", response_model=ApplicationResponse)
async def update_application_status(
    app_id: int, 
    status_update: ApplicationStatusUpdate, 
    current_user: Employer = Depends(get_current_employer), 
    db: AsyncSession = Depends(get_db)
):
    # Get the application and verify it belongs to one of the employer's jobs
    result = await db.execute(
        select(Application).options(joinedload(Application.job)).where(Application.id == app_id)
    )
    app = result.scalars().first()
    
    if not app or app.job.employer_id != current_user.id:
        raise HTTPException(status_code=404, detail="Application not found or unauthorized")
        
    app.status = status_update.status
    await db.commit()
    await db.refresh(app)
    return app
