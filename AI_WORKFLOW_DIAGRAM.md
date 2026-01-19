# AI Workflow Diagram
## Visual Representation for Presentation

---

## System Architecture Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE (React)                           │
│                                                                          │
│  ┌──────────────────────┐              ┌──────────────────────┐        │
│  │   Resume Upload      │              │  Target Job Input    │        │
│  │    (PDF File)        │              │   (Text Field)       │        │
│  │                      │              │                      │        │
│  │  [Choose File] 📄    │              │  [Enter Job Role]    │        │
│  └──────────┬───────────┘              └──────────┬───────────┘        │
│             │                                     │                      │
│             └──────────────┬──────────────────────┘                      │
│                            │                                             │
│                    [Analyze Resume Button]                                │
│                            │                                             │
└────────────────────────────┼─────────────────────────────────────────────┘
                             │
                             │ HTTP POST Request
                             │ Content-Type: multipart/form-data
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    FASTAPI BACKEND (Python)                              │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │          Endpoint: POST /analyze-resume                          │   │
│  │          Query Params: target_job="Data Scientist"               │   │
│  │          Form Data: file=resume.pdf                              │   │
│  └──────────────────────────────┬───────────────────────────────────┘   │
│                                 │                                        │
│                                 ▼                                        │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │          PDF Text Extraction (PyPDF Library)                     │   │
│  │                                                                   │   │
│  │  1. Read file bytes: file.read()                                 │   │
│  │  2. Create BytesIO buffer: BytesIO(content)                      │   │
│  │  3. Initialize PdfReader: PdfReader(pdf_buffer)                  │   │
│  │  4. Extract text from all pages:                                 │   │
│  │     for page in reader.pages:                                    │   │
│  │         text = page.extract_text()                               │   │
│  │         resume_text += text                                      │   │
│  │  5. Limit text size: resume_text[:4000]                          │   │
│  └──────────────────────────────┬───────────────────────────────────┘   │
│                                 │                                        │
│                                 ▼                                        │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │          Prompt Engineering (Agentic AI Setup)                   │   │
│  │                                                                   │   │
│  │  prompt = """                                                    │   │
│  │    You are an AI career advisor supporting                       │   │
│  │    Decent Work and Economic Growth (SDG 8).                      │   │
│  │                                                                   │   │
│  │    Resume Content:                                               │   │
│  │    {resume_text}                                                 │   │
│  │                                                                   │   │
│  │    Target Job Role:                                              │   │
│  │    {target_job}                                                  │   │
│  │                                                                   │   │
│  │    Analyze and provide:                                          │   │
│  │    1. Top 3 missing skills for this role                         │   │
│  │    2. Skill improvement suggestions                              │   │
│  │    3. Job readiness score out of 100                             │   │
│  │    4. Two actionable career tips                                 │   │
│  │                                                                   │   │
│  │    Respond in clear bullet points.                               │   │
│  │  """                                                             │   │
│  └──────────────────────────────┬───────────────────────────────────┘   │
└─────────────────────────────────┼────────────────────────────────────────┘
                                  │
                                  │ API Call to IBM Watsonx
                                  │ POST Request with Prompt
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      IBM WATSONX PLATFORM                                │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │         IBM Granite-4-H-Small Model                              │   │
│  │         (Large Language Model)                                   │   │
│  │                                                                   │   │
│  │  ┌────────────────────────────────────────────────────────────┐  │   │
│  │  │           AGENTIC AI REASONING PROCESS                     │  │   │
│  │  │                                                             │  │   │
│  │  │  1. INPUT PROCESSING:                                      │  │   │
│  │  │     ├─ Parse resume content                                │  │   │
│  │  │     ├─ Understand target job requirements                  │  │   │
│  │  │     └─ Context establishment                               │  │   │
│  │  │                                                             │  │   │
│  │  │  2. CONTENT ANALYSIS:                                      │  │   │
│  │  │     ├─ Extract skills from resume                          │  │   │
│  │  │     ├─ Identify experience levels                          │  │   │
│  │  │     ├─ Analyze educational background                      │  │   │
│  │  │     └─ Recognize achievements and projects                 │  │   │
│  │  │                                                             │  │   │
│  │  │  3. JOB REQUIREMENT ANALYSIS:                              │  │   │
│  │  │     ├─ Understand target role expectations                 │  │   │
│  │  │     ├─ Identify typical skills for this role               │  │   │
│  │  │     ├─ Recognize industry standards                        │  │   │
│  │  │     └─ Contextualize role requirements                     │  │   │
│  │  │                                                             │  │   │
│  │  │  4. SKILL GAP IDENTIFICATION:                              │  │   │
│  │  │     ├─ Compare resume skills vs job requirements           │  │   │
│  │  │     ├─ Identify missing critical skills                    │  │   │
│  │  │     ├─ Prioritize skill gaps by importance                │  │   │
│  │  │     └─ Highlight top 3 most critical gaps                 │  │   │
│  │  │                                                             │  │   │
│  │  │  5. QUANTITATIVE SCORING:                                  │  │   │
│  │  │     ├─ Evaluate overall job readiness                      │  │   │
│  │  │     ├─ Consider skill match percentage                     │  │   │
│  │  │     ├─ Factor in experience level                          │  │   │
│  │  │     ├─ Assess educational alignment                        │  │   │
│  │  │     └─ Generate score (0-100)                              │  │   │
│  │  │                                                             │  │   │
│  │  │  6. RECOMMENDATION GENERATION:                             │  │   │
│  │  │     ├─ Suggest specific skill improvements                 │  │   │
│  │  │     ├─ Provide learning resources recommendations          │  │   │
│  │  │     ├─ Offer actionable career tips                        │  │   │
│  │  │     └─ Structure output for clarity                        │  │   │
│  │  │                                                             │  │   │
│  │  │  7. OUTPUT FORMATTING:                                     │  │   │
│  │  │     ├─ Organize insights into bullet points                │  │   │
│  │  │     ├─ Ensure clear structure                              │  │   │
│  │  │     └─ Generate final response text                        │  │   │
│  │  └────────────────────────────────────────────────────────────┘  │   │
│  │                                                                   │   │
│  │  Configuration:                                                  │   │
│  │  • Model: ibm/granite-4-h-small                                 │   │
│  │  • Framework: LangChain (ChatWatsonx)                           │   │
│  │  • Authentication: API Key, Project ID, URL                     │   │
│  │  • Method: chat_model.invoke(prompt)                            │   │
│  └──────────────────────────────┬───────────────────────────────────┘   │
└─────────────────────────────────┼────────────────────────────────────────┘
                                  │
                                  │ AI-Generated Response
                                  │ (Structured Text Output)
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    RESPONSE PROCESSING (FastAPI)                         │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │          JSON Response Structure                                 │   │
│  │                                                                   │   │
│  │  {                                                               │   │
│  │    "target_job": "Data Scientist",                               │   │
│  │    "analysis": "                                                 │   │
│  │      • Top 3 Missing Skills:                                     │   │
│  │        1. Machine Learning frameworks (TensorFlow, PyTorch)      │   │
│  │        2. Cloud platforms (AWS, GCP, Azure)                      │   │
│  │        3. Data visualization tools (Tableau, Power BI)           │   │
│  │                                                                   │   │
│  │      • Skill Improvement Suggestions:                            │   │
│  │        - Complete online ML certification courses (Coursera,     │   │
│  │          edX)                                                    │   │
│  │        - Build 2-3 portfolio projects using TensorFlow           │   │
│  │        - Practice on Kaggle competitions                         │   │
│  │        - Get AWS Cloud Practitioner certification                │   │
│  │        - Learn Tableau through hands-on projects                 │   │
│  │                                                                   │   │
│  │      • Job Readiness Score: 72/100                               │   │
│  │        Your profile shows strong foundational skills in          │   │
│  │        Python and data analysis. Focus on ML frameworks          │   │
│  │        and cloud platforms to reach 85+ readiness.               │   │
│  │                                                                   │   │
│  │      • Actionable Career Tips:                                   │   │
│  │        1. Build a portfolio showcasing 2-3 ML projects           │   │
│  │           using TensorFlow or PyTorch. Include real-world        │   │
│  │           datasets and deploy models on cloud platforms.         │   │
│  │        2. Network actively in data science communities           │   │
│  │           (Kaggle, LinkedIn groups, local meetups) to gain      │   │
│  │           industry insights and potential job referrals.         │   │
│  │    "                                                             │   │
│  │  }                                                               │   │
│  └──────────────────────────────┬───────────────────────────────────┘   │
└─────────────────────────────────┼────────────────────────────────────────┘
                                  │
                                  │ HTTP 200 Response (JSON)
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    REACT DASHBOARD DISPLAY                               │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │          Result Section Component                                │   │
│  │                                                                   │   │
│  │  ┌────────────────────────────────────────────────────────────┐  │   │
│  │  │  🎯 AI Analysis Results for: Data Scientist                │  │   │
│  │  │  Powered by IBM Granite Model                              │  │   │
│  │  └────────────────────────────────────────────────────────────┘  │   │
│  │                                                                   │   │
│  │  ┌────────────────────────────────────────────────────────────┐  │   │
│  │  │                                                            │  │   │
│  │  │  [Formatted Analysis Output Displayed Here]                │  │   │
│  │  │  • Clean bullet points                                     │  │   │
│  │  │  • Structured sections                                     │  │   │
│  │  │  • Highlighted scores and recommendations                  │  │   │
│  │  │  • Professional typography                                 │  │   │
│  │  │                                                            │  │   │
│  │  └────────────────────────────────────────────────────────────┘  │   │
│  │                                                                   │   │
│  │  [Analyze Another Resume] Button                                 │   │
│  │                                                                   │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
                         USER RECEIVES PERSONALIZED
                           CAREER INSIGHTS & GUIDANCE
```

---

## Detailed Component Breakdown

### 1. Frontend (React)
- **Component:** Dashboard.js
- **Functionality:**
  - File upload handling (PDF validation)
  - Target job input
  - Loading states and error handling
  - Results display with formatting
- **API Integration:** Axios HTTP client

### 2. Backend (FastAPI)
- **Framework:** FastAPI with Python
- **Key Libraries:**
  - PyPDF for PDF text extraction
  - LangChain for LLM integration
  - ChatWatsonx for IBM model access
- **Endpoints:**
  - POST `/analyze-resume`
  - CORS middleware for cross-origin requests

### 3. AI Processing (IBM Watsonx)
- **Model:** IBM Granite-4-H-Small
- **Integration:** LangChain ChatWatsonx
- **Agentic Behavior:**
  - Autonomous reasoning
  - Contextual understanding
  - Personalized recommendations
  - Structured output generation

### 4. Data Flow
1. **User Input** → Resume PDF + Target Job
2. **Text Extraction** → PDF to text conversion
3. **Prompt Creation** → Structured prompt with context
4. **AI Analysis** → Agentic reasoning and evaluation
5. **Response Processing** → Structured JSON output
6. **UI Display** → Formatted results presentation

---

## Key Features of Agentic AI

### Autonomous Decision Making:
- The model independently evaluates resume content
- Makes decisions about skill relevance
- Prioritizes recommendations based on importance

### Contextual Understanding:
- Understands relationship between skills and job requirements
- Recognizes industry-specific terminology
- Adapts analysis to different job roles

### Personalized Recommendations:
- Tailors advice to individual resume content
- Considers user's background and experience level
- Provides role-specific guidance

### Structured Output:
- Generates organized, readable insights
- Maintains consistent formatting
- Ensures actionable recommendations

---

## Performance Metrics

### Processing Time:
- **PDF Extraction:** < 1 second
- **AI Analysis:** 30-60 seconds (depending on resume length)
- **Total Response Time:** 30-60 seconds

### Accuracy:
- **Skill Identification:** High accuracy with LLM contextual understanding
- **Score Calculation:** Based on comprehensive skill-job matching
- **Recommendations:** Personalized and actionable

### Scalability:
- **Concurrent Users:** Backend can handle multiple requests
- **AI Processing:** IBM Watsonx handles model inference
- **Response Format:** Optimized JSON for fast frontend rendering

---

## Error Handling

### Frontend:
- File validation (PDF format, size limits)
- Network error handling
- Loading state management
- User-friendly error messages

### Backend:
- PDF parsing errors
- API timeout handling
- Invalid input validation
- Structured error responses

### AI Model:
- Token limit handling (4000 character limit)
- Model availability fallbacks
- Response validation
- Graceful degradation

---

This workflow diagram demonstrates the complete end-to-end process from user input to AI-powered insights delivery, showcasing the agentic AI capabilities of the IBM Granite model in supporting SDG 8 objectives.
