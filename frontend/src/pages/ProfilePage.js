import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../features/auth/authSlice';
import Layout from '../components/layout/Layout';
import { toast } from 'react-toastify';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector(state => state.auth);
  const [form, setForm] = useState({ name: userInfo?.name || '', email: userInfo?.email || '', subjects: userInfo?.subjects?.join(', ') || '', goals: userInfo?.goals || '', password: '', avatar: userInfo?.avatar || '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, subjects: form.subjects.split(',').map(s => s.trim()).filter(Boolean) };
    if (!data.password) delete data.password;
    await dispatch(updateProfile(data));
    toast.success('Profile updated!');
  };

  const inputStyle = { width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid #e0e0e0', fontSize: 14, outline: 'none', boxSizing: 'border-box', marginTop: 4 };

  return (
    <Layout>
      <div className="page-container" style={{ maxWidth: 700 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>👤 My Profile</h1>

        <div className="card" style={{ textAlign: 'center', marginBottom: 24, padding: 32 }}>
          {userInfo?.avatar ? (
            <img src={userInfo.avatar} alt="avatar" style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', border: '4px solid #6c63ff' }} />
          ) : (
            <AccountCircleIcon style={{ fontSize: 96, color: '#6c63ff' }} />
          )}
          <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 12 }}>{userInfo?.name}</h2>
          <p style={{ color: '#888', fontSize: 14 }}>{userInfo?.email}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 16 }}>
            <div><div style={{ fontSize: 24, fontWeight: 800, color: '#6c63ff' }}>{userInfo?.streak || 0}🔥</div><div style={{ fontSize: 12, color: '#888' }}>Day Streak</div></div>
            <div><div style={{ fontSize: 24, fontWeight: 800, color: '#52c41a' }}>{(userInfo?.totalStudyHours || 0).toFixed(1)}h</div><div style={{ fontSize: 12, color: '#888' }}>Studied</div></div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Edit Profile</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Full Name</label>
                <input style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Email</label>
                <input type="email" style={inputStyle} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Avatar URL</label>
                <input style={inputStyle} value={form.avatar} onChange={e => setForm({ ...form, avatar: e.target.value })} placeholder="https://..." />
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Subjects (comma separated)</label>
                <input style={inputStyle} value={form.subjects} onChange={e => setForm({ ...form, subjects: e.target.value })} placeholder="e.g. Math, Physics, Chemistry" />
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Study Goal</label>
                <textarea style={{ ...inputStyle, height: 80, resize: 'vertical' }} value={form.goals} onChange={e => setForm({ ...form, goals: e.target.value })} placeholder="What do you want to achieve?" />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>New Password (optional)</label>
                <input type="password" style={inputStyle} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Leave blank to keep current" />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ marginTop: 20, padding: '12px 28px', borderRadius: 10 }}>Save Changes</button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default ProfilePage;