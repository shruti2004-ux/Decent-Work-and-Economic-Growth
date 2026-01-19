#!/bin/bash

echo "Starting AI Career Insights Backend Server..."
echo ""

# Check for .env file
if [ ! -f .env ]; then
    echo "WARNING: .env file not found!"
    echo "Please create a .env file with the following:"
    echo "  IBM_URL=your_watsonx_url"
    echo "  IBM_PROJECT_ID=your_project_id"
    echo "  IBM_API_KEY=your_api_key"
    echo ""
    exit 1
fi

echo "Installing dependencies..."
pip install -r requirements.txt

echo ""
echo "Starting FastAPI server on http://localhost:8000"
echo "API Documentation available at http://localhost:8000/docs"
echo ""

uvicorn main:app --reload --port 8000
