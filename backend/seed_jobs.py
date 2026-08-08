import asyncio
import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from db.session import AsyncSessionLocal
from db.models import Employer, Job
from sqlalchemy.future import select

async def seed_jobs():
    async with AsyncSessionLocal() as db:
        # Find the first employer
        result = await db.execute(select(Employer))
        employer = result.scalars().first()
        
        if not employer:
            print("No employers found in the database. Please register an employer first.")
            return

        print(f"Adding dummy jobs for employer: {employer.company_name}")

        dummy_jobs = [
            Job(
                employer_id=employer.id,
                title="FRONTEND NINJA",
                description="We need a covert operative skilled in React, Tailwind, and slicing through complex UI problems with precision.",
                required_skills=["REACT", "TAILWIND CSS", "NINJA REFLEXES"],
                match_threshold=75.0
            ),
            Job(
                employer_id=employer.id,
                title="BACKEND MASTERMIND",
                description="Looking for an evil genius to architect our master plan using FastAPI and SQLAlchemy.",
                required_skills=["PYTHON", "FASTAPI", "SQL"],
                match_threshold=80.0
            ),
            Job(
                employer_id=employer.id,
                title="UI/UX DESIGN HERO",
                description="Your mission: save our users from terrible interfaces. You must have an eye for comic-book style aesthetics.",
                required_skills=["FIGMA", "DESIGN", "SUPER SIGHT"],
                match_threshold=60.0
            )
        ]

        db.add_all(dummy_jobs)
        await db.commit()
        print(f"Successfully added {len(dummy_jobs)} dummy directives!")

if __name__ == "__main__":
    asyncio.run(seed_jobs())
