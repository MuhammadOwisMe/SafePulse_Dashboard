import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Shield, Users, Globe, Save } from 'lucide-react';
import { Save as SaveIcon } from 'lucide-react';

const SettingsView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '2rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '4px' }}>Settings</h1>
        <p style={{ color: '#64748b' }}>Manage system preferences and configurations</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Notification Settings */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: '#155dfc' }}>
            <Bell size={20} />
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1e293b' }}>Notification Settings</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { label: 'Emergency Alerts', checked: true },
              { label: 'Email Notifications', checked: true },
              { label: 'SMS Alerts', checked: false }
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#475569', fontWeight: '500' }}>{item.label}</span>
                <input type="checkbox" defaultChecked={item.checked} style={{ width: '18px', height: '18px', accentColor: '#155dfc' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Security Settings */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: '#10b981' }}>
            <Shield size={20} />
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1e293b' }}>Security Settings</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { label: 'Two-Factor Authentication', checked: true },
              { label: 'Auto Logout (30 min)', checked: true }
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#475569', fontWeight: '500' }}>{item.label}</span>
                <input type="checkbox" defaultChecked={item.checked} style={{ width: '18px', height: '18px', accentColor: '#155dfc' }} />
              </div>
            ))}
            <a href="#" style={{ color: '#155dfc', fontSize: '0.875rem', fontWeight: '600', textDecoration: 'none' }}>Change Password</a>
          </div>
        </div>

        {/* User Permissions */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: '#8b5cf6' }}>
            <Users size={20} />
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1e293b' }}>User Permissions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { label: 'Allow User Registration', checked: true },
              { label: 'Auto-Approve New Users', checked: false },
              { label: 'Evidence Upload by Users', checked: true }
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#475569', fontWeight: '500' }}>{item.label}</span>
                <input type="checkbox" defaultChecked={item.checked} style={{ width: '18px', height: '18px', accentColor: '#155dfc' }} />
              </div>
            ))}
          </div>
        </div>

        {/* System Settings */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: '#f97316' }}>
            <Globe size={20} />
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1e293b' }}>System Settings</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.5rem', fontWeight: '700' }}>Language</p>
              <select style={{ width: '100%', padding: '0.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', outline: 'none' }}>
                <option>English</option>
                <option>Urdu</option>
              </select>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.5rem', fontWeight: '700' }}>Timezone</p>
              <select style={{ width: '100%', padding: '0.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', outline: 'none' }}>
                <option>UTC-05:00 (EST)</option>
                <option>UTC+05:00 (PKT)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <button style={{ backgroundColor: '#155dfc', color: 'white', border: 'none', padding: '0.85rem 2rem', borderRadius: '0.75rem', fontWeight: '700', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', boxShadow: '0 4px 12px rgba(21, 93, 252, 0.2)' }}>
          <SaveIcon size={20} /> Save Changes
        </button>
      </div>
    </div>
  );
};

export default SettingsView;
