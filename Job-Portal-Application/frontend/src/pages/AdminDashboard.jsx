import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user, loading: authLoading } = useAuth();
    const [data, setData] = useState({ users: [], jobs: [], applications: [] });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('users');
    const navigate = useNavigate();

    useEffect(() => {
        if (!authLoading && (!user || user.role !== 'admin')) {
            navigate('/dashboard');
            return;
        }

        const fetchAdminData = async () => {
            try {
                const res = await axios.get('http://localhost:3000/admin', { 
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

        if (user?.role === 'admin') fetchAdminData();
    }, [user, authLoading, navigate]);

    const deleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await axios.post(`http://localhost:3000/admin/users/${userId}/delete`, {}, {
                headers: { 'Accept': 'application/json' },
                withCredentials: true
            });
            setData({ ...data, users: data.users.filter(u => u._id !== userId) });
        } catch (err) {
            alert('Failed to delete user');
        }
    };

    if (authLoading || loading) return (
        <div className="loader-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column'}}>
            <div className="loader" style={{width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
            <p style={{marginTop: '20px', fontWeight: '600', color: '#4f46e5'}}>Loading admin console...</p>
        </div>
    );

    return (
        <div className="dashboard-page-v4">
            <div className="container">
                <header className="dashboard-header-v4 slide-in-bottom">
                    <div className="user-snippet">
                        <div className="user-avatar-v4" style={{background: 'var(--slate-900)', color: 'white'}}>
                            <i className="fas fa-user-shield"></i>
                        </div>
                        <div>
                            <h1>Platform Administration</h1>
                            <p>Global monitor for users, job listings, and system applications.</p>
                        </div>
                    </div>
                </header>

                <div className="stats-grid-v4">
                    <div className="stat-card-v4 slide-in-bottom" style={{animationDelay: '0.1s'}}>
                        <div className="stat-icon-v4"><i className="fas fa-users"></i></div>
                        <div className="stat-info-v4">
                            <h2>{data.users.length}</h2>
                            <p>Total Users</p>
                        </div>
                    </div>
                    <div className="stat-card-v4 slide-in-bottom" style={{animationDelay: '0.2s'}}>
                        <div className="stat-icon-v4"><i className="fas fa-briefcase"></i></div>
                        <div className="stat-info-v4">
                            <h2>{data.jobs.length}</h2>
                            <p>Total Jobs</p>
                        </div>
                    </div>
                    <div className="stat-card-v4 slide-in-bottom" style={{animationDelay: '0.3s'}}>
                        <div className="stat-icon-v4"><i className="fas fa-file-alt"></i></div>
                        <div className="stat-info-v4">
                            <h2>{data.applications.length}</h2>
                            <p>Applications</p>
                        </div>
                    </div>
                </div>

                <div className="content-card-v4 slide-in-bottom" style={{animationDelay: '0.4s'}}>
                    <div className="admin-tabs" style={{ display: 'flex', gap: '32px', padding: '0 40px', borderBottom: '1px solid var(--slate-100)' }}>
                        <button 
                            onClick={() => setActiveTab('users')} 
                            style={{ 
                                padding: '20px 0', 
                                border: 'none', 
                                background: 'none', 
                                color: activeTab === 'users' ? 'var(--primary)' : 'var(--slate-400)',
                                fontWeight: '700',
                                borderBottom: activeTab === 'users' ? '3px solid var(--primary)' : '3px solid transparent',
                                cursor: 'pointer'
                            }}
                        >
                            Manage Users
                        </button>
                        <button 
                            onClick={() => setActiveTab('jobs')} 
                            style={{ 
                                padding: '20px 0', 
                                border: 'none', 
                                background: 'none', 
                                color: activeTab === 'jobs' ? 'var(--primary)' : 'var(--slate-400)',
                                fontWeight: '700',
                                borderBottom: activeTab === 'jobs' ? '3px solid var(--primary)' : '3px solid transparent',
                                cursor: 'pointer'
                            }}
                        >
                            Review Jobs
                        </button>
                        <button 
                            onClick={() => setActiveTab('applications')} 
                            style={{ 
                                padding: '20px 0', 
                                border: 'none', 
                                background: 'none', 
                                color: activeTab === 'applications' ? 'var(--primary)' : 'var(--slate-400)',
                                fontWeight: '700',
                                borderBottom: activeTab === 'applications' ? '3px solid var(--primary)' : '3px solid transparent',
                                cursor: 'pointer'
                            }}
                        >
                            Global Applications
                        </button>
                    </div>

                    <div className="table-responsive-v4">
                        {activeTab === 'users' && (
                            <table className="table-v4">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Joined At</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.users.map(u => (
                                        <tr key={u._id}>
                                            <td style={{fontWeight: '700'}}>{u.name}</td>
                                            <td style={{color: 'var(--slate-500)'}}>{u.email}</td>
                                            <td><span className="role-badge" style={{background: u.role === 'admin' ? '#f1f5f9' : '#eef2ff', color: u.role === 'admin' ? '#0f172a' : '#4f46e5'}}>{u.role}</span></td>
                                            <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                {u._id !== user.id && (
                                                    <button onClick={() => deleteUser(u._id)} className="btn btn-ghost btn-sm" style={{color: '#dc2626'}}><i className="fas fa-trash"></i></button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}

                        {activeTab === 'jobs' && (
                            <table className="table-v4">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Company</th>
                                        <th>Employer</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.jobs.map(j => (
                                        <tr key={j._id}>
                                            <td style={{fontWeight: '700'}}>{j.title}</td>
                                            <td>{j.company}</td>
                                            <td style={{color: 'var(--primary)', fontWeight: '600'}}>{j.employer?.name || 'Unknown'}</td>
                                            <td><span className={`status-chip ${j.status.toLowerCase()}`}>{j.status}</span></td>
                                            <td>{new Date(j.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}

                        {activeTab === 'applications' && (
                            <table className="table-v4">
                                <thead>
                                    <tr>
                                        <th>Applicant</th>
                                        <th>Job Post</th>
                                        <th>Company</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.applications.map(a => (
                                        <tr key={a._id}>
                                            <td style={{fontWeight: '700'}}>{a.applicant?.name || 'Deleted User'}</td>
                                            <td style={{color: 'var(--slate-600)'}}>{a.job?.title || 'Job Deleted'}</td>
                                            <td style={{fontWeight: '600'}}>{a.job?.company || 'N/A'}</td>
                                            <td><span className={`status-chip ${a.status.toLowerCase()}`}>{a.status}</span></td>
                                            <td>{new Date(a.appliedAt || a.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
