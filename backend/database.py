import logging

from motor.motor_asyncio import AsyncIOMotorClient

from config import settings

logger = logging.getLogger(__name__)

client: AsyncIOMotorClient = None
db = None


async def connect_db():
    global client, db
    client = AsyncIOMotorClient(settings.MONGODB_URL, serverSelectionTimeoutMS=5000)
    db = client[settings.DB_NAME]
    try:
        await db.users.create_index("email", unique=True)
        await db.meetings.create_index([("user_id", 1), ("created_at", -1)])
        logger.info("Connected to MongoDB")
    except Exception as e:
        logger.warning(f"MongoDB index creation failed (will retry on first request): {e}")


async def close_db():
    global client
    if client:
        client.close()


def get_db():
    return db
