from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class CandidateCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str

class CandidateUpdate(BaseModel):
    skills: List[str]
    projects: List[dict]
    full_name: Optional[str] = None
    profile_picture_url: Optional[str] = None

class EmployerUpdate(BaseModel):
    company_name: str
    profile_picture_url: Optional[str] = None

class EmployerCreate(BaseModel):
    email: EmailStr
    password: str
    company_name: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user_type: str # 'candidate' or 'employer'

class CandidateResponse(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    profile_picture_url: Optional[str] = None
    skills: List[str]
    projects: List[dict]
    created_at: datetime
    
    class Config:
        from_attributes = True

class EmployerResponse(BaseModel):
    id: int
    email: EmailStr
    company_name: str
    profile_picture_url: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True
