import React, { useState, useEffect } from 'react';
import { Search, Filter, Ban, Calendar, Bell, Phone, MapPin } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

const UserManagementView: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeUser, setActiveUser] = useState<any>(null);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const stats = [
    { label: 'Active', value: allUsers.filter(u => u.status === 'active').length.toString() },
    { label: 'Inactive', value: allUsers.filter(u => u.status === 'inactive').length.toString() },
    { label: 'Blocked', value: allUsers.filter(u => u.status === 'blocked').length.toString() },
    { label: 'Total Users', value: allUsers.length.toString() },
  ];

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersCol = collection(db, 'users');
        const userSnapshot = await getDocs(usersCol);
        const userList = userSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.fullName || `${data.firstName || ''} ${data.lastName || ''}`.trim() || 'Unknown User',
            email: data.email || 'No Email',
            phone: data.phone || 'No Phone',
            location: data.address || 'Unknown Location',
            status: data.status || 'active', // Default to active if missing
            joined: data.createdAt ? new Date(data.createdAt).toLocaleDateString() : 'Unknown Date',
            alerts: 0, // Mock for now
            lastSeen: 'Recently' // Mock for now
          };
        });
        setAllUsers(userList);
        if (userList.length > 0) {
          setActiveUser(userList[0]);
        }
      } catch (error) {
        console.error("Error fetching users: ", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, []);

  const filteredUsers = allUsers.filter(u => {
    const matchesStatus = selectedStatus === 'All' || u.status === selectedStatus.toLowerCase();
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem', alignItems: 'start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '4px' }}>User Management</h1>
          <p style={{ color: '#64748b' }}>Manage and monitor all registered users</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.25rem', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '4px' }}>{stat.value}</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '1.25rem', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input 
              type="text" 
              placeholder="Search users by name or email..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '0.65rem 1rem 0.65rem 3rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc' }} 
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Filter size={16} /> Status:</span>
            <div style={{ display: 'flex', gap: '0.50rem' }}>
              {['All', 'Active', 'Inactive', 'Blocked'].map(s => (
                <button 
                  key={s} 
                  onClick={() => setSelectedStatus(s)}
                  style={{ padding: '0.45rem 1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', background: s === selectedStatus ? '#1e293b' : 'white', color: s === selectedStatus ? 'white' : '#64748b', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}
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
                <th style={{ padding: '1.25rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>User & Contact</th>
                <th style={{ padding: '1.25rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Location</th>
                <th style={{ padding: '1.25rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '1.25rem 1.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} onClick={() => setActiveUser(user)} style={{ borderBottom: '1px solid #f1f5f9', cursor: 'pointer', backgroundColor: activeUser?.id === user.id ? '#f0f7ff' : 'transparent' }}>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: '#64748b' }}>{user.name.charAt(0)}</div>
                      <div>
                        <p style={{ fontWeight: '700', marginBottom: '2px' }}>{user.name}</p>
                        <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.9rem', color: '#64748b' }}>{user.location}</td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <span style={{ backgroundColor: user.status === 'active' ? '#f0fdf4' : user.status === 'blocked' ? '#fef2f2' : '#f8fafc', color: user.status === 'active' ? '#10b981' : user.status === 'blocked' ? '#ef4444' : '#64748b', padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700' }}>{user.status}</span>
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <button style={{ background: 'none', border: 'none', color: '#155dfc', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}>Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ position: 'sticky', top: '100px', backgroundColor: 'white', borderRadius: '1.5rem', border: '1px solid #e2e8f0', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {activeUser && (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: '800', marginBottom: '1rem', boxShadow: '0 8px 16px rgba(99, 102, 241, 0.2)' }}>{activeUser.name.charAt(0)}</div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '800' }}>{activeUser.name}</h2>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{activeUser.email}</p>
              <div style={{ padding: '4px 12px', borderRadius: '12px', backgroundColor: activeUser.status === 'active' ? '#f0fdf4' : '#fef2f2', color: activeUser.status === 'active' ? '#10b981' : '#ef4444', fontSize: '0.75rem', fontWeight: '700', marginTop: '1rem' }}>
                {activeUser.status.toUpperCase()}
              </div>
            </div>

            <div style={{ width: '100%', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem', marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '1rem' }}>Contact Info</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#64748b', fontSize: '0.875rem' }}>
                  <Phone size={16} color="#94a3b8" /> {activeUser.phone}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#64748b', fontSize: '0.875rem' }}>
                  <MapPin size={16} color="#94a3b8" /> {activeUser.location}
                </div>
              </div>
            </div>

            <div style={{ width: '100%', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem', marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '1rem' }}>Account Details</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#64748b', fontSize: '0.875rem' }}>
                  <Calendar size={16} color="#94a3b8" /> Joined {activeUser.joined}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#64748b', fontSize: '0.875rem' }}>
                  <Bell size={16} color="#94a3b8" /> {activeUser.alerts} emergency alerts
                </div>
              </div>
            </div>

            <div style={{ width: '100%', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '0.75rem', marginBottom: '2rem' }}>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Last Activity</p>
              <p style={{ fontSize: '0.9rem', fontWeight: '700' }}>{activeUser.lastSeen}</p>
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button style={{ width: '100%', backgroundColor: '#155dfc', color: 'white', border: 'none', padding: '0.85rem', borderRadius: '0.75rem', fontWeight: '700', cursor: 'pointer' }}>View Full History</button>
              <button style={{ width: '100%', backgroundColor: '#fef2f2', color: '#ef4444', border: '1px solid #fee2e2', padding: '0.85rem', borderRadius: '0.75rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Ban size={16} /> Block User
              </button>
              <button style={{ width: '100%', backgroundColor: '#f8fafc', color: '#64748b', border: '1px solid #e2e8f0', padding: '0.85rem', borderRadius: '0.75rem', fontWeight: '700', cursor: 'pointer' }}>Send Message</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagementView;
