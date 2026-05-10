# Development Process

## Project Timeline

### Phase 0: Project Setup
- Initialized Git repository
- Created backend (FastAPI) and frontend (React + Vite) project scaffolding
- Installed all dependencies, configured Tailwind CSS
- Created `.env.example` files for both backend and frontend

### Phase 1: Backend Authentication
- Implemented user registration and login endpoints
- JWT token generation and validation with PyJWT
- Password hashing with bcrypt
- MongoDB user collection with unique email index
- `get_current_user` dependency for protected routes

### Phase 2: Frontend Authentication
- Login and registration pages with form validation
- AuthContext for global auth state management
- JWT token stored in localStorage, attached via Axios interceptor
- ProtectedRoute component redirects unauthenticated users
- Auto-validation of existing tokens on app load

### Phase 3: Upload & Processing Pipeline
- File upload endpoint with type and size validation
- Whisper API integration for audio transcription
- Claude API integration with structured JSON system prompt
- Background task processing (transcribe → analyze → save)
- Status tracking: transcribing → analyzing → completed / error
- Word document export with python-docx

### Phase 4–5: Frontend Meeting Views
- Dashboard page with meeting list sorted by date
- Upload page with drag-and-drop file selection and progress bar
- Meeting detail page with automatic polling during processing
- Summary view: structured display of analysis results (participants, decisions, action items, key topics)
- Collapsible transcript view
- Word document download button
- Delete meeting functionality

### Phase 6: Polish & Documentation
- README.md with setup instructions and environment variable documentation
- PROCESS.md documenting the development process and decisions

## Architecture Decisions

1. **Background tasks over WebSockets**: Used FastAPI `BackgroundTasks` instead of WebSockets for processing notifications. Simpler to implement; polling at 5-second intervals is sufficient for this use case.

2. **Temporary file storage**: Audio files are stored temporarily on the server during processing, then deleted. No persistent file storage service (S3, GCS) is needed for this MVP.

3. **Single Claude API call**: Meeting analysis is done in one API call with a structured JSON system prompt, rather than multiple calls for each section. This is more efficient and cost-effective.

4. **JWT in localStorage**: Acceptable trade-off for this scope. HttpOnly cookies would be more secure but add significant complexity.

5. **PyJWT over python-jose**: Chose PyJWT for better Python 3.14 compatibility (pure Python, no native compilation needed).

6. **No state management library**: React Context + local state is sufficient for this app's complexity. Redux/Zustand would be over-engineering.

7. **Tailwind CSS v4**: Used `@tailwindcss/vite` plugin for zero-config setup. Provides a professional look with utility classes alone, no custom CSS needed.

## Known Limitations

- No password reset or email verification
- No meeting sharing between users
- File size limited to 50MB
- No real-time processing updates (uses polling)
- Audio files are not persisted after processing
- No speaker diarization (participant identification relies on transcript content)

## Future Improvements

- Email verification and password reset flow
- Meeting sharing between users
- Speaker diarization for better participant identification
- Real-time processing updates via WebSockets or SSE
- Cloud file storage (S3) for audio file persistence
- Search and filter meetings
- Meeting tags and categories
- Batch upload support
