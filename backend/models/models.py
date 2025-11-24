from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, JSON
from sqlalchemy.orm import relationship
from database.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    username = Column(String, unique=True, index=True)
    
    room = relationship("Room", back_populates="owner", uselist=False)

class Room(Base):
    __tablename__ = "rooms"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, default="My Music Room")
    # Store furniture layout as JSON: [{"item_id": 1, "x": 100, "y": 200}, ...]
    layout = Column(JSON, default=[])
    
    owner = relationship("User", back_populates="room")
    items = relationship("Item", secondary="room_items", back_populates="rooms")

class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    type = Column(String) # 'furniture', 'music_player', 'decoration'
    asset_url = Column(String) # Path to pixel art asset
    
    rooms = relationship("Room", secondary="room_items", back_populates="items")

class RoomItem(Base):
    __tablename__ = "room_items"
    
    room_id = Column(Integer, ForeignKey("rooms.id"), primary_key=True)
    item_id = Column(Integer, ForeignKey("items.id"), primary_key=True)

class Music(Base):
    __tablename__ = "music"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    artist = Column(String)
    url = Column(String) # YouTube URL
    cover_image = Column(String) # Pixelated cover image path
    mood = Column(String) # Analyzed mood
    
    # Music can be placed in a room as an object (e.g., LP)
    # For MVP, let's just link music to a user or room directly if needed, 
    # or treat it as a special type of Item. 
    # For now, let's keep it simple: Users have a playlist.
    user_id = Column(Integer, ForeignKey("users.id"))

class GuestbookEntry(Base):
    __tablename__ = "guestbook_entries"

    id = Column(Integer, primary_key=True, index=True)
    room_owner_id = Column(Integer, ForeignKey("users.id")) # Whose room is this?
    author_id = Column(Integer, ForeignKey("users.id")) # Who wrote this?
    content = Column(String)
    created_at = Column(String) # Simple string for MVP
    
    owner = relationship("User", foreign_keys=[room_owner_id])
    author = relationship("User", foreign_keys=[author_id])
