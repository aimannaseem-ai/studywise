import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTaskStats } from '../features/tasks/taskSlice';
import { fetchStudyStats, fetchSessions } from '../features/studyTime/studyTimeSlice';
import { fetchGoals } from '../features/goals/goalSlice';
import Layout from '../components/layout/Layout';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const COLORS = ['#6c63ff', '#4facfe', '#ff6b6b', '#ffd93d', '#52c41a', '#1890ff'];

const ReportsPage = () => {
  const dispatch = useDispatch();
  const { stats: taskStats } = useSelector(state => state.tasks);
  const { stats: studyStats, sessions } = useSelector(state => state.studyTime);
  const { goals } = useSelector(state => state.goals);
  const { userInfo } = useSelector(state => state.auth);

  useEffect(() => {
    dispatch(fetchTaskStats());
    dispatch(fetchStudyStats());
    dispatch(fetchSessions());
    dispatch(fetchGoals());
  }, [dispatch]);

  const handleDownloadPDF = async () => {
    const element = document.getElementById('report-content');
    const canvas = await html2canvas(element, { scale: 1.5 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.setFontSize(18);
    pdf.setTextColor(108, 99, 255);
    pdf.text('StudyWise Progress Report', 14, 14);
    pdf.setFontSize(10);
    pdf.setTextColor(136, 136, 136);
    pdf.text(`Generated on ${new Date().toLocaleDateString()} for ${userInfo?.name}`, 14, 22);
    pdf.addImage(imgData, 'PNG', 0, 28, pdfWidth, pdfHeight);
    pdf.save('StudyWise_Report.pdf');
  };

  const pieData = taskStats ? [
    { name: 'Completed', value: taskStats.completed },
    { name: 'In Progress', value: taskStats.inProgress },
    { name: 'Pending', value: taskStats.pending },
  ].filter(d => d.value > 0) : [];

  const subjectData = studyStats?.bySubject
    ? Object.entries(studyStats.bySubject).map(([subject, minutes]) => ({ subject, hours: +(minutes / 60).toFixed(2) }))
    : [];

  const last7 = sessions.slice(0, 7).reverse().map(s => ({ date: new Date(s.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }), minutes: s.duration }));

  return (
    <Layout>
      <div className="page-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>📄 Progress Report</h1>
          <button onClick={handleDownloadPDF} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            ⬇ Download PDF
          </button>
        </div>

        <div id="report-content">
          {/* Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
            {[
              { label: 'Total Tasks', value: taskStats?.total || 0, color: '#6c63ff', icon: '📋' },
              { label: 'Completed', value: taskStats?.completed || 0, color: '#52c41a', icon: '✅' },
              { label: 'Study Sessions', value: studyStats?.sessionCount || 0, color: '#4facfe', icon: '⏱️' },
              { label: 'Total Hours', value: `${((studyStats?.totalMinutes || 0) / 60).toFixed(1)}h`, color: '#faad14', icon: '🏆' },
              { label: 'Active Goals', value: goals.filter(g => g.status === 'active').length, color: '#ff6b6b', icon: '🎯' },
            ].map(s => (
              <div key={s.label} className="card" style={{ textAlign: 'center', padding: 16 }}>
                <div style={{ fontSize: 28 }}>{s.icon}</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: '#888' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
            <div className="card">
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Task Breakdown</h3>
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart><Pie data={pieData} cx="50%" cy="50%" outerRadius={75} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie><Tooltip /></PieChart>
                </ResponsiveContainer>
              ) : <p style={{ color: '#aaa', textAlign: 'center', padding: 30 }}>No data</p>}
            </div>

            <div className="card">
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Hours by Subject</h3>
              {subjectData.length > 0 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={subjectData}>
                    <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="hours" fill="#6c63ff" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : <p style={{ color: '#aaa', textAlign: 'center', padding: 30 }}>No data</p>}
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Recent Study Activity</h3>
            {last7.length > 0 ? (
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={last7}>
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="minutes" stroke="#6c63ff" strokeWidth={3} dot={{ fill: '#6c63ff', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : <p style={{ color: '#aaa', textAlign: 'center', padding: 30 }}>No session data yet</p>}
          </div>

          {/* Goals Summary */}
          {goals.length > 0 && (
            <div className="card" style={{ marginTop: 20 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Goals Overview</h3>
              {goals.map(g => (
                <div key={g._id} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{g.title}</span>
                    <span style={{ fontSize: 13, color: '#6c63ff', fontWeight: 700 }}>{g.progress}%</span>
                  </div>
                  <div style={{ height: 8, background: '#f0f0f0', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${g.progress}%`, background: 'linear-gradient(90deg, #6c63ff, #4facfe)', borderRadius: 4 }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ReportsPage;