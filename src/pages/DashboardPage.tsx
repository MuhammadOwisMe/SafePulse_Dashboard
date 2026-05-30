import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useJsApiLoader } from '@react-google-maps/api';
import { 
  Users, AlertTriangle, Bell, Activity, LayoutDashboard, 
  MapPin, Shield, Settings, Search, ArrowLeft 
} from 'lucide-react';
import { Button } from '../components/Button';
import UserDetailModal from '../components/UserDetailModal';
import LiveTrackingView from '../views/LiveTrackingView';
import EmergencyAlertsView from '../views/EmergencyAlertsView';
import UserManagementView from '../views/UserManagementView';
import EvidenceManagementView from '../views/EvidenceManagementView';
import ReportsAnalyticsView from '../views/ReportsAnalyticsView';
import SettingsView from '../views/SettingsView';
import { auth } from '../firebase';

const DashboardPage: React.FC<{ userRole?: 'admin' | 'user' | null, onLogout: () => void }> = ({ userRole, onLogout }) => {
  const { t } = useTranslation();
  const [activeMenu, setActiveMenu] = useState(userRole === 'user' ? 'tracking' : 'dashboard');
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const stats = [
    { title: 'Total Users', value: '12,458', trend: '+12.5%', color: '#3b82f6', icon: <Users size={20} /> },
    { title: 'Active Emergencies', value: '23', trend: '+3', color: '#ef4444', icon: <AlertTriangle size={20} /> },
    { title: 'Alerts Today', value: '156', trend: '-8.2%', color: '#9333ea', icon: <Bell size={20} /> },
    { title: 'Response Rate', value: '94.2%', trend: '+2.1%', color: '#10b981', icon: <Activity size={20} /> },
  ];

  const [incidents, setIncidents] = useState<any[]>([]);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  React.useEffect(() => {
    import('firebase/firestore').then(({ collection, onSnapshot, query, orderBy, limit }) => {
      import('../firebase').then(({ db }) => {
        const q = query(collection(db, 'emergency_alerts'), orderBy('timestamp', 'desc'), limit(5));
        onSnapshot(q, (snapshot) => {
          const fetched = snapshot.docs.map(doc => {
            const data = doc.data();
            let dateObj = new Date();
            if (data.timestamp?.toDate) dateObj = data.timestamp.toDate();
            else if (data.timestamp) dateObj = new Date(data.timestamp);

            const diffMins = Math.floor((new Date().getTime() - dateObj.getTime()) / 60000);
            const timeStr = diffMins < 0 || isNaN(diffMins) ? 'Just now' : diffMins > 60 ? `${Math.floor(diffMins/60)} hours ago` : `${diffMins} min ago`;

            let color = '#9333ea';
            const lowerType = (data.type || '').toLowerCase();
            if (lowerType.includes('theft') || lowerType.includes('snatch')) color = '#ef4444';
            else if (lowerType.includes('accident')) color = '#f59e0b';

            return {
              id: doc.id,
              type: data.type || 'Alert',
              status: data.status || 'Active',
              user: data.userName || data.userEmail || 'Unknown',
              location: data.location || `${data.latitude?.toFixed(4) || 0}, ${data.longitude?.toFixed(4) || 0}`,
              time: timeStr,
              color,
              lat: data.latitude,
              lng: data.longitude
            };
          });
          setIncidents(fetched);
        });
      });
    });
  }, []);

  let menuItems = [
    { id: 'dashboard', label: t('menu_dashboard'), icon: <LayoutDashboard size={20} /> },
    { id: 'tracking', label: t('menu_tracking'), icon: <MapPin size={20} /> },
    { id: 'emergencies', label: t('menu_emergencies'), icon: <AlertTriangle size={20} /> },
    { id: 'users', label: t('menu_users'), icon: <Users size={20} /> },
    { id: 'evidence', label: t('menu_evidence'), icon: <Shield size={20} /> },
    { id: 'analytics', label: t('menu_analytics'), icon: <Activity size={20} /> },
    { id: 'settings', label: t('menu_settings'), icon: <Settings size={20} /> },
  ];

  if (userRole === 'user') {
    menuItems = menuItems.filter(item => ['tracking', 'evidence', 'settings'].includes(item.id));
  }

  const currentUserEmail = userRole === 'user' && auth.currentUser ? auth.currentUser.email : 'admin@safepulse.pk';
  const currentUserName = userRole === 'user' ? 'User' : 'Admin User';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="dashboard-root">
      <AnimatePresence>
        {selectedUser && <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />}
      </AnimatePresence>

      <aside className="sidebar-fixed">
        <div style={{ padding: '2rem 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ backgroundColor: '#9333ea', padding: '0.5rem', borderRadius: '0.75rem', color: 'white' }}><Shield size={24} /></div>
            <div className="sidebar-hide-mobile">
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>SafePulse</h2>
              <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{t('admin_portal')}</p>
            </div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: '0 1rem' }}>
          {menuItems.map(item => (
            <div key={item.id} onClick={() => setActiveMenu(item.id)} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.875rem 1rem', borderRadius: '0.75rem', cursor: 'pointer', marginBottom: '0.25rem', color: activeMenu === item.id ? '#3b82f6' : '#64748b', backgroundColor: activeMenu === item.id ? '#eff6ff' : 'transparent', fontWeight: activeMenu === item.id ? '600' : '400' }}>
              {item.icon} <span className="sidebar-hide-mobile" style={{ fontSize: '0.9rem' }}>{item.label}</span>
            </div>
          ))}
        </nav>
        <div style={{ padding: '1.5rem', borderTop: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', flexShrink: 0 }}>{currentUserName.substring(0, 2).toUpperCase()}</div>
          <div className="sidebar-hide-mobile"><p style={{ fontSize: '0.875rem', fontWeight: '600' }}>{currentUserName}</p><p style={{ fontSize: '0.75rem', color: '#64748b' }}>{currentUserEmail}</p></div>
        </div>
      </aside>

      <div className="content-area-main">
        <header className="header-fixed">
          <div style={{ position: 'relative', width: '400px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input type="text" placeholder={t('search_placeholder')} style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '2rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="sidebar-hide-mobile" style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Bell size={20} /> <span style={{ fontSize: '0.875rem' }}>Fri, Apr 17, 2026</span></div>
            <Button variant="outline" onClick={onLogout} style={{ padding: '0.5rem 1.25rem', borderColor: '#fee2e2', color: '#ef4444' }} icon={<ArrowLeft size={16} />} iconPosition="right">{t('logout')}</Button>
          </div>
        </header>

        <main style={{ padding: '2rem' }}>
          <AnimatePresence mode="wait">
            {activeMenu === 'dashboard' ? (
              <motion.div key="dash" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ marginBottom: '2rem' }}>
                   <h1 style={{ fontSize: '1.75rem', fontWeight: '800' }}>{t('menu_dashboard')}</h1>
                  <p style={{ color: '#64748b' }}>{t('welcome_back')}</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                  {stats.map((stat, i) => (
                    <div key={i} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.25rem', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><div style={{ backgroundColor: `${stat.color}10`, color: stat.color, padding: '0.75rem', borderRadius: '0.75rem' }}>{stat.icon}</div><span style={{ fontSize: '0.875rem', fontWeight: '700', color: stat.trend.startsWith('+') ? '#10b981' : '#ef4444' }}>{stat.trend}</span></div>
                      <div><h3 style={{ fontSize: '1.75rem', fontWeight: '800' }}>{stat.value}</h3><p style={{ fontSize: '0.875rem', color: '#64748b' }}>{stat.title}</p></div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                  <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', border: '1px solid #e2e8f0', overflow: 'hidden', minHeight: '400px' }}>
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}><MapPin size={20} color="#3b82f6" /> <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Live Incident Map</h2></div>
                    <div style={{ height: '400px', backgroundColor: '#f1f5f9', position: 'relative' }}>
                      {isLoaded ? (
                        <div style={{ width: '100%', height: '100%' }}>
                          {/* Needs dynamic import for GoogleMap since it's lazy loaded */}
                          <iframe
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&q=${incidents.length > 0 && incidents[0].lat ? `${incidents[0].lat},${incidents[0].lng}` : 'Karachi,Pakistan'}&zoom=12`}
                          ></iframe>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>Loading map...</div>
                      )}
                    </div>
                  </div>
                  <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}><h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Recent Incidents</h2></div>
                    <div style={{ padding: '0.5rem', overflowY: 'auto', flex: 1 }}>
                      {incidents.map((incident, i) => (
                        <div 
                          key={i} 
                          onClick={() => setSelectedUser({ 
                            name: incident.user.split(' ')[0], 
                            location: incident.location.split(' ')[0], 
                            time: incident.time, 
                            active: true 
                          })}
                          style={{ display: 'flex', gap: '1rem', padding: '1.25rem', borderRadius: '1rem', cursor: 'pointer' }} 
                          className="nav-item"
                        >
                          <div style={{ backgroundColor: `${incident.color}15`, color: incident.color, padding: '0.75rem', borderRadius: '0.75rem', height: 'fit-content' }}><AlertTriangle size={20} /></div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                              <span style={{ fontSize: '0.7rem', fontWeight: '700', color: incident.color }}>{incident.type}</span>
                              <span style={{ fontSize: '0.6rem', padding: '1px 5px', border: `1px solid ${incident.color}30`, borderRadius: '4px', backgroundColor: `${incident.color}05` }}>{incident.status}</span>
                            </div>
                            <h4 style={{ fontSize: '0.95rem', fontWeight: '700' }}>{incident.user}</h4>
                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{incident.location}</p>
                            <p style={{ fontSize: '0.65rem', color: '#94a3b8' }}>{incident.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            ) : activeMenu === 'tracking' ? (
              <motion.div key="track" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <LiveTrackingView userRole={userRole} onUserClick={(user) => setSelectedUser(user)} />
              </motion.div>
            ) : activeMenu === 'emergencies' ? (
              <motion.div key="emergencies" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <EmergencyAlertsView />
              </motion.div>
            ) : activeMenu === 'users' ? (
              <motion.div key="users" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <UserManagementView />
              </motion.div>
            ) : activeMenu === 'evidence' ? (
              <motion.div key="evidence" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <EvidenceManagementView />
              </motion.div>
            ) : activeMenu === 'analytics' ? (
              <motion.div key="analytics" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <ReportsAnalyticsView />
              </motion.div>
            ) : activeMenu === 'settings' ? (
              <motion.div key="settings" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <SettingsView />
              </motion.div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>
                <p>Module Under Development</p>
              </div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
