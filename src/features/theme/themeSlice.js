import { createSlice } from '@reduxjs/toolkit';

// Retrieve initial values from localStorage or fallback to defaults
const getInitialMode = () => {
  const savedMode = localStorage.getItem('theme-mode');
  if (savedMode === 'light' || savedMode === 'dark') return savedMode;
  // Fallback to system preference or default to 'dark' for premium styling
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
};

const initialState = {
  mode: getInitialMode(),
  primaryColor: localStorage.getItem('theme-primary-color') || '#6366f1',
  sidebarCollapsed: localStorage.getItem('theme-sidebar-collapsed') === 'true'
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
    setTheme: (state, action) => {
      state.primaryColor = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    }
  }
});

export const { toggleTheme, setTheme, toggleSidebar } = themeSlice.actions;
export default themeSlice.reducer;
