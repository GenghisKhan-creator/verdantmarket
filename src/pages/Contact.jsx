import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, Phone, MessageSquare } from '../components/Icons';

const Contact = () => {
  const formRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(infoRef.current.children,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.5 }
    );
    gsap.fromTo(formRef.current,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.2 }
    );
  }, []);

  return (
    <div className="contact-page">
      <section className="section" style={{ paddingTop: '10rem' }}>
        <div className="container" style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>Get in Touch</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Whether you're a customer, a local farmer, or a business partner, we'd love to hear from you.
          </p>
        </div>

        <div className="container contact-container">
          <div ref={infoRef} className="contact-info-list" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div
                style={{
                  background: 'var(--primary)',
                  padding: '1rem',
                  borderRadius: '16px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'white'
                }}
              >
                <MapPin size={28} />
              </div>
              <div className="info-content">
                <h4 style={{ color: 'var(--primary-light)', marginBottom: '0.25rem' }}>Our Location</h4>
                <p style={{ color: 'var(--text-dim)' }}>123 Farm Way, Green Valley, Tumu, Upper West Region</p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div
                style={{
                  background: 'var(--primary)',
                  padding: '1rem',
                  borderRadius: '16px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'white'
                }}
              >
                <Phone size={28} />
              </div>
              <div className="info-content">
                <h4 style={{ color: 'var(--primary-light)', marginBottom: '0.25rem' }}>Phone Number</h4>
                <p style={{ color: 'var(--text-dim)' }}>+233 54 789 1234</p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div
                style={{
                  background: 'var(--primary)',
                  padding: '1rem',
                  borderRadius: '16px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'white'
                }}
              >
                <Mail size={28} />
              </div>
              <div className="info-content">
                <h4 style={{ color: 'var(--primary-light)', marginBottom: '0.25rem' }}>Email Address</h4>
                <p style={{ color: 'var(--text-dim)' }}>hello@verdantmarket.farm</p>
              </div>
            </div>
          </div>

          <div ref={formRef} className="glass-card contact-form">
            <h3 style={{ fontSize: '2rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <MessageSquare size={32} color="var(--primary-light)" /> Send a Message
            </h3>
            <form onSubmit={e => e.preventDefault()}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="What's on your mind?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
