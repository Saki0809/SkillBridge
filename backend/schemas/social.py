from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class PostCreate(BaseModel):
    content: str
    image_url: Optional[str] = None

class PostResponse(BaseModel):
    id: int
    author_type: str
    author_id: int
    content: str
    image_url: Optional[str] = None
    created_at: datetime
    
    author_name: str
    author_picture: Optional[str] = None

    class Config:
        from_attributes = True

class FollowRequest(BaseModel):
    following_type: str # 'candidate' or 'employer'
    following_id: int

class FollowResponse(BaseModel):
    id: int
    follower_type: str
    follower_id: int
    following_type: str
    following_id: int
    created_at: datetime

    class Config:
        from_attributes = True
