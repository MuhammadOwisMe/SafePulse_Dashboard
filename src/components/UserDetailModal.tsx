import React from 'react';
import { motion } from 'framer-motion';
import { X, Users, Phone, Compass, Clock } from 'lucide-react';
import { Button } from './Button';

// Function to calculate bearing (direction) between two points
const calculateBearing = (lat1: number, lon1: number, lat2: number, lon2: number): string => {
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const y = Math.sin(dLon) * Math.cos(lat2 * Math.PI / 180);
  const x = Math.cos(lat1 * Math.PI / 180) * Math.sin(lat2 * Math.PI / 180) - 
            Math.sin(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.cos(dLon);
  const bearing = Math.atan2(y, x) * 180 / Math.PI;
  const normalizedBearing = (bearing + 360) % 360;
  
  // Convert bearing to compass direction
  const directions = ['North', 'NNE', 'NE', 'ENE', 'East', 'ESE', 'SE', 'SSE', 
                      'South', 'SSW', 'SW', 'WSW', 'West', 'WNW', 'NW', 'NNW'];
  const index = Math.round(normalizedBearing / 22.5) % 16;
  return directions[index];
};

// Reference point (user's account location - using center of Karachi as example)
const USER_REF_LAT = 24.8607;
const USER_REF_LON = 67.0011;

const UserDetailModal: React.FC<{ user: any, onClose: () => void }> = ({ user, onClose }) => {
  if (!user) return null;
  
  // Get device coordinates or use defaults
  const deviceLat = user.lat || 24.9056;
  const deviceLon = user.lng || 67.0822;
  
  // Use user's actual location if available, otherwise use reference point
  const userLat = user.userLocation?.lat || USER_REF_LAT;
  const userLon = user.userLocation?.lng || USER_REF_LON;
  
  // Calculate direction from user to device
  const direction = calculateBearing(userLat, userLon, deviceLat, deviceLon);
  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={onClose}>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: 'white', width: '440px', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div style={{ padding: '2rem', position: 'relative' }}>
          <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'rgba(241, 245, 249, 1)', border: 'none', cursor: 'pointer', color: '#64748b', transition: 'all 0.2s', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} />
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#00C853', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0, boxShadow: '0 4px 12px rgba(0, 200, 83, 0.2)' }}>
              <Users size={28} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: '700', color: '#1e293b', lineHeight: 1.2 }}>
                {user.name} {user.name === 'Fatima' || user.name === 'Zainab' ? 'Ahmed' : user.name === 'Ali' ? 'Raza' : 'Malik'}
              </h3>
              <div style={{ display: 'inline-flex', padding: '2px 10px', borderRadius: '12px', backgroundColor: '#e8f5e9', color: '#2e7d32', fontSize: '0.75rem', fontWeight: '700', marginTop: '4px' }}>
                active
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#64748b' }}>
              <Phone size={18} style={{ color: '#94a3b8' }} />
              <span style={{ fontSize: '0.95rem' }}>+92 321-1234567</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#64748b' }}>
              <Compass size={18} style={{ color: '#94a3b8' }} />
              <span style={{ fontSize: '0.95rem' }}>Direction to Device: {direction}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#64748b' }}>
              <Clock size={18} style={{ color: '#94a3b8' }} />
              <span style={{ fontSize: '0.95rem' }}>Last seen: {user.time}</span>
            </div>
          </div>

          <div style={{ width: '100%', height: '1px', backgroundColor: '#f1f5f9', marginBottom: '1.5rem' }}></div>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.75rem', fontWeight: '500' }}>Location Coordinates</p>
            <div style={{ backgroundColor: '#F8FAFC', padding: '1rem 1.25rem', borderRadius: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', border: '1px solid #f1f5f9' }}>
              <p style={{ fontSize: '0.9rem', color: '#475569', display: 'flex' }}><span style={{ color: '#94a3b8', width: '40px' }}>Lat:</span> 40.7589</p>
              <p style={{ fontSize: '0.9rem', color: '#475569', display: 'flex' }}><span style={{ color: '#94a3b8', width: '40px' }}>Lng:</span> -73.9851</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Button 
              variant="primary" 
              style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', backgroundColor: '#155dfc', fontSize: '0.95rem', height: '48px' }}
            >
              View Full Profile
            </Button>
            <Button 
              variant="secondary" 
              style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', backgroundColor: '#F1F5F9', border: 'none', color: '#475569', fontSize: '0.95rem', height: '48px' }}
            >
              Track History
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UserDetailModal;
