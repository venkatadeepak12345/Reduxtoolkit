import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme, setTheme } from '../features/theme/themeSlice';
import { logout } from '../features/user/userSlice';
import { selectUserProfile } from '../features/user/userSelectors';
import { selectUnreadCount } from '../features/notifications/notificationsSelectors';
import { Sun, Moon, Bell, LogOut, Shield } from 'lucide-react';
import NotificationPanel from './NotificationPanel';

/**
 * Top Navbar Header Component.
 * Interacts with Redux state for dark/light themes, active user profiles,
 * and pending notification read statuses.
 */
export default function Header({ activeTab, setActiveTab }) {
  const dispatch = useDispatch();
  const user = useSelector(selectUserProfile);
  const unreadCount = useSelector(selectUnreadCount);
  const themeMode = useSelector((state) => state.theme.mode);
  const activePrimary = useSelector((state) => state.theme.primaryColor);

  const [notifOpen, setNotifOpen] = useState(false);

  // Available primary color themes for the app (visual demonstration of dynamic state updates)
  const colorThemes = [
    { value: '#6366f1', label: 'Indigo' },
    { value: '#10b981', label: 'Emerald' },
    { value: '#8b5cf6', label: 'Violet' },
    { value: '#f43f5e', label: 'Rose' },
    { value: '#f59e0b', label: 'Amber' }
  ];

  return (
    <header 
      className="glass"
      style={{
        height: 'var(--header-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        borderBottom: '1px solid var(--border-color)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)'
      }}
    >
      {/* Tab/Page Title */}
      <div>
        <h1 style={{
          fontSize: '1.25rem',
          fontWeight: 700,
          textTransform: 'capitalize',
          letterSpacing: '-0.01em'
        }}>
          {activeTab === 'dashboard' ? 'Telemetry Dashboard' : activeTab === 'profile' ? 'Account Preferences' : 'System Notifications'}
        </h1>
      </div>

      {/* Control Widgets */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '20px'
      }}>
        {/* Dynamic Color Palette Selectors */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 8px',
          borderRadius: 'var(--radius-full)',
          background: 'var(--bg-main)',
          border: '1px solid var(--border-color)'
        }}>
          {colorThemes.map((color) => (
            <button
              key={color.value}
              onClick={() => dispatch(setTheme(color.value))}
              style={{
                width: '16px',
                height: '16px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: color.value,
                border: activePrimary === color.value ? '2px solid var(--text-main)' : 'none',
                cursor: 'pointer',
                transition: 'transform 0.1s var(--transition-bounce)',
                transform: activePrimary === color.value ? 'scale(1.2)' : 'none'
              }}
              title={`Switch primary accent to ${color.label}`}
            />
          ))}
        </div>

        {/* Light/Dark Mode Switcher */}
        <button
          onClick={() => {
            dispatch(toggleTheme());
            // Sync HTML attribute for CSS variables
            const nextTheme = themeMode === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', nextTheme);
          }}
          className="btn-icon"
          title={`Switch to ${themeMode === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {themeMode === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* Notification Bell Dropdown Panel */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="btn-icon"
            title="Notifications list"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--danger)',
                color: '#ffffff',
                fontSize: '0.65rem',
                fontWeight: 800,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--bg-card)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
              }}>
                {unreadCount}
              </span>
            )}
          </button>
          
          {/* Popover Card */}
          {notifOpen && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '48px',
              zIndex: 100,
              animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards'
            }}>
              <NotificationPanel 
                onClose={() => setNotifOpen(false)} 
                setActiveTab={setActiveTab}
              />
            </div>
          )}
        </div>

        {/* User Session HUD */}
        {user ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            borderLeft: '1px solid var(--border-color)',
            paddingLeft: '20px'
          }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{user.name}</div>
              <div style={{ 
                fontSize: '0.75rem', 
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                justifyContent: 'flex-end'
              }}>
                <Shield size={10} style={{ color: 'var(--primary)' }} />
                {user.role}
              </div>
            </div>
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="avatar" 
              style={{
                cursor: 'pointer',
                borderColor: activePrimary
              }}
              onClick={() => setActiveTab('profile')}
            />
            <button
              onClick={() => dispatch(logout())}
              className="btn-icon"
              style={{
                marginLeft: '4px',
                borderColor: 'transparent'
              }}
              title="Logout session"
            >
              <LogOut size={16} style={{ color: 'var(--danger)' }} />
            </button>
          </div>
        ) : (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            borderLeft: '1px solid var(--border-color)',
            paddingLeft: '20px'
          }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Logged Out</span>
          </div>
        )}
      </div>
    </header>
  );
}
