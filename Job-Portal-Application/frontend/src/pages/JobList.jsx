import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const JobList = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await axios.get('http://localhost:3000/jobs', { 
                    headers: { 'Accept': 'application/json' },
                    withCredentials: true 
                });
                setJobs(res.data.jobs || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="loader-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column'}}>
            <div className="loader" style={{width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
            <p style={{marginTop: '20px', fontWeight: '600', color: '#4f46e5'}}>Finding the best roles for you...</p>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
    );

    return (
        <div className="jobs-page-v4" style={{paddingTop: '120px', paddingBottom: '100px'}}>
            <div className="container">
                <header className="jobs-header-v4" style={{marginBottom: '60px', textAlign: 'center'}}>
                    <h1 style={{fontSize: '3rem', marginBottom: '16px'}}>Explore <span className="text-gradient">Opportunities</span></h1>
                    <p style={{color: '#64748b', fontSize: '1.2rem', marginBottom: '40px'}}>Discover roles that align with your passion and skill set.</p>
                    
                    <div className="search-bar-v4" style={{maxWidth: '700px'}}>
                        <div className="search-field">
                            <i className="fas fa-search"></i>
                            <input 
                                type="text" 
                                placeholder="Search by job title or company name..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </header>

                <div className="job-board-layout">
                    <aside className="filter-sidebar-v4">
                        <div className="filter-group">
                            <h4>Employment Type</h4>
                            <div className="filter-options">
                                <label className="filter-option"><input type="checkbox" /> Full-time</label>
                                <label className="filter-option"><input type="checkbox" /> Remote</label>
                                <label className="filter-option"><input type="checkbox" /> Contract</label>
                            </div>
                        </div>
                        <div className="filter-group">
                            <h4>Salary Range</h4>
                            <div className="filter-options">
                                <label className="filter-option"><input type="checkbox" /> $50k - $80k</label>
                                <label className="filter-option"><input type="checkbox" /> $80k - $120k</label>
                                <label className="filter-option"><input type="checkbox" /> $120k+</label>
                            </div>
                        </div>
                    </aside>

                    <main className="job-list-v4">
                        {filteredJobs.map((job, idx) => (
                            <div key={job._id} className="job-card-v4" style={{animationDelay: `${idx * 0.1}s`}}>
                                <div className="job-info-v4">
                                    <div className="company-logo-v4">{job.company[0].toUpperCase()}</div>
                                    <div className="job-meta-v4">
                                        <h3>{job.title}</h3>
                                        <p>
                                            <span style={{color: '#4f46e5', fontWeight: '700'}}>{job.company}</span>
                                            <span><i className="fas fa-map-marker-alt"></i> {job.location}</span>
                                            <span><i className="fas fa-wallet"></i> {job.salary}</span>
                                        </p>
                                        <div className="job-tags-v4">
                                            <span className="tag-v4 tag-premium">{job.type}</span>
                                            <span className="tag-v4">{job.category}</span>
                                            <span className="tag-v4">{job.workMode}</span>
                                        </div>
                                    </div>
                                </div>
                                <Link to={`/jobs/${job._id}`} className="btn btn-outline">View Details</Link>
                            </div>
                        ))}

                        {filteredJobs.length === 0 && (
                            <div className="empty-state" style={{textAlign: 'center', padding: '100px 0'}}>
                                <i className="fas fa-search" style={{fontSize: '3rem', color: '#cbd5e1', marginBottom: '24px'}}></i>
                                <h3 style={{fontSize: '1.5rem', marginBottom: '8px'}}>No results found</h3>
                                <p style={{color: '#64748b'}}>Try adjusting your filters or search terms.</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default JobList;
