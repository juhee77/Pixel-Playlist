from fastapi import FastAPI, Depends, HTTPException, status
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from database import database
from models import models
from schemas import schemas
from auth import get_password_hash, verify_password, create_access_token, get_current_user

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Pixel Playlist API")

# CORS configuration
origins = [
    "http://localhost:5173",  # Vite default port
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/token", response_model=schemas.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = get_password_hash(user.password)
    db_user = models.User(email=user.email, username=user.username, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

from fastapi import UploadFile, File
from fastapi.responses import StreamingResponse
from ai_modules.pixel_converter import pixelate_image

@app.post("/ai/pixelate")
async def create_pixel_art(file: UploadFile = File(...)):
    contents = await file.read()
    pixelated_image = pixelate_image(contents, pixel_size=16)
    return StreamingResponse(pixelated_image, media_type="image/png")

@app.get("/users/me", response_model=schemas.User)
def read_users_me(current_user: schemas.User = Depends(get_current_user)):
    return current_user

from datetime import datetime

@app.post("/guestbook", response_model=schemas.GuestbookEntry)
def create_guestbook_entry(entry: schemas.GuestbookCreate, current_user: schemas.User = Depends(get_current_user), db: Session = Depends(database.get_db)):
    room_owner = db.query(models.User).filter(models.User.username == entry.room_owner_username).first()
    if not room_owner:
        raise HTTPException(status_code=404, detail="Room owner not found")
    
    db_entry = models.GuestbookEntry(
        room_owner_id=room_owner.id,
        author_id=current_user.id,
        content=entry.content,
        created_at=datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    )
    db.add(db_entry)
    db.commit()
    db.refresh(db_entry)
    
    # Manually construct response to include author_username
    return schemas.GuestbookEntry(
        id=db_entry.id,
        author_username=current_user.username,
        content=db_entry.content,
        created_at=db_entry.created_at
    )

@app.get("/guestbook/{username}", response_model=List[schemas.GuestbookEntry])
def read_guestbook(username: str, db: Session = Depends(database.get_db)):
    room_owner = db.query(models.User).filter(models.User.username == username).first()
    if not room_owner:
        raise HTTPException(status_code=404, detail="Room owner not found")
    
    entries = db.query(models.GuestbookEntry).filter(models.GuestbookEntry.room_owner_id == room_owner.id).all()
    
    result = []
    for entry in entries:
        author = db.query(models.User).filter(models.User.id == entry.author_id).first()
        result.append(schemas.GuestbookEntry(
            id=entry.id,
            author_username=author.username if author else "Unknown",
            content=entry.content,
            created_at=entry.created_at
        ))
    return result

@app.get("/")
def read_root():
    return {"message": "Welcome to Pixel Playlist API"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
