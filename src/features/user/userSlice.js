import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

// Async Thunks
export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.getUserProfile();
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch user profile');
    }
  }
);

export const updateProfileAsync = createAsyncThunk(
  'user/updateProfileAsync',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await api.updateUserProfile(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update user profile');
    }
  }
);

const initialState = {
  profile: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.profile = null;
      state.status = 'idle';
      state.error = null;
    },
    updateProfile: (state, action) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch User Lifecycle
      .addCase(fetchUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'An error occurred';
      })
      // Update Profile Lifecycle
      .addCase(updateProfileAsync.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(updateProfileAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(updateProfileAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to save updates';
      });
  }
});

export const { logout, updateProfile } = userSlice.actions;
export default userSlice.reducer;
