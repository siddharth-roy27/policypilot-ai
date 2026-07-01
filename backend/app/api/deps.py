import uuid
from typing import AsyncGenerator
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.database.connection import get_session
from app.core.security import verify_supabase_token, SupabaseUser
from app.models.user import User
from app.logging.config import get_logger

logger = get_logger(__name__)
security = HTTPBearer()


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """Dependency to get a database session."""
    async for session in get_session():
        yield session


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncSession = Depends(get_db)
) -> User:
    """
    Dependency to get the current user based on the Supabase JWT.
    If the user logs in for the first time, their profile is synced to the local DB.
    """
    token = credentials.credentials
    supabase_user = await verify_supabase_token(token)
    
    if not supabase_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Check if user exists in our database
    user_uuid = uuid.UUID(supabase_user.id)
    result = await db.execute(select(User).where(User.id == user_uuid))
    db_user = result.scalars().first()
    
    if not db_user:
        # First time login - sync the user to our local DB
        logger.info(f"Syncing new Supabase user to local DB: {supabase_user.email}")
        
        # Extract full name from metadata if possible
        full_name = supabase_user.user_metadata.get("full_name") or supabase_user.user_metadata.get("name")
        
        db_user = User(
            id=user_uuid,
            email=supabase_user.email,
            full_name=full_name,
            is_active=True
        )
        db.add(db_user)
        try:
            await db.commit()
            await db.refresh(db_user)
        except Exception as e:
            await db.rollback()
            logger.error(f"Failed to sync user to local DB: {e}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to synchronize user profile"
            )
            
    return db_user


async def get_current_active_user(
    current_user: User = Depends(get_current_user),
) -> User:
    """Dependency to get the current active user."""
    if not current_user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    return current_user
