import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, Phone, MapPin, Clock } from 'lucide-react';

const EmergencyAlertsView: React.FC = () => {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { label: 'Pending', value: '2', color: '#f59e0b' },
    { label: 'Responded', value: '3', color: '#10b981' },
    { label: 'Resolved', value: '3', color: '#3b82f6' },
    { label: 'Total Today', value: '8', color: '#6366f1' },
  ];

  const types = ['All', 'Theft', 'Accident', 'Fire'];
  const statuses = ['All', 'Pending', 'Responded', 'Resolved'];

  const allAlerts = [
    { 
      id: 1, 
      user: 'Fatima Ahmed', 
      phone: '+92 321-1234567', 
      type: 'Theft', 
      location: 'Saddar Bazaar', 
      time: '2 min ago', 
      date: '2026-03-17 14:25', 
      status: 'Pending',
      typeColor: '#fee2e2',
      typeText: '#ef4444'
    },
    { 
      id: 2, 
      user: 'Ali Raza', 
      phone: '+92 321-2345678', 
      type: 'Accident', 
      location: 'Shahrah-e-Faisal', 
      time: '5 min ago', 
      date: '2026-03-17 14:22', 
      status: 'Responded',
      typeColor: '#fff7ed',
      typeText: '#f97316'
    },
    { 
      id: 3, 
      user: 'Ayesha Khan', 
      phone: '+92 321-3456789', 
      type: 'Fire', 
      location: 'Gulshan-e-Iqbal Block 13', 
      time: '12 min ago', 
      date: '2026-03-17 14:15', 
      status: 'Responded',
      typeColor: '#f5f3ff',
      typeText: '#8b5cf6'
    },
    { 
      id: 4, 
      user: 'Hassan Malik', 
      phone: '+92 321-4567890', 
      type: 'Theft', 
      location: 'Clifton Beach', 
      time: '18 min ago', 
      date: '2026-03-17 14:09', 
      status: 'Pending',
      typeColor: '#fee2e2',
      typeText: '#ef4444'
    },
    { 
      id: 5, 
      user: 'Zainab Abbas', 
      phone: '+92 321-5678901', 
      type: 'Accident', 
      location: 'Tariq Road Junction', 
      time: '25 min ago', 
      date: '2026-03-17 14:03', 
      status: 'Resolved',
      typeColor: '#fff7ed',
      typeText: '#f97316'
    }
  ];

  const filteredAlerts = allAlerts.filter(alert => {
    const matchesType = selectedType === 'All' || alert.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || alert.status === selectedStatus;
    const matchesSearch = alert.user.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          alert.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesStatus && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '4px' }}>Emergency Alerts</h1>
        <p style={{ color: '#64748b' }}>Monitor and respond to emergency situations</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.25rem', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '4px' }}>{stat.value}</h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={{ backgroundColor: 'white', padding: '1.25rem', borderRadius: '1.25rem', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1', minWidth: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input 
            type="text" 
            placeholder="Search by user or location..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc' }} 
          />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Filter size={16} /> Type:</span>
          <div style={{ display: 'flex', gap: '0.50rem' }}>
            {types.map(t => (
              <button 
                key={t} 
                onClick={() => setSelectedType(t)}
                style={{ 
                  padding: '0.4rem 1rem', 
                  borderRadius: '0.4rem', 
                  border: '1px solid #e2e8f0', 
                  background: t === selectedType ? '#eff6ff' : 'white', 
                  color: t === selectedType ? '#3b82f6' : '#64748b', 
                  fontSize: '0.85rem', 
                  fontWeight: t === selectedType ? '600' : '400', 
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Status:</span>
          <div style={{ display: 'flex', gap: '0.50rem' }}>
            {statuses.map(s => (
              <button 
                key={s} 
                onClick={() => setSelectedStatus(s)}
                style={{ 
                  padding: '0.4rem 1rem', 
                  borderRadius: '0.4rem', 
                  border: '1px solid #e2e8f0', 
                  background: s === selectedStatus ? '#1e293b' : 'white', 
                  color: s === selectedStatus ? 'white' : '#64748b', 
                  fontSize: '0.85rem', 
                  fontWeight: s === selectedStatus ? '600' : '400', 
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '1.25rem', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase', width: '25%' }}>User</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Type</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Location</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Time</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Status</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAlerts.length > 0 ? filteredAlerts.map((alert) => (
              <tr key={alert.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ backgroundColor: alert.status === 'Resolved' ? '#f0fdf4' : '#fef2f2', color: alert.status === 'Resolved' ? '#22c55e' : '#ef4444', padding: '0.6rem', borderRadius: '0.75rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <AlertTriangle size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: '700' }}>{alert.user}</h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Phone size={14} /> {alert.phone}</p>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <span style={{ backgroundColor: alert.typeColor, color: alert.typeText, padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700' }}>{alert.type}</span>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b' }}>
                    <MapPin size={16} color="#94a3b8" />
                    <span style={{ fontSize: '0.9rem' }}>{alert.location}</span>
                  </div>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ color: '#64748b' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '2px' }}>
                      <Clock size={16} color="#94a3b8" />
                      {alert.time}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', paddingLeft: '1.5rem' }}>{alert.date}</div>
                  </div>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <span style={{ 
                    backgroundColor: alert.status === 'Pending' ? '#fff7ed' : alert.status === 'Responded' ? '#eff6ff' : '#f0fdf4',
                    color: alert.status === 'Pending' ? '#f97316' : alert.status === 'Responded' ? '#3b82f6' : '#10b981',
                    padding: '6px 14px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '700', border: '1px solid rgba(0,0,0,0.02)'
                  }}>
                    {alert.status}
                  </span>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                    {alert.status === 'Pending' ? (
                      <button style={{ backgroundColor: '#155dfc', color: 'white', padding: '0.4rem 1rem', borderRadius: '0.5rem', border: 'none', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}>Respond</button>
                    ) : (
                      <button style={{ backgroundColor: '#10b981', color: 'white', padding: '0.4rem 1rem', borderRadius: '0.5rem', border: 'none', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}>Resolve</button>
                    )}
                    <button style={{ backgroundColor: '#f8fafc', color: '#64748b', padding: '0.4rem 1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}>Details</button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>No alerts found matching your filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmergencyAlertsView;
