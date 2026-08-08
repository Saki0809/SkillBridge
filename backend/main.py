from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.config import settings

from fastapi.staticfiles import StaticFiles
from api.routes import auth, candidates, employers, jobs, uploads, social
from db.session import engine, Base
import os

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="SkillBridge API for connecting job seekers with employers based on skills."
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For production, restrict this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount uploads directory
UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

@app.on_event("startup")
async def startup_event():
    # Create tables if they don't exist
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])
app.include_router(candidates.router, prefix=f"{settings.API_V1_STR}/candidates", tags=["candidates"])
app.include_router(employers.router, prefix=f"{settings.API_V1_STR}/employers", tags=["employers"])
app.include_router(jobs.router, prefix=f"{settings.API_V1_STR}/jobs", tags=["jobs"])
app.include_router(uploads.router, prefix=f"{settings.API_V1_STR}/upload", tags=["upload"])
app.include_router(social.router, prefix=f"{settings.API_V1_STR}/social", tags=["social"])

@app.get("/")
def read_root():
    return {"message": "Welcome to SkillBridge API"}
