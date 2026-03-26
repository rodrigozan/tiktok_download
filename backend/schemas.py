from pydantic import BaseModel, HttpUrl
from typing import Optional
from datetime import datetime


class DownloadCreate(BaseModel):
    url: str
    format: Optional[str] = "mp4"


class DownloadResponse(BaseModel):
    id: int
    url: str
    title: Optional[str] = None
    author: Optional[str] = None
    description: Optional[str] = None
    thumbnail: Optional[str] = None
    duration: Optional[int] = None
    file_path: Optional[str] = None
    file_size: Optional[int] = None
    format: Optional[str] = None
    status: str
    error_message: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class VideoInfo(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    description: Optional[str] = None
    thumbnail: Optional[str] = None
    duration: Optional[int] = None
    url: str
