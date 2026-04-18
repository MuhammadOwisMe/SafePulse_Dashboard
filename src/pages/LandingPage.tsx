import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, MapPin, Users, Shield, Lock, ChevronRight, Check } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import logo from '../assets/logo.png';

const LandingPage: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const cardsData = [
    {
      icon: <AlertTriangle size={24} />,
      iconBgColor: '#ef4444',
      title: 'Emergency Alerts',
      description: 'Instant notifications and quick response'
    },
    {
      icon: <MapPin size={24} />,
      iconBgColor: '#10b981',
      title: 'Live Tracking',
      description: 'Real-time location monitoring'
    },
    {
      icon: <Users size={24} />,
      iconBgColor: '#3b82f6',
      title: 'User Management',
      description: 'Complete admin control panel'
    },
    {
      icon: <Shield size={24} />,
      iconBgColor: '#8b5cf6',
      title: 'Evidence Storage',
      description: 'Secure audio and video backup'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="landing-page-bg"
      style={{ overflowX: 'hidden', position: 'relative' }}
    >
      <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(147, 51, 234, 0.15) 0%, transparent 70%)', zIndex: 0, borderRadius: '50%' }} />
      <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)', zIndex: 0, borderRadius: '50%' }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
      {/* Header */}
      <nav className="nav-desktop container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingTop: '1.5rem',
        paddingBottom: '1.5rem',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100
      }}>
        <div className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <img src={logo} alt="SafePulse Logo" style={{ width: '72px', height: '72px', objectFit: 'contain' }} />
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', color: 'white', lineHeight: 1 }}>SafePulse</h1>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)' }}>Human Safety System - Karachi</p>
          </div>
        </div>
        <Button variant="glass" icon={<Lock size={16} />} iconPosition="left" onClick={onLogin}>
          Admin Login
        </Button>
      </nav>

      {/* Hero Section */}
      <main className="hero-layout container">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}
        >
          <div className="glass" style={{ 
            display: 'inline-flex', 
            padding: '0.5rem 1rem', 
            borderRadius: '2rem', 
            fontSize: '0.875rem', 
            marginBottom: '2rem',
            alignItems: 'center',
            gap: '0.5rem',
            width: 'fit-content'
          }}>
            <span>🚨</span>
            Emergency Response System for Karachi
          </div>
          
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            fontWeight: '800', 
            marginBottom: '1.5rem',
            lineHeight: 1.1
          }}>
            Karachi's Most<br />
            <span className="gradient-text">Advanced Safety System</span>
          </h1>

          <p style={{ 
            fontSize: '1.125rem', 
            color: 'rgba(255,255,255,0.7)', 
            marginBottom: '3rem',
            maxWidth: '600px',
            lineHeight: 1.6
          }}>
            Monitor every citizen's safety with SafePulse. Real-time tracking, 
            instant alerts, and quick response to keep your city safe and secure.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Button variant="primary" icon={<ChevronRight size={20} />} onClick={onLogin}>
              Admin Dashboard
            </Button>
            <Button variant="secondary">
              Learn More
            </Button>
          </div>
        </motion.div>

        {/* Right Content - Cards Grid */}
        <div className="hero-cards-grid">
          {cardsData.map((card, index) => (
            <div key={index} className="staggered-card" style={{ 
              marginTop: index % 2 === 1 ? 'var(--stagger-offset, 4rem)' : '0',
            }}>
              <Card 
                icon={card.icon}
                iconBgColor={card.iconBgColor}
                title={card.title}
                description={card.description}
              />
            </div>
          ))}
        </div>
      </main>

      {/* Stats Section */}
      <section className="container" style={{ paddingBottom: '60px' }}>
        <div className="stats-container">
          {[
            { value: '25K+', label: 'Active Users' },
            { value: '98%', label: 'Response Rate' },
            { value: '24/7', label: 'Monitoring' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="glass"
              style={{ padding: '1.25rem 2rem', borderRadius: '1.25rem', minWidth: '180px', flex: '1 1 200px' }}
            >
              <h2 style={{ fontSize: '2.25rem', fontWeight: '800', margin: 0 }}>{stat.value}</h2>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Key Features Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass"
          style={{ 
            padding: '2.5rem 3.5rem', 
            borderRadius: '2.5rem', 
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.08)'
          }}
        >
          <h2 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '2.5rem' }}>SafePulse Key Features</h2>
          
          <div className="features-grid">
            {[
              { title: 'Instant Emergency Response', desc: 'Immediate reporting for theft, accidents, and fires' },
              { title: 'Real-time GPS Tracking', desc: 'Live location monitoring for every user' },
              { title: 'Secure Evidence Management', desc: 'Safe storage for audio and video recordings' },
              { title: 'Advanced Analytics', desc: 'Detailed reports and actionable insights' },
              { title: 'Multi-language Support', desc: 'Full support for Urdu and English' },
              { title: '24/7 Monitoring', desc: 'Round the clock security system' }
            ].map((feature, i) => (
              <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ color: '#10b981', paddingTop: '0.25rem' }}>
                  <Check size={24} strokeWidth={3} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '0.5rem' }}>{feature.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.5 }}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
      </div>
    </motion.div>
  );
};

export default LandingPage;
