import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const data = await login(email, password);
            if (data.success) {
                navigate('/dashboard');
            } else {
                setError(data.message || 'Invalid credentials. Please try again.');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Connection error. Please try again later.');
        }
    };

    const handleSocialLogin = (platform) => {
        alert(`${platform} login is a UI demo. Backend integration required.`);
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card-v4 animate-in">
                <div className="auth-header">
                    <div className="auth-logo">
                        <i className="fas fa-layer-group"></i>
                    </div>
                    <h2>Welcome Back</h2>
                    <p>Enter your details to access your professional dashboard.</p>
                </div>
                
                {error && (
                    <div className="auth-error animate-in">
                        <i className="fas fa-exclamation-circle"></i>
                        {error}
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="auth-form-v4">
                    <div className="form-group-v4">
                        <label htmlFor="email">Email Address</label>
                        <div className="input-with-icon-v4">
                            <i className="far fa-envelope"></i>
                            <input 
                                id="email"
                                type="email" 
                                className="input-v4" 
                                placeholder="name@company.com"
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                            />
                        </div>
                    </div>
                    
                    <div className="form-group-v4">
                        <div className="label-row">
                            <label htmlFor="password">Password</label>
                            <a href="#" className="forgot-link">Forgot?</a>
                        </div>
                        <div className="input-with-icon-v4">
                            <i className="fas fa-lock"></i>
                            <input 
                                id="password"
                                type={showPassword ? "text" : "password"} 
                                className="input-v4" 
                                placeholder="••••••••"
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                            />
                            <button 
                                type="button" 
                                className="password-toggle-v4"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={`far ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                    </div>
                    
                    <button type="submit" className="btn btn-primary btn-full">
                        Sign In <i className="fas fa-arrow-right"></i>
                    </button>
                </form>

                <div className="social-separator">
                    <span>Or continue with</span>
                </div>

                <div className="social-login-grid">
                    <button onClick={() => handleSocialLogin('Google')} className="social-btn google">
                        <i className="fab fa-google"></i>
                    </button>
                    <button onClick={() => handleSocialLogin('GitHub')} className="social-btn github">
                        <i className="fab fa-github"></i>
                    </button>
                    <button onClick={() => handleSocialLogin('LinkedIn')} className="social-btn linkedin">
                        <i className="fab fa-linkedin-in"></i>
                    </button>
                </div>
                
                <div className="auth-footer">
                    <p>Don't have an account? <Link to="/auth/register">Create one for free</Link></p>
                </div>
            </div>
            
            <style>{`
                .auth-header { text-align: center; margin-bottom: 32px; }
                .auth-logo { 
                    width: 60px; height: 60px; background: var(--primary-light); 
                    color: var(--primary); border-radius: 16px; display: flex; 
                    align-items: center; justify-content: center; font-size: 1.8rem; 
                    margin: 0 auto 20px;
                }
                .label-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
                .forgot-link { font-size: 0.85rem; color: var(--primary); font-weight: 600; }
                .input-with-icon-v4 { position: relative; }
                .input-with-icon-v4 i.fa-envelope, .input-with-icon-v4 i.fa-lock, .input-with-icon-v4 i.fa-user { 
                    position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--primary); 
                }
                .input-with-icon-v4 .input-v4 { padding-left: 48px; width: 100%; }
                .password-toggle-v4 {
                    position: absolute;
                    right: 16px;
                    top: 50%;
                    transform: translateY(-50%);
                    background: none;
                    border: none;
                    color: var(--slate-400);
                    cursor: pointer;
                    padding: 4px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: color 0.2s;
                }
                .password-toggle-v4:hover { color: var(--primary); }
                .auth-error { 
                    background: #fef2f2; color: #dc2626; padding: 12px 16px; 
                    border-radius: 12px; margin-bottom: 24px; font-size: 0.9rem; 
                    font-weight: 500; display: flex; align-items: center; gap: 10px;
                    border: 1px solid #fee2e2;
                }
                .social-separator { text-align: center; margin: 24px 0; position: relative; }
                .social-separator::before { content: ""; position: absolute; left: 0; top: 50%; width: 100%; height: 1px; background: var(--slate-100); z-index: 1; }
                .social-separator span { background: white; padding: 0 16px; position: relative; z-index: 2; color: var(--slate-400); font-size: 0.85rem; font-weight: 600; }
                .social-login-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
                .social-btn { height: 48px; border: 1.5px solid var(--slate-100); border-radius: 12px; background: white; cursor: pointer; transition: all 0.2s; font-size: 1.2rem; display: flex; align-items: center; justify-content: center; }
                .social-btn:hover { border-color: var(--slate-200); background: var(--light); transform: translateY(-2px); }
                .social-btn.google { color: #DB4437; }
                .social-btn.github { color: #333; }
                .social-btn.linkedin { color: #0077b5; }
                .auth-footer { margin-top: 32px; text-align: center; border-top: 1px solid var(--slate-100); padding-top: 24px; }
                .auth-footer p { color: var(--slate-500); font-size: 0.95rem; }
                .auth-footer a { color: var(--primary); font-weight: 700; }
            `}</style>
        </div>
    );
};

export default Login;
