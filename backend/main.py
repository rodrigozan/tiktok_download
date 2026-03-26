import asyncio
import os
from pathlib import Path
from typing import List, Optional
from contextlib import asynccontextmanager

from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

import models
import schemas
from database import engine, get_db
from downloader import download_video, get_video_info, DOWNLOADS_DIR

models.Base.metadata.create_all(bind=engine)


@asynccontextmanager
async def lifespan(app: FastAPI):
    DOWNLOADS_DIR.mkdir(exist_ok=True)
    yield


app = FastAPI(
    title="TikTok Downloader API",
    description="API para baixar vídeos e posts do TikTok",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def process_download(download_id: int, url: str, fmt: str, db: Session):
    download = db.query(models.Download).filter(models.Download.id == download_id).first()
    if not download:
        return

    try:
        download.status = "downloading"
        db.commit()

        result = download_video(url, download_id, fmt)

        download.title = result.get("title")
        download.author = result.get("author")
        download.description = result.get("description")
        download.thumbnail = result.get("thumbnail")
        download.duration = result.get("duration")
        download.file_path = result.get("file_path")
        download.file_size = result.get("file_size")
        download.status = "completed"
        db.commit()

    except Exception as e:
        download.status = "failed"
        download.error_message = str(e)
        db.commit()


@app.get("/")
def root():
    return {"message": "TikTok Downloader API", "version": "1.0.0"}


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/downloads", response_model=schemas.DownloadResponse)
def create_download(
    data: schemas.DownloadCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    download = models.Download(
        url=data.url,
        format=data.format,
        status="pending",
    )
    db.add(download)
    db.commit()
    db.refresh(download)

    background_tasks.add_task(process_download, download.id, data.url, data.format, db)

    return download


@app.get("/api/downloads", response_model=List[schemas.DownloadResponse])
def list_downloads(
    skip: int = 0,
    limit: int = 50,
    status: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(models.Download)
    if status:
        query = query.filter(models.Download.status == status)
    return query.order_by(models.Download.created_at.desc()).offset(skip).limit(limit).all()


@app.get("/api/downloads/{download_id}", response_model=schemas.DownloadResponse)
def get_download(download_id: int, db: Session = Depends(get_db)):
    download = db.query(models.Download).filter(models.Download.id == download_id).first()
    if not download:
        raise HTTPException(status_code=404, detail="Download não encontrado")
    return download


@app.delete("/api/downloads/{download_id}")
def delete_download(download_id: int, db: Session = Depends(get_db)):
    download = db.query(models.Download).filter(models.Download.id == download_id).first()
    if not download:
        raise HTTPException(status_code=404, detail="Download não encontrado")

    if download.file_path and Path(download.file_path).exists():
        Path(download.file_path).unlink()

    db.delete(download)
    db.commit()
    return {"message": "Download removido com sucesso"}


@app.get("/api/downloads/{download_id}/file")
def serve_file(download_id: int, db: Session = Depends(get_db)):
    download = db.query(models.Download).filter(models.Download.id == download_id).first()
    if not download:
        raise HTTPException(status_code=404, detail="Download não encontrado")
    if download.status != "completed" or not download.file_path:
        raise HTTPException(status_code=400, detail="Arquivo não disponível")

    file_path = Path(download.file_path)
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Arquivo não encontrado no servidor")

    return FileResponse(
        path=str(file_path),
        filename=file_path.name,
        media_type="video/mp4" if download.format == "mp4" else "audio/mpeg",
    )


@app.post("/api/info")
def fetch_video_info(data: schemas.DownloadCreate):
    try:
        info = get_video_info(data.url)
        return {**info, "url": data.url}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Erro ao buscar informações: {str(e)}")
