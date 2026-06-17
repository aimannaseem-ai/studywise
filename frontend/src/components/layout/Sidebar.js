import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TaskIcon from '@mui/icons-material/Task';
import NoteIcon from '@mui/icons-material/Note';
import FlagIcon from '@mui/icons-material/Flag';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import TimerIcon from '@mui/icons-material/Timer';
import AssessmentIcon from '@mui/icons-material/Assessment';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import PersonIcon from '@mui/icons-material/Person';
import InfoIcon from '@mui/icons-material/Info';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

const navItems = [
  { to: '/dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
  { to: '/tasks', icon: <TaskIcon />, label: 'Tasks' },
  { to: '/notes', icon: <NoteIcon />, label: 'Notes' },
  { to: '/goals', icon: <FlagIcon />, label: 'Goals' },
  { to: '/planner', icon: <CalendarTodayIcon />, label: 'Planner' },
  { to: '/timer', icon: <TimerIcon />, label: 'Study Timer' },
  { to: '/reports', icon: <AssessmentIcon />, label: 'Reports' },
  { to: '/recommendations', icon: <LightbulbIcon />, label: 'AI Tips' },
  { to: '/profile', icon: <PersonIcon />, label: 'Profile' },
  { to: '/about', icon: <InfoIcon />, label: 'About' },
  { to: '/contact', icon: <ContactMailIcon />, label: 'Contact' },
];

const Sidebar = ({ open }) => {
  const { userInfo } = useSelector(state => state.auth);

  return (
    <aside style={{
      position: 'fixed', top: 64, left: 0, height: 'calc(100vh - 64px)',
      width: open ? 240 : 0, overflow: 'hidden',
      background: 'white', boxShadow: '2px 0 12px rgba(0,0,0,0.07)',
      transition: 'width 0.3s ease', zIndex: 1000
    }}>
      <div style={{ width: 240, padding: '16px 0' }}>
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '11px 22px', textDecoration: 'none', fontSize: 14, fontWeight: 500,
            color: isActive ? '#6c63ff' : '#555',
            background: isActive ? '#f0eeff' : 'transparent',
            borderRight: isActive ? '3px solid #6c63ff' : '3px solid transparent',
            transition: 'all 0.2s'
          })}>
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
        {userInfo?.isAdmin && (
          <NavLink to="/admin" style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '11px 22px', textDecoration: 'none', fontSize: 14, fontWeight: 500,
            color: isActive ? '#ff4d4f' : '#ff7875',
            background: isActive ? '#fff1f0' : 'transparent',
            borderRight: isActive ? '3px solid #ff4d4f' : '3px solid transparent',
          })}>
            <AdminPanelSettingsIcon />
            <span>Admin Panel</span>
          </NavLink>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;