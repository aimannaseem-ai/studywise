import React, { useEffect, useState } from 'react';
import Layout from '../../components/layout/Layout';
import API from '../../api/axios';
import Loader from '../../components/common/Loader';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('stats');

  useEffect(() => {
    API.get('/admin/stats').then(res => { setStats(res.data); setLoading(false); });
    API.get('/admin/users').then(res => setUsers(res.data));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    await API.delete(`/admin/users/${id}`);
    setUsers(users.filter(u => u._id !== id));
    toast.success('User deleted');
  };

  const handleToggleAdmin = async (id) => {
    await API.put(`/admin/users/${id}/toggle-admin`);
    setUsers(users.map(u => u._id === id ? { ...u, isAdmin: !u.isAdmin } : u));
    toast.success('Admin status updated');
  };

  return (
    <Layout>
      <div className="page-container">
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>🔧 Admin Dashboard</h1>

        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {['stats', 'users'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: '9px 22px', borderRadius: 20, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13, background: tab === t ? '#6c63ff' : '#f0f0f0', color: tab === t ? 'white' : '#666' }}>
              {t === 'stats' ? '📊 Analytics' : '👥 Users'}
            </button>
          ))}
        </div>

        {loading ? <Loader /> : tab === 'stats' ? (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 28 }}>
              {[
                { label: 'Total Users', value: stats?.totalUsers, icon: '👥', color: '#6c63ff' },
                { label: 'Total Tasks', value: stats?.totalTasks, icon: '📋', color: '#4facfe' },
                { label: 'Tasks Completed', value: stats?.completedTasks, icon: '✅', color: '#52c41a' },
                { label: 'Total Notes', value: stats?.totalNotes, icon: '📝', color: '#faad14' },
                { label: 'Study Sessions', value: stats?.studySessions, icon: '⏱️', color: '#ff6b6b' },
                { label: 'Completion Rate', value: `${stats?.taskCompletionRate}%`, icon: '📈', color: '#722ed1' },
              ].map(s => (
                <div key={s.label} className="card" style={{ textAlign: 'center', background: `${s.color}08`, border: `1.5px solid ${s.color}20` }}>
                  <div style={{ fontSize: 32 }}>{s.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: '#888' }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div className="card">
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Recently Joined Users</h3>
              {stats?.recentUsers?.map(u => (
                <div key={u._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #f5f5f5' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>{u.email}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    {u.isAdmin && <span style={{ fontSize: 11, background: '#fff1f0', color: '#ff4d4f', padding: '2px 8px', borderRadius: 10, fontWeight: 600 }}>Admin</span>}
                    <span style={{ fontSize: 11, color: '#aaa' }}>{new Date(u.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>All Users ({users.length})</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    {['Name', 'Email', 'Admin', 'Joined', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '10px 12px', textAlign: 'left', color: '#888', fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                      <td style={{ padding: '12px', fontWeight: 600 }}>{u.name}</td>
                      <td style={{ padding: '12px', color: '#555' }}>{u.email}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{ fontSize: 11, padding: '2px 10px', borderRadius: 20, fontWeight: 600, background: u.isAdmin ? '#fff1f0' : '#f6ffed', color: u.isAdmin ? '#ff4d4f' : '#52c41a' }}>
                          {u.isAdmin ? 'Admin' : 'User'}
                        </span>
                      </td>
                      <td style={{ padding: '12px', color: '#888' }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: '12px' }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button onClick={() => handleToggleAdmin(u._id)} style={{ padding: '5px 10px', borderRadius: 6, border: '1.5px solid #6c63ff', background: 'white', color: '#6c63ff', cursor: 'pointer', fontSize: 11, fontWeight: 600 }}>Toggle Admin</button>
                          <button onClick={() => handleDelete(u._id)} style={{ padding: '5px 10px', borderRadius: 6, border: 'none', background: '#ff4d4f', color: 'white', cursor: 'pointer', fontSize: 11, fontWeight: 600 }}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminDashboard;