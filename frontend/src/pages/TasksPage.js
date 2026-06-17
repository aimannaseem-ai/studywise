import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, createTask, updateTask, deleteTask } from '../features/tasks/taskSlice';
import Layout from '../components/layout/Layout';
import SearchBar from '../components/common/SearchBar';
import Loader from '../components/common/Loader';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const emptyForm = { title: '', subject: '', description: '', deadline: '', priority: 'medium' };

const TasksPage = () => {
  const dispatch = useDispatch();
  const { tasks, loading } = useSelector(state => state.tasks);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => { dispatch(fetchTasks()); }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await dispatch(updateTask({ id: editId, data: form }));
      toast.success('Task updated!');
    } else {
      await dispatch(createTask(form));
      toast.success('Task created!');
    }
    setForm(emptyForm); setEditId(null); setShowForm(false);
  };

  const handleEdit = (task) => {
    setForm({ title: task.title, subject: task.subject, description: task.description, deadline: task.deadline ? task.deadline.slice(0, 10) : '', priority: task.priority });
    setEditId(task._id); setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      await dispatch(deleteTask(id));
      toast.success('Task deleted!');
    }
  };

  const handleStatusChange = (task, status) => {
    dispatch(updateTask({ id: task._id, data: { ...task, status } }));
  };

  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

  const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: 14, outline: 'none', boxSizing: 'border-box', marginTop: 4 };

  return (
    <Layout>
      <div className="page-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>📋 My Tasks</h1>
          <div style={{ display: 'flex', gap: 12 }}>
            <SearchBar onSearch={(q) => dispatch(fetchTasks(q))} placeholder="Search tasks..." />
            <button className="btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyForm); }}>
              + New Task
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {['all', 'pending', 'in-progress', 'completed'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '7px 16px', borderRadius: 20, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
              background: filter === f ? '#6c63ff' : '#f0f0f0',
              color: filter === f ? 'white' : '#666'
            }}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
          ))}
        </div>

        {/* Task Form */}
        {showForm && (
          <div className="card" style={{ marginBottom: 24, border: '2px solid #6c63ff30' }}>
            <h3 style={{ marginBottom: 16, fontWeight: 700 }}>{editId ? 'Edit Task' : 'Create New Task'}</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Title *</label>
                  <input style={inputStyle} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required placeholder="Task title" />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Subject *</label>
                  <input style={inputStyle} value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required placeholder="e.g. Mathematics" />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Deadline</label>
                  <input type="date" style={inputStyle} value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Priority</label>
                  <select style={inputStyle} value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Description</label>
                  <textarea style={{ ...inputStyle, height: 80, resize: 'vertical' }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Optional description..." />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                <button type="submit" className="btn-primary">{editId ? 'Update Task' : 'Create Task'}</button>
                <button type="button" onClick={() => { setShowForm(false); setEditId(null); setForm(emptyForm); }} style={{ padding: '10px 20px', borderRadius: 8, border: '1.5px solid #ddd', background: 'white', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Tasks List */}
        {loading ? <Loader /> : filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: '#aaa', padding: 60 }}>
            <div style={{ fontSize: 48 }}>📭</div>
            <div style={{ marginTop: 12 }}>No tasks found. Create one!</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {filtered.map(task => (
              <div key={task._id} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: 15, textDecoration: task.status === 'completed' ? 'line-through' : 'none', color: task.status === 'completed' ? '#aaa' : '#1a202c' }}>{task.title}</span>
                    <span className={`badge-${task.priority}`}>{task.priority}</span>
                    <span className={`badge-${task.status}`}>{task.status}</span>
                  </div>
                  <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>
                    📚 {task.subject} {task.deadline && `· 📅 ${format(new Date(task.deadline), 'MMM dd, yyyy')}`}
                  </div>
                  {task.description && <div style={{ fontSize: 12, color: '#aaa', marginTop: 3 }}>{task.description}</div>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <select value={task.status} onChange={e => handleStatusChange(task, e.target.value)}
                    style={{ padding: '6px 10px', borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: 12, cursor: 'pointer', outline: 'none' }}>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <button onClick={() => handleEdit(task)} style={{ padding: '6px 12px', borderRadius: 8, border: '1.5px solid #6c63ff', background: 'white', color: '#6c63ff', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>Edit</button>
                  <button onClick={() => handleDelete(task._id)} className="btn-danger" style={{ padding: '6px 12px', fontSize: 12 }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default TasksPage;