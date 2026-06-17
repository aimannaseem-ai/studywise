import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axios';

export const fetchPlanner = createAsyncThunk('planner/fetch', async (date, { rejectWithValue }) => {
  try { const res = await API.get(`/planner?date=${date}`); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});
export const savePlanner = createAsyncThunk('planner/save', async (data, { rejectWithValue }) => {
  try { const res = await API.post('/planner', data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const plannerSlice = createSlice({
  name: 'planner',
  initialState: { planner: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlanner.pending, (state) => { state.loading = true; })
      .addCase(fetchPlanner.fulfilled, (state, action) => { state.loading = false; state.planner = action.payload; })
      .addCase(savePlanner.fulfilled, (state, action) => { state.planner = action.payload; });
  },
});
export default plannerSlice.reducer;