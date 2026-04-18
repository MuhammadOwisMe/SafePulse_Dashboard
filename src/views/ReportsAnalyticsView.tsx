import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Download } from 'lucide-react';

const ReportsAnalyticsView: React.FC = () => {
  const distributionData = [
    { label: 'Theft', percentage: 45, color: '#ef4444' },
    { label: 'Accident', percentage: 35, color: '#f97316' },
    { label: 'Fire', percentage: 20, color: '#a855f7' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '4px' }}>Reports & Analytics</h1>
          <p style={{ color: '#64748b' }}>View insights and download reports</p>
        </div>
        <button style={{ backgroundColor: '#155dfc', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '0.75rem', fontWeight: '700', fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem', boxShadow: '0 4px 12px rgba(21, 93, 252, 0.2)' }}>
          <Download size={18} /> Export Report
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <BarChart3 size={20} color="#3b82f6" />
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Emergency Types Distribution</h2>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {distributionData.map((item, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem', fontWeight: '600' }}>
                   <span style={{ color: '#64748b' }}>{item.label}</span>
                  <span style={{ color: '#1e293b' }}>{item.percentage}%</span>
                </div>
                <div style={{ height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${item.percentage}%` }} 
                    transition={{ duration: 1, delay: i * 0.2 }}
                    style={{ height: '100%', backgroundColor: item.color, borderRadius: '4px' }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <TrendingUp size={20} color="#10b981" />
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Response Time Analytics</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#64748b', fontWeight: '500' }}>Average Response Time</span>
              <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1e293b' }}>4.2 min</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#64748b', fontWeight: '500' }}>Fastest Response</span>
              <span style={{ fontSize: '1.125rem', fontWeight: '700', color: '#10b981' }}>1.5 min</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#64748b', fontWeight: '500' }}>Resolution Rate</span>
              <span style={{ fontSize: '1.125rem', fontWeight: '700', color: '#3b82f6' }}>94.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAnalyticsView;
