import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const LoginPage = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple authentication - in production, use proper authentication
        if (isSignUp && password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        // Store authentication state (in production, use proper auth tokens)
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', email);
        
        // Redirect to dashboard
        navigate('/dashboard');
    };

    return (
        <div className="login-container">
            <div className="login-wrapper">
                {/* Left Side - Sign In Form (White Background) */}
                <div className="login-left">
                    <div className="login-form-container">
                        <h2 className="login-title">{isSignUp ? 'Sign Up' : 'Sign In'}</h2>
                        <p className="login-subtitle">
                            {isSignUp 
                                ? 'Create your account to access AI-powered career insights.' 
                                : 'Welcome back! Please enter your details.'}
                        </p>
                        
                        <form onSubmit={handleSubmit} className="login-form">
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    className="form-input"
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password"
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    className="form-input"
                                />
                            </div>
                            
                            {isSignUp && (
                                <div className="form-group">
                                    <label htmlFor="confirmPassword">Confirm Password</label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm your password"
                                        required
                                        className="form-input"
                                    />
                                </div>
                            )}
                            
                            <button type="submit" className="btn-primary">
                                {isSignUp ? 'Create Account' : 'Sign In'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right Side - Sign Up Header (Gradient Background) */}
                <div className="login-right">
                    <div className="login-right-content">
                        <h2 className="signup-title">{isSignUp ? 'Already a Member?' : 'Sign Up'}</h2>
                        <p className="signup-subtitle">
                            {isSignUp
                                ? 'Welcome back! Sign in to continue your career journey with personalized AI insights.'
                                : 'New to our platform? Create an account to get started with AI-powered career insights.'}
                        </p>
                        <button 
                            type="button"
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                setEmail('');
                                setPassword('');
                                setConfirmPassword('');
                            }}
                            className="btn-secondary"
                        >
                            {isSignUp ? 'Login' : 'Create Account'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
