import React, { useState } from 'react';
import { Headphones, Video as VideoIcon, Download, User, MapPin, Calendar, Play, Volume2 } from 'lucide-react';

const EvidenceManagementView: React.FC = () => {
  const [selectedType, setSelectedType] = useState('All');

  const stats = [
    { label: 'Audio Recordings', value: '3', color: '#9333ea', bg: '#f5f3ff', icon: <Headphones size={24} /> },
    { label: 'Video Recordings', value: '3', color: '#3b82f6', bg: '#eff6ff', icon: <VideoIcon size={24} /> },
    { label: 'Total Files', value: '6', color: '#10b981', bg: '#f0fdf4', icon: <Download size={24} /> },
  ];

  const evidence = [
    { 
      id: 1, 
      title: 'Chori Ki Report', 
      user: 'Fatima Ahmed', 
      location: 'Saddar Bazaar', 
      date: '2026-03-17 at 14:25', 
      type: 'Audio', 
      size: '1.2 MB', 
      duration: '2:15',
      color: '#9333ea',
      lightColor: '#f5f3ff'
    },
    { 
      id: 2, 
      title: 'Accident Recording', 
      user: 'Ali Raza', 
      location: 'Shahrah-e-Faisal', 
      date: '2026-03-17 at 14:22', 
      type: 'Video', 
      size: '15.4 MB', 
      duration: '0:45',
      color: '#3b82f6',
      lightColor: '#eff6ff'
    },
    { 
      id: 3, 
      title: 'Suspicious Activity', 
      user: 'Ayesha Khan', 
      location: 'Gulshan-e-Iqbal', 
      date: '2026-03-17 at 14:15', 
      type: 'Audio', 
      size: '0.8 MB', 
      duration: '1:30',
      color: '#9333ea',
      lightColor: '#f5f3ff'
    }
  ];

  const filteredEvidence = selectedType === 'All' ? evidence : evidence.filter(e => e.type === selectedType);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '4px' }}>Evidence Management</h1>
        <p style={{ color: '#64748b' }}>Audio and video recordings from emergency incidents</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.25rem', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ backgroundColor: stat.bg, color: stat.color, padding: '1rem', borderRadius: '1rem' }}>{stat.icon}</div>
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{stat.value}</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ backgroundColor: 'white', padding: '1.25rem', borderRadius: '1.25rem', border: '1px solid #e2e8f0', display: 'flex', gap: '1rem' }}>
        {['All', 'Audio', 'Video'].map(t => (
          <button 
            key={t} 
            onClick={() => setSelectedType(t)}
            style={{ 
              padding: '0.50rem 1.5rem', 
              borderRadius: '0.5rem', 
              border: 'none', 
              background: t === selectedType ? '#155dfc' : '#f8fafc', 
              color: t === selectedType ? 'white' : '#64748b', 
              fontSize: '0.85rem', 
              fontWeight: '700', 
              cursor: 'pointer' 
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {filteredEvidence.map((item) => (
          <div key={item.id} style={{ backgroundColor: 'white', borderRadius: '1.5rem', border: '1px solid #e2e8f0', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ backgroundColor: item.lightColor, color: item.color, padding: '0.75rem', borderRadius: '1rem' }}>
                  {item.type === 'Audio' ? <Headphones size={24} /> : <VideoIcon size={24} />}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '800', marginBottom: '4px' }}>{item.title}</h3>
                  <div style={{ display: 'flex', gap: '1.25rem', color: '#94a3b8', fontSize: '0.8rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={14} /> {item.user}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={14} /> {item.location}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={14} /> {item.date}</span>
                  </div>
                </div>
              </div>
              <span style={{ backgroundColor: item.lightColor, color: item.color, padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700' }}>{item.type}</span>
            </div>

            {item.type === 'Audio' ? (
              <div style={{ backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: '1.25rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <button style={{ backgroundColor: item.color, color: 'white', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <Play size={20} fill="white" />
                  </button>
                  <div style={{ flex: 1, height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px', position: 'relative' }}>
                    <div style={{ position: 'absolute', right: '0', top: '-6px', textAlign: 'right', fontSize: '0.75rem', color: '#94a3b8' }}>0:00 / {item.duration}</div>
                  </div>
                  <Volume2 size={20} color="#94a3b8" />
                </div>
              </div>
            ) : (
              <div style={{ backgroundColor: '#0f172a', borderRadius: '1.25rem', height: '240px', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '50%', border: '2px solid white' }}>
                  <Play size={32} color="white" fill="white" />
                </div>
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', display: 'flex', justifyContent: 'space-between', color: 'white', fontSize: '0.75rem' }}>
                  <span>0:00</span>
                  <span>{item.duration}</span>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Size: <span style={{ fontWeight: '700', color: '#64748b' }}>{item.size}</span> • Duration: <span style={{ fontWeight: '700', color: '#64748b' }}>{item.duration}</span>
              </p>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button style={{ backgroundColor: '#155dfc', color: 'white', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '0.75rem', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Download size={16} /> Download
                </button>
                <button style={{ backgroundColor: '#f1f5f9', color: '#64748b', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '0.75rem', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}>
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvidenceManagementView;
