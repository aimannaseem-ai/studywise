import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axios';

export const fetchNotes = createAsyncThunk('notes/fetchAll', async (search = '', { rejectWithValue }) => {
  try { const res = await API.get(`/notes?search=${search}`); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const createNote = createAsyncThunk('notes/create', async (data, { rejectWithValue }) => {
  try { const res = await API.post('/notes', data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const updateNote = createAsyncThunk('notes/update', async ({ id, data }, { rejectWithValue }) => {
  try { const res = await API.put(`/notes/${id}`, data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const deleteNote = createAsyncThunk('notes/delete', async (id, { rejectWithValue }) => {
  try { await API.delete(`/notes/${id}`); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const noteSlice = createSlice({
  name: 'notes',
  initialState: { notes: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => { state.loading = true; })
      .addCase(fetchNotes.fulfilled, (state, action) => { state.loading = false; state.notes = action.payload; })
      .addCase(fetchNotes.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createNote.fulfilled, (state, action) => { state.notes.unshift(action.payload); })
      .addCase(updateNote.fulfilled, (state, action) => {
        const idx = state.notes.findIndex(n => n._id === action.payload._id);
        if (idx !== -1) state.notes[idx] = action.payload;
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.notes = state.notes.filter(n => n._id !== action.payload);
      });
  },
});
export default noteSlice.reducer;