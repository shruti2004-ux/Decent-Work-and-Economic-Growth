import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';

const NavigationBar = () => {
    const location = useLocation();
    
    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <h3>Decent Work & Economic Growth</h3>
                </Link>
                <ul className="nav-menu">
                    <li className="nav-item">
                        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/statistics" className={`nav-link ${isActive('/statistics')}`}>Statistics</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/job-resources" className={`nav-link ${isActive('/job-resources')}`}>Job Resources</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/about" className={`nav-link ${isActive('/about')}`}>About</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default NavigationBar;