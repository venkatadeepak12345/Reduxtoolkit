import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  markAsRead, 
  markAllAsRead, 
  dismissNotification 
} from '../features/notifications/notificationsSlice';
import { 
  selectNotifications 
} from '../features/notifications/notificationsSelectors';
import { Check, Trash2, BellOff, X } from 'lucide-react';

/**
 * Dropdown Notifications Popover Card.
 * Dispatches sync Redux actions for read status modifications.
 */
export default function NotificationPanel({ onClose, setActiveTab }) {
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);

  const handleNotificationClick = (id) => {
    dispatch(markAsRead(id));
  };

  const handleDismiss = (e, id) => {
    e.stopPropagation(); // Avoid triggering click to read
    dispatch(dismissNotification(id));
  };

  const handleMarkAllRead = () => {
    dispatch(markAllAsRead());
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'success': return 'var(--success)';
      case 'danger': return 'var(--danger)';
      case 'warning': return 'var(--warning)';
      default: return 'var(--primary)';
    }
  };

  return (
    <div 
      className="glass" 
      style={{
        width: '360px',
        maxHeight: '440px',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-card)'
      }}
    >
      {/* Panel Header */}
      <div style={{
        padding: '16px',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Notifications</span>
          {notifications.filter(n => !n.read).length > 0 && (
            <span style={{
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: 'var(--radius-full)'
            }}>
              {notifications.filter(n => !n.read).length} new
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {notifications.some(n => !n.read) && (
            <button 
              onClick={handleMarkAllRead}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary)',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                padding: '4px'
              }}
            >
              Mark all read
            </button>
          )}
          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              padding: '4px'
            }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div style={{
        flexGrow: 1,
        overflowY: 'auto',
        maxHeight: '320px'
      }}>
        {notifications.length === 0 ? (
          <div style={{
            padding: '40px 20px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            color: 'var(--text-muted)'
          }}>
            <BellOff size={32} style={{ opacity: 0.5 }} />
            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>All caught up!</div>
            <div style={{ fontSize: '0.75rem' }}>No new notifications to display.</div>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => handleNotificationClick(notif.id)}
              style={{
                padding: '14px 16px',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                gap: '12px',
                cursor: 'pointer',
                backgroundColor: notif.read ? 'transparent' : 'var(--primary-light)',
                transition: 'background-color 0.2s',
                position: 'relative'
              }}
              className="notif-item"
            >
              {/* Type Indicator Dot */}
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: getAlertColor(notif.type),
                marginTop: '6px',
                flexShrink: 0
              }} />

              {/* Message Details */}
              <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: notif.read ? 600 : 700,
                  color: 'var(--text-main)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span>{notif.title}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400 }}>{notif.timestamp}</span>
                </div>
                <div style={{ 
                  fontSize: '0.8rem', 
                  color: 'var(--text-muted)',
                  lineHeight: '1.3'
                }}>
                  {notif.message}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} onClick={e => e.stopPropagation()}>
                <button
                  onClick={(e) => handleDismiss(e, notif.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '4px',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex'
                  }}
                  className="dismiss-btn"
                  title="Delete Alert"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Panel Footer */}
      <div style={{
        padding: '12px',
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
        backgroundColor: 'var(--bg-main)'
      }}>
        <button
          onClick={() => {
            setActiveTab('notifications');
            onClose();
          }}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--primary)',
            fontSize: '0.85rem',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          View all notifications
        </button>
      </div>
    </div>
  );
}
