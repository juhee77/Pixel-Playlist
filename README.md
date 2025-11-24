# Pixel Playlist 📼

**'레트로 게임 감성(싸이월드) + 음악 공유 SNS + AI'**

Pixel Playlist is a retro-style metaverse platform where users can create their own "Digital Music Room", decorate it with pixel art furniture, share their favorite music, and interact with friends in a nostalgic 8-bit environment.

## 🚀 Features

### 🏠 My Room (Interactive Space)
- **Personalized Space**: Every user gets their own room to decorate.
- **Pixel Art Furniture**: Place and arrange furniture like Beds, Desks, and Plants to customize your vibe.
- **Avatar Movement**: Walk around your room using arrow keys.

### 🎵 Music Experience
- **Music Player**: Integrated YouTube player to stream your favorite tracks.
- **Visuals**: Music is represented as physical objects (LPs, Cassettes) in the room.

### 🤖 AI Integration
- **Pixelate Your World**: Upload any album cover or image, and our AI will convert it into pixel art to display in your room.

### 🤝 Social & Community
- **Guestbook**: Leave messages in other users' rooms.
- **Visit Friends**: Explore other rooms and discover new music.

## 🛠 Tech Stack

- **Frontend**: 
  - React (UI/UX)
  - Phaser.js (Game Engine for Room & Avatar)
  - Vite (Build Tool)
- **Backend**: 
  - FastAPI (High-performance Python framework)
  - SQLite (Database)
- **AI/Image Processing**: 
  - OpenCV / PIL (Image manipulation)
  - K-Means Clustering (Pixelation algorithm)

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js (v14+)
- Python (v3.8+)

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
# Create virtual environment (optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn main:app --reload
```

## 📂 Project Structure

```
music-diary/
├── frontend/          # React + Phaser application
│   ├── src/
│   │   ├── components/# React UI Components (Login, Room, etc.)
│   │   ├── game/      # Phaser Game Logic (Scenes, Config)
│   │   └── assets/    # Game Assets (Images, Sprites)
└── backend/           # FastAPI Server
    ├── routers/       # API Endpoints (Users, AI, Guestbook)
    └── main.py        # Entry point
```

---
*Created with ❤️ by Juhee & Antigravity*
