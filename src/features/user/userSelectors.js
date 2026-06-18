import { createSelector } from '@reduxjs/toolkit';

// Basic input selector
const selectUserState = (state) => state.user;

/**
 * Select the user profile object.
 */
export const selectUserProfile = createSelector(
  [selectUserState],
  (user) => user.profile
);

/**
 * Select the user fetching status.
 */
export const selectUserStatus = createSelector(
  [selectUserState],
  (user) => user.status
);

/**
 * Select any user-related error messages.
 */
export const selectUserError = createSelector(
  [selectUserState],
  (user) => user.error
);
