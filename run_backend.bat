@echo off
cd backend

IF NOT EXIST venv (
    echo Creating virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing dependencies...
python -m pip install --upgrade pip setuptools wheel
pip install --prefer-binary -r requirements.txt

echo Running Migrations...
alembic upgrade head

echo Starting Backend Server...
uvicorn app.main:app --reload
pause
