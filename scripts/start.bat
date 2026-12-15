@echo off
setlocal
cd /d "%~dp0.."

echo [生信Agent] checking dependencies...
python -c "import fastapi, pydantic_settings, httpx, multipart" >nul 2>&1
if errorlevel 1 (
  echo [生信Agent] installing minimal dependencies...
  python -m pip install fastapi "uvicorn[standard]" pydantic-settings httpx python-multipart jieba rank-bm25 python-docx pypdf
)

if not exist "data\index\chunks.jsonl" (
  echo [生信Agent] building index...
  python scripts\ingest.py
)

echo [生信Agent] starting at http://127.0.0.1:8000
cd backend
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
