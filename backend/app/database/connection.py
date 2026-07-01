"""Database connection and session management using SQLAlchemy 2.0."""

from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import String, Integer, DateTime, func

from app.config.settings import settings
from app.logging.config import get_logger


logger = get_logger(__name__)


class Base(DeclarativeBase):
    """
    Base class for all SQLAlchemy models.
    
    This class provides common attributes and functionality for all database models.
    All models should inherit from this class to ensure consistent behavior.
    """
    
    pass


class TimestampMixin:
    """
    Mixin class for adding timestamp fields to models.
    
    This mixin adds created_at and updated_at timestamp fields to any model
    that includes it. These timestamps are automatically managed by the database.
    """
    
    created_at: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
    updated_at: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False
    )


# Create async engine
engine = create_async_engine(
    settings.database_url,
    echo=settings.debug,
    pool_pre_ping=True,
    pool_size=10,
    max_overflow=20
)

# Create async session factory
async_session_factory = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False
)


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """
    Dependency function to get a database session.
    
    This function is used as a FastAPI dependency to provide database sessions
    to route handlers. It ensures proper session lifecycle management.
    
    Yields:
        An async SQLAlchemy session.
        
    Example:
        @app.get("/users")
        async def get_users(db: AsyncSession = Depends(get_session)):
            result = await db.execute(select(User))
            return result.scalars().all()
    """
    async with async_session_factory() as session:
        try:
            yield session
            await session.commit()
        except Exception as e:
            await session.rollback()
            logger.error(f"Database session error: {e}")
            raise
        finally:
            await session.close()


def get_db() -> async_sessionmaker:
    """
    Get the database session factory.
    
    This function returns the async session factory that can be used
    to create database sessions outside of FastAPI dependency injection.
    
    Returns:
        The async session factory.
    """
    return async_session_factory


async def init_db() -> None:
    """
    Initialize the database by creating all tables.
    
    This function should be called during application startup to ensure
    all database tables exist. It uses SQLAlchemy's create_all which
    only creates tables that don't already exist.
    
    Note:
        In production, consider using Alembic for database migrations
        instead of create_all for better version control.
    """
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    logger.info("Database tables initialized")
