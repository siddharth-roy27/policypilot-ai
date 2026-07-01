"""Logging configuration for PolicyPilot AI backend."""

import logging
import sys
from pathlib import Path
from typing import Optional
from loguru import logger

from app.config.settings import settings


class InterceptHandler(logging.Handler):
    """
    Intercept standard logging messages and redirect them to Loguru.
    
    This handler allows us to use standard logging in third-party libraries
    while still benefiting from Loguru's enhanced formatting and filtering.
    """

    def emit(self, record: logging.LogRecord) -> None:
        """
        Emit a log record to Loguru.
        
        Args:
            record: The log record to emit.
        """
        # Get corresponding Loguru level if it exists
        try:
            level = logger.level(record.levelname).name
        except ValueError:
            level = record.levelno

        # Find caller from where originated the logged message
        frame, depth = logging.currentframe(), 2
        while frame.f_code.co_filename == logging.__file__:
            frame = frame.f_back
            depth += 1

        logger.opt(depth=depth, exception=record.exc_info).log(
            level, record.getMessage()
        )


def setup_logging(
    log_level: str = "INFO",
    log_file: Optional[Path] = None,
    log_rotation: str = "10 MB",
    log_retention: str = "30 days"
) -> None:
    """
    Configure application logging using Loguru.
    
    This function sets up structured logging with console and optional file output.
    It also intercepts standard logging to ensure all logs use the same format.
    
    Args:
        log_level: The minimum log level to capture (DEBUG, INFO, WARNING, ERROR).
        log_file: Optional path to a log file for persistent logging.
        log_rotation: Log file rotation size (e.g., "10 MB", "1 GB").
        log_retention: How long to keep log files (e.g., "30 days", "1 week").
    """
    # Remove default Loguru handler
    logger.remove()
    
    # Add console handler with color and formatting
    logger.add(
        sys.stderr,
        level=log_level,
        format=(
            "<green>{time:YYYY-MM-DD HH:mm:ss.SSS}</green> | "
            "<level>{level: <8}</level> | "
            "<cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> | "
            "<level>{message}</level>"
        ),
        colorize=True,
        backtrace=True,
        diagnose=True
    )
    
    # Add file handler if log_file is specified
    if log_file:
        log_file.parent.mkdir(parents=True, exist_ok=True)
        logger.add(
            log_file,
            level=log_level,
            format=(
                "{time:YYYY-MM-DD HH:mm:ss.SSS} | "
                "{level: <8} | "
                "{name}:{function}:{line} | "
                "{message}"
            ),
            rotation=log_rotation,
            retention=log_retention,
            compression="zip",
            backtrace=True,
            diagnose=True
        )
    
    # Intercept standard logging
    logging.basicConfig(handlers=[InterceptHandler()], level=0)
    
    # Intercept specific third-party loggers
    for logger_name in ["uvicorn", "uvicorn.access", "fastapi"]:
        logging_logger = logging.getLogger(logger_name)
        logging_logger.handlers = [InterceptHandler()]
        logging_logger.propagate = False
    
    logger.info(f"Logging configured with level: {log_level}")


def get_logger(name: str) -> "logger":
    """
    Get a logger instance for a specific module.
    
    Args:
        name: The name of the module requesting the logger.
        
    Returns:
        A Loguru logger instance.
    """
    return logger.bind(name=name)
