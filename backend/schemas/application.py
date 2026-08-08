from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from .user import CandidateResponse
from .job import JobResponse

class ApplicationCreate(BaseModel):
    job_id: int

class ApplicationStatusUpdate(BaseModel):
    status: str

class ApplicationResponse(BaseModel):
    id: int
    job_id: int
    candidate_id: int
    match_percentage: float
    status: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class ApplicationWithDetails(ApplicationResponse):
    candidate: CandidateResponse
    job: JobResponse
