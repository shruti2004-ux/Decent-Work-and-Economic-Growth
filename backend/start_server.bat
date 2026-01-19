@echo off
echo ========================================
echo AI Career Insights Backend Server
echo ========================================
echo.
echo Checking for .env file...
if not exist .env (
    echo.
    echo WARNING: .env file not found!
    echo Please create a .env file with the following:
    echo   IBM_URL=your_watsonx_url
    echo   IBM_PROJECT_ID=your_project_id
    echo   IBM_API_KEY=your_api_key
    echo.
    pause
)

echo.
echo Installing dependencies (if needed)...
pip install -q fastapi uvicorn python-multipart pypdf python-dotenv langchain-ibm 2>nul

echo.
echo ========================================
echo Starting FastAPI server...
echo ========================================
echo Server URL: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo Health Check: http://localhost:8000/health
echo.
echo Press CTRL+C to stop the server
echo ========================================
echo.
python run_server.py
