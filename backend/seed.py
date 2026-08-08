import asyncio
import uuid
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from db.models import Candidate, Employer, Job, Base
from core.config import settings
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def seed():
    engine = create_async_engine(settings.DATABASE_URL, echo=True)
    async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

    async with async_session() as session:
        # Create Dummy Employers
        employers = [
            Employer(
                email="hr@technova.com",
                hashed_password=pwd_context.hash("password"),
                company_name="TechNova Solutions",
                profile_picture_url="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400"
            ),
            Employer(
                email="recruiting@globex.io",
                hashed_password=pwd_context.hash("password"),
                company_name="Globex Cloud",
                profile_picture_url="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400" 
            )
        ]
        session.add_all(employers)
        await session.commit()
        
        # Create Dummy Jobs
        jobs = [
            Job(
                employer_id=employers[0].id,
                title="Senior Frontend Engineer",
                description="Looking for an experienced React developer to lead our core product team. Must have strong experience with modern hooks, context, and state management.",
                required_skills=["REACT", "JAVASCRIPT", "TYPESCRIPT", "TAILWINDCSS"],
                match_threshold=40.0
            ),
            Job(
                employer_id=employers[1].id,
                title="Machine Learning Engineer",
                description="Join our AI research division. We are building large language models for enterprise solutions. Deep learning experience required.",
                required_skills=["PYTHON", "TENSORFLOW", "PYTORCH", "NLP"],
                match_threshold=50.0
            ),
            Job(
                employer_id=employers[0].id,
                title="Product Designer (UI/UX)",
                description="Seeking a visionary designer who can balance aesthetics with user experience. Figma mastery is a must.",
                required_skills=["FIGMA", "UI/UX", "PROTOTYPING", "USER RESEARCH"],
                match_threshold=30.0
            )
        ]
        session.add_all(jobs)
        await session.commit()

        # Create Dummy Candidates
        candidates = [
            Candidate(
                email="sarah.jenkins@example.com",
                hashed_password=pwd_context.hash("password"),
                full_name="Sarah Jenkins",
                skills=["REACT", "TYPESCRIPT", "NODE.JS", "GRAPHQL"],
                projects=[{"title": "E-Commerce Dashboard", "description": "Built a scalable analytics dashboard using React and Tailwind."}]
            ),
            Candidate(
                email="marcus.chen@example.com",
                hashed_password=pwd_context.hash("password"),
                full_name="Marcus Chen",
                skills=["PYTHON", "TENSORFLOW", "SQL", "DATA ANALYSIS", "AWS"],
                projects=[{"title": "Predictive Sales Model", "description": "Deployed an ML model that improved sales forecasting by 25%."}]
            )
        ]
        session.add_all(candidates)
        await session.commit()

        print("Database seeded successfully!")

if __name__ == "__main__":
    asyncio.run(seed())
