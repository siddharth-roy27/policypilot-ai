"""FastAPI application factory for PolicyPilot AI backend."""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware

from app.config.settings import settings
from app.logging.config import setup_logging, get_logger
from app.middleware.request_logging import RequestLoggingMiddleware
from app.middleware.processing_time import ProcessingTimeMiddleware


logger = get_logger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan context manager.
    
    This function handles startup and shutdown events for the FastAPI application.
    It initializes database connections, sets up logging, and performs cleanup.
    
    Args:
        app: The FastAPI application instance.
    """
    # Startup
    logger.info(f"Starting {settings.app_name} v{settings.app_version}")
    logger.info("Initializing application...")
    
    # Initialize logging
    setup_logging(
        log_level="INFO" if not settings.debug else "DEBUG",
        log_file=None  # Can be configured to log to file
    )
    
    # Database and other connections will be initialized in later milestones
    logger.info("Application startup complete")
    
    yield
    
    # Shutdown
    logger.info("Shutting down application...")
    # Cleanup will be added in later milestones
    logger.info("Application shutdown complete")


def create_app() -> FastAPI:
    """
    Create and configure the FastAPI application.
    
    This function sets up the FastAPI application with all necessary middleware,
    CORS configuration, and route registration.
    
    Returns:
        A configured FastAPI application instance.
    """
    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description="Enterprise AI Knowledge Assistant - Backend API",
        docs_url="/docs" if settings.debug else None,
        redoc_url="/redoc" if settings.debug else None,
        openapi_url="/openapi.json" if settings.debug else None,
        lifespan=lifespan
    )
    
    # CORS middleware
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    
    # GZip middleware for response compression
    app.add_middleware(GZipMiddleware, minimum_size=1000)
    
    # Custom middleware for request logging
    app.add_middleware(RequestLoggingMiddleware)
    
    # Custom middleware for processing time
    app.add_middleware(ProcessingTimeMiddleware)
    
    # Include routers (will be added in later milestones)
    # app.include_router(auth_router, prefix="/api/v1/auth", tags=["Authentication"])
    # app.include_router(documents_router, prefix="/api/v1/documents", tags=["Documents"])
    # app.include_router(chat_router, prefix="/api/v1/chat", tags=["Chat"])
    # app.include_router(agent_router, prefix="/api/v1/agent", tags=["Agent"])
    # app.include_router(dashboard_router, prefix="/api/v1/dashboard", tags=["Dashboard"])
    
    # Health check endpoint
    @app.get("/health", tags=["Health"])
    async def health_check():
        """
        Health check endpoint.
        
        Returns the current status of the application and its dependencies.
        This endpoint can be used by load balancers and monitoring systems.
        
        Returns:
            A dictionary containing health status information.
        """
        return {
            "status": "healthy",
            "app_name": settings.app_name,
            "version": settings.app_version,
            "environment": "development" if settings.debug else "production"
        }
    
    logger.info("FastAPI application created successfully")
    return app
