import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Shield, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

const LoginPage: React.FC<{ onBack: () => void, onLogin: () => void }> = ({ onBack, onLogin }) => {
  const [email, setEmail] = useState('admin@safepulse.pk');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setError('');
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4 }}
      className="landing-page-bg"
      style={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(circle at center, #1e1b4b 0%, #0f172a 100%)'
      }}
    >
      <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(147, 51, 234, 0.15) 0%, transparent 70%)', zIndex: 0, borderRadius: '50%' }} />
      <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)', zIndex: 0, borderRadius: '50%' }} />
      <button 
        onClick={onBack} 
        className="glass" 
        style={{ 
          position: 'absolute', 
          top: '2.5rem', 
          left: '2.5rem', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.6rem', 
          padding: '0.65rem 1.25rem', 
          fontSize: '0.9rem', 
          fontWeight: '600', 
          color: 'white', 
          border: '1px solid rgba(255,255,255,0.15)', 
          borderRadius: '0.75rem', 
          cursor: 'pointer',
          zIndex: 100,
          transition: 'all 0.3s ease'
        }}
      >
        <ArrowLeft size={18} />
        Back to Home
      </button>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>

      <div className="login-header" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <div style={{ backgroundColor: '#9333ea', width: '60px', height: '60px', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'white', boxShadow: '0 8px 24px rgba(147, 51, 234, 0.4)' }}>
          <Shield size={32} />
        </div>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.25rem' }}>SafePulse Admin</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>Karachi Safety Management System</p>
      </div>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="glass login-card" style={{ width: '100%', maxWidth: '460px', padding: '2rem', borderRadius: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Input label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} icon={<Mail size={18} />} />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} icon={<Lock size={18} />} />
        {error && <p style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '500' }}>{error}</p>}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}><input type="checkbox" /> Remember me</label>
          <a href="#" style={{ color: '#9333ea', textDecoration: 'none', fontWeight: '600' }}>Forgot password?</a>
        </div>
        <Button variant="primary" onClick={handleLogin} disabled={isLoading} style={{ background: 'linear-gradient(90deg, #3b82f6 0%, #fb2b8e 100%)', height: '52px', fontSize: '1rem', fontWeight: '700' }}>
          {isLoading ? 'Verifying Credentials...' : 'Login to Admin Dashboard'}
        </Button>
        <div style={{ marginTop: '1rem', textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>
          © 2026 SafePulse Karachi. All rights reserved.
        </div>
      </motion.div>
      </div>
      <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', backgroundColor: 'white', color: '#1e1b4b', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', cursor: 'pointer', zIndex: 100 }}>
        <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>?</span>
      </div>
    </motion.div>
  );
};

export default LoginPage;
