from pydantic import BaseModel, Field
from typing import Optional

class UpdateProfileRequest(BaseModel):
    display_name: Optional[str] = Field(None, description="User display name")
    photo_url: Optional[str] = Field(None, description="Profile photo URL")

class HistoryEntry(BaseModel):
    id: str
    type: str
    timestamp: str
    result: dict
    status: str

class ProfileResponse(BaseModel):
    uid: str
    email: str
    display_name: Optional[str] = None
    photo_url: Optional[str] = None
    created_at: str
    history: list[HistoryEntry]

class EditPhotoRequest(BaseModel):
    photo_base64: str
    content_type: str = "image/jpeg"

