import React, { useState, useEffect } from 'react';
import NotificationsIcon from '@mui/icons-material/Notifications';
import API from '../../api/axios';

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    API.get('/auth/notifications').then(res => setNotifications(res.data)).catch(() => {});
  }, []);

  const unread = notifications.filter(n => !n.read).length;

  const markRead = async (id) => {
    await API.put(`/auth/notifications/${id}`);
    setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
  };

  return (
    <div style={{ position: 'relative' }}>
      <div onClick={() => setOpen(!open)} style={{ cursor: 'pointer', position: 'relative', display: 'inline-block' }}>
        <NotificationsIcon style={{ fontSize: 26, color: '#555' }} />
        {unread > 0 && (
          <span style={{
            position: 'absolute', top: -4, right: -4,
            background: '#ff4d4f', color: 'white',
            borderRadius: '50%', width: 16, height: 16,
            fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700
          }}>{unread}</span>
        )}
      </div>
      {open && (
        <div style={{
          position: 'absolute', right: 0, top: 36, width: 320,
          background: 'white', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          zIndex: 1000, maxHeight: 380, overflowY: 'auto'
        }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid #f0f0f0', fontWeight: 700, fontSize: 14 }}>
            Notifications {unread > 0 && <span style={{ background: '#ff4d4f', color: 'white', borderRadius: 10, padding: '1px 7px', fontSize: 11, marginLeft: 6 }}>{unread}</span>}
          </div>
          {notifications.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: '#aaa', fontSize: 13 }}>No notifications</div>
          ) : notifications.map(n => (
            <div key={n._id} onClick={() => markRead(n._id)} style={{
              padding: '12px 16px', borderBottom: '1px solid #f9f9f9',
              background: n.read ? 'white' : '#f0f4ff', cursor: 'pointer', fontSize: 13
            }}>
              <div style={{ fontWeight: n.read ? 400 : 600 }}>{n.message}</div>
              <div style={{ fontSize: 11, color: '#aaa', marginTop: 3 }}>
                {new Date(n.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;