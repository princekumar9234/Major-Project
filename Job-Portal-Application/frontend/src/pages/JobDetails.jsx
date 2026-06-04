import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const JobDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/jobs/${id}`, { 
                    headers: { 'Accept': 'application/json' },
                    withCredentials: true 
                });
                setJob(res.data.job);
                setApplied(res.data.hasApplied);
            } catch (err) {
                setError('Job not found or server error');
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleApply = async () => {
        if (!user) {
            navigate('/auth/login');
            return;
        }
        if (user.role !== 'job_seeker') {
            alert('Only Job Seekers can apply for jobs.');
            return;
        }

        setApplying(true);
        try {
            const res = await axios.post(`http://localhost:3000/jobs/${id}/apply`, {}, {
                headers: { 'Accept': 'application/json' },
                withCredentials: true
            });
            if (res.data.success) {
                setApplied(true);
                alert('Application submitted successfully!');
            }
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to apply');
        } finally {
            setApplying(false);
        }
    };

    if (loading) return (
        <div className="loader-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column'}}>
            <div className="loader" style={{width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
            <p style={{marginTop: '20px', fontWeight: '600', color: '#4f46e5'}}>Loading job details...</p>
        </div>
    );

    if (error) return (
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
            <i className="fas fa-exclamation-circle" style={{fontSize: '3rem', color: '#ef4444', marginBottom: '24px'}}></i>
            <h3>{error}</h3>
            <button onClick={() => navigate('/jobs')} className="btn btn-primary mt-4">Back to Jobs</button>
        </div>
    );

    if (!job) return null;

    // Generate Google Maps URL
    const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(job.location)}&output=embed`;

    return (
        <div className="job-details-page-v4">
            <header className="details-hero-v4">
                <div className="container">
                    <div className="details-hero-flex-v4 animate-in">
                        <div className="details-logo-v4">
                            {job.company[0].toUpperCase()}
                        </div>
                        <div className="details-header-v4">
                            <span className="role-badge" style={{background: 'var(--primary-light)', color: 'var(--primary)'}}>
                                {job.type} • {job.workMode}
                            </span>
                            <h1>{job.title}</h1>
                            <div className="details-meta-v4">
                                <span><i className="fas fa-building"></i> {job.company}</span>
                                <span><i className="fas fa-map-marker-alt"></i> {job.location}</span>
                                <span><i className="fas fa-calendar-alt"></i> Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container">
                <div className="details-grid-v4">
                    <div className="details-main-v4 animate-in" style={{animationDelay: '0.1s'}}>
                        <section className="details-card-v4">
                            <h3><i className="fas fa-align-left"></i> Job Description</h3>
                            <div className="description-text-v4">
                                {job.description}
                            </div>
                        </section>

                        <section className="details-card-v4">
                            <h3><i className="fas fa-list-check"></i> Key Requirements</h3>
                            <ul className="requirements-list-v4">
                                {job.requirements?.map((req, i) => (
                                    <li key={i}><i className="fas fa-check-circle"></i> {req}</li>
                                ))}
                            </ul>
                        </section>

                        <section className="details-card-v4">
                            <h3><i className="fas fa-location-dot"></i> Job Location</h3>
                            <p style={{color: 'var(--slate-500)', marginBottom: '16px', fontWeight: '500'}}>
                                Located in {job.location}. View the precise location on the map below.
                            </p>
                            <div className="map-container-v4">
                                <iframe 
                                    title="Job Location"
                                    src={mapUrl}
                                    allowFullScreen="" 
                                    loading="lazy"
                                ></iframe>
                            </div>
                        </section>
                    </div>

                    <aside className="details-sidebar-v4 animate-in" style={{animationDelay: '0.2s'}}>
                        <div className="sidebar-box-v4">
                            <div className="sidebar-salary-v4">
                                <span>Estimated Salary</span>
                                <h4>{job.salary}</h4>
                            </div>
                            
                            <div className="sidebar-info-row-v4">
                                <i className="fas fa-chart-line"></i>
                                <div>
                                    <span>Experience Required</span>
                                    <p>{job.experience}</p>
                                </div>
                            </div>
                            
                            <div className="sidebar-info-row-v4">
                                <i className="fas fa-layer-group"></i>
                                <div>
                                    <span>Category</span>
                                    <p>{job.category}</p>
                                </div>
                            </div>

                            <div className="sidebar-info-row-v4" style={{marginBottom: '40px'}}>
                                <i className="fas fa-user-clock"></i>
                                <div>
                                    <span>Job Style</span>
                                    <p>{job.type}</p>
                                </div>
                            </div>

                            {applied ? (
                                <button className="btn btn-full" disabled style={{background: '#ecfdf5', color: '#059669', cursor: 'default', border: 'none'}}>
                                    <i className="fas fa-circle-check"></i> Already Applied
                                </button>
                            ) : (
                                <button 
                                    onClick={handleApply} 
                                    className="btn btn-primary btn-full"
                                    disabled={applying}
                                >
                                    {applying ? 'Processing...' : 'Apply for this Position'}
                                </button>
                            )}

                            <div style={{marginTop: '24px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--slate-400)', fontWeight: '500'}}>
                                <i className="fas fa-shield-halved"></i> 100% Secure Application
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;
