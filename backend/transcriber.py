import os
import tempfile
import yt_dlp
from faster_whisper import WhisperModel

# Load model once at startup (medium = good balance speed/accuracy)
# Use "base" for faster dev, "medium" or "large-v3" for production
MODEL_SIZE = os.getenv("WHISPER_MODEL", "base")

print(f"Loading Whisper model: {MODEL_SIZE}")
model = WhisperModel(MODEL_SIZE, device="cpu", compute_type="int8")
print("Whisper model loaded.")

def download_audio(youtube_url: str, output_dir: str) -> str:
    """Download YouTube video audio as mp3, return file path."""
    ydl_opts = {
        "format": "bestaudio/best",
        "outtmpl": os.path.join(output_dir, "audio.%(ext)s"),
        "postprocessors": [{
            "key": "FFmpegExtractAudio",
            "preferredcodec": "mp3",
            "preferredquality": "128",
        }],
        "quiet": True,
        "no_warnings": True,
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(youtube_url, download=True)
        title = info.get("title", "Unknown")
        print(f"Downloaded: {title}")

    audio_path = os.path.join(output_dir, "audio.mp3")
    if not os.path.exists(audio_path):
        # fallback: find any audio file
        for f in os.listdir(output_dir):
            if f.startswith("audio"):
                audio_path = os.path.join(output_dir, f)
                break
    return audio_path

def transcribe_youtube(youtube_url: str) -> str:
    """Full pipeline: URL → audio → transcript string."""
    with tempfile.TemporaryDirectory() as tmpdir:
        print(f"Downloading audio from: {youtube_url}")
        audio_path = download_audio(youtube_url, tmpdir)

        print("Transcribing with Whisper...")
        segments, info = model.transcribe(audio_path, beam_size=5)

        transcript_parts = []
        for segment in segments:
            transcript_parts.append(segment.text.strip())

        transcript = " ".join(transcript_parts)
        print(f"Transcription done. Length: {len(transcript)} chars")
        return transcript
