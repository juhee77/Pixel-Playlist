from pydantic import BaseModel
from typing import List, Optional

class UserBase(BaseModel):
    email: str
    username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool = True
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class GuestbookCreate(BaseModel):
    content: str
    room_owner_username: str

class GuestbookEntry(BaseModel):
    id: int
    author_username: str
    content: str
    created_at: str
    
    class Config:
        from_attributes = True
