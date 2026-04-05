import React from 'react';
import { Leaf, Instagram, Twitter, Youtube } from './Icons';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="container footer-content">
                <div className="footer-info">
                    <div className="logo-group" style={{ marginBottom: '1.5rem' }}>
                        <Leaf className="logo-icon" size={40} />
                        <span className="logo-text">VERDANT <span>MARKET</span></span>
                    </div>
                    <p style={{ color: 'var(--text-dim)', maxWidth: '350px', marginBottom: '2rem' }}>
                        Empowering local farmers and bringing the freshest organic produce to your doorstep since 2024.
                    </p>
                    <div className="social-links" style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="#"><Instagram size={24} /></a>
                        <a href="#"><Twitter size={24} /></a>
                        <a href="#"><Youtube size={24} /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <li className="footer-link-item"><Link to="/">Home</Link></li>
                        <li className="footer-link-item"><Link to="/products">Market</Link></li>
                        <li className="footer-link-item"><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h4>Categories</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <li className="footer-link-item"><a href="#">Vegetables</a></li>
                        <li className="footer-link-item"><a href="#">Fruits</a></li>
                        <li className="footer-link-item"><a href="#">Dairy & Eggs</a></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h4>Newsletter</h4>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Subscribe to get farm-to-table recipes and market updates.</p>
                    <form className="newsletter-form" style={{ display: 'flex', gap: '0.5rem' }}>
                        <input 
                            type="email" 
                            placeholder="Email address" 
                            style={{ 
                                padding: '0.75rem', 
                                background: 'rgba(255,255,255,0.05)', 
                                border: '1px solid var(--glass-border)', 
                                borderRadius: '8px', 
                                color: 'white',
                                width: '100%' 
                            }} 
                        />
                        <button className="btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px' }}>Join</button>
                    </form>
                </div>
            </div>

            <div className="container footer-bottom">
                <p>&copy; 2026 Verdant Market. All rights reserved.</p>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
