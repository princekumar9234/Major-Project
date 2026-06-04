import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <Link to="/" className="logo">
                    <i className="fas fa-layer-group"></i>
                    <span>JobHub</span>
                </Link>

                <div className="nav-links">
                    <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
                    <Link to="/jobs" className={isActive('/jobs') ? 'active' : ''}>Browse Jobs</Link>
                    {user && <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>Dashboard</Link>}
                    {user?.role === 'admin' && <Link to="/admin" className={isActive('/admin') ? 'active' : ''}>Admin</Link>}
                </div>

                <div className="nav-actions">
                    {user ? (
                        <>
                            <Link to="/dashboard/profile" className="btn btn-ghost btn-sm">
                                <i className="far fa-user-circle"></i> {user.name.split(' ')[0]}
                            </Link>
                            <button onClick={logout} className="btn btn-outline btn-sm">Sign Out</button>
                        </>
                    ) : (
                        <>
                            <Link to="/auth/login" className="btn btn-ghost btn-sm">Log in</Link>
                            <Link to="/auth/register" className="btn btn-primary btn-sm">Get Started</Link>
                        </>
                    )}
                </div>

                <div className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="mobile-menu glass animate-in">
                    <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/jobs" onClick={() => setIsMenuOpen(false)}>Browse Jobs</Link>
                    {user && <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>}
                    <hr />
                    {!user ? (
                        <>
                            <Link to="/auth/login" className="btn btn-ghost" onClick={() => setIsMenuOpen(false)}>Log in</Link>
                            <Link to="/auth/register" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>Get Started</Link>
                        </>
                    ) : (
                        <button onClick={logout} className="btn btn-outline">Sign Out</button>
                    )}
                </div>
            )}
            
            <style>{`
                .mobile-menu {
                    position: fixed;
                    top: 70px;
                    left: 24px;
                    right: 24px;
                    padding: 32px;
                    border-radius: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                    z-index: 1001;
                }
                .mobile-menu a {
                    font-size: 1.1rem;
                    font-weight: 600;
                    color: #334155;
                }
                @media (min-width: 769px) {
                    .mobile-menu { display: none; }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
