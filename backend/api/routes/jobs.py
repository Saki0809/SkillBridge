from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from db.session import get_db
from db.models import Job, Employer, Candidate, Application
from schemas.job import JobCreate, JobResponse
from schemas.application import ApplicationCreate, ApplicationResponse
from api.deps import get_current_employer, get_current_candidate

router = APIRouter()

@router.post("/", response_model=JobResponse)
async def create_job(job_in: JobCreate, current_user: Employer = Depends(get_current_employer), db: AsyncSession = Depends(get_db)):
    db_job = Job(
        employer_id=current_user.id,
        title=job_in.title,
        description=job_in.description,
        required_skills=job_in.required_skills,
        match_threshold=job_in.match_threshold
    )
    db.add(db_job)
    await db.commit()
    await db.refresh(db_job)
    return db_job

@router.get("/", response_model=list[JobResponse])
async def list_jobs(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Job))
    return result.scalars().all()

def calculate_match(candidate_skills: list[str], job_skills: list[str]) -> float:
    if not job_skills:
        return 100.0
    candidate_skills_lower = set([s.lower() for s in candidate_skills])
    job_skills_lower = set([s.lower() for s in job_skills])
    
    match_count = len(candidate_skills_lower.intersection(job_skills_lower))
    return (match_count / len(job_skills_lower)) * 100.0

@router.post("/{job_id}/apply", response_model=ApplicationResponse)
async def apply_to_job(job_id: int, current_user: Candidate = Depends(get_current_candidate), db: AsyncSession = Depends(get_db)):
    # Check if job exists
    job_result = await db.execute(select(Job).where(Job.id == job_id))
    job = job_result.scalars().first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    # Check if already applied
    app_result = await db.execute(select(Application).where(Application.job_id == job_id, Application.candidate_id == current_user.id))
    if app_result.scalars().first():
        raise HTTPException(status_code=400, detail="Already applied to this job")
        
    match_percentage = calculate_match(current_user.skills, job.required_skills)
    
    db_app = Application(
        job_id=job.id,
        candidate_id=current_user.id,
        match_percentage=match_percentage
    )
    db.add(db_app)
    await db.commit()
    await db.refresh(db_app)
    return db_app
