import React, { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout';
import API from '../api/axios';
import Loader from '../components/common/Loader';

const typeColors = { urgent: '#ff4d4f', warning: '#faad14', info: '#1890ff', success: '#52c41a', tip: '#6c63ff' };
const typeBg = { urgent: '#fff1f0', warning: '#fffbe6', info: '#e6f7ff', success: '#f6ffed', tip: '#f0eeff' };

const RecommendationsPage = () => {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/recommendations').then(res => { setRecs(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="page-container">
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>🤖 AI Study Recommendations</h1>
        <p style={{ color: '#888', marginBottom: 24 }}>Personalized tips based on your study patterns</p>
        {loading ? <Loader /> : (
          <div style={{ display: 'grid', gap: 16 }}>
            {recs.map((rec, i) => (
              <div key={i} style={{ background: typeBg[rec.type] || '#f9f9f9', border: `1.5px solid ${typeColors[rec.type]}30`, borderLeft: `4px solid ${typeColors[rec.type]}`, borderRadius: 14, padding: '20px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span style={{ fontSize: 28 }}>{rec.icon}</span>
                  <h3 style={{ fontWeight: 700, fontSize: 16, color: typeColors[rec.type] }}>{rec.title}</h3>
                </div>
                <p style={{ fontSize: 14, color: '#444', lineHeight: 1.7 }}>{rec.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default RecommendationsPage;