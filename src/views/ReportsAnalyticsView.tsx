import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Download } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

const ReportsAnalyticsView: React.FC = () => {
  const [distributionData, setDistributionData] = useState<any[]>([]);
  const [resolutionRate, setResolutionRate] = useState('0%');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'emergency_alerts'));
        const typeCounts: Record<string, number> = {};
        let total = 0;
        let resolved = 0;

        snapshot.forEach(doc => {
          const data = doc.data();
          total++;
          
          let category = 'Other';
          const typeLower = (data.type || '').toLowerCase();
          if (typeLower.includes('theft') || typeLower.includes('snatch')) category = 'Theft';
          else if (typeLower.includes('accident')) category = 'Accident';
          else if (typeLower.includes('fire')) category = 'Fire';
          else category = data.type || 'Other';

          typeCounts[category] = (typeCounts[category] || 0) + 1;
          
          if ((data.status || '').toLowerCase() === 'resolved') {
            resolved++;
          }
        });

        const colors: Record<string, string> = {
          'Theft': '#ef4444',
          'Accident': '#f97316',
          'Fire': '#a855f7',
          'Other': '#64748b'
        };

        const distData = [];
        for (const [label, count] of Object.entries(typeCounts)) {
          distData.push({
            label,
            percentage: total > 0 ? Math.round((count / total) * 100) : 0,
            color: colors[label] || '#3b82f6'
          });
        }
        distData.sort((a, b) => b.percentage - a.percentage);
        setDistributionData(distData);

        if (total > 0) {
          setResolutionRate(`${Math.round((resolved / total) * 100)}%`);
        }
      } catch (error) {
        console.error("Error fetching analytics data:", error);
      }
    };
    fetchStats();
  }, []);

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
              <span style={{ fontSize: '1.125rem', fontWeight: '700', color: '#3b82f6' }}>{resolutionRate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAnalyticsView;
