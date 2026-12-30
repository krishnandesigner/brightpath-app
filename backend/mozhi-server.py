#!/usr/bin/env python3
"""
Local Malayalam TTS server powered by mozhi-tts (zero API key, runs on CPU).
Caches generated WAV files under backend/data/tts-cache-ml/ for instant replay.

Run with:
  ~/.mozhi-tts/venv/bin/python backend/mozhi-server.py
"""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse
import hashlib
import json
import os
import threading

import mozhi_tts

HOST = os.environ.get("MOZHI_HOST", "127.0.0.1")
PORT = int(os.environ.get("MOZHI_PORT", "5055"))
DEFAULT_VOICE = os.environ.get("MOZHI_VOICE", "Thara")
DEFAULT_SPEED = float(os.environ.get("MOZHI_SPEED", "0.94"))

VALID_VOICES = {
    "Thara",
    "Nila",
    "Veena",
    "Kili",
    "Arjun",
    "Kannan",
    "Vishnu",
    "Sooraj",
    "Manu",
}

CACHE_DIR = Path(__file__).resolve().parent / "data" / "tts-cache-ml"
CACHE_DIR.mkdir(parents=True, exist_ok=True)

print(f"[mozhi-server] Loading mozhi-tts model (default voice: {DEFAULT_VOICE})...", flush=True)
TTS = mozhi_tts.load()
TTS_LOCK = threading.Lock()
print(f"[mozhi-server] Ready on http://{HOST}:{PORT}", flush=True)


def synthesize_cached(text: str, voice: str, speed: float) -> bytes:
    safe_voice = voice if voice in VALID_VOICES else DEFAULT_VOICE
    safe_speed = max(0.7, min(1.3, speed))
    clean_text = " ".join(text.split())[:600]

    cache_key = hashlib.sha256(
        f"v4|{safe_voice}|{safe_speed:.2f}|{clean_text}".encode("utf-8")
    ).hexdigest()
    wav_path = CACHE_DIR / f"{cache_key}.wav"

    if wav_path.exists() and wav_path.stat().st_size > 100:
        return wav_path.read_bytes()

    with TTS_LOCK:
        if wav_path.exists() and wav_path.stat().st_size > 100:
            return wav_path.read_bytes()
        audio, sr = TTS(clean_text, voice=safe_voice, speed=safe_speed)
        tmp_path = CACHE_DIR / f"{cache_key}.{threading.get_ident()}.tmp.wav"
        mozhi_tts.save(audio, sr, str(tmp_path))
        tmp_path.replace(wav_path)
        return wav_path.read_bytes()


class MozhiHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:  # noqa: A002
        return

    def do_GET(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        if parsed.path == "/health":
            payload = json.dumps(
                {
                    "ok": True,
                    "engine": "mozhi-tts",
                    "voice": DEFAULT_VOICE,
                    "voices": sorted(VALID_VOICES),
                }
            ).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        if parsed.path == "/tts":
            params = parse_qs(parsed.query)
            text = (params.get("text") or [""])[0].strip()
            voice = (params.get("voice") or [DEFAULT_VOICE])[0].strip()
            try:
                speed = float((params.get("speed") or [str(DEFAULT_SPEED)])[0])
            except ValueError:
                speed = DEFAULT_SPEED

            if not text:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(b"Missing text")
                return

            try:
                wav_bytes = synthesize_cached(text, voice, speed)
            except Exception as exc:  # pragma: no cover
                msg = f"Mozhi TTS error: {exc}".encode("utf-8")
                self.send_response(500)
                self.send_header("Content-Type", "text/plain; charset=utf-8")
                self.send_header("Content-Length", str(len(msg)))
                self.end_headers()
                self.wfile.write(msg)
                return

            self.send_response(200)
            self.send_header("Content-Type", "audio/wav")
            self.send_header("Cache-Control", "public, max-age=86400")
            self.send_header("Content-Length", str(len(wav_bytes)))
            self.end_headers()
            self.wfile.write(wav_bytes)
            return

        self.send_response(404)
        self.end_headers()


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), MozhiHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[mozhi-server] Stopped.", flush=True)
