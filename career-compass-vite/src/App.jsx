import { useState, useEffect } from 'react'
import './index.css'

// Main App Component
function App() {
    const [currentView, setCurrentView] = useState('home');
    const [user, setUser] = useState(null);
    const [assessmentResults, setAssessmentResults] = useState(null);
    const [userSkills, setUserSkills] = useState([]);
    const [userProfile, setUserProfile] = useState(null);

    // Load user data from localStorage on app start
    useEffect(() => {
        const savedUser = localStorage.getItem('careerCompassUser');
        const savedProfile = localStorage.getItem('careerCompassProfile');
        const savedSkills = localStorage.getItem('careerCompassSkills');
        
        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedProfile) setUserProfile(JSON.parse(savedProfile));
        if (savedSkills) setUserSkills(JSON.parse(savedSkills));
    }, []);

    const navigateTo = (view) => {
        setCurrentView(view);
        window.scrollTo(0, 0);
    };

    const handleLogin = (userData) => {
        setUser(userData);
        localStorage.setItem('careerCompassUser', JSON.stringify(userData));
        setCurrentView('profile-setup');
    };

    const handleProfileSetup = (profile) => {
        setUserProfile(profile);
        localStorage.setItem('careerCompassProfile', JSON.stringify(profile));
        setCurrentView('dashboard');
    };

    return (
        <div className="app">
            <Header currentView={currentView} navigateTo={navigateTo} user={user} />
            
            {currentView === 'home' && 
                <HomePage navigateTo={navigateTo} />
            }
            
            {currentView === 'assessment' && 
                <CareerAssessment 
                    navigateTo={navigateTo} 
                    setAssessmentResults={setAssessmentResults}
                />
            }
            
            {currentView === 'skills' && 
                <SkillsInput 
                    navigateTo={navigateTo}
                    userSkills={userSkills}
                    setUserSkills={setUserSkills}
                />
            }
            
            {currentView === 'guidance' && 
                <CareerGuidance navigateTo={navigateTo} />
            }
            
            {currentView === 'insights' && 
                <MarketInsights navigateTo={navigateTo} />
            }
            
            {currentView === 'mock-interview' && 
                <MockInterview navigateTo={navigateTo} userProfile={userProfile} />
            }
            
            {currentView === 'resume-builder' && 
                <ResumeBuilder navigateTo={navigateTo} userProfile={userProfile} userSkills={userSkills} />
            }
            
            {currentView === 'learning-roadmap' && 
                <LearningRoadmap navigateTo={navigateTo} userProfile={userProfile} />
            }
            
            {currentView === 'login' && 
                <GoogleLogin 
                    navigateTo={navigateTo} 
                    handleLogin={handleLogin}
                />
            }
            
            {currentView === 'profile-setup' && 
                <ProfileSetup 
                    navigateTo={navigateTo}
                    handleProfileSetup={handleProfileSetup}
                    userSkills={userSkills}
                />
            }
            
            {currentView === 'dashboard' && 
                <LearningDashboard 
                    navigateTo={navigateTo}
                    userProfile={userProfile}
                />
            }
            
            <Footer />
        </div>
    );
}

// Header Component (Updated with new features)
function Header({ currentView, navigateTo, user }) {
    return (
        <header className="header">
            <div className="container">
                <div className="header__content">
                    <div className="header__logo">
                        <h2 onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>Career Compass</h2>
                    </div>
                    <nav className="header__nav">
                        <button 
                            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
                            onClick={() => navigateTo('home')}
                        >
                            Home
                        </button>
                        <button 
                            className={`nav-link ${currentView === 'guidance' ? 'active' : ''}`}
                            onClick={() => navigateTo('guidance')}
                        >
                            Career Guidance
                        </button>
                        <button 
                            className={`nav-link ${currentView === 'insights' ? 'active' : ''}`}
                            onClick={() => navigateTo('insights')}
                        >
                            Market Insights
                        </button>
                        <button 
                            className={`nav-link ${currentView === 'mock-interview' ? 'active' : ''}`}
                            onClick={() => navigateTo('mock-interview')}
                        >
                            Mock Interview
                        </button>
                        <button 
                            className={`nav-link ${currentView === 'resume-builder' ? 'active' : ''}`}
                            onClick={() => navigateTo('resume-builder')}
                        >
                            Resume Builder
                        </button>
                        <button 
                            className={`nav-link ${currentView === 'learning-roadmap' ? 'active' : ''}`}
                            onClick={() => navigateTo('learning-roadmap')}
                        >
                            Roadmap
                        </button>
                        {user ? (
                            <button 
                                className="nav-link"
                                onClick={() => navigateTo('dashboard')}
                            >
                                Dashboard
                            </button>
                        ) : (
                            <button 
                                className="btn btn--primary btn--sm"
                                onClick={() => navigateTo('login')}
                            >
                                Login
                            </button>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    );
}

// Homepage Component (Updated with new feature cards)
function HomePage({ navigateTo }) {
    return (
        <main className="homepage">
            <div className="hero">
                <div className="container">
                    <div className="hero__content">
                        <h1 className="hero__title">Career Compass</h1>
                        <p className="hero__subtitle">Your Complete Career Development Platform</p>
                        <p className="hero__description">
                            Discover your ideal career path with personalized assessments, 
                            skill tracking, market insights, AI interviews, resume building, and learning roadmaps.
                        </p>
                    </div>
                </div>
            </div>
            
            <section className="features">
                <div className="container">
                    <div className="features__grid">
                        <div className="feature-card">
                            <div className="feature-card__icon">📋</div>
                            <h3>Career Assessment</h3>
                            <p>Take our comprehensive quiz to discover careers that match your personality and interests.</p>
                            <button className="btn btn--secondary" onClick={() => navigateTo('assessment')}>Start Assessment</button>
                        </div>
                        
                        <div className="feature-card">
                            <div className="feature-card__icon">🛠️</div>
                            <h3>Skills Input</h3>
                            <p>Tell us about your current skills and experience level across different categories.</p>
                            <button className="btn btn--secondary" onClick={() => navigateTo('skills')}>Add Skills</button>
                        </div>
                        
                        <div className="feature-card">
                            <div className="feature-card__icon">🎯</div>
                            <h3>Career Guidance</h3>
                            <p>Explore available career options with requirements, salaries, and growth potential.</p>
                            <button className="btn btn--secondary" onClick={() => navigateTo('guidance')}>Explore Careers</button>
                        </div>
                        
                        <div className="feature-card">
                            <div className="feature-card__icon">📊</div>
                            <h3>Market Insights</h3>
                            <p>Get the latest data on job market trends, salaries, and in-demand skills.</p>
                            <button className="btn btn--secondary" onClick={() => navigateTo('insights')}>View Insights</button>
                        </div>
                        
                        <div className="feature-card">
                            <div className="feature-card__icon">🤖</div>
                            <h3>AI Mock Interview</h3>
                            <p>Practice with our AI-powered interview system and get personalized feedback.</p>
                            <button className="btn btn--secondary" onClick={() => navigateTo('mock-interview')}>Start Interview</button>
                        </div>
                        
                        <div className="feature-card">
                            <div className="feature-card__icon">📝</div>
                            <h3>Resume Builder</h3>
                            <p>Create professional, ATS-friendly resumes tailored to your target career.</p>
                            <button className="btn btn--secondary" onClick={() => navigateTo('resume-builder')}>Build Resume</button>
                        </div>
                        
                        <div className="feature-card">
                            <div className="feature-card__icon">🗺️</div>
                            <h3>Learning Roadmap</h3>
                            <p>Get personalized learning paths with resources and milestones for your career goals.</p>
                            <button className="btn btn--secondary" onClick={() => navigateTo('learning-roadmap')}>View Roadmap</button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

// NEW: Resume Builder Component
function ResumeBuilder({ navigateTo, userProfile, userSkills }) {
    const [resumeData, setResumeData] = useState({
        personalInfo: {
            fullName: userProfile?.name || '',
            email: '',
            phone: '',
            location: userProfile?.location || '',
            linkedin: '',
            website: ''
        },
        summary: '',
        experience: [],
        education: [],
        skills: userSkills || [],
        projects: [],
        certifications: []
    });

    const [selectedTemplate, setSelectedTemplate] = useState('modern');
    const [currentSection, setCurrentSection] = useState('personal');

    const templates = [
        { id: 'modern', name: 'Modern', description: 'Clean and professional with subtle colors' },
        { id: 'classic', name: 'Classic', description: 'Traditional format, ATS-friendly' },
        { id: 'creative', name: 'Creative', description: 'Unique design for creative roles' },
        { id: 'minimal', name: 'Minimal', description: 'Simple and elegant layout' }
    ];

    const addExperience = () => {
        setResumeData(prev => ({
            ...prev,
            experience: [...prev.experience, {
                id: Date.now(),
                company: '',
                position: '',
                startDate: '',
                endDate: '',
                current: false,
                description: ''
            }]
        }));
    };

    const addEducation = () => {
        setResumeData(prev => ({
            ...prev,
            education: [...prev.education, {
                id: Date.now(),
                institution: '',
                degree: '',
                field: '',
                graduationYear: '',
                gpa: ''
            }]
        }));
    };

    const addProject = () => {
        setResumeData(prev => ({
            ...prev,
            projects: [...prev.projects, {
                id: Date.now(),
                name: '',
                description: '',
                technologies: '',
                link: ''
            }]
        }));
    };

    const generateAISuggestions = (section) => {
        const suggestions = {
            summary: [
                "Passionate software developer with 3+ years of experience in full-stack development...",
                "Results-driven data scientist with expertise in machine learning and statistical analysis...",
                "Creative UI/UX designer focused on user-centered design and modern web experiences..."
            ],
            skills: [
                "Based on your profile, consider adding: React.js, Node.js, Python, SQL",
                "Trending skills in your field: Docker, Kubernetes, AWS, Git",
                "Soft skills to highlight: Problem-solving, Team collaboration, Communication"
            ]
        };
        return suggestions[section] || [];
    };

    const downloadResume = () => {
        // In a real app, this would generate a PDF
        const resumeContent = JSON.stringify(resumeData, null, 2);
        const blob = new Blob([resumeContent], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${resumeData.personalInfo.fullName || 'resume'}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        alert('Resume data downloaded! In a real app, this would be a PDF.');
    };

    return (
        <div className="resume-builder">
            <div className="container">
                <div className="resume-builder-header">
                    <h2>🏗️ Resume Builder</h2>
                    <p>Create a professional resume tailored to your career goals</p>
                </div>

                <div className="resume-builder-content">
                    <div className="resume-sidebar">
                        <div className="template-selector">
                            <h3>Choose Template</h3>
                            <div className="templates-grid">
                                {templates.map(template => (
                                    <div
                                        key={template.id}
                                        className={`template-card ${selectedTemplate === template.id ? 'active' : ''}`}
                                        onClick={() => setSelectedTemplate(template.id)}
                                    >
                                        <div className="template-preview">
                                            <div className="template-mockup"></div>
                                        </div>
                                        <h4>{template.name}</h4>
                                        <p>{template.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="section-nav">
                            <h3>Sections</h3>
                            <div className="section-buttons">
                                {['personal', 'summary', 'experience', 'education', 'skills', 'projects'].map(section => (
                                    <button
                                        key={section}
                                        className={`section-btn ${currentSection === section ? 'active' : ''}`}
                                        onClick={() => setCurrentSection(section)}
                                    >
                                        {section.charAt(0).toUpperCase() + section.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="resume-editor">
                        {currentSection === 'personal' && (
                            <div className="editor-section">
                                <h3>Personal Information</h3>
                                <div className="form-grid">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={resumeData.personalInfo.fullName}
                                        onChange={(e) => setResumeData(prev => ({
                                            ...prev,
                                            personalInfo: {...prev.personalInfo, fullName: e.target.value}
                                        }))}
                                        className="form-control"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={resumeData.personalInfo.email}
                                        onChange={(e) => setResumeData(prev => ({
                                            ...prev,
                                            personalInfo: {...prev.personalInfo, email: e.target.value}
                                        }))}
                                        className="form-control"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone"
                                        value={resumeData.personalInfo.phone}
                                        onChange={(e) => setResumeData(prev => ({
                                            ...prev,
                                            personalInfo: {...prev.personalInfo, phone: e.target.value}
                                        }))}
                                        className="form-control"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Location"
                                        value={resumeData.personalInfo.location}
                                        onChange={(e) => setResumeData(prev => ({
                                            ...prev,
                                            personalInfo: {...prev.personalInfo, location: e.target.value}
                                        }))}
                                        className="form-control"
                                    />
                                    <input
                                        type="url"
                                        placeholder="LinkedIn URL"
                                        value={resumeData.personalInfo.linkedin}
                                        onChange={(e) => setResumeData(prev => ({
                                            ...prev,
                                            personalInfo: {...prev.personalInfo, linkedin: e.target.value}
                                        }))}
                                        className="form-control"
                                    />
                                    <input
                                        type="url"
                                        placeholder="Website/Portfolio"
                                        value={resumeData.personalInfo.website}
                                        onChange={(e) => setResumeData(prev => ({
                                            ...prev,
                                            personalInfo: {...prev.personalInfo, website: e.target.value}
                                        }))}
                                        className="form-control"
                                    />
                                </div>
                            </div>
                        )}

                        {currentSection === 'summary' && (
                            <div className="editor-section">
                                <h3>Professional Summary</h3>
                                <div className="ai-suggestions">
                                    <h4>💡 AI Suggestions:</h4>
                                    {generateAISuggestions('summary').map((suggestion, index) => (
                                        <div key={index} className="suggestion-item">
                                            <p>{suggestion}</p>
                                            <button
                                                className="btn btn--sm btn--outline"
                                                onClick={() => setResumeData(prev => ({...prev, summary: suggestion}))}
                                            >
                                                Use This
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <textarea
                                    className="form-control summary-textarea"
                                    placeholder="Write a compelling professional summary..."
                                    value={resumeData.summary}
                                    onChange={(e) => setResumeData(prev => ({...prev, summary: e.target.value}))}
                                    rows={5}
                                />
                            </div>
                        )}

                        {currentSection === 'experience' && (
                            <div className="editor-section">
                                <div className="section-header">
                                    <h3>Work Experience</h3>
                                    <button className="btn btn--secondary" onClick={addExperience}>
                                        + Add Experience
                                    </button>
                                </div>
                                {resumeData.experience.map((exp, index) => (
                                    <div key={exp.id} className="experience-item">
                                        <div className="form-grid">
                                            <input
                                                type="text"
                                                placeholder="Company"
                                                value={exp.company}
                                                onChange={(e) => {
                                                    const updated = [...resumeData.experience];
                                                    updated[index].company = e.target.value;
                                                    setResumeData(prev => ({...prev, experience: updated}));
                                                }}
                                                className="form-control"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Position"
                                                value={exp.position}
                                                onChange={(e) => {
                                                    const updated = [...resumeData.experience];
                                                    updated[index].position = e.target.value;
                                                    setResumeData(prev => ({...prev, experience: updated}));
                                                }}
                                                className="form-control"
                                            />
                                            <input
                                                type="month"
                                                placeholder="Start Date"
                                                value={exp.startDate}
                                                onChange={(e) => {
                                                    const updated = [...resumeData.experience];
                                                    updated[index].startDate = e.target.value;
                                                    setResumeData(prev => ({...prev, experience: updated}));
                                                }}
                                                className="form-control"
                                            />
                                            <input
                                                type="month"
                                                placeholder="End Date"
                                                value={exp.endDate}
                                                onChange={(e) => {
                                                    const updated = [...resumeData.experience];
                                                    updated[index].endDate = e.target.value;
                                                    setResumeData(prev => ({...prev, experience: updated}));
                                                }}
                                                className="form-control"
                                                disabled={exp.current}
                                            />
                                        </div>
                                        <label className="checkbox-label">
                                            <input
                                                type="checkbox"
                                                checked={exp.current}
                                                onChange={(e) => {
                                                    const updated = [...resumeData.experience];
                                                    updated[index].current = e.target.checked;
                                                    setResumeData(prev => ({...prev, experience: updated}));
                                                }}
                                            />
                                            Currently working here
                                        </label>
                                        <textarea
                                            className="form-control"
                                            placeholder="Describe your achievements and responsibilities..."
                                            value={exp.description}
                                            onChange={(e) => {
                                                const updated = [...resumeData.experience];
                                                updated[index].description = e.target.value;
                                                setResumeData(prev => ({...prev, experience: updated}));
                                            }}
                                            rows={4}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Similar sections for education, skills, projects */}
                    </div>

                    <div className="resume-preview">
                        <div className="preview-header">
                            <h3>Preview</h3>
                            <button className="btn btn--primary" onClick={downloadResume}>
                                Download Resume
                            </button>
                        </div>
                        <div className={`resume-template ${selectedTemplate}`}>
                            <div className="resume-header">
                                <h1>{resumeData.personalInfo.fullName || 'Your Name'}</h1>
                                <div className="contact-info">
                                    <span>{resumeData.personalInfo.email}</span>
                                    <span>{resumeData.personalInfo.phone}</span>
                                    <span>{resumeData.personalInfo.location}</span>
                                </div>
                            </div>
                            
                            {resumeData.summary && (
                                <div className="resume-section">
                                    <h3>Professional Summary</h3>
                                    <p>{resumeData.summary}</p>
                                </div>
                            )}

                            {resumeData.experience.length > 0 && (
                                <div className="resume-section">
                                    <h3>Work Experience</h3>
                                    {resumeData.experience.map(exp => (
                                        <div key={exp.id} className="experience-entry">
                                            <div className="experience-header">
                                                <h4>{exp.position}</h4>
                                                <span className="company">{exp.company}</span>
                                                <span className="dates">
                                                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                                </span>
                                            </div>
                                            <p>{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {resumeData.skills.length > 0 && (
                                <div className="resume-section">
                                    <h3>Skills</h3>
                                    <div className="skills-grid">
                                        {resumeData.skills.map(skill => (
                                            <span key={skill.name} className="skill-tag">
                                                {skill.name} ({skill.level})
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// NEW: Learning Roadmap Component
function LearningRoadmap({ navigateTo, userProfile }) {
    const [selectedCareer, setSelectedCareer] = useState('Full Stack Developer');
    const [timeframe, setTimeframe] = useState('6-months');

    const roadmaps = {
        'Full Stack Developer': {
            description: 'Complete path to becoming a full-stack web developer',
            duration: '6-12 months',
            phases: [
                {
                    title: 'Frontend Fundamentals',
                    duration: '2-3 months',
                    skills: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Responsive Design'],
                    resources: [
                        { type: 'course', title: 'HTML & CSS Crash Course', platform: 'freeCodeCamp', duration: '4 weeks' },
                        { type: 'course', title: 'JavaScript Fundamentals', platform: 'MDN Web Docs', duration: '6 weeks' },
                        { type: 'project', title: 'Portfolio Website', description: 'Create a responsive portfolio' }
                    ]
                },
                {
                    title: 'Frontend Framework',
                    duration: '2-3 months',
                    skills: ['React.js', 'State Management', 'Component Architecture', 'Hooks'],
                    resources: [
                        { type: 'course', title: 'React - The Complete Guide', platform: 'Udemy', duration: '8 weeks' },
                        { type: 'course', title: 'Redux Toolkit', platform: 'Redux.js.org', duration: '2 weeks' },
                        { type: 'project', title: 'E-commerce App', description: 'Build a full React application' }
                    ]
                },
                {
                    title: 'Backend Development',
                    duration: '3-4 months',
                    skills: ['Node.js', 'Express.js', 'Databases', 'APIs', 'Authentication'],
                    resources: [
                        { type: 'course', title: 'Node.js Complete Course', platform: 'Coursera', duration: '6 weeks' },
                        { type: 'course', title: 'MongoDB University', platform: 'MongoDB', duration: '4 weeks' },
                        { type: 'project', title: 'RESTful API', description: 'Build a complete backend system' }
                    ]
                },
                {
                    title: 'DevOps & Deployment',
                    duration: '1-2 months',
                    skills: ['Git', 'Docker', 'AWS/Heroku', 'CI/CD'],
                    resources: [
                        { type: 'course', title: 'Docker Essentials', platform: 'Docker.com', duration: '3 weeks' },
                        { type: 'course', title: 'AWS Fundamentals', platform: 'AWS Training', duration: '4 weeks' },
                        { type: 'project', title: 'Deployed Full-Stack App', description: 'Deploy your complete application' }
                    ]
                }
            ]
        },
        'Data Scientist': {
            description: 'Path to becoming a data science professional',
            duration: '8-12 months',
            phases: [
                {
                    title: 'Programming Foundation',
                    duration: '2-3 months',
                    skills: ['Python', 'Pandas', 'NumPy', 'Jupyter Notebooks'],
                    resources: [
                        { type: 'course', title: 'Python for Data Science', platform: 'DataCamp', duration: '6 weeks' },
                        { type: 'course', title: 'Pandas Mastery', platform: 'Kaggle Learn', duration: '4 weeks' },
                        { type: 'project', title: 'Data Cleaning Project', description: 'Clean and analyze a real dataset' }
                    ]
                },
                {
                    title: 'Statistics & Math',
                    duration: '2-3 months',
                    skills: ['Statistics', 'Probability', 'Linear Algebra', 'Calculus'],
                    resources: [
                        { type: 'course', title: 'Statistics for Data Science', platform: 'Khan Academy', duration: '8 weeks' },
                        { type: 'course', title: 'Linear Algebra', platform: '3Blue1Brown', duration: '4 weeks' },
                        { type: 'project', title: 'Statistical Analysis', description: 'Perform hypothesis testing' }
                    ]
                },
                {
                    title: 'Machine Learning',
                    duration: '3-4 months',
                    skills: ['Scikit-learn', 'Supervised Learning', 'Unsupervised Learning', 'Model Evaluation'],
                    resources: [
                        { type: 'course', title: 'Machine Learning A-Z', platform: 'Udemy', duration: '10 weeks' },
                        { type: 'course', title: 'Hands-On ML', platform: 'O\'Reilly', duration: '8 weeks' },
                        { type: 'project', title: 'Prediction Model', description: 'Build and deploy an ML model' }
                    ]
                },
                {
                    title: 'Deep Learning & Specialization',
                    duration: '2-3 months',
                    skills: ['TensorFlow', 'Neural Networks', 'Computer Vision', 'NLP'],
                    resources: [
                        { type: 'course', title: 'Deep Learning Specialization', platform: 'Coursera', duration: '12 weeks' },
                        { type: 'course', title: 'TensorFlow Certification', platform: 'TensorFlow.org', duration: '6 weeks' },
                        { type: 'project', title: 'AI Application', description: 'Create an AI-powered application' }
                    ]
                }
            ]
        },
        'UI/UX Designer': {
            description: 'Complete path to becoming a UI/UX designer',
            duration: '4-8 months',
            phases: [
                {
                    title: 'Design Fundamentals',
                    duration: '1-2 months',
                    skills: ['Design Principles', 'Color Theory', 'Typography', 'Layout'],
                    resources: [
                        { type: 'course', title: 'Design Fundamentals', platform: 'Coursera', duration: '4 weeks' },
                        { type: 'course', title: 'Typography Basics', platform: 'Google Fonts', duration: '2 weeks' },
                        { type: 'project', title: 'Design System', description: 'Create a basic design system' }
                    ]
                },
                {
                    title: 'UX Research & Strategy',
                    duration: '2-3 months',
                    skills: ['User Research', 'Personas', 'User Journey Mapping', 'Wireframing'],
                    resources: [
                        { type: 'course', title: 'UX Research Methods', platform: 'Nielsen Norman Group', duration: '6 weeks' },
                        { type: 'course', title: 'User Psychology', platform: 'Interaction Design Foundation', duration: '4 weeks' },
                        { type: 'project', title: 'UX Case Study', description: 'Complete user research and wireframes' }
                    ]
                },
                {
                    title: 'UI Design & Tools',
                    duration: '2-3 months',
                    skills: ['Figma', 'Adobe XD', 'Prototyping', 'Design Systems'],
                    resources: [
                        { type: 'course', title: 'Figma Masterclass', platform: 'Figma Academy', duration: '4 weeks' },
                        { type: 'course', title: 'Advanced Prototyping', platform: 'InVision', duration: '3 weeks' },
                        { type: 'project', title: 'Mobile App Design', description: 'Design a complete mobile app' }
                    ]
                }
            ]
        }
    };

    const careerOptions = Object.keys(roadmaps);
    const currentRoadmap = roadmaps[selectedCareer];

    return (
        <div className="learning-roadmap">
            <div className="container">
                <div className="roadmap-header">
                    <h2>🗺️ Learning Roadmap</h2>
                    <p>Your personalized path to career success</p>
                </div>

                <div className="roadmap-controls">
                    <div className="career-selector">
                        <label>Target Career:</label>
                        <select 
                            value={selectedCareer}
                            onChange={(e) => setSelectedCareer(e.target.value)}
                            className="form-control"
                        >
                            {careerOptions.map(career => (
                                <option key={career} value={career}>{career}</option>
                            ))}
                        </select>
                    </div>
                    
                    <div className="timeframe-selector">
                        <label>Timeframe:</label>
                        <select 
                            value={timeframe}
                            onChange={(e) => setTimeframe(e.target.value)}
                            className="form-control"
                        >
                            <option value="3-months">3 Months (Intensive)</option>
                            <option value="6-months">6 Months (Standard)</option>
                            <option value="12-months">12 Months (Part-time)</option>
                        </select>
                    </div>
                </div>

                <div className="roadmap-overview">
                    <div className="overview-card">
                        <h3>{selectedCareer} Roadmap</h3>
                        <p>{currentRoadmap.description}</p>
                        <div className="roadmap-stats">
                            <div className="stat">
                                <span className="stat-number">{currentRoadmap.phases.length}</span>
                                <span className="stat-label">Learning Phases</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">{currentRoadmap.duration}</span>
                                <span className="stat-label">Total Duration</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">{currentRoadmap.phases.reduce((acc, phase) => acc + phase.resources.length, 0)}</span>
                                <span className="stat-label">Resources</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="roadmap-timeline">
                    {currentRoadmap.phases.map((phase, index) => (
                        <div key={index} className="phase-card">
                            <div className="phase-header">
                                <div className="phase-number">{index + 1}</div>
                                <div className="phase-info">
                                    <h3>{phase.title}</h3>
                                    <span className="phase-duration">Duration: {phase.duration}</span>
                                </div>
                            </div>
                            
                            <div className="phase-skills">
                                <h4>🎯 Skills to Learn:</h4>
                                <div className="skills-tags">
                                    {phase.skills.map(skill => (
                                        <span key={skill} className="skill-tag">{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="phase-resources">
                                <h4>📚 Learning Resources:</h4>
                                <div className="resources-list">
                                    {phase.resources.map((resource, resourceIndex) => (
                                        <div key={resourceIndex} className="resource-item">
                                            <div className="resource-icon">
                                                {resource.type === 'course' ? '📖' : '🚀'}
                                            </div>
                                            <div className="resource-details">
                                                <h5>{resource.title}</h5>
                                                <p>{resource.platform && `Platform: ${resource.platform}`}</p>
                                                <p>{resource.duration && `Duration: ${resource.duration}`}</p>
                                                {resource.description && <p>{resource.description}</p>}
                                            </div>
                                            <button className="btn btn--sm btn--outline">
                                                {resource.type === 'course' ? 'Start Course' : 'View Project'}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="roadmap-actions">
                    <button className="btn btn--primary" onClick={() => navigateTo('dashboard')}>
                        Start Learning Journey
                    </button>
                    <button className="btn btn--outline" onClick={() => navigateTo('guidance')}>
                        Explore Other Careers
                    </button>
                </div>
            </div>
        </div>
    );
}

// Keep all the existing components (MockInterview, CareerAssessment, etc.) - they remain the same
// I'll include just the MockInterview component here for reference, but keep all others as they were:

// Mock Interview Component (keeping the same as before)
function MockInterview({ navigateTo, userProfile }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [transcript, setTranscript] = useState([]);
    const [isCompleted, setIsCompleted] = useState(false);
    const [feedback, setFeedback] = useState('');
    const [isRecording, setIsRecording] = useState(false);

    const interviewQuestions = [
        {
            id: 1,
            category: "General",
            question: "Tell me about yourself and your background.",
            tips: "Keep it professional, focus on relevant experience and skills."
        },
        {
            id: 2,
            category: "Strengths",
            question: "What are your greatest strengths and how do they relate to this role?",
            tips: "Provide specific examples and connect them to job requirements."
        },
        {
            id: 3,
            category: "Experience",
            question: "Describe a challenging project you worked on and how you overcame obstacles.",
            tips: "Use the STAR method: Situation, Task, Action, Result."
        },
        {
            id: 4,
            category: "Technical",
            question: "What technical skills do you bring to this position?",
            tips: "Be specific about technologies and provide examples of how you've used them."
        },
        {
            id: 5,
            category: "Goals",
            question: "Where do you see yourself in 5 years?",
            tips: "Show ambition while staying realistic and relevant to the company."
        },
        {
            id: 6,
            category: "Problem Solving",
            question: "How do you approach solving complex problems?",
            tips: "Describe your methodology and provide a concrete example."
        },
        {
            id: 7,
            category: "Company",
            question: "Why are you interested in working for our company?",
            tips: "Research the company and show genuine interest in their mission."
        },
        {
            id: 8,
            category: "Questions",
            question: "Do you have any questions for me?",
            tips: "Always have thoughtful questions about the role, team, or company culture."
        }
    ];

    const handleStartRecording = () => {
        setIsRecording(true);
        // In a real app, you'd start voice recording here
    };

    const handleStopRecording = () => {
        setIsRecording(false);
        // In a real app, you'd process the voice recording here
    };

    const generateAIFeedback = (answer, question) => {
        // Simple AI feedback simulation
        const feedbacks = [
            "Great answer! You provided specific examples and showed clear thinking.",
            "Good response. Consider adding more specific details to strengthen your answer.",
            "Nice structure. You could improve by connecting your answer more directly to the role.",
            "Excellent use of examples. Your answer demonstrates strong problem-solving skills.",
            "Well articulated. Try to be more concise while maintaining the key points.",
            "Strong answer with good examples. Consider highlighting measurable results.",
        ];
        return feedbacks[Math.floor(Math.random() * feedbacks.length)];
    };

    const handleNextQuestion = () => {
        if (userAnswer.trim() === '') {
            alert('Please provide an answer before proceeding.');
            return;
        }

        const currentQuestion = interviewQuestions[currentQuestionIndex];
        const aiFeedback = generateAIFeedback(userAnswer, currentQuestion.question);
        
        const newEntry = {
            question: currentQuestion.question,
            category: currentQuestion.category,
            answer: userAnswer,
            feedback: aiFeedback,
            timestamp: new Date().toISOString()
        };

        setTranscript([...transcript, newEntry]);
        setUserAnswer('');
        setFeedback(aiFeedback);

        if (currentQuestionIndex < interviewQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setIsCompleted(true);
        }
    };

    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
            // Load previous answer if exists
            const previousAnswer = transcript.find(t => 
                t.question === interviewQuestions[currentQuestionIndex - 1].question
            );
            if (previousAnswer) {
                setUserAnswer(previousAnswer.answer);
            }
        }
    };

    const calculateScore = () => {
        // Simple scoring based on answer length and keywords
        let totalScore = 0;
        transcript.forEach(entry => {
            let score = Math.min(entry.answer.length / 20, 10); // Base score on length
            if (entry.answer.toLowerCase().includes('experience')) score += 1;
            if (entry.answer.toLowerCase().includes('project')) score += 1;
            if (entry.answer.toLowerCase().includes('team')) score += 1;
            if (entry.answer.toLowerCase().includes('challenge')) score += 1;
            totalScore += Math.min(score, 10);
        });
        return Math.round(totalScore / transcript.length);
    };

    const restartInterview = () => {
        setCurrentQuestionIndex(0);
        setUserAnswer('');
        setTranscript([]);
        setIsCompleted(false);
        setFeedback('');
    };

    if (isCompleted) {
        const finalScore = calculateScore();
        return (
            <div className="mock-interview-results">
                <div className="container">
                    <div className="results-header">
                        <h2>🎉 Interview Completed!</h2>
                        <div className="score-display">
                            <h3>Overall Score: {finalScore}/10</h3>
                            <div className="score-bar">
                                <div 
                                    className="score-fill" 
                                    style={{width: `${finalScore * 10}%`}}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <div className="interview-transcript">
                        <h3>Interview Summary</h3>
                        {transcript.map((entry, index) => (
                            <div key={index} className="transcript-entry">
                                <div className="question-section">
                                    <span className="category-badge">{entry.category}</span>
                                    <h4>Q: {entry.question}</h4>
                                </div>
                                <div className="answer-section">
                                    <p><strong>Your Answer:</strong> {entry.answer}</p>
                                    <div className="ai-feedback">
                                        <strong>AI Feedback:</strong> {entry.feedback}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="results-actions">
                        <button className="btn btn--primary" onClick={restartInterview}>
                            Take Another Interview
                        </button>
                        <button 
                            className="btn btn--secondary"
                            onClick={() => navigateTo('dashboard')}
                        >
                            Go to Dashboard
                        </button>
                        <button 
                            className="btn btn--outline"
                            onClick={() => navigateTo('home')}
                        >
                            Back to Home
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mock-interview">
            <div className="container">
                <div className="interview-header">
                    <h2>🤖 AI Mock Interview</h2>
                    <p>Practice your interview skills with our AI advisor</p>
                    <div className="progress-indicator">
                        <span>Question {currentQuestionIndex + 1} of {interviewQuestions.length}</span>
                        <div className="progress-bar">
                            <div 
                                className="progress-fill"
                                style={{width: `${((currentQuestionIndex + 1) / interviewQuestions.length) * 100}%`}}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="current-question">
                    <div className="question-category">
                        <span className="category-badge">
                            {interviewQuestions[currentQuestionIndex].category}
                        </span>
                    </div>
                    <h3 className="question-text">
                        {interviewQuestions[currentQuestionIndex].question}
                    </h3>
                    <div className="question-tips">
                        <h4>💡 Tips:</h4>
                        <p>{interviewQuestions[currentQuestionIndex].tips}</p>
                    </div>
                </div>

                <div className="answer-section">
                    <div className="recording-controls">
                        <button 
                            className={`record-btn ${isRecording ? 'recording' : ''}`}
                            onClick={isRecording ? handleStopRecording : handleStartRecording}
                        >
                            {isRecording ? '⏹️ Stop Recording' : '🎤 Start Recording'}
                        </button>
                        <span className="recording-status">
                            {isRecording ? 'Recording...' : 'Click to record your answer'}
                        </span>
                    </div>

                    <textarea
                        className="answer-input"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder="Type your answer here or use voice recording..."
                        rows={6}
                    />

                    <div className="character-count">
                        {userAnswer.length} characters
                    </div>
                </div>

                {feedback && (
                    <div className="ai-feedback-box">
                        <h4>🤖 AI Feedback on Previous Answer:</h4>
                        <p>{feedback}</p>
                    </div>
                )}

                <div className="interview-navigation">
                    <button 
                        className="btn btn--outline"
                        onClick={() => navigateTo('home')}
                    >
                        Exit Interview
                    </button>
                    
                    {currentQuestionIndex > 0 && (
                        <button 
                            className="btn btn--secondary"
                            onClick={handlePreviousQuestion}
                        >
                            Previous Question
                        </button>
                    )}
                    
                    <button 
                        className="btn btn--primary"
                        onClick={handleNextQuestion}
                        disabled={userAnswer.trim() === ''}
                    >
                        {currentQuestionIndex === interviewQuestions.length - 1 ? 'Complete Interview' : 'Next Question'}
                    </button>
                </div>

                {transcript.length > 0 && (
                    <div className="mini-transcript">
                        <h4>Answered Questions ({transcript.length})</h4>
                        <div className="answered-questions">
                            {transcript.map((entry, index) => (
                                <div key={index} className="mini-transcript-item">
                                    <span className="mini-category">{entry.category}</span>
                                    <span className="checkmark">✅</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// Career Assessment Component (same as before)
function CareerAssessment({ navigateTo, setAssessmentResults }) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);
    const [results, setResults] = useState(null);

    const questions = [
        {id: 1, question: "I prefer working in a team rather than alone", type: "agree_disagree"},
        {id: 2, question: "I enjoy solving complex analytical problems", type: "agree_disagree"},
        {id: 3, question: "I like creating visual designs and layouts", type: "agree_disagree"},
        {id: 4, question: "I am comfortable with public speaking and presentations", type: "agree_disagree"},
        {id: 5, question: "I enjoy working with data and statistics", type: "agree_disagree"},
        {id: 6, question: "I prefer structured work environments with clear guidelines", type: "agree_disagree"},
        {id: 7, question: "I like to stay updated with the latest technology trends", type: "agree_disagree"},
        {id: 8, question: "I enjoy mentoring and helping others learn", type: "agree_disagree"},
        {id: 9, question: "I prefer flexible work schedules", type: "agree_disagree"},
        {id: 10, question: "I am detail-oriented and thorough in my work", type: "agree_disagree"}
    ];

    const handleAnswer = (value) => {
        const newAnswers = {...answers, [questions[currentQuestion].id]: value};
        setAnswers(newAnswers);
        
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            calculateResults(newAnswers);
        }
    };

    const calculateResults = (finalAnswers) => {
        const calculatedResults = calculateCareerMatch(finalAnswers);
        setResults(calculatedResults);
        setAssessmentResults(calculatedResults);
        setShowResults(true);
    };

    const calculateCareerMatch = (answers) => {
        const scores = {
            'Data Scientist': 0,
            'Full Stack Developer': 0,
            'UI/UX Designer': 0,
            'Product Manager': 0,
            'DevOps Engineer': 0,
            'AI/ML Engineer': 0,
            'Cybersecurity Specialist': 0,
            'Cloud Architect': 0
        };

        // Enhanced scoring logic based on answers
        Object.entries(answers).forEach(([questionId, answer]) => {
            const qId = parseInt(questionId);
            const value = parseInt(answer);
            
            switch(qId) {
                case 1: // Team vs individual work
                    if (value >= 4) {
                        scores['Product Manager'] += 2;
                        scores['UI/UX Designer'] += 1;
                    } else {
                        scores['Data Scientist'] += 2;
                        scores['Full Stack Developer'] += 1;
                    }
                    break;
                case 2: // Analytical problems
                    if (value >= 4) {
                        scores['Data Scientist'] += 3;
                        scores['AI/ML Engineer'] += 3;
                        scores['DevOps Engineer'] += 1;
                    }
                    break;
                case 3: // Visual design
                    if (value >= 4) {
                        scores['UI/UX Designer'] += 3;
                        scores['Product Manager'] += 1;
                    }
                    break;
                case 4: // Public speaking
                    if (value >= 4) {
                        scores['Product Manager'] += 3;
                        scores['Cybersecurity Specialist'] += 1;
                    }
                    break;
                case 5: // Data and statistics
                    if (value >= 4) {
                        scores['Data Scientist'] += 3;
                        scores['AI/ML Engineer'] += 2;
                    }
                    break;
                case 6: // Structured environment
                    if (value >= 4) {
                        scores['DevOps Engineer'] += 2;
                        scores['Cybersecurity Specialist'] += 2;
                    }
                    break;
                case 7: // Technology trends
                    if (value >= 4) {
                        scores['Full Stack Developer'] += 2;
                        scores['AI/ML Engineer'] += 2;
                        scores['Cloud Architect'] += 2;
                    }
                    break;
                case 8: // Mentoring others
                    if (value >= 4) {
                        scores['Product Manager'] += 2;
                        scores['UI/UX Designer'] += 1;
                    }
                    break;
                case 9: // Flexible schedule
                    if (value >= 4) {
                        scores['Full Stack Developer'] += 2;
                        scores['UI/UX Designer'] += 2;
                    }
                    break;
                case 10: // Detail-oriented
                    if (value >= 4) {
                        scores['Cybersecurity Specialist'] += 3;
                        scores['DevOps Engineer'] += 2;
                        scores['Data Scientist'] += 1;
                    }
                    break;
            }
        });

        return Object.entries(scores)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3)
            .map(([career, score]) => ({career, score: Math.min(score, 10)}));
    };

    if (showResults) {
        return (
            <div className="assessment-results">
                <div className="container">
                    <div className="results-content">
                        <h2>Your Assessment Results</h2>
                        <p>Based on your responses, here are your top career matches:</p>
                        <div className="career-matches">
                            {results && results.map((result, index) => (
                                <div key={index} className="career-match">
                                    <h3>#{index + 1} {result.career}</h3>
                                    <div className="match-score">
                                        <div className="score-bar">
                                            <div 
                                                className="score-fill" 
                                                style={{width: `${(result.score / 10) * 100}%`}}
                                            ></div>
                                        </div>
                                        <span>{result.score}/10 match</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="results-actions">
                            <button 
                                className="btn btn--primary"
                                onClick={() => navigateTo('login')}
                            >
                                Login to Get Personalized Learning Path
                            </button>
                            <button 
                                className="btn btn--outline"
                                onClick={() => navigateTo('guidance')}
                            >
                                Explore All Careers
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="assessment-quiz">
            <div className="container">
                <div className="quiz-content">
                    <div className="quiz-header">
                        <h2>Career Assessment</h2>
                        <div className="progress-bar">
                            <div 
                                className="progress-fill"
                                style={{width: `${((currentQuestion + 1) / questions.length) * 100}%`}}
                            ></div>
                        </div>
                        <span className="progress-text">
                            Question {currentQuestion + 1} of {questions.length}
                        </span>
                    </div>
                    
                    <div className="quiz-question">
                        <h3>{questions[currentQuestion].question}</h3>
                        <div className="answer-options">
                            {[1, 2, 3, 4, 5].map(value => (
                                <button
                                    key={value}
                                    className="answer-option"
                                    onClick={() => handleAnswer(value)}
                                >
                                    <span className="option-number">{value}</span>
                                    <span className="option-label">
                                        {value === 1 ? 'Strongly Disagree' :
                                         value === 2 ? 'Disagree' :
                                         value === 3 ? 'Neutral' :
                                         value === 4 ? 'Agree' : 'Strongly Agree'}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <div className="quiz-navigation">
                        <button 
                            className="btn btn--outline"
                            onClick={() => navigateTo('home')}
                        >
                            Exit Assessment
                        </button>
                        {currentQuestion > 0 && (
                            <button 
                                className="btn btn--secondary"
                                onClick={() => setCurrentQuestion(currentQuestion - 1)}
                            >
                                Previous
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Skills Input Component (same as before)
function SkillsInput({ navigateTo, userSkills, setUserSkills }) {
    const [selectedSkills, setSelectedSkills] = useState(userSkills || []);

    const skillCategories = [
        {name: "Programming", skills: ["Python", "JavaScript", "Java", "C++", "React", "Node.js", "SQL"]},
        {name: "Design", skills: ["UI/UX Design", "Graphic Design", "Figma", "Adobe Creative Suite", "Prototyping"]},
        {name: "Data & Analytics", skills: ["Data Analysis", "Machine Learning", "Statistics", "Excel", "Tableau", "R"]},
        {name: "Business", skills: ["Project Management", "Strategy", "Marketing", "Sales", "Leadership", "Communication"]},
        {name: "Cloud & DevOps", skills: ["AWS", "Azure", "Docker", "Kubernetes", "Jenkins", "Linux"]},
        {name: "Security", skills: ["Cybersecurity", "Network Security", "Risk Assessment", "Penetration Testing"]}
    ];

    const handleSkillToggle = (skill, level) => {
        const existingSkill = selectedSkills.find(s => s.name === skill);
        let newSkills;
        
        if (existingSkill) {
            if (existingSkill.level === level) {
                // Remove skill if same level clicked
                newSkills = selectedSkills.filter(s => s.name !== skill);
            } else {
                // Update level
                newSkills = selectedSkills.map(s => 
                    s.name === skill ? {...s, level} : s
                );
            }
        } else {
            // Add new skill
            newSkills = [...selectedSkills, {name: skill, level}];
        }
        
        setSelectedSkills(newSkills);
    };

    const handleSave = () => {
        setUserSkills(selectedSkills);
        localStorage.setItem('careerCompassSkills', JSON.stringify(selectedSkills));
        navigateTo('home');
    };

    return (
        <div className="skills-input">
            <div className="container">
                <div className="skills-content">
                    <h2>Tell Us About Your Skills</h2>
                    <p>Select your skills and indicate your experience level</p>
                    
                    {skillCategories.map(category => (
                        <div key={category.name} className="skill-category">
                            <h3>{category.name}</h3>
                            <div className="skills-grid">
                                {category.skills.map(skill => {
                                    const userSkill = selectedSkills.find(s => s.name === skill);
                                    return (
                                        <div key={skill} className="skill-item">
                                            <span className="skill-name">{skill}</span>
                                            <div className="skill-levels">
                                                {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                                                    <button
                                                        key={level}
                                                        className={`skill-level ${
                                                            userSkill?.level === level ? 'active' : ''
                                                        }`}
                                                        onClick={() => handleSkillToggle(skill, level)}
                                                    >
                                                        {level.charAt(0)}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                    
                    <div className="skills-actions">
                        <button className="btn btn--primary" onClick={handleSave}>
                            Save Skills ({selectedSkills.length} selected)
                        </button>
                        <button 
                            className="btn btn--outline" 
                            onClick={() => navigateTo('home')}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Career Guidance Component (same as before)
function CareerGuidance({ navigateTo }) {
    const techCareers = [
        {title: "AI/ML Engineer", salary: "$120,000 - $200,000", skills: ["Python", "TensorFlow", "Machine Learning", "Data Science"], demand: "Very High", description: "Develop AI algorithms and machine learning models"},
        {title: "Data Scientist", salary: "$100,000 - $180,000", skills: ["Python", "R", "SQL", "Statistics"], demand: "High", description: "Analyze complex data to derive business insights"},
        {title: "Full Stack Developer", salary: "$80,000 - $150,000", skills: ["JavaScript", "React", "Node.js", "SQL"], demand: "High", description: "Build complete web applications from frontend to backend"},
        {title: "Cloud Architect", salary: "$110,000 - $200,000", skills: ["AWS", "Azure", "Docker", "Kubernetes"], demand: "Very High", description: "Design and implement cloud infrastructure solutions"},
        {title: "DevOps Engineer", salary: "$90,000 - $170,000", skills: ["Docker", "Jenkins", "AWS", "Linux"], demand: "High", description: "Automate development and deployment processes"},
        {title: "Cybersecurity Specialist", salary: "$95,000 - $160,000", skills: ["Network Security", "Penetration Testing", "Risk Assessment"], demand: "Very High", description: "Protect systems and data from cyber threats"},
        {title: "UI/UX Designer", salary: "$70,000 - $130,000", skills: ["Figma", "Adobe XD", "User Research", "Prototyping"], demand: "High", description: "Design user interfaces and improve user experiences"},
        {title: "Product Manager", salary: "$100,000 - $180,000", skills: ["Product Strategy", "Analytics", "Communication"], demand: "High", description: "Guide product development and strategy"}
    ];

    const getDemandClass = (demand) => {
        return demand === 'Very High' ? 'status--success' : 'status--info';
    };

    return (
        <div className="career-guidance">
            <div className="container">
                <div className="guidance-header">
                    <h2>Career Guidance</h2>
                    <p>Explore popular tech careers and their requirements</p>
                </div>
                
                <div className="careers-grid">
                    {techCareers.map((career, index) => (
                        <div key={index} className="career-card">
                            <div className="career-card__header">
                                <h3>{career.title}</h3>
                                <span className={`status ${getDemandClass(career.demand)}`}>
                                    {career.demand} Demand
                                </span>
                            </div>
                            <div className="career-card__body">
                                <p className="career-description">{career.description}</p>
                                <div className="salary-range">
                                    <strong>💰 {career.salary}</strong>
                                </div>
                                <div className="required-skills">
                                    <h4>Required Skills:</h4>
                                    <div className="skills-tags">
                                        {career.skills.map(skill => (
                                            <span key={skill} className="skill-tag">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Market Insights Component (same as before)
function MarketInsights({ navigateTo }) {
    const [chartsInitialized, setChartsInitialized] = useState(false);

    useEffect(() => {
        if (!chartsInitialized && typeof window.Chart !== 'undefined') {
            setChartsInitialized(true);
            setTimeout(() => {
                createSalaryChart();
                createDemandChart();
            }, 100);
        }
    }, [chartsInitialized]);

    const createSalaryChart = () => {
        const ctx = document.getElementById('salaryChart');
        if (!ctx || typeof window.Chart === 'undefined') return;

        new window.Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['AI Engineer', 'Data Scientist', 'Cloud Architect', 'Full Stack Dev', 'DevOps', 'Cybersecurity', 'Product Manager', 'UX Designer'],
                datasets: [{
                    label: 'Average Salary ($)',
                    data: [150000, 140000, 155000, 115000, 130000, 125000, 140000, 100000],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + (value / 1000) + 'K';
                            }
                        }
                    }
                }
            }
        });
    };

    const createDemandChart = () => {
        const ctx = document.getElementById('demandChart');
        if (!ctx || typeof window.Chart === 'undefined') return;

        new window.Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Very High Demand', 'High Demand', 'Moderate Demand'],
                datasets: [{
                    data: [40, 50, 10],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    };

    return (
        <div className="market-insights">
            <div className="container">
                <h2>Market Insights</h2>
                <p>Latest data on tech job market trends and salaries</p>
                
                <div className="insights-grid">
                    <div className="insight-card">
                        <h3>Average Tech Salaries by Role</h3>
                        <div className="chart-container" style={{position: 'relative', height: '300px'}}>
                            <canvas id="salaryChart"></canvas>
                        </div>
                    </div>
                    
                    <div className="insight-card">
                        <h3>Job Market Demand</h3>
                        <div className="chart-container" style={{position: 'relative', height: '300px'}}>
                            <canvas id="demandChart"></canvas>
                        </div>
                    </div>
                </div>
                
                <div className="market-stats">
                    <div className="stat-item">
                        <h4>📈 Job Growth</h4>
                        <p>Tech jobs are growing 3x faster than other industries</p>
                    </div>
                    <div className="stat-item">
                        <h4>🎯 Most In-Demand Skills</h4>
                        <p>Python, JavaScript, Cloud Computing, Machine Learning</p>
                    </div>
                    <div className="stat-item">
                        <h4>🌟 Emerging Roles</h4>
                        <p>AI/ML Engineers, Cloud Architects, Data Scientists</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Google Login Component (same as before)
function GoogleLogin({ navigateTo, handleLogin }) {
    const [isLoading, setIsLoading] = useState(false);

    const simulateGoogleLogin = () => {
        setIsLoading(true);
        
        // Simulate API call
        setTimeout(() => {
            const userData = {
                id: 'user123',
                name: 'John Doe',
                email: 'john.doe@gmail.com',
                picture: 'https://via.placeholder.com/40'
            };
            
            handleLogin(userData);
            setIsLoading(false);
        }, 2000);
    };

    return (
        <div className="login-page">
            <div className="container">
                <div className="login-content">
                    <div className="login-card">
                        <h2>Sign in to Career Compass</h2>
                        <p>Access personalized learning paths and track your progress</p>
                        
                        <button 
                            className="google-login-btn"
                            onClick={simulateGoogleLogin}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span>Signing in...</span>
                            ) : (
                                <>
                                    <svg className="google-icon" viewBox="0 0 24 24" width="20" height="20">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                    </svg>
                                    Continue with Google
                                </>
                            )}
                        </button>
                        
                        <div className="login-footer">
                            <button 
                                className="btn btn--outline"
                                onClick={() => navigateTo('home')}
                            >
                                Back to Home
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Profile Setup Component (same as before)
function ProfileSetup({ navigateTo, handleProfileSetup, userSkills }) {
    const [profile, setProfile] = useState({
        name: '',
        age: '',
        location: '',
        experience: '',
        interestedAreas: [],
        desiredCareer: ''
    });

    const interestedAreas = ['Technology', 'Business', 'Design', 'Data Science', 'Marketing', 'Healthcare'];
    const careerOptions = ['Software Development', 'Data Science', 'Product Management', 'UI/UX Design', 'DevOps', 'Cybersecurity'];

    const handleSubmit = (e) => {
        e.preventDefault();
        const completeProfile = {
            ...profile,
            skills: userSkills,
            createdAt: new Date().toISOString()
        };
        handleProfileSetup(completeProfile);
    };

    const toggleInterestedArea = (area) => {
        const updated = profile.interestedAreas.includes(area)
            ? profile.interestedAreas.filter(a => a !== area)
            : [...profile.interestedAreas, area];
        setProfile({...profile, interestedAreas: updated});
    };

    return (
        <div className="profile-setup">
            <div className="container">
                <div className="profile-content">
                    <h2>Complete Your Profile</h2>
                    <p>Help us personalize your learning experience</p>
                    
                    <form onSubmit={handleSubmit} className="profile-form">
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                className="form-control"
                                value={profile.name}
                                onChange={(e) => setProfile({...profile, name: e.target.value})}
                                required
                            />
                        </div>
                        
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Age</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={profile.age}
                                    onChange={(e) => setProfile({...profile, age: e.target.value})}
                                    min="16"
                                    max="70"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Experience Level</label>
                                <select
                                    className="form-control"
                                    value={profile.experience}
                                    onChange={(e) => setProfile({...profile, experience: e.target.value})}
                                    required
                                >
                                    <option value="">Select experience</option>
                                    <option value="Entry Level">Entry Level (0-2 years)</option>
                                    <option value="Mid Level">Mid Level (2-5 years)</option>
                                    <option value="Senior Level">Senior Level (5+ years)</option>
                                </select>
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Location</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="City, Country"
                                value={profile.location}
                                onChange={(e) => setProfile({...profile, location: e.target.value})}
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Interested Areas</label>
                            <div className="checkbox-grid">
                                {interestedAreas.map(area => (
                                    <label key={area} className="checkbox-item">
                                        <input
                                            type="checkbox"
                                            checked={profile.interestedAreas.includes(area)}
                                            onChange={() => toggleInterestedArea(area)}
                                        />
                                        <span>{area}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Desired Career Path</label>
                            <select
                                className="form-control"
                                value={profile.desiredCareer}
                                onChange={(e) => setProfile({...profile, desiredCareer: e.target.value})}
                                required
                            >
                                <option value="">Select career path</option>
                                {careerOptions.map(career => (
                                    <option key={career} value={career}>{career}</option>
                                ))}
                            </select>
                        </div>
                        
                        <div className="form-actions">
                            <button type="submit" className="btn btn--primary btn--full-width">
                                Complete Setup
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

// Learning Dashboard Component (same as before)
function LearningDashboard({ navigateTo, userProfile }) {
    const [progress, setProgress] = useState({
        dailyHours: 0,
        weeklyHours: 0,
        completedTasks: 0,
        totalTasks: 15
    });

    const [learningModules, setLearningModules] = useState([
        {
            id: 1,
            title: "Python Programming Fundamentals",
            platform: "Coursera",
            duration: "4 weeks",
            progress: 75,
            tasks: [
                {name: "Variables and Data Types", completed: true},
                {name: "Control Structures", completed: true},
                {name: "Functions", completed: true},
                {name: "File Handling", completed: false},
                {name: "Final Project", completed: false}
            ]
        },
        {
            id: 2,
            title: "Machine Learning Basics",
            platform: "edX",
            duration: "6 weeks",
            progress: 45,
            tasks: [
                {name: "Introduction to ML", completed: true},
                {name: "Supervised Learning", completed: true},
                {name: "Unsupervised Learning", completed: false},
                {name: "Model Evaluation", completed: false},
                {name: "Capstone Project", completed: false}
            ]
        }
    ]);

    useEffect(() => {
        // Create progress chart
        if (typeof window.Chart !== 'undefined') {
            setTimeout(() => {
                createProgressChart();
            }, 100);
        }
    }, []);

    const createProgressChart = () => {
        const ctx = document.getElementById('progressChart');
        if (!ctx || typeof window.Chart === 'undefined') return;

        new window.Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Study Hours',
                    data: [2, 3, 1.5, 4, 2.5, 3.5, 2],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5
                    }
                }
            }
        });
    };

    const toggleTaskCompletion = (moduleId, taskIndex) => {
        setLearningModules(modules => 
            modules.map(module => {
                if (module.id === moduleId) {
                    const updatedTasks = module.tasks.map((task, index) => 
                        index === taskIndex ? {...task, completed: !task.completed} : task
                    );
                    const completedCount = updatedTasks.filter(t => t.completed).length;
                    const newProgress = (completedCount / updatedTasks.length) * 100;
                    return {...module, tasks: updatedTasks, progress: newProgress};
                }
                return module;
            })
        );
    };

    return (
        <div className="learning-dashboard">
            <div className="container">
                <div className="dashboard-header">
                    <h2>Welcome back, {userProfile?.name || 'User'}!</h2>
                    <p>Track your learning progress and continue your journey</p>
                </div>
                
                <div className="dashboard-stats">
                    <div className="stat-card">
                        <div className="stat-icon">📚</div>
                        <div className="stat-info">
                            <h3>Active Courses</h3>
                            <p>{learningModules.length}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">✅</div>
                        <div className="stat-info">
                            <h3>Completed Tasks</h3>
                            <p>{progress.completedTasks} / {progress.totalTasks}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">⏱️</div>
                        <div className="stat-info">
                            <h3>This Week</h3>
                            <p>18.5 hours</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">🔥</div>
                        <div className="stat-info">
                            <h3>Streak</h3>
                            <p>7 days</p>
                        </div>
                    </div>
                </div>
                
                <div className="dashboard-content">
                    <div className="main-content">
                        <div className="learning-modules">
                            <h3>Your Learning Path</h3>
                            {learningModules.map(module => (
                                <div key={module.id} className="module-card">
                                    <div className="module-header">
                                        <h4>{module.title}</h4>
                                        <span className="platform-badge">{module.platform}</span>
                                    </div>
                                    <div className="module-progress">
                                        <div className="progress-bar">
                                            <div 
                                                className="progress-fill"
                                                style={{width: `${module.progress}%`}}
                                            ></div>
                                        </div>
                                        <span>{Math.round(module.progress)}% complete</span>
                                    </div>
                                    <div className="module-tasks">
                                        {module.tasks.map((task, index) => (
                                            <div key={index} className="task-item">
                                                <label className="task-checkbox">
                                                    <input
                                                        type="checkbox"
                                                        checked={task.completed}
                                                        onChange={() => toggleTaskCompletion(module.id, index)}
                                                    />
                                                    <span className={`task-name ${task.completed ? 'completed' : ''}`}>
                                                        {task.name}
                                                    </span>
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="sidebar-content">
                        <div className="progress-chart-card">
                            <h3>Weekly Progress</h3>
                            <div className="chart-container" style={{position: 'relative', height: '200px'}}>
                                <canvas id="progressChart"></canvas>
                            </div>
                        </div>
                        
                        <div className="achievements-card">
                            <h3>Recent Achievements</h3>
                            <div className="achievements">
                                <div className="achievement">
                                    <span className="achievement-icon">🎯</span>
                                    <span>Completed Python Basics</span>
                                </div>
                                <div className="achievement">
                                    <span className="achievement-icon">📊</span>
                                    <span>7-day Learning Streak</span>
                                </div>
                                <div className="achievement">
                                    <span className="achievement-icon">🚀</span>
                                    <span>Started ML Course</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Footer Component (same as before)
function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>Career Compass</h4>
                        <p>Your path to career success</p>
                    </div>
                    <div className="footer-section">
                        <h4>Resources</h4>
                        <a href="#" target="_blank">Career Guide</a>
                        <a href="#" target="_blank">Learning Paths</a>
                        <a href="#" target="_blank">Job Market</a>
                    </div>
                    <div className="footer-section">
                        <h4>Support</h4>
                        <a href="#" target="_blank">Help Center</a>
                        <a href="#" target="_blank">Contact Us</a>
                        <a href="#" target="_blank">Privacy Policy</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Career Compass. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default App
