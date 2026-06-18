import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from './features/user/userSlice';
import { fetchNotifications, markAsRead, dismissNotification, markAllAsRead } from './features/notifications/notificationsSlice';
import { selectNotifications } from './features/notifications/notificationsSelectors';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import UserProfile from './components/UserProfile';
import { Bell, Check, Trash2, ShieldCheck, Mail } from 'lucide-react';

/**
 * Root Application Layout Component.
 * Orchestrates main navigation tabs, global data fetching,
 * and light/dark theme initialization.
 */
export default function App() {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('dashboard');
  const sidebarCollapsed = useSelector((state) => state.theme.sidebarCollapsed);
  const themeMode = useSelector((state) => state.theme.mode);
  const notifications = useSelector(selectNotifications);

  // Initialize global settings and active session profiles on load
  useEffect(() => {
    dispatch(fetchUser());
    dispatch(fetchNotifications());
  }, [dispatch]);

  // Synchronize HTML attributes with Redux theme mode state
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  return (
    <div className={`app-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Core View Area */}
      <div className="main-content">
        {/* Top Header Controls */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Dynamic Navigation Content router wrapper */}
        <main style={{ flexGrow: 1, backgroundColor: 'var(--bg-main)', minHeight: 'calc(100vh - var(--header-height))' }}>
          {activeTab === 'dashboard' && <Dashboard />}
          
          {activeTab === 'profile' && (
            <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
              <UserProfile />
            </div>
          )}

          {activeTab === 'notifications' && (
            <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-fade-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Notification Management</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Track critical server hooks and webhook integrations</p>
                </div>
                {notifications.some(n => !n.read) && (
                  <button 
                    onClick={() => dispatch(markAllAsRead())} 
                    className="btn btn-primary"
                  >
                    Mark All As Read
                  </button>
                )}
              </div>

              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0px', padding: 0 }}>
                {notifications.length === 0 ? (
                  <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <Bell size={48} style={{ marginBottom: '16px', opacity: 0.4 }} />
                    <h4>All notifications cleared!</h4>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      style={{
                        padding: '20px',
                        borderBottom: '1px solid var(--border-color)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: notif.read ? 'transparent' : 'var(--primary-light)',
                        transition: 'background 0.2s'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                        <div style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          backgroundColor: notif.type === 'success' ? 'var(--success)' : notif.type === 'danger' ? 'var(--danger)' : notif.type === 'warning' ? 'var(--warning)' : 'var(--primary)',
                          marginTop: '6px'
                        }} />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontWeight: notif.read ? 600 : 800, fontSize: '0.95rem' }}>
                            {notif.title}
                          </span>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {notif.message}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                            Triggered: {notif.timestamp}
                          </span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        {!notif.read && (
                          <button
                            onClick={() => dispatch(markAsRead(notif.id))}
                            className="btn btn-secondary"
                            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            title="Mark read"
                          >
                            <Check size={14} />
                            Read
                          </button>
                        )}
                        <button
                          onClick={() => dispatch(dismissNotification(notif.id))}
                          className="btn btn-secondary"
                          style={{ padding: '6px 12px', fontSize: '0.8rem', color: 'var(--danger)' }}
                          title="Dismiss"
                        >
                          <Trash2 size={14} />
                          Dismiss
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
