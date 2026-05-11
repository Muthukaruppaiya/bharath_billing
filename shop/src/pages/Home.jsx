import { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, ArrowRight, Star, Truck, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../config/api';

const imgSrc = (img) => img?.startsWith('http') ? img : `${API_URL}${img}`;

const Home = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1); // 1: Category, 2: Size
  const [selectedCategory, setSelectedCategory] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/products/shop`);
        const products = res.data;
        setAllProducts(products);
        
        // Derive dynamic categories from in-stock products
        const dynamicCats = [];
        const catMap = new Map();
        
        products.forEach(p => {
          if (p.category && !catMap.has(p.category._id)) {
            catMap.set(p.category._id, true);
            dynamicCats.push(p.category);
          }
        });
        
        setCategories(dynamicCats);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  // Derive dynamic sizes for the selected category
  const dynamicSizes = useMemo(() => {
    if (!selectedCategory || !allProducts.length) return [];
    const sizes = allProducts
      .filter(p => p.category?._id === selectedCategory._id)
      .map(p => p.size)
      .filter(s => s && s.trim() !== '');
    
    return [...new Set(sizes)].sort(); // Unique and sorted
  }, [selectedCategory, allProducts]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setStep(2);
  };

  const handleSizeSelect = (size) => {
    navigate(`/collections?category=${selectedCategory._id}&size=${size}`);
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div className="skeleton" style={{ height: '300px', borderRadius: 'var(--radius-lg)' }} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
      <div className="container">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                  What are you <span className="gradient-text">looking for?</span>
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>Select a category to start shopping</p>
              </div>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
                gap: '1.5rem' 
              }}>
                {categories.map((cat) => (
                  <motion.div
                    key={cat._id}
                    whileHover={{ y: -8 }}
                    onClick={() => handleCategorySelect(cat)}
                    className="glass-card"
                    style={{ 
                      cursor: 'pointer', 
                      overflow: 'hidden',
                      height: '300px',
                      position: 'relative'
                    }}
                  >
                    <img 
                      src={imgSrc(cat.imageUrl)} 
                      alt={cat.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <div style={{ 
                      position: 'absolute', 
                      bottom: 0, left: 0, right: 0, 
                      padding: '2rem 1.5rem 1.5rem',
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                      color: 'white'
                    }}>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>{cat.name}</h3>
                      <p style={{ fontSize: '0.9rem', opacity: 0.8, margin: '0.25rem 0 0' }}>{cat.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              style={{ textAlign: 'center' }}
            >
              <button 
                onClick={() => setStep(1)}
                style={{ 
                  background: 'none', border: 'none', color: 'var(--primary)', 
                  cursor: 'pointer', fontWeight: 600, display: 'flex', 
                  alignItems: 'center', gap: '0.5rem', margin: '0 auto 2rem'
                }}
              >
                <ArrowRight size={18} style={{ transform: 'rotate(180deg)' }} /> Back to Categories
              </button>

              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                Select Your <span className="gradient-text">Size</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
                Showing sizes for {selectedCategory.name}
              </p>

              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '1rem', 
                justifyContent: 'center',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                {dynamicSizes.map((size) => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSizeSelect(size)}
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: 'var(--radius-lg)',
                      border: '2px solid var(--border)',
                      background: 'white',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s',
                      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = 'var(--primary)';
                      e.currentTarget.style.color = 'var(--primary)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border)';
                      e.currentTarget.style.color = 'var(--text-main)';
                    }}
                  >
                    {size}
                  </motion.button>
                ))}
                {dynamicSizes.length === 0 && (
                  <p style={{ color: 'var(--danger)', fontWeight: 600 }}>
                    Sorry, no sizes are currently in stock for this category.
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* WHY US */}
      <section style={{ padding: '5rem 0 3rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
            {[
              { icon: Award, title: 'Premium Quality', desc: 'Hand-selected finest fabrics' },
              { icon: Truck, title: 'Fast Delivery', desc: 'Quick & reliable shipping' },
              { icon: Star, title: 'Trusted Store', desc: '1000+ happy customers' }
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{ padding: '1.5rem' }}>
                  <Icon size={32} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
