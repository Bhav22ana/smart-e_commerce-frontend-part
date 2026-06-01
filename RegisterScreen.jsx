import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User } from 'lucide-react';

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('🎉 Account created successfully! Shifting to login...');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setMessage(`❌ ${data.message || 'Registration failed.'}`);
      }
    } catch (err) {
      setMessage('❌ Cannot contact backend server.');
    }
  };

  return (
    <div className="container" style={{ marginTop: '60px', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '450px', background: 'rgba(255, 255, 255, 0.02)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <UserPlus size={40} color="#3b82f6" style={{ marginBottom: '10px' }} />
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Create Account</h2>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '5px' }}>Join our cloud-synchronized workspace registry.</p>
        </div>

        {message && (
          <div style={{ padding: '12px', marginBottom: '20px', borderRadius: '10px', fontSize: '14px', textAlign: 'center', background: message.startsWith('🎉') ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: message.startsWith('🎉') ? '#34d399' : '#f87171', border: '1px solid' }}>
            {message}
          </div>
        )}

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#cbd5e1' }}>Full Name</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input type="text" placeholder="John Doe" required value={name} onChange={(e) => setName(e.target.value)}
                     style={{ width: '100%', padding: '12px 16px 12px 42px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff', fontSize: '15px' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#cbd5e1' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input type="email" placeholder="name@domain.com" required value={email} onChange={(e) => setEmail(e.target.value)}
                     style={{ width: '100%', padding: '12px 16px 12px 42px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff', fontSize: '15px' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#cbd5e1' }}>Security Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input type="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)}
                     style={{ width: '100%', padding: '12px 16px 12px 42px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: '#fff', fontSize: '15px' }} />
            </div>
          </div>

          <button type="submit" className="btn" style={{ marginTop: '10px', width: '100%' }}>
            Register Secure ID
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '25px', color: '#94a3b8', fontSize: '14px' }}>
          Already registered? <Link to="/login" style={{ color: '#3b82f6', textDecoration: 'none', fontWeight: '600' }}>Sign In</Link>
        </p>

      </div>
    </div>
  );
};

export default RegisterScreen;