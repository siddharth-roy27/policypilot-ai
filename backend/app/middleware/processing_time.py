"""Processing time middleware for measuring request duration."""

import time
from typing import Callable
from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware

from app.logging.config import get_logger


logger = get_logger(__name__)


class ProcessingTimeMiddleware(BaseHTTPMiddleware):
    """
    Middleware to measure and log request processing time.
    
    This middleware tracks how long each request takes to process and logs
    slow requests for performance monitoring and optimization.
    """

    SLOW_REQUEST_THRESHOLD = 1.0  # seconds

    async def dispatch(
        self,
        request: Request,
        call_next: Callable
    ) -> Response:
        """
        Process the request and measure processing time.
        
        Args:
            request: The incoming HTTP request.
            call_next: The next middleware or route handler in the chain.
            
        Returns:
            The HTTP response from the next handler.
        """
        start_time = time.time()
        
        # Process request
        response = await call_next(request)
        
        # Calculate processing time
        process_time = time.time() - start_time
        
        # Log slow requests
        if process_time > self.SLOW_REQUEST_THRESHOLD:
            logger.warning(
                f"Slow request detected: {request.method} {request.url.path} | "
                f"Processing time: {process_time:.3f}s"
            )
        
        # Add processing time to response headers
        response.headers["X-Process-Time"] = str(process_time)
        
        return response
