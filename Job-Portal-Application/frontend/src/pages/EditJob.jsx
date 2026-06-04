import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const EditJob = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        salary: '',
        type: 'Full-time',
        workMode: 'On-site',
        category: 'Technology',
        experience: '',
        status: 'Open',
        description: '',
        requirements: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/jobs/${id}/edit`, { 
                    headers: { 'Accept': 'application/json' },
                    withCredentials: true 
                });
                const job = res.data.job;
                setFormData({
                    ...job,
                    requirements: Array.isArray(job.requirements) ? job.requirements.join(', ') : job.requirements
                });
            } catch (err) {
                console.error(err);
                setError('Failed to fetch job data');
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`http://localhost:3000/jobs/${id}/edit`, formData, { 
                headers: { 'Accept': 'application/json' },
                withCredentials: true 
            });
            if (res.data.success) {
                navigate('/dashboard');
            } else {
                setError(res.data.error || 'Failed to update job');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to update job');
        }
    };

    if (loading) return (
        <div className="loader-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column'}}>
            <div className="loader" style={{width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
            <p style={{marginTop: '20px', fontWeight: '600', color: '#4f46e5'}}>Loading job details...</p>
        </div>
    );

    return (
        <div className="dashboard-page-v4">
            <div className="container form-v4-container">
                <div className="content-card-v4 slide-in-bottom">
                    <div className="card-header-v4" style={{padding: '40px'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
                            <div className="user-avatar-v4" style={{width: '60px', height: '60px', fontSize: '1.5rem', background: 'var(--primary)', color: 'white'}}>
                                <i className="far fa-edit"></i>
                            </div>
                            <div>
                                <h2 style={{fontSize: '1.5rem'}}>Edit Job Posting</h2>
                                <p style={{color: '#64748b', fontWeight: '500'}}>Update your listing to keep it accurate for candidates.</p>
                            </div>
                        </div>
                        <span className={`status-chip ${formData.status.toLowerCase()}`}>{formData.status}</span>
                    </div>

                    <div className="profile-body-v4" style={{padding: '40px'}}>
                        {error && (
                            <div className="auth-error animate-in" style={{marginBottom: '32px'}}>
                                <i className="fas fa-exclamation-circle"></i>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="auth-form-v4">
                            <div className="form-group-v4">
                                <label>Job Title</label>
                                <div className="input-with-icon-v4">
                                    <i className="fas fa-briefcase"></i>
                                    <input 
                                        type="text" 
                                        name="title" 
                                        className="input-v4" 
                                        value={formData.title} 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                                <div className="form-group-v4">
                                    <label>Company Name</label>
                                    <div className="input-with-icon-v4">
                                        <i className="fas fa-building"></i>
                                        <input type="text" name="company" className="input-v4" value={formData.company} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="form-group-v4">
                                    <label>Location</label>
                                    <div className="input-with-icon-v4">
                                        <i className="fas fa-map-marker-alt"></i>
                                        <input type="text" name="location" className="input-v4" value={formData.location} onChange={handleChange} required />
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                                <div className="form-group-v4">
                                    <label>Employement Type</label>
                                    <select name="type" className="input-v4" value={formData.type} onChange={handleChange} style={{paddingLeft: '16px'}}>
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Freelance">Freelance</option>
                                        <option value="Internship">Internship</option>
                                    </select>
                                </div>
                                <div className="form-group-v4">
                                    <label>Work Mode</label>
                                    <select name="workMode" className="input-v4" value={formData.workMode} onChange={handleChange} style={{paddingLeft: '16px'}}>
                                        <option value="On-site">On-site</option>
                                        <option value="Remote">Remote</option>
                                        <option value="Hybrid">Hybrid</option>
                                    </select>
                                </div>
                                <div className="form-group-v4">
                                    <label>Listing Status</label>
                                    <select name="status" className="input-v4" value={formData.status} onChange={handleChange} style={{paddingLeft: '16px'}}>
                                        <option value="Open">Open</option>
                                        <option value="Closed">Closed</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                                <div className="form-group-v4">
                                    <label>Salary Range</label>
                                    <div className="input-with-icon-v4">
                                        <i className="fas fa-wallet"></i>
                                        <input type="text" name="salary" className="input-v4" value={formData.salary} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="form-group-v4">
                                    <label>Experience Level</label>
                                    <div className="input-with-icon-v4">
                                        <i className="fas fa-chart-line"></i>
                                        <input type="text" name="experience" className="input-v4" value={formData.experience} onChange={handleChange} required />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group-v4">
                                <label>Job Description</label>
                                <textarea 
                                    name="description" 
                                    className="input-v4" 
                                    value={formData.description} 
                                    onChange={handleChange} 
                                    required 
                                    style={{ height: '150px', padding: '16px' }}
                                ></textarea>
                            </div>

                            <div className="form-group-v4">
                                <label>Requirements (comma separated)</label>
                                <textarea 
                                    name="requirements" 
                                    className="input-v4" 
                                    value={formData.requirements} 
                                    onChange={handleChange} 
                                    style={{ height: '80px', padding: '16px' }}
                                ></textarea>
                            </div>
                            
                            <div className="form-actions-v4" style={{display: 'flex', gap: '16px', marginTop: '40px', paddingTop: '40px', borderTop: '1px solid var(--slate-100)'}}>
                                <button type="submit" className="btn btn-primary" style={{flex: '2'}}>Update Listing</button>
                                <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-outline" style={{flex: '1'}}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            
            <style>{`
                .input-with-icon-v4 i { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--primary); }
                .input-with-icon-v4 .input-v4 { padding-left: 48px; }
            `}</style>
        </div>
    );
};

export default EditJob;
