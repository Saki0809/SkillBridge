from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import or_, and_, desc
from typing import List

from db.session import get_db
from db.models import Post, Follow, Candidate, Employer
from schemas.social import PostCreate, PostResponse, FollowRequest, FollowResponse
from api.deps import get_current_user

router = APIRouter()

async def enrich_posts(posts: List[Post], db: AsyncSession) -> List[PostResponse]:
    result = []
    for post in posts:
        author_name = "Unknown"
        author_picture = None
        if post.author_type == "candidate":
            author = await db.execute(select(Candidate).where(Candidate.id == post.author_id))
            author = author.scalars().first()
            if author:
                author_name = author.full_name or "Candidate"
                author_picture = author.profile_picture_url
        elif post.author_type == "employer":
            author = await db.execute(select(Employer).where(Employer.id == post.author_id))
            author = author.scalars().first()
            if author:
                author_name = author.company_name or "Employer"
                author_picture = author.profile_picture_url
        
        result.append(PostResponse(
            id=post.id,
            author_type=post.author_type,
            author_id=post.author_id,
            content=post.content,
            image_url=post.image_url,
            created_at=post.created_at,
            author_name=author_name,
            author_picture=author_picture
        ))
    return result

@router.post("/posts", response_model=PostResponse)
async def create_post(post: PostCreate, current_user = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    new_post = Post(
        author_type=current_user.user_type,
        author_id=current_user.id,
        content=post.content,
        image_url=post.image_url
    )
    db.add(new_post)
    await db.commit()
    await db.refresh(new_post)
    
    enriched = await enrich_posts([new_post], db)
    return enriched[0]

@router.get("/posts/feed", response_model=List[PostResponse])
async def get_feed(current_user = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    follows = await db.execute(
        select(Follow).where(
            and_(Follow.follower_type == current_user.user_type, Follow.follower_id == current_user.id)
        )
    )
    following_list = follows.scalars().all()
    
    conditions = [
        and_(Post.author_type == current_user.user_type, Post.author_id == current_user.id)
    ]
    
    for f in following_list:
        conditions.append(
            and_(Post.author_type == f.following_type, Post.author_id == f.following_id)
        )
    
    posts_query = select(Post).where(or_(*conditions)).order_by(desc(Post.created_at)).limit(50)
    posts = await db.execute(posts_query)
    posts = posts.scalars().all()
    
    if not posts:
        global_query = select(Post).order_by(desc(Post.created_at)).limit(20)
        posts = await db.execute(global_query)
        posts = posts.scalars().all()
        
    return await enrich_posts(posts, db)

@router.post("/follow", response_model=FollowResponse)
async def follow_user(req: FollowRequest, current_user = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    existing = await db.execute(
        select(Follow).where(
            and_(
                Follow.follower_type == current_user.user_type, 
                Follow.follower_id == current_user.id,
                Follow.following_type == req.following_type,
                Follow.following_id == req.following_id
            )
        )
    )
    if existing.scalars().first():
        raise HTTPException(status_code=400, detail="Already following this user")
        
    new_follow = Follow(
        follower_type=current_user.user_type,
        follower_id=current_user.id,
        following_type=req.following_type,
        following_id=req.following_id
    )
    db.add(new_follow)
    await db.commit()
    await db.refresh(new_follow)
    return new_follow

@router.delete("/follow/{following_type}/{following_id}")
async def unfollow_user(following_type: str, following_id: int, current_user = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    existing = await db.execute(
        select(Follow).where(
            and_(
                Follow.follower_type == current_user.user_type, 
                Follow.follower_id == current_user.id,
                Follow.following_type == following_type,
                Follow.following_id == following_id
            )
        )
    )
    follow_obj = existing.scalars().first()
    if not follow_obj:
        raise HTTPException(status_code=404, detail="Not following this user")
        
    await db.delete(follow_obj)
    await db.commit()
    return {"message": "Unfollowed successfully"}

@router.get("/profile/{user_type}/{user_id}")
async def get_public_profile(user_type: str, user_id: int, current_user = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    if user_type == "candidate":
        user = await db.execute(select(Candidate).where(Candidate.id == user_id))
        user = user.scalars().first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        data = {
            "id": user.id,
            "type": "candidate",
            "name": user.full_name or "Candidate",
            "email": user.email,
            "profile_picture_url": user.profile_picture_url,
            "skills": user.skills,
            "projects": user.projects
        }
    elif user_type == "employer":
        user = await db.execute(select(Employer).where(Employer.id == user_id))
        user = user.scalars().first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        data = {
            "id": user.id,
            "type": "employer",
            "name": user.company_name,
            "email": user.email,
            "profile_picture_url": user.profile_picture_url,
        }
    else:
        raise HTTPException(status_code=400, detail="Invalid user type")
        
    is_following = await db.execute(
        select(Follow).where(
            and_(
                Follow.follower_type == current_user.user_type, 
                Follow.follower_id == current_user.id,
                Follow.following_type == user_type,
                Follow.following_id == user_id
            )
        )
    )
    data["is_following"] = is_following.scalars().first() is not None
    
    followers_count = await db.execute(
        select(Follow).where(
            and_(Follow.following_type == user_type, Follow.following_id == user_id)
        )
    )
    data["followers_count"] = len(followers_count.scalars().all())
    
    following_count = await db.execute(
        select(Follow).where(
            and_(Follow.follower_type == user_type, Follow.follower_id == user_id)
        )
    )
    data["following_count"] = len(following_count.scalars().all())
    
    posts_query = select(Post).where(
        and_(Post.author_type == user_type, Post.author_id == user_id)
    ).order_by(desc(Post.created_at))
    posts = await db.execute(posts_query)
    data["posts"] = await enrich_posts(posts.scalars().all(), db)
    
    return data
