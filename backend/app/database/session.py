"""Database session utilities for dependency injection."""

from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.connection import async_session_factory
from app.logging.config import get_logger


logger = get_logger(__name__)


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """
    FastAPI dependency for database sessions.
    
    This is a wrapper around the session factory that provides a clean
    interface for FastAPI dependency injection.
    
    Yields:
        An async SQLAlchemy session.
    """
    async with async_session_factory() as session:
        try:
            yield session
        except Exception as e:
            await session.rollback()
            logger.error(f"Database session error: {e}")
            raise
