import { createSelector } from '@reduxjs/toolkit';

const selectDashboardState = (state) => state.dashboard;

/**
 * Select the stats object containing totalRevenue, activeUsers, newOrders, conversionRate.
 */
export const selectDashboardStats = createSelector(
  [selectDashboardState],
  (dashboard) => dashboard.stats
);

/**
 * Select the recent activity log array.
 */
export const selectRecentActivity = createSelector(
  [selectDashboardState],
  (dashboard) => dashboard.recentActivity
);

/**
 * Select the status string ('idle' | 'loading' | 'succeeded' | 'failed').
 */
export const selectDashboardStatus = createSelector(
  [selectDashboardState],
  (dashboard) => dashboard.status
);

/**
 * Select any dashboard-related error messages.
 */
export const selectDashboardError = createSelector(
  [selectDashboardState],
  (dashboard) => dashboard.error
);
