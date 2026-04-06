from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import fitz   # PyMuPDF
import io

from pipeline import run_pipeline
from gtts import gTTS
from fastapi.responses import StreamingResponse
import io

app = FastAPI(title="Lex Magica API")

# Allow the frontend to talk to this server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "⚡ Lex Magica API is running!"}

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    # ── Validate file type ──
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported!")

    try:
        # ── Read PDF bytes ──
        contents = await file.read()
        pdf      = fitz.open(stream=contents, filetype="pdf")

        # ── Extract all text ──
        raw_text = ""
        for page in pdf:
            raw_text += page.get_text()
        pdf.close()

        if not raw_text.strip():
            raise HTTPException(status_code=400, detail="PDF appears to be empty or scanned!")

        # ── Run NLP pipeline ──
        results = run_pipeline(raw_text)

        return JSONResponse(content=results)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

        
@app.post("/speak")
async def speak_text(data: dict):
    try:
        text = data.get("text")
        lang = data.get("lang", "ta")

        if not text:
            raise HTTPException(status_code=400, detail="No text provided")

        # Generate Tamil speech
        tts = gTTS(text=text, lang=lang)

        audio_bytes = io.BytesIO()
        tts.write_to_fp(audio_bytes)
        audio_bytes.seek(0)

        return StreamingResponse(audio_bytes, media_type="audio/mpeg")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))