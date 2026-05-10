import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import settings
from database import connect_db, close_db
from auth.router import router as auth_router
from meetings.router import router as meetings_router

os.makedirs(settings.UPLOAD_DIR, exist_ok=True)


@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_db()
    yield
    await close_db()


app = FastAPI(title="Meeting Brief API", version="1.0.0", lifespan=lifespan)


is_dev = "localhost" in settings.FRONTEND_URL or "127.0.0.1" in settings.FRONTEND_URL

app.add_middleware(
    CORSMiddleware,
    allow_origins=[] if is_dev else [settings.FRONTEND_URL],
    allow_origin_regex=r"http://localhost:\d+|http://127\.0\.0\.1:\d+" if is_dev else None,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(meetings_router)


@app.get("/health")
async def health():
    return {"status": "ok", "version": "1.0.0"}
