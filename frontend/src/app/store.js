import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import taskReducer from '../features/tasks/taskSlice';
import noteReducer from '../features/notes/noteSlice';
import goalReducer from '../features/goals/goalSlice';
import plannerReducer from '../features/planner/plannerSlice';
import studyTimeReducer from '../features/studyTime/studyTimeSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: taskReducer,
    notes: noteReducer,
    goals: goalReducer,
    planner: plannerReducer,
    studyTime: studyTimeReducer,
  },
});

export default store;