import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logStudyTime, fetchSessions } from '../features/studyTime/studyTimeSlice';
import Layout from '../components/layout/Layout';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const StudyTimerPage = () => {
  const dispatch = useDispatch();
  const { sessions } = useSelector(state => state.studyTime);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [subject, setSubject] = useState('');
  const [mode, setMode] = useState('stopwatch'); // stopwatch or pomodoro
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60);
  const [pomodoroRunning, setPomodoroRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const intervalRef = useRef(null);
  const pomodoroRef = useRef(null);

  useEffect(() => { dispatch(fetchSessions()); }, [dispatch]);

  // Stopwatch
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  // Pomodoro
  useEffect(() => {
    if (pomodoroRunning) {
      pomodoroRef.current = setInterval(() => {
        setPomodoroTime(t => {
          if (t <= 1) {
            clearInterval(pomodoroRef.current);
            setPomodoroRunning(false);
            if (!isBreak) {
              toast.success('🎉 Pomodoro complete! Take a 5-minute break.');
              setIsBreak(true);
              return 5 * 60;
            } else {
              toast.info('Break over! Start your next Pomodoro.');
              setIsBreak(false);
              return 25 * 60;
            }
          }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(pomodoroRef.current);
    }
    return () => clearInterval(pomodoroRef.current);
  }, [pomodoroRunning, isBreak]);

  const formatTime = (s) => {
    const h = Math.floor(s / 3600).toString().padStart(2, '0');
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return h > 0 ? `${h}:${m}:${sec}` : `${m}:${sec}`;
  };

  const handleSave = async () => {
    if (!subject) return toast.error('Please enter a subject!');
    const duration = mode === 'stopwatch' ? Math.round(seconds / 60) : Math.round((25 * 60 - pomodoroTime) / 60);
    if (duration < 1) return toast.error('Study for at least 1 minute!');
    await dispatch(logStudyTime({ subject, duration, notes: '' }));
    toast.success(`Saved ${duration} min of ${subject} study!`);
    setSeconds(0); setRunning(false);
  };

  const circumference = 2 * Math.PI * 90;
  const progress = mode === 'pomodoro' ? pomodoroTime / (isBreak ? 300 : 1500) : 0;

  return (
    <Layout>
      <div className="page-container">
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>⏱️ Study Timer</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          {/* Timer Card */}
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 24 }}>
              {['stopwatch', 'pomodoro'].map(m => (
                <button key={m} onClick={() => setMode(m)} style={{ padding: '8px 20px', borderRadius: 20, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13, background: mode === m ? '#6c63ff' : '#f0f0f0', color: mode === m ? 'white' : '#666' }}>
                  {m === 'stopwatch' ? '⏱ Stopwatch' : '🍅 Pomodoro'}
                </button>
              ))}
            </div>

            {mode === 'stopwatch' ? (
              <>
                <div style={{ fontSize: 72, fontWeight: 800, fontFamily: 'monospace', color: '#6c63ff', letterSpacing: -2 }}>{formatTime(seconds)}</div>
                <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
                  <button onClick={() => setRunning(!running)} style={{ padding: '12px 32px', borderRadius: 12, background: running ? '#ff4d4f' : '#6c63ff', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15 }}>
                    {running ? '⏸ Pause' : '▶ Start'}
                  </button>
                  <button onClick={() => { setRunning(false); setSeconds(0); }} style={{ padding: '12px 24px', borderRadius: 12, background: '#f0f0f0', color: '#555', border: 'none', cursor: 'pointer', fontWeight: 600 }}>↺ Reset</button>
                </div>
              </>
            ) : (
              <>
                <div style={{ position: 'relative', display: 'inline-block', margin: '0 auto' }}>
                  <svg width="200" height="200" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="100" cy="100" r="90" fill="none" stroke="#f0f0f0" strokeWidth="12" />
                    <circle cx="100" cy="100" r="90" fill="none" stroke={isBreak ? '#52c41a' : '#6c63ff'} strokeWidth="12"
                      strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress)} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s linear' }} />
                  </svg>
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                    <div style={{ fontSize: 36, fontWeight: 800, fontFamily: 'monospace', color: '#1a202c' }}>{formatTime(pomodoroTime)}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>{isBreak ? '☕ Break' : '📚 Focus'}</div>
                  </div>
                </div>
                <div style={{ marginTop: 20, display: 'flex', gap: 12, justifyContent: 'center' }}>
                  <button onClick={() => setPomodoroRunning(!pomodoroRunning)} style={{ padding: '12px 32px', borderRadius: 12, background: pomodoroRunning ? '#ff4d4f' : '#6c63ff', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15 }}>
                    {pomodoroRunning ? '⏸ Pause' : '▶ Start'}
                  </button>
                  <button onClick={() => { setPomodoroRunning(false); setPomodoroTime(25 * 60); setIsBreak(false); }} style={{ padding: '12px 24px', borderRadius: 12, background: '#f0f0f0', color: '#555', border: 'none', cursor: 'pointer', fontWeight: 600 }}>↺ Reset</button>
                </div>
              </>
            )}

            <div style={{ marginTop: 24, borderTop: '1px solid #f0f0f0', paddingTop: 20 }}>
              <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject (e.g. Mathematics)"
                style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e0e0e0', fontSize: 14, outline: 'none', boxSizing: 'border-box', marginBottom: 12 }} />
              <button onClick={handleSave} className="btn-primary" style={{ width: '100%', padding: 12, borderRadius: 10, fontSize: 14 }}>💾 Save Session</button>
            </div>
          </div>

          {/* Recent Sessions */}
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Recent Sessions</h3>
            {sessions.length === 0 ? (
              <p style={{ color: '#aaa', textAlign: 'center', padding: 40 }}>No sessions yet</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {sessions.slice(0, 10).map(s => (
                  <div key={s._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: '#f8f8ff', borderRadius: 10 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{s.subject}</div>
                      <div style={{ fontSize: 11, color: '#aaa' }}>{format(new Date(s.date), 'MMM dd, HH:mm')}</div>
                    </div>
                    <div style={{ fontWeight: 700, color: '#6c63ff', fontSize: 14 }}>
                      {s.duration >= 60 ? `${Math.floor(s.duration / 60)}h ${s.duration % 60}m` : `${s.duration}m`}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StudyTimerPage;