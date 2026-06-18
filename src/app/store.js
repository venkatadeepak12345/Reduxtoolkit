import { configureStore } from '@reduxjs/toolkit';
import userReducer from '../features/user/userSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import notificationsReducer from '../features/notifications/notificationsSlice';
import themeReducer from '../features/theme/themeSlice';

/**
 * Custom middleware to automatically synchronize theme modifications to localStorage.
 * Every time an action from the 'theme' slice runs, the middleware interceptor
 * retrieves the latest theme state and writes the options.
 */
const localStorageThemeMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  // Match any actions from the theme slice
  if (action.type.startsWith('theme/')) {
    const themeState = store.getState().theme;
    localStorage.setItem('theme-mode', themeState.mode);
    localStorage.setItem('theme-primary-color', themeState.primaryColor);
    localStorage.setItem('theme-sidebar-collapsed', String(themeState.sidebarCollapsed));
  }
  return result;
};

/**
 * Main application Redux Store configuration.
 * Automatically enables DevTools and combines all slices.
 */
export const store = configureStore({
  reducer: {
    user: userReducer,
    dashboard: dashboardReducer,
    notifications: notificationsReducer,
    theme: themeReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageThemeMiddleware),
  devTools: process.env.NODE_ENV !== 'production' // DevTools enabled dynamically
});

// Export JSDoc typings for editor autocomplete/type assistance
/**
 * @typedef {ReturnType<typeof store.getState>} RootState
 * @typedef {typeof store.dispatch} AppDispatch
 */
