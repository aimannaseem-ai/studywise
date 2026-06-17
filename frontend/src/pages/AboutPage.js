import React from 'react';
import Layout from '../components/layout/Layout';
import MenuBookIcon from '@mui/icons-material/MenuBook';

const team = [
  { name: 'Maheen Sajjad', role: 'Lead Developer', bio: 'Full-stack MERN developer passionate about EdTech. 5+ years building web applications.', emoji: '👨‍💻' },
  { name: 'Aiman Naseem', role: 'UI/UX', bio: 'Creates beautiful, intuitive interfaces. Believes great design changes how people learn.', emoji: '👩‍🎨' },
  { name: 'Sara Fatima', role: 'Backend Engineer', bio: 'Database architect and API specialist. Loves optimizing systems for performance.', emoji: '🧑‍🔧' },
];

const AboutPage = () => (
  <Layout>
    <div className="page-container">
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #6c63ff, #4facfe)', borderRadius: 20, padding: '56px 48px', textAlign: 'center', color: 'white', marginBottom: 32 }}>
        <MenuBookIcon style={{ fontSize: 64, marginBottom: 12 }} />
        <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 12 }}>About StudyWise</h1>
        <p style={{ fontSize: 16, opacity: 0.9, maxWidth: 580, margin: '0 auto', lineHeight: 1.7 }}>
          StudyWise is an intelligent study management platform that helps students stay organized, track their progress, and achieve academic success through smart planning and analytics.
        </p>
      </div>

      {/* Mission */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 32 }}>
        {[
          { icon: '🎯', title: 'Our Mission', text: 'To empower every student with the tools and insights they need to study smarter, not harder.' },
          { icon: '👁️', title: 'Our Vision', text: 'A world where technology bridges the gap between effort and achievement in education.' },
          { icon: '💡', title: 'Our Values', text: 'Simplicity, productivity, and continuous improvement. We build for students, by people who care.' },
        ].map(v => (
          <div key={v.title} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>{v.icon}</div>
            <h3 style={{ fontWeight: 700, marginBottom: 10 }}>{v.title}</h3>
            <p style={{ fontSize: 13, color: '#666', lineHeight: 1.7 }}>{v.text}</p>
          </div>
        ))}
      </div>

      {/* Team */}
      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 20 }}>Meet the Team</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 32 }}>
        {team.map(m => (
          <div key={m.name} className="card" style={{ textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 64, marginBottom: 12 }}>{m.emoji}</div>
            <h3 style={{ fontWeight: 700, fontSize: 18 }}>{m.name}</h3>
            <p style={{ color: '#6c63ff', fontSize: 13, fontWeight: 600, marginBottom: 10 }}>{m.role}</p>
            <p style={{ fontSize: 13, color: '#666', lineHeight: 1.7 }}>{m.bio}</p>
          </div>
        ))}
      </div>

      {/* Social */}
      <div className="card" style={{ textAlign: 'center', padding: 32 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Follow Us</h3>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { name: '𝕏 Twitter', color: '#1da1f2', url: '#' },
            { name: '📘 Facebook', color: '#1877f2', url: '#' },
            { name: '📸 Instagram', color: '#e4405f', url: '#' },
            { name: '💼 LinkedIn', color: '#0a66c2', url: '#' },
            { name: '🐙 GitHub', color: '#333', url: '#' },
          ].map(s => (
            <a key={s.name} href={s.url} style={{ padding: '10px 20px', borderRadius: 24, background: `${s.color}15`, color: s.color, fontWeight: 600, fontSize: 13, textDecoration: 'none', border: `1.5px solid ${s.color}30`, transition: 'all 0.2s' }}>{s.name}</a>
          ))}
        </div>
      </div>
    </div>
  </Layout>
);

export default AboutPage;