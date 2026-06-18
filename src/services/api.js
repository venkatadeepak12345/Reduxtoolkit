/**
 * Mock API Service simulating server interaction with latency.
 * This is designed to act as a drop-in replacement for standard HTTP/Axios requests,
 * allowing Redux Toolkit's createAsyncThunk to handle lifecycle actions (pending/fulfilled/rejected).
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock database in-memory state
const mockDb = {
  user: {
    id: "user-9481",
    name: "Alex Rivera",
    email: "alex.rivera@dashboard.io",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    role: "Senior Lead Architect"
  },
  stats: {
    totalRevenue: { value: "$124,592.00", change: "+12.4%", trend: "up" },
    activeUsers: { value: "14,892", change: "+8.2%", trend: "up" },
    newOrders: { value: "1,240", change: "-2.3%", trend: "down" },
    conversionRate: { value: "3.42%", change: "+4.1%", trend: "up" }
  },
  recentActivity: [
    { id: "act-1", user: "Sophia Miller", action: "Upgraded subscription to Enterprise", time: "5 minutes ago", type: "success" },
    { id: "act-2", user: "Marcus Chen", action: "Created new API deployment credentials", time: "25 minutes ago", type: "info" },
    { id: "act-3", user: "System Monitor", action: "Server Node-4 peak load exceeded 92%", time: "1 hour ago", type: "danger" },
    { id: "act-4", user: "Emma Watson", action: "Requested billing refund review", time: "3 hours ago", type: "warning" },
    { id: "act-5", user: "Liam Neeson", action: "Invited 3 members to the workspace", time: "5 hours ago", type: "info" }
  ],
  notifications: [
    { id: "notif-1", title: "New Sign-up", message: "Sophia Miller joined your organization.", type: "success", read: false, timestamp: "5m ago" },
    { id: "notif-2", title: "Security Alert", message: "Login attempt from unrecognized IP address detected.", type: "danger", read: false, timestamp: "2h ago" },
    { id: "notif-3", title: "Monthly Report Ready", message: "May consolidated financial report is ready for export.", type: "info", read: true, timestamp: "1d ago" },
    { id: "notif-4", title: "Database Backup Completed", message: "Automated snapshot backup completed successfully.", type: "success", read: true, timestamp: "2d ago" }
  ]
};

export const api = {
  /**
   * Fetches the user profile data.
   */
  async getUserProfile() {
    await delay(1200); // Simulate network latency
    // Random error simulation (1% chance, disable by default for stable walkthrough)
    if (Math.random() < 0.01) {
      throw new Error("Failed to fetch user profile. Server connection timed out.");
    }
    return { ...mockDb.user };
  },

  /**
   * Updates the user profile data.
   */
  async updateUserProfile(userData) {
    await delay(1000);
    if (!userData.name || !userData.email) {
      throw new Error("Name and Email are required fields.");
    }
    // Update our mock database record
    mockDb.user = {
      ...mockDb.user,
      ...userData
    };
    return { ...mockDb.user };
  },

  /**
   * Fetches dashboard statistics & recent activities.
   */
  async getDashboardData() {
    await delay(1500);
    if (Math.random() < 0.02) {
      throw new Error("Internal server error (500) while generating telemetry metrics.");
    }
    return {
      stats: { ...mockDb.stats },
      recentActivity: [...mockDb.recentActivity]
    };
  },

  /**
   * Fetches system notifications.
   */
  async getNotifications() {
    await delay(800);
    return [...mockDb.notifications];
  }
};
