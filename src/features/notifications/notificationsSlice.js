import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

// Async Thunks
export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.getNotifications();
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to retrieve notifications');
    }
  }
);

const initialState = {
  items: [],
  unreadCount: 0,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    /**
     * Marks a single notification as read by its ID.
     * Note: Thanks to Immer (integrated into createSlice), we can directly modify
     * the state properties rather than writing complex destructuring code.
     */
    markAsRead: (state, action) => {
      const item = state.items.find(n => n.id === action.payload);
      if (item && !item.read) {
        item.read = true;
        // Recalculate unreadCount
        state.unreadCount = state.items.filter(n => !n.read).length;
      }
    },
    /**
     * Marks all notifications as read.
     */
    markAllAsRead: (state) => {
      state.items.forEach(item => {
        item.read = true;
      });
      state.unreadCount = 0;
    },
    /**
     * Dismisses a single notification from the list.
     */
    dismissNotification: (state, action) => {
      state.items = state.items.filter(n => n.id !== action.payload);
      state.unreadCount = state.items.filter(n => !n.read).length;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        // Compute initial unread count
        state.unreadCount = action.payload.filter(n => !n.read).length;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to sync notifications';
      });
  }
});

export const { markAsRead, markAllAsRead, dismissNotification } = notificationsSlice.actions;
export default notificationsSlice.reducer;
