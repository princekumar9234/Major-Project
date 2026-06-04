import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-v4">
            <header className="hero-v4">
                <div className="container">
                    <span className="hero-tag animate-in">#1 Job Platform for Visionaries</span>
                    <h1 className="animate-in">Find the job that <span className="text-gradient">actually</span> matters.</h1>
                    <p className="animate-in">We connect elite talent with high-growth companies. No spam, only high-quality opportunities tailored to your career goals.</p>
                    
                    <div className="search-bar-v4 animate-in">
                        <div className="search-field">
                            <i className="fas fa-search"></i>
                            <input type="text" placeholder="Job title or keyword" />
                        </div>
                        <div className="search-field">
                            <i className="fas fa-map-marker-alt"></i>
                            <input type="text" placeholder="Location" />
                        </div>
                        <Link to="/jobs" className="btn btn-primary">Search Jobs</Link>
                    </div>

                    <div className="hero-stats animate-in" style={{marginTop: '60px', display: 'flex', justifyContent: 'center', gap: '48px'}}>
                        <div className="stat-item">
                            <strong style={{fontSize: '2rem', display: 'block'}}>12k+</strong>
                            <span style={{color: '#64748b', fontWeight: '500'}}>Active Jobs</span>
                        </div>
                        <div className="stat-item">
                            <strong style={{fontSize: '2rem', display: 'block'}}>8k+</strong>
                            <span style={{color: '#64748b', fontWeight: '500'}}>Startups</span>
                        </div>
                        <div className="stat-item">
                            <strong style={{fontSize: '2rem', display: 'block'}}>95%</strong>
                            <span style={{color: '#64748b', fontWeight: '500'}}>Success Rate</span>
                        </div>
                    </div>
                </div>
            </header>

            <section className="features-v4">
                <div className="container">
                    <div className="section-title">
                        <h2>Why professionals choose us</h2>
                        <p>We've built a platform that puts talent first, making the hiring process transparent and fast.</p>
                    </div>

                    <div className="feature-grid">
                        <div className="feature-card">
                            <div className="feature-icon"><i className="fas fa-bolt"></i></div>
                            <h3>Instant Applications</h3>
                            <p>Apply to your favorite roles with a single click using your verified profile.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"><i className="fas fa-shield-alt"></i></div>
                            <h3>Verified Employers</h3>
                            <p>Every company on our platform is thoroughly vetted to ensure legitimate opportunities.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"><i className="fas fa-chart-line"></i></div>
                            <h3>Career Insights</h3>
                            <p>Get data-driven insights on salary trends and required skills for your target roles.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-v4" style={{backgroundColor: '#eef2ff', padding: '100px 0'}}>
                <div className="container" style={{textAlign: 'center'}}>
                    <h2 style={{fontSize: '2.5rem', marginBottom: '24px'}}>Ready to level up your career?</h2>
                    <p style={{fontSize: '1.2rem', color: '#475569', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px'}}>Join 50,000+ professionals who have found their dream roles through JobHub.</p>
                    <div style={{display: 'flex', justifyContent: 'center', gap: '16px'}}>
                        <Link to="/auth/register" className="btn btn-primary">Create Your Profile</Link>
                        <Link to="/jobs" className="btn btn-outline">Browse Vacancies</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
