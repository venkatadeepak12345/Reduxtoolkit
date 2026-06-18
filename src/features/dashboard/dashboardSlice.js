import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

// Async Thunks
export const fetchDashboardStats = createAsyncThunk(
  'dashboard/fetchDashboardStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.getDashboardData();
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch dashboard metrics');
    }
  }
);

const initialState = {
  stats: {
    totalRevenue: null,
    activeUsers: null,
    newOrders: null,
    conversionRate: null
  },
  recentActivity: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    refreshStats: (state) => {
      // Sync reducer to reset states before manual trigger
      state.status = 'idle';
      state.error = null;
    },
    clearDashboardData: (state) => {
      state.stats = {
        totalRevenue: null,
        activeUsers: null,
        newOrders: null,
        conversionRate: null
      };
      state.recentActivity = [];
      state.status = 'idle';
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.stats = action.payload.stats;
        state.recentActivity = action.payload.recentActivity;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to retrieve telemetry data';
      });
  }
});

export const { refreshStats, clearDashboardData } = dashboardSlice.actions;
export default dashboardSlice.reducer;
