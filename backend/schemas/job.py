from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class JobCreate(BaseModel):
    title: str
    description: str
    required_skills: List[str]
    match_threshold: float = 50.0

class JobResponse(BaseModel):
    id: int
    employer_id: int
    title: str
    description: str
    required_skills: List[str]
    match_threshold: float
    created_at: datetime
    
    class Config:
        from_attributes = True
