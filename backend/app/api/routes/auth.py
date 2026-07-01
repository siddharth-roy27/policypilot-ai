from fastapi import APIRouter, Depends
from typing import Any

from app.models.user import User
from app.schemas.user import UserResponse
from app.api.deps import get_current_active_user

router = APIRouter()

@router.get("/me", response_model=UserResponse)
async def read_users_me(
    current_user: User = Depends(get_current_active_user),
) -> Any:
    """
    Get current user profile.
    This also acts as a sync endpoint. When the frontend successfully logs in via Supabase,
    it can call this endpoint to ensure the user is synced to the backend database.
    """
    return current_user
