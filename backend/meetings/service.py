import os
import logging
from datetime import datetime, timezone

from bson import ObjectId

from database import get_db
from meetings.transcription import transcribe_audio
from meetings.analysis import analyze_transcript

logger = logging.getLogger(__name__)


async def process_meeting(meeting_id: str, file_path: str):
    db = get_db()

    try:
        # Step 1: Transcribe
        logger.info(f"Transcribing meeting {meeting_id}")
        transcript = transcribe_audio(file_path)

        await db.meetings.update_one(
            {"_id": ObjectId(meeting_id)},
            {"$set": {"transcript": transcript, "status": "analyzing"}},
        )

        # Step 2: Analyze
        logger.info(f"Analyzing meeting {meeting_id}")
        analysis = analyze_transcript(transcript)

        await db.meetings.update_one(
            {"_id": ObjectId(meeting_id)},
            {
                "$set": {
                    "analysis": analysis,
                    "status": "completed",
                    "completed_at": datetime.now(timezone.utc),
                }
            },
        )
        logger.info(f"Meeting {meeting_id} processing completed")

    except Exception as e:
        logger.error(f"Meeting {meeting_id} processing failed: {e}", exc_info=True)
        await db.meetings.update_one(
            {"_id": ObjectId(meeting_id)},
            {"$set": {"status": "error", "error_message": str(e)}},
        )

    finally:
        if os.path.exists(file_path):
            os.remove(file_path)
