// src/components/Header.js
import React from 'react';
import '../App.css'; // Ensure to import App.css

const Header = ({ onGetStarted }) => {
    return (
        <header className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">Decent Work and Economic Growth</h1>
                <p className="hero-subtitle">Promoting full and productive employment and decent work for all</p>
                <button className="get-started-btn" onClick={onGetStarted}>Get Started</button>
                <div className="hero-marquee">
                    <div className="marquee-text">
                        Welcome to the Decent Work and Economic Growth App!
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;