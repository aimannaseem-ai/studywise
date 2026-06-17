import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTaskStats } from '../features/tasks/taskSlice';
import { fetchStudyStats } from '../features/studyTime/studyTimeSlice';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import Layout from '../components/layout/Layout';
import { useNavigate } from 'react-router-dom';

const COLORS = ['#6c63ff', '#4facfe', '#ff6b6b', '#ffd93d'];

const StatCard = ({ label, value, icon, color }) => (
  <div className="card" style={{ textAlign: 'center', background: `linear-gradient(135deg, ${color}15, white)`, border: `1.5px solid ${color}30` }}>
    <div style={{ fontSize: 36 }}>{icon}</div>
    <div style={{ fontSize: 32, fontWeight: 800, color }}>{value}</div>
    <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>{label}</div>
  </div>
);

const DashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { stats } = useSelector(state => state.tasks);
  const { stats: studyStats } = useSelector(state => state.studyTime);
  const { userInfo } = useSelector(state => state.auth);

  useEffect(() => {
    dispatch(fetchTaskStats());
    dispatch(fetchStudyStats());
  }, [dispatch]);

  const pieData = stats ? [
    { name: 'Completed', value: stats.completed },
    { name: 'In Progress', value: stats.inProgress },
    { name: 'Pending', value: stats.pending },
  ] : [];

  const barData = studyStats?.bySubject
    ? Object.entries(studyStats.bySubject).map(([subject, minutes]) => ({ subject, hours: (minutes / 60).toFixed(1) }))
    : [];

  return (
    <Layout>
      <div className="page-container">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1a202c' }}>
            Welcome back, {userInfo?.name?.split(' ')[0]} 👋
          </h1>
          <p style={{ color: '#888', fontSize: 14 }}>Here's your study overview</p>
        </div>

        {/* Streak Banner */}
        <div style={{ background: 'linear-gradient(135deg, #6c63ff, #4facfe)', borderRadius: 16, padding: '20px 28px', marginBottom: 24, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 14, opacity: 0.85 }}>Current Streak</div>
            <div style={{ fontSize: 36, fontWeight: 800 }}>{userInfo?.streak || 0} 🔥 days</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 14, opacity: 0.85 }}>Total Study Hours</div>
            <div style={{ fontSize: 32, fontWeight: 800 }}>{(userInfo?.totalStudyHours || 0).toFixed(1)} hrs</div>
          </div>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 28 }}>
          <StatCard label="Total Tasks" value={stats?.total || 0} icon="📋" color="#6c63ff" />
          <StatCard label="Completed" value={stats?.completed || 0} icon="✅" color="#52c41a" />
          <StatCard label="In Progress" value={stats?.inProgress || 0} icon="⏳" color="#1890ff" />
          <StatCard label="Pending" value={stats?.pending || 0} icon="🕐" color="#faad14" />
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
          <div className="card">
            <h3 style={{ marginBottom: 16, fontSize: 16, fontWeight: 700 }}>Task Status</h3>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : <p style={{ color: '#aaa', textAlign: 'center', padding: 40 }}>No task data yet</p>}
          </div>
          <div className="card">
            <h3 style={{ marginBottom: 16, fontSize: 16, fontWeight: 700 }}>Study Hours by Subject</h3>
            {barData.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={barData}>
                  <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="hours" fill="#6c63ff" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <p style={{ color: '#aaa', textAlign: 'center', padding: 40 }}>No study sessions yet</p>}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 style={{ marginBottom: 16, fontSize: 16, fontWeight: 700 }}>Quick Actions</h3>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              { label: '+ New Task', to: '/tasks', color: '#6c63ff' },
              { label: '+ New Note', to: '/notes', color: '#4facfe' },
              { label: '▶ Start Timer', to: '/timer', color: '#52c41a' },
              { label: '📅 Plan Today', to: '/planner', color: '#faad14' },
              { label: '📊 View Report', to: '/reports', color: '#ff6b6b' },
            ].map(a => (
              <button key={a.to} onClick={() => navigate(a.to)} style={{ background: `${a.color}15`, color: a.color, border: `1.5px solid ${a.color}40`, padding: '10px 18px', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;