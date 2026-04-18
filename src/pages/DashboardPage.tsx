import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const DashboardPage: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const stats = [
    { title: 'Total Users', value: '12,458', trend: '+12.5%', color: '#3b82f6', icon: <Users size={20} /> },
    { title: 'Active Emergencies', value: '23', trend: '+3', color: '#ef4444', icon: <AlertTriangle size={20} /> },
    { title: 'Alerts Today', value: '156', trend: '-8.2%', color: '#9333ea', icon: <Bell size={20} /> },
    { title: 'Response Rate', value: '94.2%', trend: '+2.1%', color: '#10b981', icon: <Activity size={20} /> },
  ];

  const incidents = [
    { type: 'Theft', status: 'active', user: 'Fatima Ahmed', location: 'Saddar Bazaar', time: '2 min ago', color: '#ef4444' },
    { type: 'Accident', status: 'active', user: 'Ali Raza', location: 'Shahrah-e-Faisal', time: '5 min ago', color: '#f59e0b' },
    { type: 'Fire', status: 'responding', user: 'Ayesha Khan', location: 'Gulshan-e-Iqbal', time: '8 min ago', color: '#9333ea' },
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'tracking', label: 'Live Tracking', icon: <MapPin size={20} /> },
    { id: 'emergencies', label: 'Emergency Alerts', icon: <AlertTriangle size={20} /> },
    { id: 'users', label: 'Users', icon: <Users size={20} /> },
    { id: 'evidence', label: 'Evidence (Audio/Video)', icon: <Shield size={20} /> },
    { id: 'analytics', label: 'Reports & Analytics', icon: <Activity size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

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
              <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Admin Portal</p>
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
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', flexShrink: 0 }}>AA</div>
          <div className="sidebar-hide-mobile"><p style={{ fontSize: '0.875rem', fontWeight: '600' }}>Admin User</p><p style={{ fontSize: '0.75rem', color: '#64748b' }}>admin@safepulse.pk</p></div>
        </div>
      </aside>

      <div className="content-area-main">
        <header className="header-fixed">
          <div style={{ position: 'relative', width: '400px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input type="text" placeholder="Search users, incidents..." style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '2rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="sidebar-hide-mobile" style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Bell size={20} /> <span style={{ fontSize: '0.875rem' }}>Fri, Apr 17, 2026</span></div>
            <Button variant="outline" onClick={onLogout} style={{ padding: '0.5rem 1.25rem', borderColor: '#fee2e2', color: '#ef4444' }} icon={<ArrowLeft size={16} />} iconPosition="right">Logout</Button>
          </div>
        </header>

        <main style={{ padding: '2rem' }}>
          <AnimatePresence mode="wait">
            {activeMenu === 'dashboard' ? (
              <motion.div key="dash" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ marginBottom: '2rem' }}>
                   <h1 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Dashboard</h1>
                  <p style={{ color: '#64748b' }}>Welcome back, Admin. Here's what's happening today.</p>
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
                    <div style={{ height: '400px', backgroundColor: '#f1f5f9', position: 'relative', background: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                      <div style={{ position: 'absolute', top: '30%', left: '40%', color: '#ef4444' }}><AlertTriangle size={32} fill="#ef4444" /></div>
                      <div style={{ position: 'absolute', bottom: '20%', left: '60%', color: '#ef4444' }}><AlertTriangle size={32} fill="#ef4444" /></div>
                      <div style={{ position: 'absolute', bottom: '10%', left: '45%', color: '#9333ea' }}><Users size={32} fill="#9333ea" /></div>
                    </div>
                  </div>
                  <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', border: '1px solid #e2e8f0' }}>
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}><h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Recent Incidents</h2></div>
                    <div style={{ padding: '0.5rem' }}>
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
                <LiveTrackingView onUserClick={(user) => setSelectedUser(user)} />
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
