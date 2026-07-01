"""Main entry point for PolicyPilot AI backend application."""

import uvicorn
from app.core.app import create_app
from app.logging.config import setup_logging, get_logger
from app.config.settings import settings

# Initialize logging
setup_logging(
    log_level="INFO" if not settings.debug else "DEBUG",
    log_file=None
)

logger = get_logger(__name__)

# Create FastAPI application
app = create_app()

if __name__ == "__main__":
    logger.info(f"Starting {settings.app_name} v{settings.app_version}")
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.debug,
        log_level="info" if not settings.debug else "debug"
    )
