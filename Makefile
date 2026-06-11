.DEFAULT_GOAL := help
.PHONY: help install backend frontend seed dev up down build clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

install: ## Install backend (venv) + frontend dependencies
	cd backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
	cd frontend && npm install

seed: ## Seed the database with demo data (admin + demo accounts)
	cd backend && .venv/bin/python -m app.db.seed

backend: ## Run the FastAPI backend on :8000
	cd backend && .venv/bin/uvicorn app.main:app --reload --port 8000

frontend: ## Run the Next.js frontend on :3000
	cd frontend && npm run dev

up: ## Start the full stack with Docker Compose (postgres, redis, api, web)
	docker compose up --build

down: ## Stop and remove Docker Compose containers
	docker compose down

build: ## Production build of the frontend
	cd frontend && npm run build

clean: ## Remove build artifacts, caches, and the dev SQLite DB
	rm -rf frontend/.next backend/ai_mentor.db
	find backend -type d -name __pycache__ -prune -exec rm -rf {} +
