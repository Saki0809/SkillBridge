import asyncio
import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from db.session import AsyncSessionLocal
from db.models import Candidate, Employer, Post
from sqlalchemy.future import select

async def seed_posts():
    async with AsyncSessionLocal() as session:
        # Get existing users
        sarah = await session.execute(select(Candidate).where(Candidate.email == "sarah.jenkins@example.com"))
        sarah = sarah.scalars().first()
        
        marcus = await session.execute(select(Candidate).where(Candidate.email == "marcus.chen@example.com"))
        marcus = marcus.scalars().first()
        
        technova = await session.execute(select(Employer).where(Employer.email == "hr@technova.com"))
        technova = technova.scalars().first()
        
        globex = await session.execute(select(Employer).where(Employer.email == "recruiting@globex.io"))
        globex = globex.scalars().first()

        if not all([sarah, marcus, technova, globex]):
            print("Please run seed.py first to populate the users.")
            return

        posts = [
            Post(
                author_type="employer",
                author_id=globex.id,
                content="We are thrilled to announce the launch of our new Globex Cloud AI platform! Big shoutout to the engineering team for working tirelessly to hit this milestone. We're also hiring Machine Learning Engineers to help us scale! 🚀",
                image_url="https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&q=80&w=800"
            ),
            Post(
                author_type="candidate",
                author_id=sarah.id,
                content="Just pushed my first open-source React component library to npm! It includes 15 fully accessible, Tailwind-styled components. Would love for the community to test it out and leave feedback. #ReactJS #OpenSource",
                image_url="https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&q=80&w=800"
            ),
            Post(
                author_type="employer",
                author_id=technova.id,
                content="TechNova is expanding our remote engineering team! If you have a passion for building highly scalable frontend architectures with React and Next.js, we want to hear from you.",
                image_url="https://images.unsplash.com/photo-1542626991-cbc4e32524cc?auto=format&fit=crop&q=80&w=800"
            ),
            Post(
                author_type="candidate",
                author_id=marcus.id,
                content="Wrapped up a huge deployment today. We managed to reduce model inference latency by 40% using TensorRT optimization. Remember, optimization is just as important as accuracy! 📊",
                image_url=None
            ),
            Post(
                author_type="employer",
                author_id=globex.id,
                content="Reminder: Our annual virtual hackathon is kicking off next weekend! Over $10k in prizes for the best AI-driven accessibility tool. Register on our website.",
                image_url=None
            ),
        ]
        
        session.add_all(posts)
        await session.commit()
        print(f"Successfully added {len(posts)} dummy posts to the network feed!")

if __name__ == "__main__":
    asyncio.run(seed_posts())
