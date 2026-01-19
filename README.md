# AI-Powered Career Insights Platform
## Supporting SDG 8: Decent Work and Economic Growth

A modern web application that leverages **IBM Granite AI models** to provide personalized career guidance by analyzing resumes and identifying skill gaps for target job roles.

---

## 🌟 Features

- **High-Fidelity UI/UX Design:** Modern, minimalist split-screen login with glassmorphism effects
- **AI-Powered Analysis:** IBM Granite-4-H-Small model for intelligent resume analysis
- **Personalized Insights:** 
  - Top 3 missing skills identification
  - Skill improvement suggestions
  - Job readiness scoring (0-100)
  - Actionable career tips
- **Responsive Design:** Works seamlessly on desktop, tablet, and mobile devices
- **Secure Authentication:** Protected routes with local authentication
- **PDF Resume Processing:** Automatic text extraction from PDF files

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **IBM Watsonx API** credentials (API key, URL, Project ID)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd "Decent Work and Economic Growth"
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Create `.env` file in backend directory:**
   ```env
   IBM_URL=your_watsonx_url
   IBM_PROJECT_ID=your_project_id
   IBM_API_KEY=your_api_key
   ```

4. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server:**
   
   **Option A: Using the startup script (Recommended):**
   ```bash
   cd backend
   python run_server.py
   ```
   
   **Option B: Using the batch file (Windows):**
   ```bash
   cd backend
   start_server.bat
   ```
   
   **Option C: Manual start:**
   ```bash
   cd backend
   uvicorn main:app --reload --port 8000
   ```
   
   **Verify backend is running:**
   - Visit http://localhost:8000/health
   - Should see: `{"status":"ok","model_available":true}`

2. **Start the Frontend Development Server (in a NEW terminal):**
   ```bash
   cd frontend
   npm start
   ```

3. **Access the Application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs
   - Health Check: http://localhost:8000/health

---

## 📁 Project Structure

```
Decent Work and Economic Growth/
│
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   └── .env                    # Environment variables (create this)
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.js         # Home page component
│   │   │   ├── LoginPage.js    # Login/Sign-up page
│   │   │   ├── Dashboard.js    # Main dashboard with resume upload
│   │   │   ├── Header.js       # Hero section with Get Started button
│   │   │   └── NavigationBar.js # Navigation bar component
│   │   ├── App.js              # Main app with routing
│   │   ├── App.css             # Global styles
│   │   └── index.js            # React entry point
│   ├── package.json
│   └── README.md
│
├── PROJECT_DOCUMENTATION.md    # Comprehensive project documentation
├── PRESENTATION_OUTLINE.md     # Presentation structure and content
└── README.md                   # This file
```

---

## 🎯 Usage Guide

### For Users:

1. **Home Page:**
   - Click "Get Started" button to navigate to login page

2. **Login/Sign-up:**
   - **Sign In:** Enter email and password (new users will be created automatically)
   - **Sign Up:** Click "Create Account" button on the right side
   - Both forms lead to the dashboard upon submission

3. **Dashboard:**
   - Enter your **target job role** (e.g., "Data Scientist", "Dentist", "Software Engineer")
   - Upload your **resume (PDF or TXT format)**. You can use the provided `demo_resume_dentist.txt` directly.
   - Click **"Analyze Resume with AI"** button
   - Wait for AI analysis (processing may take 30-60 seconds)
   - View personalized insights and recommendations

### For Developers:

#### Backend API Endpoint:

**POST** `/analyze-resume`

**Parameters:**
- `target_job` (query parameter): The target job role (e.g., "Data Scientist")
- `file` (form data): PDF or TXT resume file

**Response:**
```json
{
  "target_job": "Data Scientist",
  "analysis": "• Top 3 Missing Skills:\n  1. Machine Learning frameworks\n  ...\n• Job Readiness Score: 72/100\n..."
}
```

#### Frontend Components:

- **Home:** Landing page with navigation and hero section
- **LoginPage:** Split-screen authentication page
- **Dashboard:** Main interface for resume upload and analysis
- **ProtectedRoute:** Route guard for authenticated pages

---

## 🛠️ Technology Stack

### Frontend:
- **React.js** (v19.2.3)
- **React Router DOM** - Navigation
- **Axios** - HTTP client
- **CSS3** - Modern styling with glassmorphism

### Backend:
- **FastAPI** - High-performance Python web framework
- **PyPDF** - PDF text extraction
- **Python-dotenv** - Environment management

### AI/ML:
- **IBM Watsonx** - AI platform
- **IBM Granite-4-H-Small** - Large Language Model
- **LangChain** - LLM framework integration (ChatWatsonx)

---

## 📊 AI Workflow

```
User Uploads PDF Resume
    ↓
Text Extraction (PyPDF)
    ↓
User Specifies Target Job
    ↓
FastAPI Backend Processing
    ↓
IBM Granite Model Analysis
    ├─ Resume Content Analysis
    ├─ Skill Gap Identification
    ├─ Job Readiness Scoring
    └─ Recommendation Generation
    ↓
Structured Output Display
    ↓
User Receives Insights
```

For detailed workflow diagram, see `PRESENTATION_OUTLINE.md`.

---

## 📝 Key Documentation

- **PROJECT_DOCUMENTATION.md:** Comprehensive project documentation including:
  - Problem Statement
  - SDG 8 Alignment
  - AI Solution Description
  - Target Audience
  - Tools and Technologies
  - Expected Outcomes and Impact
  - Ethical Considerations

- **PRESENTATION_OUTLINE.md:** Complete presentation structure with:
  - Slide-by-slide content
  - AI workflow diagram
  - Visual recommendations
  - Delivery notes

---

## 🎨 Design Features

### Login/Sign-up Page:
- **Split-screen design:** White form on left, gradient background on right
- **Glassmorphism effects:** Frosted glass aesthetic on gradient side
- **Gradient:** Deep Blue (#1a1f3a) to Teal (#00d4aa)
- **Typography:** Inter/SF Pro fonts
- **Responsive:** Mobile-first design approach

### Dashboard:
- **Clean interface:** Modern card-based layout
- **File upload:** Drag-and-drop ready (future enhancement)
- **Results display:** Formatted AI analysis output
- **Loading states:** Visual feedback during processing

---

## 🌍 SDG 8 Alignment

This project directly supports **SDG 8: Decent Work and Economic Growth** by:

- **Target 8.5:** Enhancing full employment opportunities through skill alignment
- **Target 8.6:** Reducing youth unemployment through career guidance
- **Target 8.3:** Promoting development-oriented policies for skill growth

**Impact:**
- Personalized skill gap identification
- Democratized access to career guidance
- Improved job readiness and employability
- Contribution to reducing global unemployment

For detailed SDG alignment, see `PROJECT_DOCUMENTATION.md`.

---

## 🔒 Security & Privacy

- **Resume Data:** Processed temporarily, not stored permanently
- **Authentication:** Local storage-based (upgrade to JWT in production)
- **API Keys:** Stored securely in environment variables
- **CORS:** Configured for development (restrict in production)

---

## 🚧 Future Enhancements

### Planned Features:
- [ ] User authentication system with JWT tokens
- [ ] Database integration for user profiles and history
- [ ] Multi-format resume support (DOCX, TXT)
- [ ] Real-time processing updates via WebSockets
- [ ] Mobile applications (iOS/Android)
- [ ] Integration with job boards
- [ ] Interview preparation tools
- [ ] Multi-language support

### AI Enhancements:
- [ ] Industry-specific trend analysis
- [ ] Personalized learning path recommendations
- [ ] Job matching with skill-based filtering
- [ ] Salary insights based on skill profiles

---

## 📈 Expected Outcomes

### Individual Impact:
- 30-50% improvement in job readiness scores
- Specific, actionable skill gap identification
- 2-3x higher interview success rate

### Systemic Impact:
- Contribution to reduced unemployment rates
- Enhanced workforce quality
- Democratized career guidance globally

### Target Metrics:
- **Year 1:** 10,000+ users
- **Year 2-3:** 100,000+ users globally
- **Year 5:** 1,000,000+ users with measurable SDG 8 impact

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is developed for educational and SDG 8 impact purposes.

---

## 👥 Team

**Decent Work and Economic Growth Initiative**

---

## 📞 Support

For questions, issues, or contributions:
- **GitHub Issues:** [Repository Issues Page]
- **Documentation:** See `PROJECT_DOCUMENTATION.md`
- **Presentation:** See `PRESENTATION_OUTLINE.md`

---

## 🙏 Acknowledgments

- IBM Watsonx for providing Granite AI models
- SDG 8 initiative for sustainable development goals
- Open-source community for excellent tools and frameworks

---

**Last Updated:** December 2024  
**Version:** 1.0.0
