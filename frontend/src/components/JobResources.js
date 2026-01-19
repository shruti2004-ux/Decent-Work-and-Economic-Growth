import React, { useState } from 'react';
import '../App.css';

const JobResources = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const resources = [
        {
            id: 1,
            category: 'learning',
            title: 'IBM SkillsBuild',
            description: 'Free online courses in AI, cloud computing, data science, and cybersecurity',
            link: 'https://skillsbuild.org',
            icon: '📚',
            tags: ['AI/ML', 'Cloud', 'Data Science', 'Free']
        },
        {
            id: 2,
            category: 'learning',
            title: 'Coursera - Professional Certificates',
            description: 'Industry-recognized certificates from top universities and companies',
            link: 'https://www.coursera.org',
            icon: '🎓',
            tags: ['Certificates', 'Universities', 'Paid/Free']
        },
        {
            id: 3,
            category: 'learning',
            title: 'edX Free Courses',
            description: 'Access to courses from MIT, Harvard, and other leading institutions',
            link: 'https://www.edx.org',
            icon: '📖',
            tags: ['Free Courses', 'Universities', 'Self-paced']
        },
        {
            id: 4,
            category: 'job-boards',
            title: 'LinkedIn Jobs',
            description: 'Largest professional network for job search and career development',
            link: 'https://www.linkedin.com/jobs',
            icon: '💼',
            tags: ['Networking', 'Job Search', 'Professional']
        },
        {
            id: 5,
            category: 'job-boards',
            title: 'Indeed',
            description: 'World\'s #1 job site with millions of job listings',
            link: 'https://www.indeed.com',
            icon: '🔍',
            tags: ['Job Search', 'Global', 'Free']
        },
        {
            id: 6,
            category: 'job-boards',
            title: 'Glassdoor',
            description: 'Job search with company reviews, salaries, and interview insights',
            link: 'https://www.glassdoor.com',
            icon: '🏢',
            tags: ['Company Reviews', 'Salaries', 'Interviews']
        },
        {
            id: 7,
            category: 'skill-building',
            title: 'Kaggle',
            description: 'Data science competitions and datasets for skill building',
            link: 'https://www.kaggle.com',
            icon: '📊',
            tags: ['Data Science', 'Competitions', 'Free']
        },
        {
            id: 8,
            category: 'skill-building',
            title: 'GitHub Learning Lab',
            description: 'Learn Git, GitHub, and software development best practices',
            link: 'https://lab.github.com',
            icon: '💻',
            tags: ['Coding', 'Git', 'Open Source']
        },
        {
            id: 9,
            category: 'skill-building',
            title: 'FreeCodeCamp',
            description: 'Free coding bootcamp with certifications in web development and more',
            link: 'https://www.freecodecamp.org',
            icon: '🚀',
            tags: ['Coding', 'Certifications', 'Free']
        },
        {
            id: 10,
            category: 'networking',
            title: 'Meetup - Tech Events',
            description: 'Find local tech meetups and networking events in your area',
            link: 'https://www.meetup.com',
            icon: '🤝',
            tags: ['Networking', 'Events', 'Local']
        },
        {
            id: 11,
            category: 'networking',
            title: 'Dev.to Community',
            description: 'Developer community for sharing knowledge and networking',
            link: 'https://dev.to',
            icon: '👥',
            tags: ['Community', 'Learning', 'Networking']
        },
        {
            id: 12,
            category: 'resume',
            title: 'Canva Resume Builder',
            description: 'Create professional resumes with templates and design tools',
            link: 'https://www.canva.com/resumes',
            icon: '📄',
            tags: ['Resume Builder', 'Templates', 'Free/Paid']
        },
        {
            id: 13,
            category: 'interview',
            title: 'Pramp - Mock Interviews',
            description: 'Practice technical interviews with peers for free',
            link: 'https://www.pramp.com',
            icon: '🎤',
            tags: ['Interview Practice', 'Technical', 'Free']
        },
        {
            id: 14,
            category: 'interview',
            title: 'LeetCode',
            description: 'Practice coding interview questions from top tech companies',
            link: 'https://leetcode.com',
            icon: '💡',
            tags: ['Coding', 'Interviews', 'Practice']
        },
        {
            id: 15,
            category: 'career',
            title: 'Career Contessa',
            description: 'Career advice, job search tips, and professional development resources',
            link: 'https://www.careercontessa.com',
            icon: '💡',
            tags: ['Career Advice', 'Tips', 'Resources']
        }
    ];

    const categories = [
        { id: 'all', name: 'All Resources', icon: '🌟' },
        { id: 'learning', name: 'Learning Platforms', icon: '📚' },
        { id: 'job-boards', name: 'Job Boards', icon: '💼' },
        { id: 'skill-building', name: 'Skill Building', icon: '🚀' },
        { id: 'networking', name: 'Networking', icon: '🤝' },
        { id: 'resume', name: 'Resume Tools', icon: '📄' },
        { id: 'interview', name: 'Interview Prep', icon: '🎤' },
        { id: 'career', name: 'Career Advice', icon: '💡' }
    ];

    const filteredResources = selectedCategory === 'all' 
        ? resources 
        : resources.filter(r => r.category === selectedCategory);

    return (
        <div className="job-resources-page">
            <div className="resources-hero">
                <h1>Job Resources & Career Tools</h1>
                <p>Curated resources to enhance your career and find decent work opportunities</p>
                <p className="resources-subtitle">Supporting Decent Work and Economic Growth</p>
            </div>

            <div className="resources-container">
                {/* Category Filter */}
                <div className="category-filter">
                    {categories.map(category => (
                        <button
                            key={category.id}
                            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(category.id)}
                        >
                            <span className="category-icon">{category.icon}</span>
                            <span>{category.name}</span>
                        </button>
                    ))}
                </div>

                {/* Resources Grid */}
                <div className="resources-grid">
                    {filteredResources.map(resource => (
                        <div key={resource.id} className="resource-card">
                            <div className="resource-icon">{resource.icon}</div>
                            <h3>{resource.title}</h3>
                            <p className="resource-description">{resource.description}</p>
                            <div className="resource-tags">
                                {resource.tags.map((tag, index) => (
                                    <span key={index} className="resource-tag">{tag}</span>
                                ))}
                            </div>
                            <a 
                                href={resource.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="resource-link"
                            >
                                Visit Resource →
                            </a>
                        </div>
                    ))}
                </div>

                {/* Tips Section */}
                <section className="tips-section">
                    <h2>💡 Career Development Tips</h2>
                    <div className="tips-grid">
                        <div className="tip-card">
                            <h3>1. Continuous Learning</h3>
                            <p>Stay updated with industry trends. Take at least one course per quarter in your field or an emerging skill area.</p>
                        </div>
                        <div className="tip-card">
                            <h3>2. Build Your Network</h3>
                            <p>Attend industry events, join professional communities, and connect with peers and mentors on LinkedIn.</p>
                        </div>
                        <div className="tip-card">
                            <h3>3. Portfolio Development</h3>
                            <p>Create a portfolio showcasing your projects and skills. Use GitHub, personal websites, or portfolio platforms.</p>
                        </div>
                        <div className="tip-card">
                            <h3>4. Skill Gap Analysis</h3>
                            <p>Use our AI Career Advisor to identify skill gaps and prioritize learning based on your target role.</p>
                        </div>
                        <div className="tip-card">
                            <h3>5. Practice Interviews</h3>
                            <p>Regular practice with mock interviews helps build confidence and improves your performance in real interviews.</p>
                        </div>
                        <div className="tip-card">
                            <h3>6. Customize Your Resume</h3>
                            <p>Tailor your resume for each job application. Highlight relevant skills and experiences that match the job description.</p>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="cta-section">
                    <div className="cta-card">
                        <h2>Ready to Analyze Your Resume?</h2>
                        <p>Upload your resume and get personalized AI-powered career insights</p>
                        <a href="/dashboard" className="cta-button">Go to Dashboard</a>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default JobResources;
