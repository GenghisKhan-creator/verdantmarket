import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Leaf, ShoppingBag, Phone, HomeIcon as Home, Menu, X } from './Icons';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    // Initial entrance animation
    gsap.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.5 });
  }, []);

  useEffect(() => {
    const tl = gsap.timeline();
    if (isOpen) {
      tl.to(menuRef.current, { xPercent: 0, opacity: 1, duration: 0.8, ease: "power4.out" })
        .fromTo(linksRef.current, 
          { x: 50, opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }, 
          "-=0.4"
        );
      document.body.style.overflow = 'hidden'; // Stop scrolling
    } else {
      tl.to(menuRef.current, { xPercent: 100, opacity: 0, duration: 0.6, ease: "power4.in" });
      document.body.style.overflow = 'auto'; // Restore scrolling
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav ref={navRef} className="navbar">
        <div className="container nav-content">
          <NavLink to="/" className="logo-group">
            <Leaf className="logo-icon" size={32} />
            <span className="logo-text">VERDANT <span>MARKET</span></span>
          </NavLink>
          
          <div className="nav-links desktop-only">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Home size={18} /> <span>Home</span>
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <ShoppingBag size={18} /> <span>Products</span>
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Phone size={18} /> <span>Contact</span>
            </NavLink>
          </div>

          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <div ref={menuRef} className={`mobile-menu ${isOpen ? 'open' : ''}`} style={{ transform: 'translateX(100%)' }}>
        <div className="mobile-menu-links">
          <NavLink to="/" ref={el => linksRef.current[0] = el} className="mobile-nav-item">
            <Home size={32} /> <span>Home</span>
          </NavLink>
          <NavLink to="/products" ref={el => linksRef.current[1] = el} className="mobile-nav-item">
            <ShoppingBag size={32} /> <span>Products</span>
          </NavLink>
          <NavLink to="/contact" ref={el => linksRef.current[2] = el} className="mobile-nav-item">
            <Phone size={32} /> <span>Contact</span>
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;
