import yt_dlp
import os
from pathlib import Path
from typing import Optional, Callable

DOWNLOADS_DIR = Path(__file__).parent / "downloads"
DOWNLOADS_DIR.mkdir(exist_ok=True)


def get_video_info(url: str) -> dict:
    ydl_opts = {
        "quiet": True,
        "no_warnings": True,
        "extract_flat": False,
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=False)
        return {
            "title": info.get("title"),
            "author": info.get("uploader") or info.get("creator"),
            "description": info.get("description"),
            "thumbnail": info.get("thumbnail"),
            "duration": info.get("duration"),
        }


def download_video(
    url: str,
    download_id: int,
    fmt: str = "mp4",
    progress_callback: Optional[Callable] = None,
) -> dict:
    output_template = str(DOWNLOADS_DIR / f"{download_id}_%(title)s.%(ext)s")

    def progress_hook(d):
        if progress_callback and d["status"] == "downloading":
            progress_callback(d)

    ydl_opts = {
        "outtmpl": output_template,
        "quiet": True,
        "no_warnings": True,
        "progress_hooks": [progress_hook],
    }

    if fmt == "mp3":
        ydl_opts.update(
            {
                "format": "bestaudio/best",
                "postprocessors": [
                    {
                        "key": "FFmpegExtractAudio",
                        "preferredcodec": "mp3",
                        "preferredquality": "192",
                    }
                ],
            }
        )
    else:
        ydl_opts["format"] = "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best"

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=True)
        filename = ydl.prepare_filename(info)

        if fmt == "mp3":
            filename = Path(filename).with_suffix(".mp3")
        else:
            filename = Path(filename)

        # Find the actual downloaded file
        for f in DOWNLOADS_DIR.iterdir():
            if f.name.startswith(f"{download_id}_"):
                filename = f
                break

        file_size = filename.stat().st_size if filename.exists() else None

        return {
            "title": info.get("title"),
            "author": info.get("uploader") or info.get("creator"),
            "description": info.get("description"),
            "thumbnail": info.get("thumbnail"),
            "duration": info.get("duration"),
            "file_path": str(filename),
            "file_size": file_size,
        }
