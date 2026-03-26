# TikTok Downloader

Aplicação full-stack para baixar vídeos e posts do TikTok.

## Stack

- **Backend**: Python + FastAPI + SQLite + yt-dlp
- **Frontend**: React + Vite
- **Database**: SQLite (via SQLAlchemy)

## Funcionalidades

- Download de vídeos TikTok em **MP4** ou **MP3**
- Visualização de thumbnail, título, autor e duração
- Histórico de downloads com status em tempo real
- Filtros por status (baixando, concluído, falhou)
- Interface escura e responsiva

## Como rodar (desenvolvimento)

### Pré-requisitos

- Python 3.10+
- Node.js 18+
- ffmpeg instalado no sistema

### Script automático

```bash
chmod +x start.sh
./start.sh
```

### Manual

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Acesso

| Serviço   | URL                          |
|-----------|------------------------------|
| Frontend  | http://localhost:5173        |
| API       | http://localhost:8000        |
| Docs      | http://localhost:8000/docs   |

## Docker

```bash
docker-compose up --build
```

## API Endpoints

| Método | Rota                         | Descrição                        |
|--------|------------------------------|----------------------------------|
| POST   | `/api/downloads`             | Inicia um novo download          |
| GET    | `/api/downloads`             | Lista todos os downloads         |
| GET    | `/api/downloads/{id}`        | Detalhes de um download          |
| DELETE | `/api/downloads/{id}`        | Remove um download               |
| GET    | `/api/downloads/{id}/file`   | Baixa o arquivo do servidor      |
| POST   | `/api/info`                  | Busca informações sem baixar     |

## Estrutura do projeto

```
tiktok_download/
├── backend/
│   ├── main.py          # FastAPI app e endpoints
│   ├── models.py        # Modelos SQLAlchemy
│   ├── schemas.py       # Schemas Pydantic
│   ├── database.py      # Configuração SQLite
│   ├── downloader.py    # Lógica yt-dlp
│   ├── downloads/       # Arquivos baixados
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   ├── hooks/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
└── start.sh
```
