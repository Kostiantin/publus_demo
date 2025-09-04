from fastapi import APIRouter, HTTPException
from datetime import datetime
from typing import List
from .models import ContentInfo, LastPageInfo, Bookmark, Memo, SuccessResponse

router = APIRouter()


@router.get("/c", response_model=ContentInfo)
async def get_content(cid: str):
    """Get content information by content ID"""
    if cid != "123":
        raise HTTPException(status_code=404, detail="Content not found")
    return ContentInfo(title="Python Survival Guide", author="Kosta", pages=250)


@router.get("/lpi", response_model=LastPageInfo)
async def get_last_page(cid: str, lin: str):
    """Get last page information"""
    return LastPageInfo(page=42, updated_at=datetime.utcnow())


@router.get("/gb", response_model=List[Bookmark])
async def get_bookmarks(cid: str, lin: str):
    """Get list of bookmarks"""
    return [Bookmark(page=10, note="Important"), Bookmark(page=50)]


@router.post("/pb", response_model=SuccessResponse)
async def put_bookmark(cid: str, lin: str, page: int):
    """Save a new bookmark"""
    return SuccessResponse()


@router.get("/gm", response_model=List[Memo])
async def get_memos(cid: str, lin: str):
    """Get list of memos"""
    return [Memo(page=12, text="Remember this"), Memo(page=88, text="Cross reference")]


@router.post("/pm", response_model=SuccessResponse)
async def put_memo(cid: str, lin: str, page: int, text: str):
    """Save a new memo"""
    return SuccessResponse()


# Errors
@router.get("/error/{code}")
async def throw_error(code: int):
    """Return mock error responses for testing"""
    if code in [400, 401, 403, 404, 503]:
        raise HTTPException(status_code=code, detail="Mock error")
    return {"message": "No error"}
