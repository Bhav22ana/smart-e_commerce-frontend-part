import React, { useState, useEffect } from 'react';
import { Trash2, ShoppingBag, ArrowLeft, CreditCard, Sparkles, Plus } from 'lucide-react';
import TelemetryPanel from './TelemetryPanel';

const CartScreen = ({ onBackToShopping }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allProducts, setAllProducts] = useState([]);

  // Fetch Cart Records
  const fetchCartData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/cart', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setCart(data);
      }
    } catch (err) {
      console.error("Error reading cart records:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Master Catalog to feed the AI Recommendation Algorithm
  const fetchCatalogData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/products');
      if (response.ok) {
        const data = await response.json();
        setAllProducts(data);
      }
    } catch (err) {
      console.error("Catalog fetch failure:", err);
    }
  };

  useEffect(() => {
    fetchCartData();
    fetchCatalogData();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, quantity: 1 })
      });
      if (response.ok) {
        const updatedCart = await response.json();
        setCart(updatedCart);
      }
    } catch (err) {
      console.error("AI recommendation injection failed:", err);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/cart/${productId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const updatedData = await response.json();
        setCart(updatedData);
      }
    } catch (err) {
      console.error("Could not remove item:", err);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ marginTop: '100px', textAlign: 'center', color: '#fff' }}>
        <h3>🔄 Synchronizing your shopping workspace...</h3>
      </div>
    );
  }

  const items = cart?.items || [];
  
  const totalCost = items.reduce((sum, item) => {
    const price = item.productId?.price || 0;
    return sum + (price * item.quantity);
  }, 0);

  // ==========================================
  // 🧠 AI CONTENT-BASED RECOMMENDATION ENGINE
  // ==========================================
  const getAIRecommendations = () => {
    if (items.length === 0) {
      // Fallback: If cart is empty, suggest top 2 hero products
      return allProducts.slice(0, 2);
    }
    
    // Extract unique categories currently sitting in user's active cart
    const activeCategories = items.map(item => item.productId?.category).filter(Boolean);
    
    // Filter out items that are already inside the cart array list
    const cartProductIds = items.map(item => item.productId?._id?.toString());
    
    // Recommend products that share categories OR provide a great upsell match
    let recommendations = allProducts.filter(prod => {
      const isAlreadyInCart = cartProductIds.includes(prod._id?.toString());
      const matchesCategory = activeCategories.includes(prod.category);
      return !isAlreadyInCart && matchesCategory;
    });

    // Strategy fallback safety line: If category matches are narrow, display alternative catalog pairs
    if (recommendations.length === 0) {
      recommendations = allProducts.filter(prod => !cartProductIds.includes(prod._id?.toString()));
    }

    return recommendations.slice(0, 3); // Return top 3 highly contextual hits
  };

  const aiRecommendedItems = getAIRecommendations();

  return (
    <div className="container" style={{ marginTop: '40px', paddingBottom: '60px' }}>
      
      <button 
        onClick={onBackToShopping} 
        style={{ background: 'none', border: 'none', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '20px', fontWeight: '600' }}
      >
        <ArrowLeft size={16} /> Continue Shopping
      </button>

      <h2 style={{ color: '#fff', marginBottom: '30px', fontWeight: '800', fontSize: '2rem' }}>
        🛒 Shopping Workspace
      </h2>

      <TelemetryPanel />

      {items.length === 0 ? (
        <div className="glass-panel" style={{ padding: '60px 20px', textAlign: 'center', background: 'rgba(255, 255, 255, 0.02)', marginTop: '20px' }}>
          <ShoppingBag size={48} style={{ color: '#64748b', marginBottom: '16px' }} />
          <p style={{ color: '#cbd5e1', fontSize: '16px', margin: 0 }}>Your cart is entirely empty. Go add some gear!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginTop: '20px' }}>
          
          {/* LEFT SIDE: LIST OF CART ITEMS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {items.map((item) => {
              const prod = item.productId || {};
              const fallbackName = prod.name || "Hardware Accessory Package";
              const fallbackPrice = prod.price || 0.00;
              
              const itemImg = fallbackName.includes("Mouse") 
                ? "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=150&auto=format&fit=crop&q=80"
                : fallbackName.includes("Keyboard")
                ? "https://images.unsplash.com/photo-1595225476474-87563907a212?w=150&auto=format&fit=crop&q=80"
                : "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=150&auto=format&fit=crop&q=80";

              return (
                <div key={item._id || prod._id} className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '20px', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <img src={itemImg} alt={fallbackName} style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }} />
                    <div>
                      <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '1.1rem' }}>{fallbackName}</h4>
                      <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>Quantity: <strong style={{ color: '#fff' }}>{item.quantity}</strong></p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                    <span style={{ color: '#fff', fontWeight: '700', fontSize: '1.2rem' }}>
                      ${(fallbackPrice * item.quantity).toFixed(2)}
                    </span>
                    <button 
                      onClick={() => handleRemoveItem(prod._id || item.productId)}
                      style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* 🧠 SMART PANEL: AI POWERED RECOMMENDATION COMPONENT DISPLAY */}
            {aiRecommendedItems.length > 0 && (
              <div className="glass-panel" style={{ padding: '25px', background: 'rgba(96, 165, 250, 0.03)', border: '1px dashed rgba(96, 165, 250, 0.3)', borderRadius: '12px', marginTop: '10px' }}>
                <h4 style={{ color: '#60a5fa', margin: '0 0 15px 0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', fontWeight: '700' }}>
                  <Sparkles size={18} style={{ color: '#60a5fa' }} /> AI Engine: Recommended Ecosystem Upgrades
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                  {aiRecommendedItems.map(prod => {
                    const recImg = prod.name.includes("Mouse") 
                      ? "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=150&auto=format&fit=crop&q=80"
                      : prod.name.includes("Keyboard")
                      ? "https://images.unsplash.com/photo-1595225476474-87563907a212?w=150&auto=format&fit=crop&q=80"
                      : "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=150&auto=format&fit=crop&q=80";

                    return (
                      <div key={prod._id} style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' }}>
                          <img src={recImg} alt={prod.name} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '6px' }} />
                          <div>
                            <h5 style={{ color: '#fff', margin: '0 0 2px 0', fontSize: '13px', fontWeight: '600' }}>{prod.name}</h5>
                            <span style={{ color: '#60a5fa', fontSize: '12px', fontWeight: '700' }}>${prod.price.toFixed(2)}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleAddToCart(prod._id)}
                          style={{ width: '100%', background: 'rgba(96, 165, 250, 0.1)', border: '1px solid rgba(96, 165, 250, 0.2)', color: '#60a5fa', padding: '6px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontWeight: '600' }}
                        >
                          <Plus size={12} /> Quick Add
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDE: SUMMARY CHECKOUT CARD */}
          <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255,255,255,0.03)', height: 'fit-content' }}>
            <h3 style={{ color: '#fff', margin: '0 0 20px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#cbd5e1', marginBottom: '15px' }}>
              <span>Subtotal Items</span>
              <span>{items.reduce((acc, item) => acc + item.quantity, 0)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#cbd5e1', marginBottom: '25px' }}>
              <span>Shipping Fees</span>
              <span style={{ color: '#4ade80', fontWeight: '600' }}>FREE</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px', marginBottom: '25px' }}>
              <span style={{ fontWeight: '600' }}>Total Cost</span>
              <span style={{ fontWeight: '800', fontSize: '1.4rem', color: '#60a5fa' }}>${totalCost.toFixed(2)}</span>
            </div>
            <button className="btn" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '12px' }}>
              <CreditCard size={16} /> Proceed to Payment
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default CartScreen;