# SparePartsPro - E-Commerce Platform

A production-ready full-stack application for selling home appliance spare parts.

## Tech Stack
- **Frontend**: React.js 18 + Vite (Vanilla CSS Premium Design)
- **Backend**: FastAPI (Python 3.11)
- **Database**: PostgreSQL
- **Containerization**: Docker + Docker Compose

## Features
- **Authentication**: JWT-based Auth (Customer & Admin roles)
- **Catalog**: Browse parts by category, search by SKU/Name.
- **Admin Portal**: Manage inventory (CRUD for parts).
- **Cart**: Persistent shopping cart.
- **Compatibility**: Check parts against appliance models.

## Setup Instructions

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local frontend dev)
- Python 3.11+ (for local backend dev)

### Quick Start (Docker)
1. Navigate to the project root:
   ```bash
   cd spare-parts-platform
   ```
2. Build and run ALL services:
   ```bash
   docker compose up --build
   ```
3. Access the application:
   - **Frontend (Store)**: http://localhost (Runs on port 80)
   - Backend API: http://localhost:8000/docs
   - Database: localhost:5432

### Easy Start (Windows)
Since you are on Windows, simply run these two files (double-click):

1. **`run_backend.bat`**: Sets up Python, installs dependencies, and starts the API.
2. **`run_frontend.bat`**: Installs Node modules and starts the website.

Access the store at: http://localhost:5173

### Manual Setup (Command Line)
If you prefer running commands manually:

**1. Backend**
```cmd
cd backend
python -m venv venv
venv\Scripts\activate
pip install --upgrade pip wheel
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload
```

**2. Frontend**
```cmd
cd frontend
npm install
npm run dev
```

## API Documentation

#### Backend
1. Navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Create virtual environment & install deps:
   ```bash
   python -m venv venv
   source venv/bin/activate  # or .\venv\Scripts\activate on Windows
   pip install -r requirements.txt
   ```
3. Set up .env:
   Copy `.env.example` to `.env` (or use default settings in `app/core/config.py`).
4. Run migrations:
   (Ensure DB is running locally or updated in config)
   ```bash
   alembic upgrade head
   ```
5. Run server:
   ```bash
   uvicorn app.main:app --reload
   ```

#### Frontend
1. Navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173

## API Documentation
Once running, full OpenAPI docs are available at `http://localhost:8000/docs`.

### Sample API Requests

**Login (Get Token)**
`POST /api/v1/login/access-token`
```json
{
  "username": "user@example.com",
  "password": "password"
}
```

**Get Parts**
`GET /api/v1/products/parts`

**Create Part (Admin)**
`POST /api/v1/products/parts`
Header: `Authorization: Bearer <token>`
```json
{
  "name": "LG Washing Machine Motor",
  "sku": "LG-WM-MOT-001",
  "price": 4500.00,
  "stock_quantity": 10,
  "compatible_model_ids": [1, 2]
}
```

## Project Structure
- `backend/app`: FastAPI application source
- `backend/alembic`: Database migrations
- `frontend/src`: React application source
- `docker-compose.yml`: Deployment configuration
