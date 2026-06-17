import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlanner, savePlanner } from '../features/planner/plannerSlice';
import Layout from '../components/layout/Layout';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const emptySlot = { startTime: '', endTime: '', subject: '', activity: '', completed: false };

const PlannerPage = () => {
  const dispatch = useDispatch();
  const { planner } = useSelector(state => state.planner);
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [slots, setSlots] = useState([]);

  useEffect(() => { dispatch(fetchPlanner(date)); }, [dispatch, date]);
  useEffect(() => { if (planner?.slots) setSlots(planner.slots); else setSlots([]); }, [planner]);

  const addSlot = () => setSlots([...slots, { ...emptySlot }]);
  const updateSlot = (i, field, value) => setSlots(slots.map((s, idx) => idx === i ? { ...s, [field]: value } : s));
  const removeSlot = (i) => setSlots(slots.filter((_, idx) => idx !== i));

  const handleSave = async () => {
    await dispatch(savePlanner({ date, slots }));
    toast.success('Schedule saved!');
  };

  const inputStyle = { padding: '8px 10px', borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: 13, outline: 'none' };

  return (
    <Layout>
      <div className="page-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>📅 Daily Planner</h1>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ padding: '9px 12px', borderRadius: 10, border: '1.5px solid #e0e0e0', fontSize: 14, outline: 'none' }} />
            <button className="btn-primary" onClick={handleSave}>💾 Save Plan</button>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontWeight: 700 }}>Schedule for {format(new Date(date + 'T12:00:00'), 'EEEE, MMMM dd, yyyy')}</h3>
            <button onClick={addSlot} style={{ padding: '8px 16px', borderRadius: 8, background: '#f0eeff', color: '#6c63ff', border: '1.5px solid #6c63ff30', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>+ Add Time Slot</button>
          </div>

          {slots.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 60, color: '#aaa' }}>
              <div style={{ fontSize: 48 }}>📅</div>
              <div style={{ marginTop: 12 }}>No schedule yet. Add time slots to plan your day!</div>
              <button onClick={addSlot} className="btn-primary" style={{ marginTop: 16 }}>+ Add First Slot</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {slots.map((slot, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: 'auto auto 1fr 2fr auto auto', gap: 10, alignItems: 'center', padding: '14px 16px', background: slot.completed ? '#f6ffed' : '#fafafa', borderRadius: 12, border: `1.5px solid ${slot.completed ? '#b7eb8f' : '#f0f0f0'}` }}>
                  <input type="time" value={slot.startTime} onChange={e => updateSlot(i, 'startTime', e.target.value)} style={inputStyle} />
                  <span style={{ color: '#888', fontSize: 13 }}>to</span>
                  <input type="time" value={slot.endTime} onChange={e => updateSlot(i, 'endTime', e.target.value)} style={inputStyle} />
                  <input value={slot.subject} onChange={e => updateSlot(i, 'subject', e.target.value)} placeholder="Subject" style={{ ...inputStyle, width: '100%' }} />
                  <input value={slot.activity} onChange={e => updateSlot(i, 'activity', e.target.value)} placeholder="Activity (e.g. Read Chapter 3)" style={{ ...inputStyle, width: '100%' }} />
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13, whiteSpace: 'nowrap' }}>
                    <input type="checkbox" checked={slot.completed} onChange={e => updateSlot(i, 'completed', e.target.checked)} style={{ accentColor: '#52c41a', width: 16, height: 16 }} />
                    Done
                  </label>
                  <button onClick={() => removeSlot(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff4d4f', fontSize: 18, padding: 4 }}>✕</button>
                </div>
              ))}
            </div>
          )}

          {slots.length > 0 && (
            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderTop: '1px solid #f0f0f0' }}>
              <span style={{ fontSize: 13, color: '#888' }}>{slots.filter(s => s.completed).length}/{slots.length} tasks completed</span>
              <div style={{ width: 200, height: 8, background: '#f0f0f0', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(slots.filter(s => s.completed).length / slots.length) * 100}%`, background: 'linear-gradient(90deg, #6c63ff, #4facfe)', borderRadius: 4, transition: 'width 0.3s' }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PlannerPage;