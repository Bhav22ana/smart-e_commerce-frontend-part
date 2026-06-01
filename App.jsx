import React, { useState, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import CartScreen from './components/CartScreen';
import AdminDashboard from './components/AdminDashboard';

const App = () => {
  const [view, setView] = useState('home'); // 'home', 'cart', 'login', 'admin'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('customer'); // Tracks role privileges securely

  // 🔒 PASSCODE SECURITY STATES
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);

  const ADMIN_SECRET_PASSCODE = "1234"; // 🔑 Set your master admin key here!

  // ==========================================
  // 🔑 AUTHENTICATION LAYER VERIFICATION LOCK
  // ==========================================
  const checkAuthStatus = () => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      try {
        const userObj = JSON.parse(savedUser);
        setIsLoggedIn(true);
        setUserName(userObj.name || 'User Profile');
        setUserRole(userObj.role || 'customer');
      } catch (e) {
        console.error("Token payload corruption detected:", e);
        handleLogout();
      }
    } else {
      setIsLoggedIn(false);
      setUserName('');
      setUserRole('customer');
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, [view]);

  // ==========================================
  // 🛡️ PASSCODE VALIDATION GATEWAY
  // ==========================================
  const handleAdminTerminalClick = () => {
    setPasscodeInput('');
    setPasscodeError(false);
    setShowPasscodeModal(true); // Open the verification pop-up
  };

  const handleVerifyPasscode = (e) => {
    e.preventDefault();
    if (passcodeInput === ADMIN_SECRET_PASSCODE) {
      setShowPasscodeModal(false);
      setView('admin'); // Unlock access!
    } else {
      setPasscodeError(true);
      setPasscodeInput('');
    }
  };

  // ==========================================
  // 🚪 PURGE SECURITY PARAMETERS (LOGOUT)
  // ==========================================
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUserName('');
    setUserRole('customer');
    setView('home');
  };

  return (
    <div className="app-layout" style={{ minHeight: '100vh', background: '#090d16', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* ==========================================
          🌐 NAV COMPONENT CONTAINER 
          ========================================== */}
      <nav className="navbar" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '20px 40px', 
        background: 'rgba(15, 23, 42, 0.7)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div onClick={() => setView('home')} style={{ cursor: 'pointer', fontSize: '1.6rem', fontWeight: '900', color: '#fff', letterSpacing: '-0.5px' }}>
          🏪 SmartShop
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          {/* 🛡️ SECURITY TRIGGER: Clicking this triggers our challenge verification passcode modal */}
          {isLoggedIn && userRole === 'admin' && (
            <button 
              onClick={handleAdminTerminalClick} 
              style={{ 
                background: 'rgba(239, 68, 68, 0.12)', 
                border: '1px solid #ef4444', 
                color: '#f87171', 
                padding: '8px 16px', 
                borderRadius: '8px', 
                cursor: 'pointer', 
                fontWeight: '700', 
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 0 15px rgba(239, 68, 68, 0.15)'
              }}
            >
              🛡️ Admin Terminal
            </button>
          )}

          {/* DYNAMIC WELCOME USER BANNER */}
          {isLoggedIn ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                Welcome, <strong style={{ color: userRole === 'admin' ? '#f87171' : '#60a5fa' }}>{userName}</strong>
              </span>
              <button 
                onClick={handleLogout} 
                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '14px', fontWeight: '600' }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setView('login')} 
              style={{ background: 'none', border: 'none', color: '#60a5fa', cursor: 'pointer', fontWeight: '700', fontSize: '14px' }}
            >
              👤 Client Sign In
            </button>
          )}

          {/* SHOPPING BASKET ACTION TRIGGER */}
          <button 
            onClick={() => setView('cart')} 
            style={{ 
              background: view === 'cart' ? '#3b82f6' : 'rgba(255, 255, 255, 0.05)', 
              border: '1px solid rgba(255, 255, 255, 0.1)', 
              color: '#fff', 
              padding: '8px 18px', 
              borderRadius: '8px', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            🛒 Workspace Basket
          </button>
        </div>
      </nav>

      {/* ==========================================
          🚨 HIGH-SECURITY PASSCODE MODAL OVERLAY
          ========================================== */}
      {showPasscodeModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(5, 8, 16, 0.85)', backdropFilter: 'blur(8px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div style={{
            background: '#0f172a', border: '2px solid #ef4444', borderRadius: '12px',
            padding: '30px', width: '360px', textAlign: 'center',
            boxShadow: '0 0 30px rgba(239, 68, 68, 0.25)'
          }}>
            <span style={{ fontSize: '2rem' }}>🔑</span>
            <h4 style={{ color: '#fff', marginTop: '10px', marginBottom: '5px', fontWeight: '800' }}>Admin Clearance Challenge</h4>
            <p style={{ color: '#64748b', fontSize: '12px', marginBottom: '20px' }}>Enter cryptographic system passcode to decrypt environment nodes</p>
            
            <form onSubmit={handleVerifyPasscode}>
              <input 
                type="password"
                placeholder="••••"
                maxLength={6}
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                style={{
                  width: '80%', padding: '12px', background: '#090d16',
                  border: passcodeError ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px', color: '#fff', fontSize: '18px', letterSpacing: '6px',
                  textAlign: 'center', marginBottom: '15px', outline: 'none'
                }}
                autoFocus
              />
              
              {passcodeError && (
                <p style={{ color: '#ef4444', fontSize: '12px', margin: '-5px 0 15px 0', fontWeight: '600' }}>
                  ❌ ACCESS DENIED: Invalid Clearance Token
                </p>
              )}

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button 
                  type="button"
                  onClick={() => setShowPasscodeModal(false)}
                  style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#94a3b8', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}
                >
                  Abort
                </button>
                <button 
                  type="submit"
                  style={{ background: '#ef4444', border: 'none', color: '#fff', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '700' }}
                >
                  Verify Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          📟 APP VIEW BLOCK ROUTER
          ========================================== */}
      <main style={{ padding: '20px' }}>
        {view === 'home' && (
          <HomeScreen onAddToCartSuccess={() => setView('cart')} />
        )}
        
        {view === 'cart' && (
          <CartScreen onBackToShopping={() => setView('home')} />
        )}
        
        {view === 'admin' && userRole === 'admin' && (
          <AdminDashboard />
        )}

        {/* HIGHLY CUSTOMIZED DUAL-PROFILE ACCESS GATEWAY */}
        {view === 'login' && (
          <div style={{ 
            maxWidth: '460px', 
            margin: '100px auto', 
            padding: '40px', 
            textAlign: 'center', 
            background: '#0f172a', 
            border: '1px solid rgba(255, 255, 255, 0.08)', 
            borderRadius: '16px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
          }}>
            <h3 style={{ color: '#fff', marginBottom: '8px', fontWeight: '800', fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
              🔐 Privilege Authentication Gateway
            </h3>
            <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '35px', lineHeight: '1.5' }}>
              Select an identity tracking vector to initialize full-stack runtime nodes
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {/* 👤 CLIENT ACCESS */}
              <button 
                style={{ 
                  width: '100%', padding: '14px', background: 'rgba(255, 255, 255, 0.03)', 
                  border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff', borderRadius: '10px',
                  cursor: 'pointer', fontWeight: '600', fontSize: '14px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}
                onClick={() => {
                  localStorage.setItem('token', 'customer-verified-jwt-vector');
                  localStorage.setItem('user', JSON.stringify({ name: 'Standard Shopper', role: 'customer' }));
                  setView('home');
                }}
              >
                <span>👤</span> Authenticate as Standard Client
              </button>

              {/* 🛡️ ROOT ADMINISTRATOR OVERRIDE */}
              <button 
                style={{ 
                  width: '100%', padding: '14px', background: 'rgba(239, 68, 68, 0.07)', 
                  border: '1px solid #ef4444', color: '#f87171', borderRadius: '10px',
                  cursor: 'pointer', fontWeight: '700', fontSize: '14px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', gap: '8px',
                  boxShadow: '0 0 15px rgba(239, 68, 68, 0.1)'
                }}
                onClick={() => {
                  localStorage.setItem('token', 'sys-root-master-jwt-override-string');
                  localStorage.setItem('user', JSON.stringify({ name: 'System Root Admin', role: 'admin' }));
                  setView('home');
                }}
              >
                <span>🛡️</span> Elevate Privileges to Root Administrator
              </button>
              
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;