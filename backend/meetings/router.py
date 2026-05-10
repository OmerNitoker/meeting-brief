import os
from datetime import datetime, timezone

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, BackgroundTasks
from fastapi.responses import Response

from config import settings
from database import get_db
from auth.dependencies import get_current_user
from meetings.models import MeetingListItem, MeetingResponse, MeetingUploadResponse
from meetings.service import process_meeting
from meetings.export import generate_docx

router = APIRouter(prefix="/api/meetings", tags=["meetings"])

ALLOWED_TYPES = {"audio/mpeg", "audio/wav", "audio/mp4", "audio/webm", "audio/ogg", "audio/x-wav", "audio/x-m4a", "audio/mp3"}


@router.post("/upload", response_model=MeetingUploadResponse, status_code=201)
async def upload_meeting(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    title: str = Form(None),
    current_user: dict = Depends(get_current_user),
):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(400, f"Unsupported file type: {file.content_type}. Upload MP3, WAV, M4A, WebM, or OGG.")

    content = await file.read()
    file_size = len(content)
    max_size = settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024

    if file_size > max_size:
        raise HTTPException(413, f"File too large. Maximum size is {settings.MAX_UPLOAD_SIZE_MB}MB.")

    meeting_title = title or os.path.splitext(file.filename or "Untitled")[0]

    file_path = os.path.join(settings.UPLOAD_DIR, f"{ObjectId()}_{file.filename}")
    with open(file_path, "wb") as f:
        f.write(content)

    db = get_db()
    now = datetime.now(timezone.utc)
    meeting_doc = {
        "user_id": current_user["id"],
        "title": meeting_title,
        "original_filename": file.filename or "unknown",
        "file_size_bytes": file_size,
        "status": "transcribing",
        "error_message": None,
        "transcript": None,
        "analysis": None,
        "created_at": now,
        "completed_at": None,
    }

    result = await db.meetings.insert_one(meeting_doc)
    meeting_id = str(result.inserted_id)

    background_tasks.add_task(process_meeting, meeting_id, file_path)

    return MeetingUploadResponse(
        id=meeting_id,
        title=meeting_title,
        status="transcribing",
        created_at=now.isoformat(),
    )


@router.get("/", response_model=list[MeetingListItem])
async def list_meetings(current_user: dict = Depends(get_current_user)):
    db = get_db()
    cursor = db.meetings.find(
        {"user_id": current_user["id"]},
        {"transcript": 0, "analysis": 0},
    ).sort("created_at", -1)

    meetings = []
    async for doc in cursor:
        meetings.append(
            MeetingListItem(
                id=str(doc["_id"]),
                title=doc["title"],
                status=doc["status"],
                original_filename=doc["original_filename"],
                created_at=doc["created_at"].isoformat() if doc.get("created_at") else "",
                completed_at=doc["completed_at"].isoformat() if doc.get("completed_at") else None,
            )
        )
    return meetings


@router.get("/{meeting_id}", response_model=MeetingResponse)
async def get_meeting(meeting_id: str, current_user: dict = Depends(get_current_user)):
    db = get_db()
    try:
        doc = await db.meetings.find_one({"_id": ObjectId(meeting_id), "user_id": current_user["id"]})
    except Exception:
        raise HTTPException(404, "Meeting not found")

    if not doc:
        raise HTTPException(404, "Meeting not found")

    return MeetingResponse(
        id=str(doc["_id"]),
        title=doc["title"],
        original_filename=doc["original_filename"],
        file_size_bytes=doc["file_size_bytes"],
        status=doc["status"],
        error_message=doc.get("error_message"),
        transcript=doc.get("transcript"),
        analysis=doc.get("analysis"),
        created_at=doc["created_at"].isoformat() if doc.get("created_at") else "",
        completed_at=doc["completed_at"].isoformat() if doc.get("completed_at") else None,
    )


@router.get("/{meeting_id}/export")
async def export_meeting(meeting_id: str, current_user: dict = Depends(get_current_user)):
    db = get_db()
    try:
        doc = await db.meetings.find_one({"_id": ObjectId(meeting_id), "user_id": current_user["id"]})
    except Exception:
        raise HTTPException(404, "Meeting not found")

    if not doc:
        raise HTTPException(404, "Meeting not found")

    if doc["status"] != "completed":
        raise HTTPException(400, "Meeting processing is not yet complete")

    doc["created_at"] = doc["created_at"].isoformat() if doc.get("created_at") else ""
    docx_bytes = generate_docx(doc)
    filename = f"meeting-brief-{doc['title']}.docx"

    return Response(
        content=docx_bytes,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@router.delete("/{meeting_id}")
async def delete_meeting(meeting_id: str, current_user: dict = Depends(get_current_user)):
    db = get_db()
    try:
        result = await db.meetings.delete_one({"_id": ObjectId(meeting_id), "user_id": current_user["id"]})
    except Exception:
        raise HTTPException(404, "Meeting not found")

    if result.deleted_count == 0:
        raise HTTPException(404, "Meeting not found")

    return {"message": "Meeting deleted"}
