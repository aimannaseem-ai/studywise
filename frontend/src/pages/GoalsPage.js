import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGoals, createGoal, updateGoal, deleteGoal } from '../features/goals/goalSlice';
import Layout from '../components/layout/Layout';
import Loader from '../components/common/Loader';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const emptyForm = { title: '', description: '', targetDate: '' };

const GoalsPage = () => {
  const dispatch = useDispatch();
  const { goals, loading } = useSelector(state => state.goals);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  useEffect(() => { dispatch(fetchGoals()); }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) { await dispatch(updateGoal({ id: editId, data: form })); toast.success('Goal updated!'); }
    else { await dispatch(createGoal(form)); toast.success('Goal created!'); }
    setForm(emptyForm); setEditId(null); setShowForm(false);
  };

  const handleProgress = (goal, progress) => {
    dispatch(updateGoal({ id: goal._id, data: { ...goal, progress: Number(progress), status: Number(progress) === 100 ? 'completed' : 'active' } }));
  };

  const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: 14, outline: 'none', boxSizing: 'border-box', marginTop: 4 };

  return (
    <Layout>
      <div className="page-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>🎯 My Goals</h1>
          <button className="btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyForm); }}>+ New Goal</button>
        </div>

        {showForm && (
          <div className="card" style={{ marginBottom: 24, border: '2px solid #6c63ff30' }}>
            <h3 style={{ marginBottom: 16, fontWeight: 700 }}>{editId ? 'Edit Goal' : 'New Goal'}</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Goal Title *</label>
                  <input style={inputStyle} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required placeholder="e.g. Complete Calculus Course" />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Target Date</label>
                  <input type="date" style={inputStyle} value={form.targetDate} onChange={e => setForm({ ...form, targetDate: e.target.value })} />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Description</label>
                  <textarea style={{ ...inputStyle, height: 80, resize: 'vertical' }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe your goal..." />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                <button type="submit" className="btn-primary">{editId ? 'Update' : 'Create Goal'}</button>
                <button type="button" onClick={() => { setShowForm(false); setEditId(null); }} style={{ padding: '10px 20px', borderRadius: 8, border: '1.5px solid #ddd', background: 'white', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {loading ? <Loader /> : goals.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: '#aaa', padding: 60 }}>
            <div style={{ fontSize: 48 }}>🎯</div>
            <div style={{ marginTop: 12 }}>No goals yet. Set your first goal!</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 16 }}>
            {goals.map(goal => (
              <div key={goal._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <h3 style={{ fontWeight: 700, fontSize: 16 }}>{goal.title}</h3>
                      <span style={{ fontSize: 11, padding: '2px 10px', borderRadius: 20, fontWeight: 600, background: goal.status === 'completed' ? '#f6ffed' : '#e6f7ff', color: goal.status === 'completed' ? '#52c41a' : '#1890ff' }}>{goal.status}</span>
                    </div>
                    {goal.description && <p style={{ fontSize: 13, color: '#666', marginBottom: 8 }}>{goal.description}</p>}
                    {goal.targetDate && <p style={{ fontSize: 12, color: '#888' }}>📅 Target: {format(new Date(goal.targetDate), 'MMM dd, yyyy')}</p>}
                    <div style={{ marginTop: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#555' }}>Progress</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#6c63ff' }}>{goal.progress}%</span>
                      </div>
                      <input type="range" min="0" max="100" value={goal.progress} onChange={e => handleProgress(goal, e.target.value)}
                        style={{ width: '100%', accentColor: '#6c63ff' }} />
                      <div style={{ height: 8, background: '#f0f0f0', borderRadius: 4, marginTop: 4, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${goal.progress}%`, background: 'linear-gradient(90deg, #6c63ff, #4facfe)', borderRadius: 4, transition: 'width 0.3s' }} />
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => { setForm({ title: goal.title, description: goal.description, targetDate: goal.targetDate ? goal.targetDate.slice(0, 10) : '' }); setEditId(goal._id); setShowForm(true); }} style={{ padding: '6px 12px', borderRadius: 8, border: '1.5px solid #6c63ff', background: 'white', color: '#6c63ff', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>Edit</button>
                    <button onClick={() => { if (window.confirm('Delete?')) { dispatch(deleteGoal(goal._id)); toast.success('Goal deleted!'); } }} className="btn-danger" style={{ fontSize: 12, padding: '6px 12px' }}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default GoalsPage;