import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ShoppingCart } from '../components/Icons';

const products = [
  { id: 1, name: "Organic Tomatoes", price: "GH₵4.99", category: "Vegetables", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=400" },
  { id: 2, name: "Fresh Strawberries", price: "GH₵6.50", category: "Fruits", img: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=400" },
  { id: 3, name: "Honeycrisp Apples", price: "GH₵3.25", category: "Fruits", img: "https://images.unsplash.com/photo-1697460618127-ec172c8faee3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 4, name: "Yam", price: "GH₵12.00", category: "Yam", img: "https://images.unsplash.com/photo-1741112480266-62def497fa27?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 5, name: "Fresh Kale", price: "GH₵2.99", category: "Vegetables", img: "https://images.unsplash.com/photo-1624300477446-d379e923eca8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 6, name: "Maize", price: "GH₵200", category: "Cereals", img: "https://plus.unsplash.com/premium_photo-1667047165840-803e47970128?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
];

const Products = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(cardsRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", delay: 0.5 }
    );
  }, []);

  return (
    <div className="products-page">
      <section className="section" style={{ paddingTop: '10rem' }}>
        <div className="container">
          <div className="title-section" style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>Our Market</h1>
            <p style={{ color: 'var(--text-dim)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
              Hand-picked harvests, updated daily. Freshness guaranteed from our fields to your table.
            </p>
          </div>

          <div className="products-grid">
            {products.map((p, i) => (
              <div
                key={p.id}
                className="glass-card product-card"
                ref={el => cardsRef.current[i] = el}
              >
                <div className="product-img">
                  <img src={p.img} alt={p.name} />
                </div>
                <div className="product-info">
                  <span style={{ color: 'var(--primary-light)', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>{p.category}</span>
                  <h3>{p.name}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent)' }}>{p.price}</span>
                    <button className="btn-primary" style={{ padding: '0.75rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
