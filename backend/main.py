import os
from io import BytesIO
from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader
from langchain_ibm import ChatWatsonx

# 1. Load environment variables
load_dotenv()

app = FastAPI(title="AI Career Insights API", version="1.0.0")

# 2. Enable CORS (Single block, correctly placed)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Initialize IBM Model (Updated to the newer Granite 4 model)
# Check if environment variables are set
ibm_url = os.getenv("IBM_URL")
ibm_project_id = os.getenv("IBM_PROJECT_ID")
ibm_api_key = os.getenv("IBM_API_KEY")

if not all([ibm_url, ibm_project_id, ibm_api_key]):
    print("WARNING: IBM Watsonx credentials not found in .env file!")
    print("   Please create a .env file in the backend directory with:")
    print("   IBM_URL=your_watsonx_url")
    print("   IBM_PROJECT_ID=your_project_id")
    print("   IBM_API_KEY=your_api_key")
    chat_model = None
else:
    try:
        chat_model = ChatWatsonx(
            model_id="ibm/granite-4-h-small",
            url=ibm_url,
            project_id=ibm_project_id,
            api_key=ibm_api_key
        )
        print("SUCCESS: IBM Granite model initialized successfully")
    except Exception as e:
        print(f"ERROR initializing IBM model: {str(e)}")
        chat_model = None

@app.get("/")
async def root():
    return {
        "message": "AI Career Insights API is running",
        "status": "healthy",
        "model_initialized": chat_model is not None
    }

@app.get("/health")
async def health_check():
    return {
        "status": "ok",
        "model_available": chat_model is not None
    }

@app.post("/analyze-resume")
async def analyze_resume(target_job: str, file: UploadFile = File(...)):
    # Check if model is initialized
    if chat_model is None:
        raise HTTPException(
            status_code=503,
            detail="IBM Watsonx model is not initialized. Please check your .env file and ensure IBM credentials are set correctly."
        )
    
    try:
        # Validate file type
        file_extension = file.filename.lower().split('.')[-1]
        if file_extension not in ['pdf', 'txt']:
            raise HTTPException(
                status_code=400,
                detail="Invalid file type. Please upload a PDF or TXT file."
            )

        # Check file size (10MB limit)
        content = await file.read()
        if len(content) > 10 * 1024 * 1024:  # 10MB
            raise HTTPException(
                status_code=400,
                detail="File size exceeds 10MB limit. Please upload a smaller file."
            )

        # Validate target job
        if not target_job or not target_job.strip():
            raise HTTPException(
                status_code=400,
                detail="Target job role is required."
            )

        # 4. Extract text from the uploaded file
        resume_text = ""
        if file_extension == 'pdf':
            pdf_buffer = BytesIO(content)
            reader = PdfReader(pdf_buffer)
            for page in reader.pages:
                text = page.extract_text()
                if text:
                    resume_text += text
        elif file_extension == 'txt':
            resume_text = content.decode('utf-8') # Decode bytes to string for TXT files

        if not resume_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in the uploaded resume. Please ensure the PDF contains text (not just images)."
            )

        # Model safety: Limit input size
        resume_text = resume_text[:4000]

        # 5. Agentic AI prompt (Career Advisor Role)
        prompt = f"""
        You are an AI career advisor supporting Decent Work and Economic Growth (UN Sustainable Development Goal).

        Resume Content:
        {resume_text}

        Target Job Role:
        {target_job}

        Analyze and provide:
        1. Top 3 missing skills for this role
        2. Skill improvement suggestions
        3. Job readiness score out of 100
        4. Two actionable career tips

        Respond in clear bullet points.
        """

        # 6. Invoke model and return content
        try:
            response = chat_model.invoke(prompt)
            
            if not response or not hasattr(response, 'content'):
                raise HTTPException(
                    status_code=500,
                    detail="Invalid response from AI model. Please try again."
                )

            return {
                "target_job": target_job,
                "analysis": response.content
            }
        except Exception as ai_error:
            raise HTTPException(
                status_code=500,
                detail=f"AI model error: {str(ai_error)}. Please check your IBM Watsonx credentials and API quota."
            )
        
    except HTTPException:
        # Re-raise HTTP exceptions as-is
        raise
    except Exception as e:
        # Handle unexpected errors
        print(f"Unexpected error in analyze_resume: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"An unexpected error occurred: {str(e)}"
        )