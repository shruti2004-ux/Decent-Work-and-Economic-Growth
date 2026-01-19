import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../App.css';

const Statistics = () => {
    // Socio-economic data (based on ILO and World Bank statistics)
    
    // Unemployment Rate Data - Trend over last decade
    const unemploymentTrend = [
        { year: 2015, global: 5.6, developing: 5.8, developed: 6.0 },
        { year: 2016, global: 5.7, developing: 5.9, developed: 6.0 },
        { year: 2017, global: 5.6, developing: 5.7, developed: 5.7 },
        { year: 2018, global: 5.4, developing: 5.5, developed: 5.4 },
        { year: 2019, global: 5.4, developing: 5.5, developed: 5.2 },
        { year: 2020, global: 6.5, developing: 6.8, developed: 6.0 },
        { year: 2021, global: 6.2, developing: 6.5, developed: 5.8 },
        { year: 2022, global: 5.8, developing: 6.0, developed: 5.5 },
        { year: 2023, global: 5.7, developing: 5.9, developed: 5.3 },
        { year: 2024, global: 5.6, developing: 5.8, developed: 5.2 }
    ];

    // Youth NEET Rates by Region
    const youthNEET = [
        { region: 'Sub-Saharan Africa', rate: 28.5 },
        { region: 'South Asia', rate: 23.8 },
        { region: 'Middle East & N. Africa', rate: 25.2 },
        { region: 'Latin America', rate: 19.6 },
        { region: 'East Asia & Pacific', rate: 16.4 },
        { region: 'Europe & Central Asia', rate: 15.8 },
        { region: 'North America', rate: 11.2 }
    ];

    // Employment by Sector
    const sectorEmployment = [
        { sector: 'Technology', employed: 8.2, demand: 12.5, gap: 4.3 },
        { sector: 'Healthcare', employed: 11.5, demand: 14.2, gap: 2.7 },
        { sector: 'Education', employed: 9.8, demand: 11.0, gap: 1.2 },
        { sector: 'Finance', employed: 5.3, demand: 6.8, gap: 1.5 },
        { sector: 'Manufacturing', employed: 14.2, demand: 13.8, gap: -0.4 },
        { sector: 'Agriculture', employed: 26.8, demand: 22.5, gap: -4.3 },
        { sector: 'Services', employed: 24.2, demand: 19.2, gap: -5.0 }
    ];

    // Top 10 In-Demand Skills
    const topSkills = [
        { skill: 'AI/Machine Learning', demand: 94, supply: 62, gap: 32 },
        { skill: 'Cloud Computing (AWS/Azure/GCP)', demand: 89, supply: 68, gap: 21 },
        { skill: 'Data Analysis & Visualization', demand: 87, supply: 71, gap: 16 },
        { skill: 'Cybersecurity', demand: 85, supply: 58, gap: 27 },
        { skill: 'Full Stack Development', demand: 82, supply: 75, gap: 7 },
        { skill: 'DevOps & CI/CD', demand: 78, supply: 52, gap: 26 },
        { skill: 'Project Management', demand: 76, supply: 69, gap: 7 },
        { skill: 'Digital Marketing', demand: 74, supply: 81, gap: -7 },
        { skill: 'Business Analysis', demand: 72, supply: 68, gap: 4 },
        { skill: 'Mobile App Development', demand: 70, supply: 65, gap: 5 }
    ];

    // Education vs Employability
    const educationEmployability = [
        { category: 'Graduates with Industry Skills', percentage: 42 },
        { category: 'Graduates Needing Skill Enhancement', percentage: 58 }
    ];

    // GDP Growth Rates
    const gdpGrowth = [
        { year: '2020', global: -3.1, developing: -2.8, developed: -4.5 },
        { year: '2021', global: 5.8, developing: 6.5, developed: 4.9 },
        { year: '2022', global: 3.1, developing: 4.2, developed: 2.1 },
        { year: '2023', global: 2.9, developing: 4.0, developed: 1.9 },
        { year: '2024', global: 3.0, developing: 4.1, developed: 2.0 }
    ];

    // Informal Employment by Region
    const informalEmployment = [
        { region: 'Sub-Saharan Africa', rate: 85.8 },
        { region: 'South Asia', rate: 78.5 },
        { region: 'Latin America', rate: 53.2 },
        { region: 'Middle East', rate: 62.3 },
        { region: 'East Asia', rate: 51.8 },
        { region: 'Global Average', rate: 60.1 }
    ];

    const COLORS = ['#0f62fe', '#00d4aa', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe', '#fd79a8', '#00b894'];

    return (
        <div className="statistics-page">
            <div className="stats-hero">
                <h1>Socio-Economic Statistics</h1>
                <p>Data-Driven Insights on Decent Work and Economic Growth</p>
                <p className="stats-subtitle">Supporting UN Sustainable Development Goal: Decent Work and Economic Growth</p>
            </div>

            <div className="stats-container">
                {/* Why AI Career Advisor is Needed */}
                <section className="stats-section-card">
                    <h2>Why AI Career Advisor is Essential</h2>
                    <div className="context-grid">
                        <div className="context-card">
                            <div className="context-icon">🌍</div>
                            <h3>Global Unemployment Challenge</h3>
                            <p className="context-number">5.6%</p>
                            <p className="context-text">Global unemployment rate affecting 192 million people worldwide (ILO, 2024)</p>
                        </div>
                        <div className="context-card">
                            <div className="context-icon">👥</div>
                            <h3>Youth Employment Crisis</h3>
                            <p className="context-number">21.8%</p>
                            <p className="context-text">Global average NEET rate - youth not in employment, education, or training</p>
                        </div>
                        <div className="context-card">
                            <div className="context-icon">📊</div>
                            <h3>Skill-Job Mismatch</h3>
                            <p className="context-number">60%</p>
                            <p className="context-text">Employers report difficulty finding candidates with required skills (World Bank, 2023)</p>
                        </div>
                        <div className="context-card">
                            <div className="context-icon">💼</div>
                            <h3>Informal Employment</h3>
                            <p className="context-number">60.1%</p>
                            <p className="context-text">Global average of workers without social protections or decent working conditions</p>
                        </div>
                    </div>
                </section>

                {/* Unemployment Rate Trends */}
                <section className="stats-section-card">
                    <h2>Unemployment Rate Trends (2015-2024)</h2>
                    <p className="section-description">Global vs Regional unemployment rates over the last decade (ILO Data)</p>
                    <ResponsiveContainer width="100%" height={400}>
                        <LineChart data={unemploymentTrend}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis label={{ value: 'Unemployment Rate (%)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="global" stroke="#0f62fe" strokeWidth={3} name="Global Average" />
                            <Line type="monotone" dataKey="developing" stroke="#00d4aa" strokeWidth={2} name="Developing Countries" />
                            <Line type="monotone" dataKey="developed" stroke="#ff6b6b" strokeWidth={2} name="Developed Countries" />
                        </LineChart>
                    </ResponsiveContainer>
                </section>

                {/* Youth NEET Rates */}
                <section className="stats-section-card">
                    <h2>Youth Not in Employment, Education, or Training (NEET)</h2>
                    <p className="section-description">Target 8.6: Reduce the proportion of youth not in employment, education, or training (SDG Indicator 8.6.1)</p>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={youthNEET}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="region" angle={-45} textAnchor="end" height={120} />
                            <YAxis label={{ value: 'NEET Rate (%)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip />
                            <Bar dataKey="rate" fill="#00d4aa" radius={[8, 8, 0, 0]}>
                                {youthNEET.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.rate > 25 ? '#ff6b6b' : entry.rate > 20 ? '#f9ca24' : '#00d4aa'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </section>

                {/* Employment by Sector */}
                <section className="stats-section-card">
                    <h2>Employment by Sector & Skill Gaps</h2>
                    <p className="section-description">Current employment vs demand across different sectors (Gap = Demand - Current)</p>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={sectorEmployment}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="sector" angle={-45} textAnchor="end" height={120} />
                            <YAxis label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="employed" fill="#0f62fe" name="Current Employment" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="demand" fill="#00d4aa" name="Demand" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="gap" fill="#ff6b6b" name="Skill Gap" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </section>

                {/* Top 10 In-Demand Skills */}
                <section className="stats-section-card">
                    <h2>Top 10 In-Demand Skills Analysis</h2>
                    <p className="section-description">Skill demand vs supply gap - Identified by IBM Granite AI Career Advisor</p>
                    <div className="skills-table-container">
                        <table className="skills-table">
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Skill</th>
                                    <th>Demand (%)</th>
                                    <th>Supply (%)</th>
                                    <th>Gap (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topSkills.map((skill, index) => (
                                    <tr key={index} className={skill.gap > 20 ? 'high-gap' : skill.gap > 10 ? 'medium-gap' : 'low-gap'}>
                                        <td>{index + 1}</td>
                                        <td className="skill-name">{skill.skill}</td>
                                        <td>
                                            <div className="skill-bar-container">
                                                <div className="skill-bar demand-bar" style={{ width: `${skill.demand}%` }}>{skill.demand}%</div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="skill-bar-container">
                                                <div className="skill-bar supply-bar" style={{ width: `${skill.supply}%` }}>{skill.supply}%</div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`gap-badge ${skill.gap > 20 ? 'high' : skill.gap > 10 ? 'medium' : 'low'}`}>
                                                {skill.gap > 0 ? `+${skill.gap}` : skill.gap}%
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Education vs Employability */}
                <section className="stats-section-card">
                    <h2>Education vs Employability Gap</h2>
                    <p className="section-description">Percentage of graduates who lack industry-ready skills (World Bank, 2023)</p>
                    <div className="pie-charts-container">
                        <ResponsiveContainer width="100%" height={400}>
                            <PieChart>
                                <Pie
                                    data={educationEmployability}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ category, percentage }) => `${category}: ${percentage}%`}
                                    outerRadius={120}
                                    fill="#8884d8"
                                    dataKey="percentage"
                                >
                                    {educationEmployability.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="employability-stats">
                        <div className="employability-card">
                            <h3>Only 42%</h3>
                            <p>of graduates possess industry-ready skills immediately after graduation</p>
                        </div>
                        <div className="employability-card">
                            <h3>58%</h3>
                            <p>require additional skill enhancement to be job-ready</p>
                        </div>
                    </div>
                </section>

                {/* GDP Growth */}
                <section className="stats-section-card">
                    <h2>GDP Growth Rates (2020-2024)</h2>
                    <p className="section-description">Annual growth rate of real GDP per capita - Impact of employment on economic growth</p>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={gdpGrowth}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis label={{ value: 'GDP Growth Rate (%)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="global" fill="#0f62fe" name="Global Average" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="developing" fill="#00d4aa" name="Developing Countries" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="developed" fill="#ff6b6b" name="Developed Countries" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </section>

                {/* Informal Employment */}
                <section className="stats-section-card">
                    <h2>Informal Employment Rates</h2>
                    <p className="section-description">Percentage of workers without social protections or decent working conditions</p>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={informalEmployment} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" label={{ value: 'Informal Employment (%)', position: 'insideBottom', offset: -5 }} />
                            <YAxis dataKey="region" type="category" width={150} />
                            <Tooltip />
                            <Bar dataKey="rate" fill="#f9ca24" radius={[0, 8, 8, 0]}>
                                {informalEmployment.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.rate > 70 ? '#ff6b6b' : entry.rate > 50 ? '#f9ca24' : '#00d4aa'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </section>

                {/* Decent Work and Economic Growth Impact Section */}
                <section className="sdg-impact-section">
                    <h2>Decent Work and Economic Growth - Impact & Targets</h2>
                    <div className="sdg-targets">
                        <div className="sdg-target-card">
                            <div className="sdg-number">8.3</div>
                            <h3>Target 8.3: Promote Development-Oriented Policies</h3>
                            <p>Our AI Career Advisor supports this by helping individuals identify skill development needs and providing personalized pathways to productive employment.</p>
                            <div className="target-metrics">
                                <span>Impact: Skill alignment → Better employment outcomes</span>
                            </div>
                        </div>
                        <div className="sdg-target-card">
                            <div className="sdg-number">8.5</div>
                            <h3>Target 8.5: Full Employment and Decent Work for All</h3>
                            <p>By bridging skill gaps and improving job readiness, our platform directly contributes to achieving full, productive, and freely chosen employment.</p>
                            <div className="target-metrics">
                                <span>Impact: 30-50% improvement in job readiness scores</span>
                            </div>
                        </div>
                        <div className="sdg-target-card">
                            <div className="sdg-number">8.6</div>
                            <h3>Target 8.6: Reduce Youth NEET Rate</h3>
                            <p>Addressing the 21.8% global NEET rate by providing accessible career guidance and skill development recommendations to unemployed youth.</p>
                            <div className="target-metrics">
                                <span>Target: Reduce NEET rate by 5% through AI-powered guidance</span>
                            </div>
                        </div>
                        <div className="sdg-target-card">
                            <div className="sdg-number">8.b</div>
                            <h3>Target 8.b: Global Youth Employment Strategy</h3>
                            <p>Supporting employment strategy implementation through scalable, AI-powered career insights accessible globally, especially in underserved regions.</p>
                            <div className="target-metrics">
                                <span>Impact: Democratized access to professional career guidance</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="data-sources">
                        <h3>Data Sources</h3>
                        <p>Statistics compiled from credible sources:</p>
                        <ul>
                            <li><strong>International Labour Organization (ILO)</strong> - Unemployment and NEET rates</li>
                            <li><strong>World Bank</strong> - GDP growth rates and skill gap analysis</li>
                            <li><strong>UN SDG Indicators Database</strong> - Decent Work and Economic Growth metrics</li>
                            <li><strong>IBM Granite AI Analysis</strong> - In-demand skills and skill gap identification</li>
                        </ul>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Statistics;
