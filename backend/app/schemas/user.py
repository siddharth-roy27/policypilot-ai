import uuid
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class UserBase(BaseModel):
    email: str
    full_name: str | None = None
    is_active: bool = True

class UserCreate(UserBase):
    id: uuid.UUID  # This comes from Supabase Auth

class UserUpdate(BaseModel):
    full_name: str | None = None
    is_active: bool | None = None

class UserResponse(UserBase):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
