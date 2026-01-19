// src/components/Dashboard.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../App.css'; 

const Dashboard = () => {
    const navigate = useNavigate();
    // 1. State hooks for interactivity
    const [targetJob, setTargetJob] = useState("");
    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState("");
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // 2. Handle file selection
    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setFileName(selectedFile.name);
            setError(null);
        }
    };

    // Handle logout
    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userEmail');
        navigate('/login');
    };

    // 3. The logic to communicate with your FastAPI backend
    const handleAnalyze = async () => {
        if (!file || !targetJob.trim()) {
            setError("Please provide both a resume (PDF) and a target job role.");
            return;
        }
        
        // Check file extension (more reliable than MIME type)
        const fileName = file.name.toLowerCase();
        const isPdf = fileName.endsWith('.pdf') || file.type === 'application/pdf';
        const isTxt = fileName.endsWith('.txt') || file.type === 'text/plain';
        
        if (!isPdf && !isTxt) {
            setError("Invalid file type. Please upload a PDF or TXT file.");
            return;
        }

        // Check file size (10MB limit)
        const maxSize = 10 * 1024 * 1024; // 10MB in bytes
        if (file.size > maxSize) {
            setError("File size exceeds 10MB limit. Please upload a smaller file.");
            return;
        }
        
        setLoading(true);
        setAnalysis(null); // Clear previous results
        setError(null);

        const formData = new FormData();
        formData.append("file", file);

        try {
            // Updated to use your template literal string with targetJob
            const res = await axios.post(
                `http://localhost:8000/analyze-resume?target_job=${encodeURIComponent(targetJob)}`, 
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                    timeout: 120000, // 120 seconds timeout (AI analysis can take time)
                }
            );

            // Check if response contains an error
            if (res.data.error) {
                setError(res.data.error);
                setLoading(false);
                return;
            }

            setAnalysis(res.data);
        } catch (err) {
            console.error("Analysis Error:", err);
            if (err.response) {
                // Server responded with error status
                const errorMsg = err.response.data?.error || err.response.data?.detail || err.response.data?.message || 'Server error occurred';
                setError(`Server Error: ${errorMsg}`);
            } else if (err.request) {
                // Request was made but no response received
                setError("Cannot connect to backend server. Please ensure:\n1. Backend server is running on port 8000\n2. Run: cd backend && uvicorn main:app --reload --port 8000");
            } else if (err.code === 'ECONNREFUSED') {
                setError("Connection refused. Please start the backend server:\ncd backend && uvicorn main:app --reload --port 8000");
            } else if (err.message.includes('timeout')) {
                setError("Request timeout. The analysis is taking longer than expected. Please try again.");
            } else {
                setError(`Error: ${err.message || 'An unexpected error occurred'}`);
            }
        } finally {
            setLoading(false);
        }
    };

    const userEmail = localStorage.getItem('userEmail') || 'User';

    return (
        <div className="dashboard-container">
            <div className="dashboard-card">
                <div className="dashboard-header">
                    <div>
                        <h2>AI Career Insights Dashboard</h2>
                        <p className="welcome-text">Welcome, {userEmail}</p>
                    </div>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
                
                <p className="dashboard-description">
                    Upload your resume and specify your target job role. Our AI-powered analysis (IBM Granite model) 
                    will identify skill gaps, provide improvement suggestions, and help you prepare for decent work opportunities 
                    supporting Decent Work and Economic Growth.
                </p>
                
                <div className="input-group">
                    <label>Target Job Role *</label>
                    <input 
                        type="text" 
                        placeholder="e.g. Data Scientist, Dentist, Software Engineer" 
                        value={targetJob}
                        onChange={(e) => setTargetJob(e.target.value)}
                        className="text-input"
                        disabled={loading}
                    />
                    <small className="input-hint">Enter the job title you're targeting (e.g., type "Dentist" for demo)</small>
                </div>

                <div className="input-group">
                    <label>Upload Resume (PDF or TXT only) *</label>
                    <div className="file-upload-wrapper">
                        <input 
                            type="file" 
                            onChange={handleFileChange} 
                            accept=".pdf,.txt" 
                            className="file-input"
                            disabled={loading}
                            id="resume-upload"
                        />
                        {fileName && (
                            <div className="file-name-display">
                                <span className="file-icon">📄</span>
                                <span>{fileName}</span>
                            </div>
                        )}
                    </div>
                    <small className="input-hint">Maximum file size: 10MB. You can use `demo_resume_dentist.txt` for testing.</small>
                </div>

                {error && (
                    <div className="error-message animate-fade-in">
                        <span className="error-icon">⚠️</span>
                        {error}
                    </div>
                )}

                <button 
                    onClick={handleAnalyze} 
                    disabled={loading || !file || !targetJob.trim()} 
                    className={`analyze-btn ${loading ? 'loading' : ''}`}
                >
                    {loading ? (
                        <>
                            <span className="spinner"></span>
                            AI Analyzing with IBM Granite...
                        </>
                    ) : (
                        'Analyze Resume with AI'
                    )}
                </button>
            </div>

            {/* Displaying the Results */}
            {analysis && !error && (
                <div className="result-section animate-fade-in">
                    <div className="result-header">
                        <h3>🎯 AI Analysis Results for: {analysis.target_job}</h3>
                        <p className="result-subtitle">Powered by IBM Granite Model</p>
                    </div>
                    <div className="ai-response-box">
                        <div className="analysis-content">
                            <pre className="analysis-text">{analysis.analysis}</pre>
                        </div>
                    </div>
                    <button 
                        onClick={() => {
                            setAnalysis(null);
                            setFile(null);
                            setFileName("");
                            setTargetJob("");
                        }} 
                        className="reset-btn"
                    >
                        Analyze Another Resume
                    </button>
                </div>
            )}
        </div>
    );
};

export default Dashboard;