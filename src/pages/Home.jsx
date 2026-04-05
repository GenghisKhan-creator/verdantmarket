import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Leaf, ShieldCheck, Truck } from '../components/Icons';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroTitleRef = useRef(null);
  const heroParaRef = useRef(null);
  const heroBtnRef = useRef(null);
  const featureRefs = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(heroTitleRef.current.children,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power4.out", delay: 0.8 }
    )
      .fromTo(heroParaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }, "-=0.6"
      )
      .fromTo(heroBtnRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }, "-=0.4"
      );

    featureRefs.current.forEach((el, i) => {
      gsap.fromTo(el, {
        y: 60,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        delay: i * 0.1
      });
    });

  }, []);

  const features = [
    { icon: <Leaf size={40} />, title: "Organic Only", desc: "100% natural, pesticide-free produce directly from our local fields." },
    { icon: <Truck size={40} />, title: "Farm to Door", desc: "Freshness delivered within 24 hours of harvest. Straight to your kitchen." },
    { icon: <ShieldCheck size={40} />, title: "Certified Quality", desc: "Every product is tested and certified for the highest nutritional standards." }
  ];

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <div className="hero-text">
            <h1 ref={heroTitleRef} className="hero-title">
              <span>FRESHNESS</span>
              <span style={{ color: 'var(--primary-light)' }}>REDEFINED</span>
            </h1>
            <p ref={heroParaRef}>
              Experience the true taste of nature with Verdant Market.
              Connecting you with local farmers for a healthier, more sustainable lifestyle.
            </p>
            <div ref={heroBtnRef} className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                Explore Market <ArrowRight size={20} style={{ marginLeft: '10px', verticalAlign: 'middle' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section features">
        <div className="container">
          <div className="products-grid">
            {features.map((f, i) => (
              <div
                key={i}
                className="glass-card feature-card product-card"
                ref={el => featureRefs.current[i] = el}
                style={{ textAlign: 'center', padding: '3rem 2rem' }}
              >
                <div style={{ color: 'var(--primary-light)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                  {f.icon}
                </div>
                <h3>{f.title}</h3>
                <p style={{ color: 'var(--text-dim)', marginTop: '1rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section welcome">
        <div className="container">
          <div className="glass-card" style={{ padding: '4rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div className="welcome-img">
              <img
                src="https://plus.unsplash.com/premium_photo-1661963442576-16ce45d2cd55?q=80&w=1923&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Green Farm"
                style={{ borderRadius: '20px', width: '100%', height: '400px', objectFit: 'cover' }}
              />
            </div>
            <div className="welcome-info">
              <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Our Mission</h2>
              <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                At Verdant Market, we believe in the power of local communities and the purity of nature.
                Our platform bridge the gap between hard-working farmers and conscious consumers,
                ensuring fair prices and the freshest produce imaginable.
              </p>
              <Link to="/contact" className="btn btn-outline">Join the community</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
