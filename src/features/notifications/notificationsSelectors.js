import { createSelector } from '@reduxjs/toolkit';

const selectNotificationsState = (state) => state.notifications;

/**
 * Select the raw notifications list.
 */
export const selectNotifications = createSelector(
  [selectNotificationsState],
  (notifications) => notifications.items
);

/**
 * Select the count of unread notifications.
 */
export const selectUnreadCount = createSelector(
  [selectNotificationsState],
  (notifications) => notifications.unreadCount
);

/**
 * Select the notification sync status.
 */
export const selectNotificationsStatus = createSelector(
  [selectNotificationsState],
  (notifications) => notifications.status
);
