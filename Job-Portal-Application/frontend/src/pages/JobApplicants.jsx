import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const JobApplicants = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [applicants, setApplicants] = useState([]);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/applications/job/${id}`, {
                    headers: { 'Accept': 'application/json' },
                    withCredentials: true
                });
                setApplicants(res.data.applications);
                setJob(res.data.job);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchApplicants();
    }, [id]);

    const updateStatus = async (appId, status) => {
        try {
            const res = await axios.post(`http://localhost:3000/applications/${appId}/status`, { status }, {
                headers: { 'Accept': 'application/json' },
                withCredentials: true
            });
            if (res.data.success) {
                setApplicants(applicants.map(app => app._id === appId ? { ...app, status } : app));
            }
        } catch (err) {
            alert('Failed to update status');
        }
    };

    if (loading) return (
        <div className="loader-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column'}}>
            <div className="loader" style={{width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
            <p style={{marginTop: '20px', fontWeight: '600', color: '#4f46e5'}}>Retrieving candidate list...</p>
        </div>
    );

    return (
        <div className="dashboard-page-v4">
            <div className="container">
                <header className="dashboard-header-v4 slide-in-bottom">
                    <div className="user-snippet">
                        <div className="user-avatar-v4" style={{background: 'var(--primary)', color: 'white'}}>
                            <i className="fas fa-users-viewfinder"></i>
                        </div>
                        <div>
                            <h1>Applicants for {job?.title}</h1>
                            <p>{applicants.length} candidates have applied for this position</p>
                        </div>
                    </div>
                    <div className="header-actions">
                        <Link to="/dashboard" className="btn btn-outline btn-sm">Back to Dashboard</Link>
                    </div>
                </header>

                <div className="applicants-list-v4 animate-in" style={{animationDelay: '0.2s'}}>
                    {applicants.length > 0 ? (
                        applicants.map(app => (
                            <div key={app._id} className="applicant-card-v4">
                                <div className="applicant-info-v4">
                                    <div className="user-avatar-v4" style={{width: '60px', height: '60px', fontSize: '1.2rem', background: 'var(--slate-100)', color: 'var(--slate-600)'}}>
                                        {app.applicant.name[0].toUpperCase()}
                                    </div>
                                    <div className="applicant-details-v4">
                                        <h4>{app.applicant.name}</h4>
                                        <p><i className="far fa-envelope"></i> {app.applicant.email}</p>
                                        <span className={`status-chip ${app.status}`}>{app.status}</span>
                                        <div style={{marginTop: '12px'}}>
                                            {app.resume && (
                                                <a href={`http://localhost:3000/${app.resume}`} target="_blank" rel="noreferrer" className="resume-download-link">
                                                    <i className="fas fa-file-pdf"></i> View Resume
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="status-actions-v4">
                                    <button 
                                        onClick={() => updateStatus(app._id, 'accepted')} 
                                        className="action-btn v4 approve" 
                                        title="Approve Applicant"
                                        style={{ background: '#ecfdf5', color: '#059669', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}
                                    >
                                        <i className="fas fa-check"></i>
                                    </button>
                                    <button 
                                        onClick={() => updateStatus(app._id, 'rejected')} 
                                        className="action-btn v4 reject" 
                                        title="Reject Applicant"
                                        style={{ background: '#fef2f2', color: '#dc2626', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state" style={{padding: '100px', textAlign: 'center', background: 'white', borderRadius: '24px', border: '1px solid var(--slate-100)'}}>
                            <i className="fas fa-user-slash" style={{fontSize: '4rem', color: '#e2e8f0', marginBottom: '24px', display: 'block'}}></i>
                            <h3>No Applicants Yet</h3>
                            <p style={{color: '#64748b'}}>When candidates apply, they will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobApplicants;
