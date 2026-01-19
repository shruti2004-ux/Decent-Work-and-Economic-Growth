import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Statistics from './components/Statistics';
import JobResources from './components/JobResources';
import About from './components/About';
import NavigationBar from './components/NavigationBar';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
        <div className="App">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/statistics" element={<><NavigationBar /><Statistics /></>} />
                    <Route path="/job-resources" element={<><NavigationBar /><JobResources /></>} />
                    <Route path="/about" element={<><NavigationBar /><About /></>} />
                    <Route 
                        path="/dashboard" 
                        element={
                            <ProtectedRoute>
            <NavigationBar />
                                <Dashboard />
                            </ProtectedRoute>
                        } 
                    />
                </Routes>
        </div>
        </Router>
    );
}

export default App;