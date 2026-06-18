import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSidebar } from '../features/theme/themeSlice';
import { 
  LayoutDashboard, 
  User, 
  Bell, 
  ChevronLeft, 
  ChevronRight, 
  Cpu,
  Layers
} from 'lucide-react';

/**
 * Sidebar Navigation Component.
 * Responsive collapsible sidebar styling driven by Redux theme slice state.
 */
export default function Sidebar({ activeTab, setActiveTab }) {
  const dispatch = useDispatch();
  const sidebarCollapsed = useSelector((state) => state.theme.sidebarCollapsed);
  const primaryColor = useSelector((state) => state.theme.primaryColor);

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', name: 'Profile Account', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell }
  ];

  return (
    <aside 
      className="glass"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        width: sidebarCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid var(--border-color)',
        zIndex: 50,
        transition: 'width var(--transition-speed) var(--transition-smooth)',
        overflow: 'hidden'
      }}
    >
      {/* Brand Header */}
      <div style={{
        height: 'var(--header-height)',
        display: 'flex',
        alignItems: 'center',
        padding: sidebarCollapsed ? '0 20px' : '0 24px',
        borderBottom: '1px solid var(--border-color)',
        gap: '12px',
        transition: 'padding var(--transition-speed)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '38px',
          height: '38px',
          borderRadius: 'var(--radius-md)',
          background: `linear-gradient(135deg, ${primaryColor}, #8b5cf6)`,
          color: '#ffffff',
          boxShadow: 'var(--shadow-glow)',
          flexShrink: 0
        }}>
          <Cpu size={20} className="animate-spin-slow" />
        </div>
        {!sidebarCollapsed && (
          <span className="animate-fade-in" style={{
            fontWeight: 800,
            fontSize: '1.15rem',
            letterSpacing: '-0.02em',
            background: `linear-gradient(135deg, var(--text-main), ${primaryColor})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            RTK.Core
          </span>
        )}
      </div>

      {/* Navigation List */}
      <nav style={{
        flexGrow: 1,
        padding: '24px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '12px 14px',
                width: '100%',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s var(--transition-smooth)',
                fontWeight: isActive ? 600 : 500
              }}
              className="sidebar-link"
            >
              <IconComponent 
                size={20} 
                style={{ 
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  flexShrink: 0,
                  transition: 'transform 0.2s'
                }} 
              />
              {!sidebarCollapsed && (
                <span className="animate-fade-in" style={{ 
                  fontSize: '0.925rem',
                  whiteSpace: 'nowrap'
                }}>
                  {item.name}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse Toggle Footer */}
      <div style={{
        padding: '16px',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        justifyContent: sidebarCollapsed ? 'center' : 'flex-end'
      }}>
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="btn-icon"
          title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          style={{
            cursor: 'pointer'
          }}
        >
          {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  );
}
