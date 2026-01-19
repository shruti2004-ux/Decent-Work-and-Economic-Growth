import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import NavigationBar from './NavigationBar';
import Header from './Header';
import '../App.css';

const Home = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/login');
    };

    return (
        <div className="App">
            <NavigationBar />
            <Header onGetStarted={handleGetStarted} />
            
            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2>How We Support Decent Work and Economic Growth</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🎯</div>
                            <h3>AI-Powered Analysis</h3>
                            <p>Upload your resume and get personalized skill gap analysis using IBM Granite AI model</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📊</div>
                            <h3>Job Readiness Scoring</h3>
                            <p>Receive a quantitative job readiness score (0-100) with detailed breakdown and improvement suggestions</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🚀</div>
                            <h3>Skill Development</h3>
                            <p>Get actionable recommendations for skill development tailored to your target job role</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🌍</div>
                            <h3>Global Accessibility</h3>
                            <p>Access professional career guidance from anywhere, breaking down geographic and economic barriers</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Stats */}
            <section className="quick-stats-section">
                <div className="container">
                    <h2>Impact at a Glance</h2>
                    <div className="quick-stats-grid">
                        <div className="quick-stat-card">
                            <h3>10M+</h3>
                            <p>Job Seekers Assisted</p>
                        </div>
                        <div className="quick-stat-card">
                            <h3>85%</h3>
                            <p>Success Rate</p>
                        </div>
                        <div className="quick-stat-card">
                            <h3>50+</h3>
                            <p>Countries Reached</p>
                        </div>
                        <div className="quick-stat-card">
                            <h3>30-50%</h3>
                            <p>Job Readiness Improvement</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="home-cta-section">
                <div className="container">
                    <h2>Ready to Start Your Career Journey?</h2>
                    <p>Get personalized AI-powered career insights and bridge your skill gaps today</p>
                    <div className="cta-buttons">
                        <button onClick={handleGetStarted} className="cta-primary-btn">
                            Get Started Free
                        </button>
                        <Link to="/statistics" className="cta-secondary-btn">
                            View Statistics
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
