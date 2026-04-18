import React from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin } from 'lucide-react';

const LiveTrackingView: React.FC<{ onUserClick: (user: any) => void }> = ({ onUserClick }) => {
  const users = [
    { name: 'Fatima', location: 'Defence', time: '2 min ago', active: true, x: '20%', y: '30%' },
    { name: 'Ali', location: 'Clifton', time: '5 min ago', active: true, x: '40%', y: '30%' },
    { name: 'Ayesha', location: 'Gulshan', time: '1 min ago', active: true, x: '60%', y: '30%' },
    { name: 'Hassan', location: 'Saddar', time: '3 min ago', active: true, x: '80%', y: '30%' },
    { name: 'Zainab', location: 'Tariq Road', time: '7 min ago', active: true, x: '25%', y: '70%' },
    { name: 'Usman', location: 'Nazimabad', time: '45 min ago', active: false, x: '45%', y: '70%' },
    { name: 'Sana', location: 'North Karachi', time: '1 min ago', active: true, x: '65%', y: '70%' },
    { name: 'Bilal', location: 'Bahadurabad', time: '4 min ago', active: true, x: '85%', y: '70%' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 310px', gap: '1.25rem', height: 'calc(100vh - 165px)' }}>
      {/* Map View */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Live User Tracking</h2>
            <p style={{ color: '#64748b', fontSize: '0.875rem' }}>7 active users • Last updated: just now</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', fontWeight: '600' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Active</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#94a3b8' }} /> Inactive</div>
          </div>
        </div>

        <div style={{ flex: 1, backgroundColor: '#f1f5f9', borderRadius: '1.5rem', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden', background: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
          {users.map((user, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.1 }}
              onClick={() => onUserClick(user)}
              style={{ position: 'absolute', top: user.y, left: user.x, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
            >
              <div style={{ position: 'relative' }}>
                {user.active && <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }} transition={{ repeat: Infinity, duration: 2 }} style={{ position: 'absolute', inset: -8, borderRadius: '50%', backgroundColor: '#10b98133' }} />}
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: user.active ? '#10b981' : '#94a3b8', border: '4px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', position: 'relative', zIndex: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                  <Users size={18} />
                </div>
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', padding: '2px 8px', backgroundColor: 'black', color: 'white', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>{user.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sidebar List */}
      <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Active Users</h2>
          <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Click on map marker or user</p>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
          {users.map((user, i) => (
            <div key={i} onClick={() => onUserClick(user)} style={{ display: 'flex', gap: '0.75rem', padding: '1rem', borderRadius: '1rem', cursor: 'pointer', transition: 'all 0.2s' }} className="nav-item">
              <div style={{ backgroundColor: user.active ? '#10b981' : '#94a3b8', color: 'white', padding: '0.6rem', borderRadius: '0.75rem', height: 'fit-content' }}>
                <Users size={18} />
              </div>
              <div style={{ overflow: 'hidden' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user.name} {i === 0 || i === 4 ? 'Ahmed' : i === 1 ? 'Raza' : 'Malik'}</h4>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{user.location} • {user.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveTrackingView;
