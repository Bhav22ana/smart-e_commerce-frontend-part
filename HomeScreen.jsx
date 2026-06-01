import React, { useState, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal, ShoppingCart, Sparkles } from 'lucide-react';

const HomeScreen = ({ onAddToCartSuccess }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 🔍 SEARCH & FILTER ENGINE STATES
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch products catalog data from backend API pipeline
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/products');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (err) {
      console.error("Failed to sync catalog arrays:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert("🔒 Authentication Required: Please log in via the Client Sign In gateway.");
        return;
      }

      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, quantity: 1 })
      });

      if (response.ok) {
        onAddToCartSuccess(); // Redirect or update cart layout context
      }
    } catch (err) {
      console.error("Cart insertion lifecycle break:", err);
    }
  };

  // ==========================================
  // ⚡ DYNAMIC CLIENT-SIDE FILTRATION MATRIX
  // ==========================================
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Extract unique categories dynamically from database array payload for filter buttons
  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

  if (loading) {
    return <div style={{ color: '#fff', textAlign: 'center', marginTop: '100px' }}>Querying master catalog clusters...</div>;
  }

  return (
    <div className="container" style={{ marginTop: '30px', paddingBottom: '60px' }}>
      
      {/* HERO TITLE HEADER SECTION */}
      <div style={{ marginBottom: '40px', background: 'linear-gradient(to right, rgba(30, 41, 59, 0.4), rgba(15, 23, 42, 0))', padding: '24px', borderRadius: '12px', borderLeft: '4px solid #3b82f6' }}>
        <h1 style={{ color: '#fff', margin: '0 0 8px 0', fontSize: '2.2rem', fontWeight: '900', letterSpacing: '-0.5px' }}>
          Hardware Discovery Environment
        </h1>
        <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>Browse, query, and isolate high-availability infrastructure deployments seamlessly.</p>
      </div>

      {/* ==========================================
          🔍 THE SEARCH AND FILTER CONTROL CONSOLE
          ========================================== */}
      <div style={{ 
        background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255,255,255,0.06)', 
        padding: '20px', borderRadius: '12px', marginBottom: '35px',
        display: 'flex', flexDirection: 'column', gap: '20px'
      }}>
        
        {/* ROW 1: SEARCH TEXT INPUT BAR */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search size={18} style={{ position: 'absolute', left: '16px', color: '#64748b' }} />
          <input 
            type="text"
            placeholder="Query catalog parameters (e.g., Mechanical Keyboard, Gaming Mouse)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%', padding: '14px 16px 14px 48px', background: '#090d16',
              border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px',
              color: '#fff', fontSize: '14px', outline: 'none', transition: 'border 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>

        {/* ROW 2: CATEGORY SELECTION MATRIX */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span style={{ color: '#64748b', fontSize: '13px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Filter size={14} /> Category Scope:
          </span>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  background: selectedCategory === cat ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255,255,255,0.02)',
                  border: selectedCategory === cat ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.06)',
                  color: selectedCategory === cat ? '#60a5fa' : '#94a3b8',
                  padding: '6px 14px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* ==========================================
          📦 PRODUCT CATALOG DISCOVERY GRID DISPLAY
          ========================================== */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
          <SlidersHorizontal size={40} style={{ marginBottom: '12px' }} />
          <p style={{ margin: 0, fontSize: '15px' }}>Zero listings found matching the specified query parameters.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
          {filteredProducts.map(product => {
            // Contextual Image assignment based on names matching hardware variants
            const productImg = product.name?.includes("Mouse") 
              ? "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&auto=format&fit=crop&q=80"
              : product.name?.includes("Keyboard")
              ? "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&auto=format&fit=crop&q=80"
              : "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop&q=80";

            return (
              <div key={product._id} className="glass-panel" style={{ 
                background: 'rgba(15, 23, 42, 0.4)', border: '1px solid rgba(255,255,255,0.04)',
                borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                transition: 'transform 0.2s, border-color 0.2s'
              }}>
                <div>
                  <img src={productImg} alt={product.name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)', marginBottom: '14px' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <span style={{ fontSize: '11px', color: '#60a5fa', background: 'rgba(96, 165, 250, 0.08)', padding: '2px 8px', borderRadius: '4px', fontWeight: '700' }}>
                      {product.category}
                    </span>
                    <span style={{ fontSize: '12px', color: product.stock > 0 ? '#34d399' : '#f87171', fontWeight: '600' }}>
                      ● In Stock: {product.stock}
                    </span>
                  </div>
                  <h3 style={{ color: '#fff', fontSize: '1.15rem', fontWeight: '700', margin: '0 0 6px 0' }}>{product.name}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '13px', margin: '0 0 16px 0', lineHeight: '1.4', height: '36px', overflow: 'hidden' }}>{product.description}</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>${Number(product.price).toFixed(2)}</span>
                  <button 
                    onClick={() => handleAddToCart(product._id)}
                    style={{ 
                      background: '#3b82f6', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: '6px',
                      cursor: 'pointer', fontWeight: '700', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px'
                    }}
                  >
                    <ShoppingCart size={14} /> Deploy
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      
    </div>
  );
};

export default HomeScreen;