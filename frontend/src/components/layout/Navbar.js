import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../features/auth/authSlice';
import NotificationBell from '../notifications/NotificationBell';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const Navbar = ({ onToggleSidebar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector(state => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1100,
      height: 64, background: 'white',
      boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={onToggleSidebar} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: '#555' }}>☰</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MenuBookIcon style={{ color: '#6c63ff', fontSize: 28 }} />
          <span style={{ fontWeight: 800, fontSize: 20, background: 'linear-gradient(135deg, #6c63ff, #4facfe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>StudyWise</span>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <NotificationBell />
        <div onClick={() => navigate('/profile')} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          {userInfo?.avatar ? (
            <img src={userInfo.avatar} alt="avatar" style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
            <AccountCircleIcon style={{ fontSize: 36, color: '#6c63ff' }} />
          )}
          <span style={{ fontWeight: 600, fontSize: 14, color: '#333' }}>{userInfo?.name}</span>
        </div>
        <button onClick={handleLogout} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff4d4f', display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600 }}>
          <LogoutIcon fontSize="small" /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;