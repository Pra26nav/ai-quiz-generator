from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transcriber import transcribe_youtube
from quiz_generator import generate_quiz
import uvicorn

app = FastAPI(title="AI Quiz Generator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuizRequest(BaseModel):
    youtube_url: str
    num_questions: int = 5  # per type → 15 total

class TranscriptRequest(BaseModel):
    youtube_url: str

@app.get("/")
def root():
    return {"status": "AI Quiz Generator running"}

@app.post("/transcribe")
async def transcribe(req: TranscriptRequest):
    try:
        transcript = transcribe_youtube(req.youtube_url)
        return {"transcript": transcript}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate-quiz")
async def generate(req: QuizRequest):
    try:
        transcript = transcribe_youtube(req.youtube_url)
        quiz = generate_quiz(transcript, req.num_questions)
        return {"quiz": quiz, "transcript": transcript}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
