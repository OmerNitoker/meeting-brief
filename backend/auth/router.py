from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, status, Depends
from pymongo.errors import DuplicateKeyError

from database import get_db
from auth.models import UserCreate, UserLogin, UserResponse, TokenResponse
from auth.service import hash_password, verify_password, create_token
from auth.dependencies import get_current_user

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def register(data: UserCreate):
    if len(data.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters")

    db = get_db()
    user_doc = {
        "email": data.email.lower(),
        "hashed_password": hash_password(data.password),
        "full_name": data.full_name,
        "created_at": datetime.now(timezone.utc),
    }

    try:
        result = await db.users.insert_one(user_doc)
    except DuplicateKeyError:
        raise HTTPException(status_code=400, detail="Email already registered")

    user_id = str(result.inserted_id)
    token = create_token(user_id)

    return TokenResponse(
        token=token,
        user=UserResponse(id=user_id, email=user_doc["email"], full_name=user_doc["full_name"]),
    )


@router.post("/login", response_model=TokenResponse)
async def login(data: UserLogin):
    db = get_db()
    user = await db.users.find_one({"email": data.email.lower()})

    if not user or not verify_password(data.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    user_id = str(user["_id"])
    token = create_token(user_id)

    return TokenResponse(
        token=token,
        user=UserResponse(id=user_id, email=user["email"], full_name=user["full_name"]),
    )


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return UserResponse(
        id=current_user["id"],
        email=current_user["email"],
        full_name=current_user["full_name"],
    )
