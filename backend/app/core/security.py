from typing import Optional
from fastapi import HTTPException, status
from pydantic import BaseModel

from app.utils.supabase_client import get_supabase_client
from app.logging.config import get_logger

logger = get_logger(__name__)


class SupabaseUser(BaseModel):
    id: str
    email: str
    app_metadata: dict
    user_metadata: dict
    aud: str
    role: str


async def verify_supabase_token(token: str) -> Optional[SupabaseUser]:
    """
    Verify a Supabase JWT token and fetch user details.
    
    This function uses the Supabase SDK to validate the token against
    the Supabase Auth server and retrieve the associated user.
    """
    client = get_supabase_client()
    try:
        # get_user validates the JWT token with Supabase and fetches the user object
        response = client.auth.get_user(token)
        if not response or not response.user:
            return None
            
        user_data = response.user
        
        return SupabaseUser(
            id=str(user_data.id),
            email=user_data.email or "",
            app_metadata=user_data.app_metadata or {},
            user_metadata=user_data.user_metadata or {},
            aud=user_data.aud or "",
            role=user_data.role or ""
        )
    except Exception as e:
        logger.error(f"Supabase token verification failed: {e}")
        return None
