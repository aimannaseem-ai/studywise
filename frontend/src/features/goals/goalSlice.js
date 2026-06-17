import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axios';

export const fetchGoals = createAsyncThunk('goals/fetchAll', async (_, { rejectWithValue }) => {
  try { const res = await API.get('/goals'); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const createGoal = createAsyncThunk('goals/create', async (data, { rejectWithValue }) => {
  try { const res = await API.post('/goals', data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const updateGoal = createAsyncThunk('goals/update', async ({ id, data }, { rejectWithValue }) => {
  try { const res = await API.put(`/goals/${id}`, data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const deleteGoal = createAsyncThunk('goals/delete', async (id, { rejectWithValue }) => {
  try { await API.delete(`/goals/${id}`); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const goalSlice = createSlice({
  name: 'goals',
  initialState: { goals: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGoals.pending, (state) => { state.loading = true; })
      .addCase(fetchGoals.fulfilled, (state, action) => { state.loading = false; state.goals = action.payload; })
      .addCase(fetchGoals.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createGoal.fulfilled, (state, action) => { state.goals.unshift(action.payload); })
      .addCase(updateGoal.fulfilled, (state, action) => {
        const idx = state.goals.findIndex(g => g._id === action.payload._id);
        if (idx !== -1) state.goals[idx] = action.payload;
      })
      .addCase(deleteGoal.fulfilled, (state, action) => {
        state.goals = state.goals.filter(g => g._id !== action.payload);
      });
  },
});
export default goalSlice.reducer;