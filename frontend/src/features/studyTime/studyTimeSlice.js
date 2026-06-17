import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axios';

export const fetchSessions = createAsyncThunk('studyTime/fetchAll', async (_, { rejectWithValue }) => {
  try { const res = await API.get('/studytime'); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const fetchStudyStats = createAsyncThunk('studyTime/stats', async (_, { rejectWithValue }) => {
  try { const res = await API.get('/studytime/stats'); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const logStudyTime = createAsyncThunk('studyTime/log', async (data, { rejectWithValue }) => {
  try { const res = await API.post('/studytime', data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const studyTimeSlice = createSlice({
  name: 'studyTime',
  initialState: { sessions: [], stats: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSessions.fulfilled, (state, action) => { state.sessions = action.payload; })
      .addCase(fetchStudyStats.fulfilled, (state, action) => { state.stats = action.payload; })
      .addCase(logStudyTime.fulfilled, (state, action) => { state.sessions.unshift(action.payload); });
  },
});
export default studyTimeSlice.reducer;