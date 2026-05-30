import React, { useState, useEffect } from 'react';
import { Search, Filter, AlertTriangle, Phone, MapPin, Clock } from 'lucide-react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

const EmergencyAlertsView: React.FC = () => {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [allAlerts, setAllAlerts] = useState<any[]>([]);

  useEffect(() => {
    const alertsCol = collection(db, 'emergency_alerts');
    const unsubscribe = onSnapshot(alertsCol, (snapshot) => {
      const fetchedAlerts = snapshot.docs.map(doc => {
        const data = doc.data();
        
        // Parse the timestamp
        let dateObj = new Date();
        if (data.timestamp?.toDate) {
          dateObj = data.timestamp.toDate();
        } else if (typeof data.timestamp === 'string') {
          // Sometimes string like "May 3, 2026 at 10:48:47 PM UTC+5"
          dateObj = new Date(data.timestamp);
          if (isNaN(dateObj.getTime()) && data.lastUpdate) {
             dateObj = new Date(data.lastUpdate);
          }
        } else if (data.timestamp && typeof data.timestamp === 'number') {
          dateObj = new Date(data.timestamp);
        }

        // Determine colors based on type
        let typeColor = '#f5f3ff';
        let typeText = '#8b5cf6';
        const lowerType = (data.type || '').toLowerCase();
        let displayType = data.type || 'Alert';
        
        if (lowerType.includes('theft') || lowerType.includes('snatch')) {
          typeColor = '#fee2e2'; typeText = '#ef4444';
        } else if (lowerType.includes('accident')) {
          typeColor = '#fff7ed'; typeText = '#f97316';
        }

        // Determine time difference
        const diffMs = new Date().getTime() - dateObj.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        let timeAgo = `${diffMins} min ago`;
        if (diffMins > 60) timeAgo = `${Math.floor(diffMins / 60)} hours ago`;
        if (diffMins < 0 || isNaN(diffMins)) timeAgo = 'Just now';

        return {
          id: doc.id,
          user: data.userName || data.userEmail || 'Unknown User',
          phone: data.userPhone || 'No Phone', // Assuming this field exists, fallback provided
          type: displayType,
          location: data.location || `${data.latitude?.toFixed(4) || 0}, ${data.longitude?.toFixed(4) || 0}`,
          time: timeAgo,
          date: !isNaN(dateObj.getTime()) ? dateObj.toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }) : '',
          rawDate: dateObj,
          status: data.status || 'Pending',
          typeColor,
          typeText
        };
      });
      
      // Sort newest first
      fetchedAlerts.sort((a, b) => b.rawDate.getTime() - a.rawDate.getTime());
      setAllAlerts(fetchedAlerts);
    });

    return () => unsubscribe();
  }, []);

  const pendingCount = allAlerts.filter(a => a.status.toLowerCase() === 'pending' || a.status.toLowerCase() === 'active').length;
  const respondedCount = allAlerts.filter(a => a.status.toLowerCase() === 'responded').length;
  const resolvedCount = allAlerts.filter(a => a.status.toLowerCase() === 'resolved').length;

  const stats = [
    { label: 'Pending/Active', value: pendingCount.toString(), color: '#f59e0b' },
    { label: 'Responded', value: respondedCount.toString(), color: '#10b981' },
    { label: 'Resolved', value: resolvedCount.toString(), color: '#3b82f6' },
    { label: 'Total Today', value: allAlerts.length.toString(), color: '#6366f1' },
  ];

  // Dynamically extract unique types and statuses
  const types = ['All', ...Array.from(new Set(allAlerts.map(a => a.type)))];
  const statuses = ['All', 'Pending', 'Active', 'Responded', 'Resolved'];

  const filteredAlerts = allAlerts.filter(alert => {
    const matchesType = selectedType === 'All' || alert.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || alert.status.toLowerCase() === selectedStatus.toLowerCase();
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
