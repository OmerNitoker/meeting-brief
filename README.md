# Meeting Brief

AI-powered meeting transcription and analysis tool. Upload an audio recording and get a full transcript, meeting summary, list of participants, decisions made, and action items. Export results as a Word document.

## Features

- User authentication (register / login)
- Audio file upload (MP3, WAV, M4A, WebM, OGG)
- Automatic transcription via OpenAI Whisper
- AI-powered analysis via Anthropic Claude — summary, participants, decisions, action items
- Hebrew and English support (auto-detected)
- Export results as Word document (.docx)
- Per-user meeting history

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS 4 |
| Backend | Python 3.14 + FastAPI |
| Database | MongoDB (Atlas) |
| Transcription | OpenAI Whisper API |
| Analysis | Anthropic Claude API |
| Export | python-docx |

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+
- MongoDB (local or Atlas)
- OpenAI API key ([platform.openai.com](https://platform.openai.com))
- Anthropic API key ([console.anthropic.com](https://console.anthropic.com))

### Backend Setup

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys and MongoDB URL

uvicorn main:app --reload
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if backend runs on a different port

npm run dev
```

### Environment Variables

#### Backend (`.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URL` | MongoDB connection string | `mongodb://localhost:27017/meeting_brief` |
| `JWT_SECRET` | Secret key for JWT tokens | (required) |
| `OPENAI_API_KEY` | OpenAI API key for Whisper | (required) |
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude | (required) |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `MAX_UPLOAD_SIZE_MB` | Max upload file size | `50` |

#### Frontend (`.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:8000` |

## API Documentation

Once the backend is running, visit [http://localhost:8000/docs](http://localhost:8000/docs) for interactive Swagger API documentation.

## Deployment

| Component | Service |
|-----------|---------|
| Database | MongoDB Atlas (free M0 tier) |
| Backend | Railway or Render |
| Frontend | Vercel |

## License

MIT
