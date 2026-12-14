import json
import os
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]

def next_publish_time(offset_minutes=0):
    now = datetime.now(ZoneInfo("Europe/Madrid"))
    target = (now + timedelta(days=1)).replace(hour=8, minute=offset_minutes, second=0, microsecond=0)
    return target.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")

def main():
    required = ["YOUTUBE_CLIENT_ID", "YOUTUBE_CLIENT_SECRET", "YOUTUBE_REFRESH_TOKEN"]
    missing = [key for key in required if not os.environ.get(key)]
    if missing:
        raise RuntimeError("Missing GitHub Actions secrets: " + ", ".join(missing))

    credentials = Credentials(
        token=None,
        refresh_token=os.environ["YOUTUBE_REFRESH_TOKEN"],
        token_uri="https://oauth2.googleapis.com/token",
        client_id=os.environ["YOUTUBE_CLIENT_ID"],
        client_secret=os.environ["YOUTUBE_CLIENT_SECRET"],
        scopes=SCOPES,
    )
    youtube = build("youtube", "v3", credentials=credentials, cache_discovery=False)

    for index, lang in enumerate(("es", "en")):
        video = OUT / f"datosdiarios-{lang}.mp4"
        metadata = json.loads((OUT / f"metadata-{lang}.json").read_text(encoding="utf-8"))
        if not video.exists():
            raise FileNotFoundError(video)
        body = {
            "snippet": {
                "title": metadata["title"][:100],
                "description": metadata["description"][:5000],
                "categoryId": "27",
                "tags": ["DatosDiarios", "curiosidades", "ciencia", "shorts"],
                "defaultLanguage": "es" if lang == "es" else "en",
            },
            "status": {
                "privacyStatus": "private",
                "publishAt": next_publish_time(index * 5),
                "selfDeclaredMadeForKids": False,
            },
        }
        request = youtube.videos().insert(
            part="snippet,status",
            body=body,
            media_body=MediaFileUpload(str(video), mimetype="video/mp4", resumable=True),
            notifySubscribers=False,
        )
        response = None
        while response is None:
            _, response = request.next_chunk()
        print(f"Uploaded scheduled {lang} video: {response.get('id')}")

if __name__ == "__main__":
    main()
