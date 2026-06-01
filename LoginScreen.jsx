import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';

const LoginScreen = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // Stash your secure passport token inside local browser memory
        localStorage.setItem('token', data.token);
        setMessage(`🎉 Success! Welcome back, ${data.name}!`);
        
        // Trigger our global cart synchronization hook
        if (onLoginSuccess) onLoginSuccess();
        
        // Route back to the main product layout screen
        setTimeout(() => navigate('/'), 1500);
      } else {
        setMessage(`❌ ${data.message || 'Invalid email or password.'}`);
      }
    } catch (err) {
      setMessage('❌ Cannot connect to backend server.');
    }
  };

  return (
    <div className="container" style={{ marginTop: '80px', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '420px', background: 'rgba(255, 255, 255, 0.02)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <LogIn size={40} color="#3b82f6" style={{ marginBottom: '12px' }} />
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Account Sign In</h2>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '5px' }}>Access your cloud-synchronized cart portfolio.</p>
        </div>

        {message && (
          <div style={{ 
            padding: '12px', 
            marginBottom: '25px', 
            borderRadius: '10px', 
            fontSize: '14px', 
            textAlign: 'center', 
            background: message.startsWith('🎉') ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', 
            color: message.startsWith('🎉') ? '#34d399' : '#f87171', 
            border: '1px solid ' + (message.startsWith('🎉') ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)')
          }}>
            {message}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#cbd5e1' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input type="email" placeholder="name@domain.com" required value={email} onChange={(e) => setEmail(e.target.value)}
                     style={{ width: '100%', padding: '12px 16px 12px 42px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff', fontSize: '15px', outline: 'none' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#cbd5e1' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input type="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)}
                     style={{ width: '100%', padding: '12px 16px 12px 42px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff', fontSize: '15px', outline: 'none' }} />
            </div>
          </div>

          <button type="submit" className="btn" style={{ marginTop: '10px', width: '100%' }}>
            Authenticate secure ID
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '30px', color: '#94a3b8', fontSize: '14px' }}>
          New to the portal? <Link to="/register" style={{ color: '#3b82f6', textDecoration: 'none', fontWeight: '600' }}>Create an Account</Link>
        </p>

      </div>
    </div>
  );
};

export default LoginScreen;