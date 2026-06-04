const Footer = () => {
    return (
        <footer className="footer-v4">
            <div className="container">
                <div className="footer-grid-v4">
                    <div className="footer-brand">
                        <h2>JobHub</h2>
                        <p>The world's most trusted job marketplace for high-growth tech careers.</p>
                        <div className="social-links" style={{marginTop: '24px', display: 'flex', gap: '16px'}}>
                            <a href="#" style={{fontSize: '1.2rem'}}><i className="fab fa-linkedin"></i></a>
                            <a href="#" style={{fontSize: '1.2rem'}}><i className="fab fa-twitter"></i></a>
                            <a href="#" style={{fontSize: '1.2rem'}}><i className="fab fa-instagram"></i></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Platform</h4>
                        <a href="#">Browse Jobs</a>
                        <a href="#">Companies</a>
                        <a href="#">Salaries</a>
                        <a href="#">Career Blog</a>
                    </div>

                    <div className="footer-col">
                        <h4>Support</h4>
                        <a href="#">Help Center</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Cookies</a>
                    </div>

                    <div className="footer-col">
                        <h4>Contact</h4>
                        <a href="#">support@jobhub.com</a>
                        <a href="#">+1 (555) 000-1234</a>
                        <a href="#">San Francisco, CA</a>
                    </div>
                </div>

                <div className="footer-bottom-v4">
                    <p>&copy; {new Date().getFullYear()} JobHub Inc. Built for the future of work.</p>
                    <div style={{display: 'flex', gap: '24px'}}>
                        <span>Privacy</span>
                        <span>Terms</span>
                        <span>Cookies</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
