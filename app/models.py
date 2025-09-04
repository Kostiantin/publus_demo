from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class ContentInfo(BaseModel):
    title: str
    author: Optional[str]
    pages: int


class LastPageInfo(BaseModel):
    page: int
    updated_at: datetime


class Bookmark(BaseModel):
    page: int
    note: Optional[str] = None


class Memo(BaseModel):
    page: int
    text: str


class SuccessResponse(BaseModel):
    status: str = "ok"
