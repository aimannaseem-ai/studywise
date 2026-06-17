import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotes, createNote, updateNote, deleteNote } from '../features/notes/noteSlice';
import Layout from '../components/layout/Layout';
import SearchBar from '../components/common/SearchBar';
import Loader from '../components/common/Loader';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const emptyForm = { title: '', content: '', subject: 'General', tags: '' };

const NotesPage = () => {
  const dispatch = useDispatch();
  const { notes, loading } = useSelector(state => state.notes);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [viewNote, setViewNote] = useState(null);

  useEffect(() => { dispatch(fetchNotes()); }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
    if (editId) {
      await dispatch(updateNote({ id: editId, data }));
      toast.success('Note updated!');
    } else {
      await dispatch(createNote(data));
      toast.success('Note created!');
    }
    setForm(emptyForm); setEditId(null); setShowForm(false);
  };

  const handleEdit = (note) => {
    setForm({ title: note.title, content: note.content, subject: note.subject, tags: note.tags?.join(', ') || '' });
    setEditId(note._id); setShowForm(true); setViewNote(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this note?')) {
      await dispatch(deleteNote(id));
      toast.success('Note deleted!');
      if (viewNote?._id === id) setViewNote(null);
    }
  };

  const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1.5px solid #e0e0e0', fontSize: 14, outline: 'none', boxSizing: 'border-box', marginTop: 4 };
  const colors = ['#fff9db', '#e8f5e9', '#e3f2fd', '#fce4ec', '#f3e5f5', '#fff3e0'];

  return (
    <Layout>
      <div className="page-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>📝 My Notes</h1>
          <div style={{ display: 'flex', gap: 12 }}>
            <SearchBar onSearch={(q) => dispatch(fetchNotes(q))} placeholder="Search notes..." />
            <button className="btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyForm); }}>+ New Note</button>
          </div>
        </div>

        {showForm && (
          <div className="card" style={{ marginBottom: 24, border: '2px solid #6c63ff30' }}>
            <h3 style={{ marginBottom: 16, fontWeight: 700 }}>{editId ? 'Edit Note' : 'New Note'}</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Title *</label>
                  <input style={inputStyle} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required placeholder="Note title" />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Subject</label>
                  <input style={inputStyle} value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Physics" />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Content</label>
                  <textarea style={{ ...inputStyle, height: 140, resize: 'vertical' }} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Write your note here..." />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Tags (comma separated)</label>
                  <input style={inputStyle} value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="e.g. important, exam, chapter1" />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                <button type="submit" className="btn-primary">{editId ? 'Update Note' : 'Save Note'}</button>
                <button type="button" onClick={() => { setShowForm(false); setEditId(null); }} style={{ padding: '10px 20px', borderRadius: 8, border: '1.5px solid #ddd', background: 'white', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {loading ? <Loader /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {notes.map((note, i) => (
              <div key={note._id} onClick={() => setViewNote(note)} style={{ background: colors[i % colors.length], borderRadius: 14, padding: 20, cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', transition: 'transform 0.2s', border: '1px solid rgba(0,0,0,0.05)' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: '#1a202c', flex: 1 }}>{note.title}</h3>
                </div>
                <p style={{ fontSize: 13, color: '#555', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{note.content}</p>
                <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, background: 'rgba(0,0,0,0.08)', padding: '2px 8px', borderRadius: 10, color: '#555' }}>{note.subject}</span>
                  <span style={{ fontSize: 11, color: '#888' }}>{format(new Date(note.updatedAt), 'MMM dd')}</span>
                </div>
                {note.tags?.length > 0 && (
                  <div style={{ marginTop: 8, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {note.tags.map(tag => <span key={tag} style={{ fontSize: 10, background: 'rgba(0,0,0,0.08)', padding: '1px 6px', borderRadius: 8, color: '#666' }}>#{tag}</span>)}
                  </div>
                )}
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }} onClick={e => e.stopPropagation()}>
                  <button onClick={() => handleEdit(note)} style={{ flex: 1, padding: '6px', borderRadius: 8, border: '1.5px solid #6c63ff', background: 'white', color: '#6c63ff', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>Edit</button>
                  <button onClick={() => handleDelete(note._id)} style={{ flex: 1, padding: '6px', borderRadius: 8, border: 'none', background: '#ff4d4f', color: 'white', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View Note Modal */}
        {viewNote && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setViewNote(null)}>
            <div style={{ background: 'white', borderRadius: 16, padding: 32, maxWidth: 580, width: '90%', maxHeight: '80vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <h2 style={{ fontWeight: 800, fontSize: 20 }}>{viewNote.title}</h2>
                <button onClick={() => setViewNote(null)} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#888' }}>✕</button>
              </div>
              <div style={{ background: '#f5f5f5', padding: '6px 12px', borderRadius: 8, display: 'inline-block', fontSize: 12, marginBottom: 16 }}>{viewNote.subject}</div>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: '#333', whiteSpace: 'pre-wrap' }}>{viewNote.content}</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default NotesPage;