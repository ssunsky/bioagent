.PHONY: install-backend dev-backend test-backend ingest up down

install-backend:
	cd backend && python -m pip install -e ".[dev]"

dev-backend:
	cd backend && uvicorn app.main:app --reload --port 8000

test-backend:
	cd backend && pytest -q

ingest:
	cd backend && python -m app.rag.ingest ../data/corpus ../data/index

up:
	docker compose up --build

down:
	docker compose down
