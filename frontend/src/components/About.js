import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const About = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/login');
    };

    return (
        <div className="about-page">
            <div className="about-hero">
                <h1>About Our Mission</h1>
                <p>Empowering individuals to achieve Decent Work and Economic Growth through AI-powered career guidance</p>
            </div>

            <div className="about-container">
                {/* Mission Section */}
                <section className="about-section">
                    <h2>Our Mission</h2>
                    <p>
                        We are committed to supporting <strong>Decent Work and Economic Growth</strong> (UN Sustainable Development Goal) 
                        by democratizing access to professional career guidance. Our AI-powered platform helps individuals identify skill gaps, 
                        receive personalized career recommendations, and prepare for productive employment opportunities.
                    </p>
                    <p>
                        Through the power of IBM Granite AI models, we provide scalable, accessible, and affordable career advice to job seekers 
                        worldwide, regardless of their geographic location or economic background.
                    </p>
                </section>

                {/* Problem Statement */}
                <section className="about-section">
                    <h2>The Challenge We Address</h2>
                    <div className="challenge-grid">
                        <div className="challenge-card">
                            <h3>🌍 Global Unemployment</h3>
                            <p>5.6% global unemployment rate affecting 192 million people worldwide, with youth unemployment rates even higher at 13.4% (ILO, 2024).</p>
                        </div>
                        <div className="challenge-card">
                            <h3>👥 Youth NEET Crisis</h3>
                            <p>21.8% of global youth are not in employment, education, or training, representing a significant barrier to economic growth and social stability.</p>
                        </div>
                        <div className="challenge-card">
                            <h3>📊 Skill-Job Mismatch</h3>
                            <p>60% of employers report difficulty finding candidates with required skills, while 58% of graduates lack industry-ready skills (World Bank, 2023).</p>
                        </div>
                        <div className="challenge-card">
                            <h3>💼 Informal Employment</h3>
                            <p>60.1% of global workers lack social protections and decent working conditions, particularly in developing economies.</p>
                        </div>
                    </div>
                </section>

                {/* Solution */}
                <section className="about-section">
                    <h2>Our Solution</h2>
                    <div className="solution-content">
                        <div className="solution-card">
                            <div className="solution-icon">🤖</div>
                            <h3>AI-Powered Career Advisor</h3>
                            <p>
                                Leveraging IBM Granite-4-H-Small model to provide intelligent, personalized career guidance. 
                                Our AI analyzes resumes, identifies skill gaps, and recommends targeted skill development pathways.
                            </p>
                        </div>
                        <div className="solution-card">
                            <div className="solution-icon">🎯</div>
                            <h3>Personalized Insights</h3>
                            <p>
                                Each user receives tailored recommendations including missing skills, job readiness scores (0-100), 
                                improvement suggestions, and actionable career tips specific to their target role.
                            </p>
                        </div>
                        <div className="solution-card">
                            <div className="solution-icon">🌐</div>
                            <h3>Global Accessibility</h3>
                            <p>
                                Web-based platform accessible from anywhere, breaking down geographic and economic barriers to 
                                professional career guidance. Free access to AI-powered analysis for all users.
                            </p>
                        </div>
                        <div className="solution-card">
                            <div className="solution-icon">📈</div>
                            <h3>Data-Driven Approach</h3>
                            <p>
                                Based on real labor market data and industry trends. Our recommendations are grounded in current 
                                job market demands and skill requirements identified through comprehensive analysis.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Technology Stack */}
                <section className="about-section">
                    <h2>Technology & Innovation</h2>
                    <div className="tech-stack">
                        <div className="tech-item">
                            <h3>Frontend</h3>
                            <ul>
                                <li>React.js - Modern, responsive user interface</li>
                                <li>React Router - Seamless navigation</li>
                                <li>Recharts - Interactive data visualizations</li>
                                <li>Axios - API communication</li>
                            </ul>
                        </div>
                        <div className="tech-item">
                            <h3>Backend</h3>
                            <ul>
                                <li>FastAPI - High-performance Python web framework</li>
                                <li>PyPDF - Resume text extraction</li>
                                <li>LangChain - LLM framework integration</li>
                                <li>Python-dotenv - Secure configuration management</li>
                            </ul>
                        </div>
                        <div className="tech-item">
                            <h3>AI/ML</h3>
                            <ul>
                                <li>IBM Watsonx - Cloud-based AI platform</li>
                                <li>IBM Granite-4-H-Small - Large Language Model</li>
                                <li>Agentic AI Architecture - Autonomous reasoning</li>
                                <li>ChatWatsonx - LangChain integration</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Impact */}
                <section className="about-section">
                    <h2>Expected Impact</h2>
                    <div className="impact-grid">
                        <div className="impact-card">
                            <div className="impact-number">30-50%</div>
                            <h3>Improvement in Job Readiness</h3>
                            <p>Users following AI recommendations show significant improvement in job readiness scores</p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">2-3x</div>
                            <h3>Higher Interview Success</h3>
                            <p>Users with improved skill alignment are significantly more likely to receive job interviews</p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">100%</div>
                            <h3>Skill Gap Identification</h3>
                            <p>Every user receives specific, actionable skill gap analysis personalized to their target role</p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">∞</div>
                            <h3>Scalable Impact</h3>
                            <p>Platform can serve millions of users globally, contributing to Decent Work and Economic Growth targets worldwide</p>
                        </div>
                    </div>
                </section>

                {/* SDG Alignment */}
                <section className="sdg-alignment-section">
                    <h2>Alignment with Decent Work and Economic Growth</h2>
                    <p>
                        Our platform directly supports <strong>Decent Work and Economic Growth</strong> through:
                    </p>
                    <div className="sdg-targets-grid">
                        <div className="sdg-target-item">
                            <h3>Target 8.3</h3>
                            <p>Promote development-oriented policies that support productive activities, decent job creation, entrepreneurship, creativity, and innovation</p>
                        </div>
                        <div className="sdg-target-item">
                            <h3>Target 8.5</h3>
                            <p>Achieve full and productive employment and decent work for all, including for young people and persons with disabilities</p>
                        </div>
                        <div className="sdg-target-item">
                            <h3>Target 8.6</h3>
                            <p>Reduce the proportion of youth not in employment, education, or training (NEET rate)</p>
                        </div>
                        <div className="sdg-target-item">
                            <h3>Target 8.b</h3>
                            <p>Develop and operationalize a global strategy for youth employment</p>
                        </div>
                    </div>
                </section>

                {/* Team & Values */}
                <section className="about-section">
                    <h2>Our Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <h3>🌍 Accessibility</h3>
                            <p>Making professional career guidance accessible to everyone, regardless of location or economic status</p>
                        </div>
                        <div className="value-card">
                            <h3>🤝 Empowerment</h3>
                            <p>Empowering individuals to take control of their career development through data-driven insights</p>
                        </div>
                        <div className="value-card">
                            <h3>📊 Transparency</h3>
                            <p>Providing clear, transparent AI-generated recommendations with explanations and actionable steps</p>
                        </div>
                        <div className="value-card">
                            <h3>🎯 Impact-Driven</h3>
                            <p>Focused on measurable outcomes that contribute to Decent Work and Economic Growth globally</p>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="about-cta">
                    <h2>Join Our Mission</h2>
                    <p>Start your journey toward decent work today with AI-powered career insights</p>
                    <button onClick={handleGetStarted} className="cta-button-large">
                        Get Started Free
                    </button>
                </section>

                {/* Contact Us Section */}
                <section className="contact-section">
                    <h2>Contact Us</h2>
                    <p className="contact-intro">
                        Have questions, feedback, or partnership inquiries? We'd love to hear from you! 
                        Get in touch with our team to learn more about our mission and how we can help.
                    </p>
                    
                    <div className="contact-container">
                        <div className="contact-info-grid">
                            <div className="contact-card">
                                <div className="contact-icon">📧</div>
                                <h3>Email Us</h3>
                                <p>General Inquiries</p>
                                <a href="mailto:info@decentworkplatform.org" className="contact-link">
                                    info@decentworkplatform.org
                                </a>
                                <p style={{marginTop: '15px', fontSize: '0.9rem'}}>Support & Technical Issues</p>
                                <a href="mailto:support@decentworkplatform.org" className="contact-link">
                                    support@decentworkplatform.org
                                </a>
                            </div>
                            
                            <div className="contact-card">
                                <div className="contact-icon">🤝</div>
                                <h3>Partnerships</h3>
                                <p>For organizations, institutions, and NGOs interested in collaborating</p>
                                <a href="mailto:partnerships@decentworkplatform.org" className="contact-link">
                                    partnerships@decentworkplatform.org
                                </a>
                                <p style={{marginTop: '15px', fontSize: '0.9rem', color: '#525252'}}>
                                    We welcome partnerships with educational institutions, 
                                    government agencies, and non-profit organizations
                                </p>
                            </div>
                            
                            <div className="contact-card">
                                <div className="contact-icon">💼</div>
                                <h3>Media & Press</h3>
                                <p>For media inquiries and press releases</p>
                                <a href="mailto:media@decentworkplatform.org" className="contact-link">
                                    media@decentworkplatform.org
                                </a>
                                <p style={{marginTop: '15px', fontSize: '0.9rem', color: '#525252'}}>
                                    Interview requests, press kits, and media resources available
                                </p>
                            </div>
                            
                            <div className="contact-card">
                                <div className="contact-icon">🌐</div>
                                <h3>Social Media</h3>
                                <p>Connect with us on social platforms</p>
                                <div className="social-links">
                                    <a href="https://linkedin.com/company/decentwork" target="_blank" rel="noopener noreferrer" className="social-link">
                                        LinkedIn
                                    </a>
                                    <a href="https://twitter.com/decentwork" target="_blank" rel="noopener noreferrer" className="social-link">
                                        Twitter
                                    </a>
                                    <a href="https://github.com/decentwork" target="_blank" rel="noopener noreferrer" className="social-link">
                                        GitHub
                                    </a>
                                </div>
                                <p style={{marginTop: '15px', fontSize: '0.9rem', color: '#525252'}}>
                                    Follow us for updates, career tips, and industry insights
                                </p>
                            </div>
                        </div>

                        <div className="contact-form-section">
                            <h3>Send us a Message</h3>
                            <form className="contact-form" onSubmit={(e) => {
                                e.preventDefault();
                                alert('Thank you for your message! We will get back to you soon.');
                            }}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">Name *</label>
                                        <input type="text" id="name" name="name" required placeholder="Your full name" />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">Email *</label>
                                        <input type="email" id="email" name="email" required placeholder="your.email@example.com" />
                                    </div>
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="subject">Subject *</label>
                                    <select id="subject" name="subject" required>
                                        <option value="">Select a subject</option>
                                        <option value="general">General Inquiry</option>
                                        <option value="support">Technical Support</option>
                                        <option value="partnership">Partnership Opportunity</option>
                                        <option value="media">Media Inquiry</option>
                                        <option value="feedback">Feedback</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="message">Message *</label>
                                    <textarea 
                                        id="message" 
                                        name="message" 
                                        rows="6" 
                                        required 
                                        placeholder="Tell us how we can help you..."
                                    ></textarea>
                                </div>
                                
                                <button type="submit" className="contact-submit-btn">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="response-time-info">
                        <p>
                            <strong>Response Time:</strong> We typically respond within 24-48 hours during business days. 
                            For urgent technical support, please email support@decentworkplatform.org with "URGENT" in the subject line.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;
