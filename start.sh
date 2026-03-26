#!/usr/bin/env bash
set -e

echo "=== TikTok Downloader ==="

# Backend
if [ ! -d "backend/venv" ]; then
  echo "[backend] Criando ambiente virtual..."
  python3 -m venv backend/venv
fi

echo "[backend] Instalando dependências..."
backend/venv/bin/pip install -q -r backend/requirements.txt

echo "[backend] Iniciando API (porta 8000)..."
cd backend && ../backend/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000 --reload &
BACKEND_PID=$!
cd ..

# Frontend
echo "[frontend] Instalando dependências..."
cd frontend && npm install --silent

echo "[frontend] Iniciando Vite (porta 5173)..."
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "✓ Backend:  http://localhost:8000"
echo "✓ Frontend: http://localhost:5173"
echo "✓ API Docs: http://localhost:8000/docs"
echo ""
echo "Pressione Ctrl+C para parar"

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
