import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user, loading: authLoading } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/auth/login');
            return;
        }

        const fetchDashboardData = async () => {
            try {
                const res = await axios.get('http://localhost:3000/dashboard', { 
                    headers: { 'Accept': 'application/json' },
                    withCredentials: true 
                });
                setData(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (user) fetchDashboardData();
    }, [user, authLoading, navigate]);

    if (authLoading || loading) return (
        <div className="loader-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column'}}>
            <div className="loader" style={{width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
            <p style={{marginTop: '20px', fontWeight: '600', color: '#4f46e5'}}>Building your dashboard...</p>
        </div>
    );

    const isEmployer = user?.role === 'employer';

    return (
        <div className="dashboard-page-v4">
            <div className="container">
                <header className="dashboard-header-v4 slide-in-bottom">
                    <div className="user-snippet">
                        <div className="user-avatar-v4">{user?.name[0].toUpperCase()}</div>
                        <div>
                            <h1>Welcome back, {user?.name.split(' ')[0]}!</h1>
                            <p>{isEmployer ? 'Ready to find your next star hire?' : 'Ready for your next career move?'}</p>
                        </div>
                    </div>
                    <div className="header-actions">
                        <Link to="/dashboard/profile" className="btn btn-outline btn-sm" style={{marginRight: '12px'}}>Edit Profile</Link>
                        {isEmployer && <Link to="/jobs/create" className="btn btn-primary btn-sm">Post a Job</Link>}
                    </div>
                </header>

                <div className="stats-grid-v4">
                    <div className="stat-card-v4 slide-in-bottom" style={{animationDelay: '0.1s'}}>
                        <div className="stat-icon-v4"><i className={isEmployer ? "fas fa-briefcase" : "fas fa-paper-plane"}></i></div>
                        <div className="stat-info-v4">
                            <h2>{isEmployer ? data?.jobs?.length || 0 : data?.applications?.length || 0}</h2>
                            <p>{isEmployer ? 'Jobs Posted' : 'Total Applied'}</p>
                        </div>
                    </div>
                    <div className="stat-card-v4 slide-in-bottom" style={{animationDelay: '0.2s'}}>
                        <div className="stat-icon-v4"><i className={isEmployer ? "fas fa-users" : "fas fa-clock"}></i></div>
                        <div className="stat-info-v4">
                            <h2>{isEmployer ? data?.applicationsTotal || 0 : data?.activeApps || 0}</h2>
                            <p>{isEmployer ? 'Total Applicants' : 'Active Status'}</p>
                        </div>
                    </div>
                    <div className="stat-card-v4 slide-in-bottom" style={{animationDelay: '0.3s'}}>
                        <div className="stat-icon-v4"><i className="fas fa-chart-line"></i></div>
                        <div className="stat-info-v4">
                            <h2>{isEmployer ? '85%' : 'Top 10%'}</h2>
                            <p>Profile Score</p>
                        </div>
                    </div>
                </div>

                <div className="content-card-v4 slide-in-bottom" style={{animationDelay: '0.4s'}}>
                    <div className="card-header-v4">
                        <h3>{isEmployer ? 'Active Job Openings' : 'Your Application History'}</h3>
                        <Link to={isEmployer ? "/jobs/create" : "/jobs"} className="btn btn-ghost btn-sm">
                            {isEmployer ? 'View All' : 'Find More Jobs'}
                        </Link>
                    </div>

                    <div className="table-responsive-v4">
                        <table className="table-v4">
                            <thead>
                                <tr>
                                    {isEmployer ? (
                                        <>
                                            <th>Job Title</th>
                                            <th>Date Created</th>
                                            <th>Status</th>
                                            <th>Applications</th>
                                            <th>Actions</th>
                                        </>
                                    ) : (
                                        <>
                                            <th>Job Title</th>
                                            <th>Company</th>
                                            <th>Applied Date</th>
                                            <th>Status</th>
                                        </>
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                {isEmployer ? (
                                    data?.jobs?.map(job => (
                                        <tr key={job._id}>
                                            <td style={{fontWeight: '700'}}>{job.title}</td>
                                            <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                                            <td><span className={`status-chip ${job.status.toLowerCase()}`}>{job.status}</span></td>
                                            <td>{job.applicationsCount || 0} Applicants</td>
                                            <td style={{display: 'flex', gap: '8px'}}>
                                                <Link to={`/jobs/${job._id}/edit`} className="btn btn-ghost btn-sm" title="Edit Job"><i className="far fa-edit"></i></Link>
                                                <Link to={`/jobs/${job._id}/applicants`} className="btn btn-ghost btn-sm" title="View Applicants"><i className="fas fa-users-viewfinder"></i></Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    data?.applications?.map(app => (
                                        <tr key={app._id}>
                                            <td style={{fontWeight: '700'}}>{app.job.title}</td>
                                            <td style={{color: 'var(--primary)', fontWeight: '600'}}>{app.job.companyName}</td>
                                            <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                                            <td><span className={`status-chip ${app.status}`}>{app.status}</span></td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                        {((isEmployer && data?.jobs?.length === 0) || (!isEmployer && data?.applications?.length === 0)) && (
                            <div className="empty-state" style={{padding: '60px', textAlign: 'center'}}>
                                <i className="fas fa-folder-open" style={{fontSize: '3rem', color: '#e2e8f0', marginBottom: '20px', display: 'block'}}></i>
                                <p style={{color: '#64748b'}}>No records found at the moment.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
