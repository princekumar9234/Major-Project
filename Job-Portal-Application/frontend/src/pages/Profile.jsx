import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, checkStatus } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        bio: '',
        experience: '',
        education: '',
        skills: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [resume, setResume] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get('http://localhost:3000/dashboard/profile', { 
                    headers: { 'Accept': 'application/json' },
                    withCredentials: true 
                });
                const profile = res.data.user.profile || {};
                setFormData({
                    bio: profile.bio || '',
                    experience: profile.experience || '',
                    education: profile.education || '',
                    skills: profile.skills ? profile.skills.join(', ') : ''
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchProfile();
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setResume(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            data.append('bio', formData.bio);
            data.append('experience', formData.experience);
            data.append('education', formData.education);
            data.append('skills', formData.skills);
            if (resume) data.append('resume', resume);

            const res = await axios.post('http://localhost:3000/dashboard/profile', data, { 
                headers: { 
                    'Accept': 'application/json',
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true 
            });
            
            if (res.data.success) {
                await checkStatus();
                alert('Profile updated successfully!');
                navigate('/dashboard');
            } else {
                setError(res.data.error || 'Failed to update profile');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to update profile');
        }
    };

    if (loading) return (
        <div className="loader-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column'}}>
            <div className="loader" style={{width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
            <p style={{marginTop: '20px', fontWeight: '600', color: '#4f46e5'}}>Updating your profile...</p>
        </div>
    );

    return (
        <div className="dashboard-page-v4">
            <div className="container form-v4-container">
                <div className="content-card-v4 slide-in-bottom">
                    <div className="card-header-v4" style={{padding: '40px'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
                            <div className="user-avatar-v4" style={{width: '60px', height: '60px', fontSize: '1.5rem'}}>{user?.name[0].toUpperCase()}</div>
                            <div>
                                <h2 style={{fontSize: '1.5rem'}}>Manage Your Profile</h2>
                                <p style={{color: '#64748b', fontWeight: '500'}}>Keep your profile up to date for better opportunities.</p>
                            </div>
                        </div>
                        <span className="role-badge">{user?.role}</span>
                    </div>

                    <div className="profile-body-v4" style={{padding: '40px'}}>
                        {error && (
                            <div className="auth-error animate-in" style={{marginBottom: '32px'}}>
                                <i className="fas fa-exclamation-circle"></i>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="auth-form-v4">
                            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px'}}>
                                <div className="form-group-v4">
                                    <label>Full Name</label>
                                    <div className="input-with-icon-v4">
                                        <i className="far fa-user"></i>
                                        <input type="text" className="input-v4" value={user?.name} disabled style={{ background: '#f8fafc' }} />
                                    </div>
                                </div>
                                <div className="form-group-v4">
                                    <label>Email Address</label>
                                    <div className="input-with-icon-v4">
                                        <i className="far fa-envelope"></i>
                                        <input type="text" className="input-v4" value={user?.email} disabled style={{ background: '#f8fafc' }} />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group-v4">
                                <label>Bio & Professional Summary</label>
                                <textarea 
                                    name="bio" 
                                    className="input-v4" 
                                    rows="4" 
                                    value={formData.bio} 
                                    onChange={handleChange} 
                                    placeholder="Tell employers about your professional journey..."
                                    style={{padding: '16px'}}
                                ></textarea>
                            </div>

                            <div className="form-group-v4">
                                <label>Experience</label>
                                <textarea 
                                    name="experience" 
                                    className="input-v4" 
                                    rows="3" 
                                    value={formData.experience} 
                                    onChange={handleChange} 
                                    placeholder="Last role, Company, Key achievements..."
                                    style={{padding: '16px'}}
                                ></textarea>
                            </div>

                            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px'}}>
                                <div className="form-group-v4">
                                    <label>Education</label>
                                    <div className="input-with-icon-v4">
                                        <i className="fas fa-university"></i>
                                        <input type="text" name="education" className="input-v4" value={formData.education} onChange={handleChange} placeholder="University, City" />
                                    </div>
                                </div>
                                <div className="form-group-v4">
                                    <label>Top Skills (comma separated)</label>
                                    <div className="input-with-icon-v4">
                                        <i className="fas fa-star"></i>
                                        <input type="text" name="skills" className="input-v4" value={formData.skills} onChange={handleChange} placeholder="JavaScript, React, Figma" />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group-v4">
                                <label>Upload Resume (PDF only)</label>
                                <div className="input-with-icon-v4">
                                    <i className="fas fa-file-upload"></i>
                                    <input type="file" className="input-v4" accept=".pdf" onChange={handleFileChange} />
                                </div>
                                <p style={{fontSize: '0.8rem', color: '#64748b', marginTop: '8px'}}>Maximum file size: 2MB</p>
                            </div>

                            <div className="form-actions-v4" style={{display: 'flex', gap: '16px', marginTop: '40px', paddingTop: '40px', borderTop: '1px solid var(--slate-100)'}}>
                                <button type="submit" className="btn btn-primary" style={{flex: '2'}}>Save Profile Changes</button>
                                <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-outline" style={{flex: '1'}}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            
            <style>{`
                .profile-body-v4 .input-v4:disabled { color: var(--slate-400); font-weight: 500; cursor: not-allowed; }
                .input-with-icon-v4 i { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--primary); }
                .input-with-icon-v4 .input-v4 { padding-left: 48px; }
            `}</style>
        </div>
    );
};

export default Profile;
