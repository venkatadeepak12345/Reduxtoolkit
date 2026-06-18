import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchDashboardStats, 
  refreshStats 
} from '../features/dashboard/dashboardSlice';
import { 
  selectDashboardStats, 
  selectRecentActivity, 
  selectDashboardStatus, 
  selectDashboardError 
} from '../features/dashboard/dashboardSelectors';
import { 
  DollarSign, 
  Users, 
  ShoppingBag, 
  Percent, 
  RefreshCw, 
  Activity, 
  AlertCircle 
} from 'lucide-react';
import StatCard from '../components/StatCard';

/**
 * Telemetry Dashboard Page.
 * Dispatches async thunks on mounting to retrieve system statistics.
 * Demonstrates proper usage of Redux useDispatch and memoized selectors.
 */
export default function Dashboard() {
  const dispatch = useDispatch();

  // Retrieve states from store using memoized selectors
  const stats = useSelector(selectDashboardStats);
  const activities = useSelector(selectRecentActivity);
  const status = useSelector(selectDashboardStatus);
  const error = useSelector(selectDashboardError);

  // Trigger telemetry fetch on initial mount
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchDashboardStats());
    }
  }, [status, dispatch]);

  const handleManualRefresh = () => {
    dispatch(refreshStats()); // Resets status to idle, triggering useEffect refetch
  };

  const isFetching = status === 'loading';

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title section with reload action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>System Telemetry Overview</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Real-time cluster and subscription metrics</p>
        </div>
        <button
          onClick={handleManualRefresh}
          className="btn btn-secondary"
          disabled={isFetching}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <RefreshCw size={16} className={isFetching ? 'animate-spin' : ''} style={{ animation: isFetching ? 'spin 1s linear infinite' : 'none' }} />
          {isFetching ? 'Refreshing...' : 'Refresh Telemetry'}
        </button>
      </div>

      {/* Global Error Banner */}
      {error && (
        <div style={{
          backgroundColor: 'var(--danger-light)',
          color: 'var(--danger)',
          padding: '16px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--danger)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertCircle size={20} style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Failed to Load Telemetry Metrics</div>
              <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>{error}</div>
            </div>
          </div>
          <button 
            onClick={handleManualRefresh} 
            className="btn btn-primary" 
            style={{ 
              backgroundColor: 'var(--danger)', 
              fontSize: '0.8rem', 
              padding: '6px 12px',
              color: '#ffffff'
            }}
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Metric Cards Matrix */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '24px'
      }}>
        <StatCard
          title="Total Net Revenue"
          value={stats.totalRevenue?.value}
          change={stats.totalRevenue?.change}
          trend={stats.totalRevenue?.trend}
          icon={DollarSign}
          loading={isFetching && !stats.totalRevenue}
          error={!!error && !stats.totalRevenue}
        />
        <StatCard
          title="Active Session Users"
          value={stats.activeUsers?.value}
          change={stats.activeUsers?.change}
          trend={stats.activeUsers?.trend}
          icon={Users}
          loading={isFetching && !stats.activeUsers}
          error={!!error && !stats.activeUsers}
        />
        <StatCard
          title="New Checkout Orders"
          value={stats.newOrders?.value}
          change={stats.newOrders?.change}
          trend={stats.newOrders?.trend}
          icon={ShoppingBag}
          loading={isFetching && !stats.newOrders}
          error={!!error && !stats.newOrders}
        />
        <StatCard
          title="Goal Conversion Rate"
          value={stats.conversionRate?.value}
          change={stats.conversionRate?.change}
          trend={stats.conversionRate?.trend}
          icon={Percent}
          loading={isFetching && !stats.conversionRate}
          error={!!error && !stats.conversionRate}
        />
      </div>

      {/* Activities Split View */}
      <div className="dashboard-content-split" style={{ padding: 0 }}>
        {/* Left Side: Recent Activity log list */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
            <Activity size={18} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Telemetry Event Log</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {isFetching && activities.length === 0 ? (
              // Loading placeholders
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexGrow: 1 }}>
                    <div className="skeleton" style={{ width: '30%', height: '14px' }} />
                    <div className="skeleton" style={{ width: '60%', height: '12px' }} />
                  </div>
                  <div className="skeleton" style={{ width: '60px', height: '12px' }} />
                </div>
              ))
            ) : activities.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '24px 0' }}>
                No telemetry event logs recorded yet.
              </div>
            ) : (
              activities.map((act) => (
                <div 
                  key={act.id} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-main)',
                    transition: 'transform 0.15s',
                    cursor: 'default'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{act.user}</div>
                    <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>{act.action}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{act.time}</span>
                    <span className={`badge badge-${act.type === 'info' ? 'info' : act.type === 'success' ? 'success' : act.type === 'danger' ? 'danger' : 'warning'}`} style={{ fontSize: '0.65rem' }}>
                      {act.type}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: RTK concept reference sheet */}
        <div className="card" style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '16px',
          background: 'linear-gradient(to bottom, var(--bg-card), var(--primary-light))' 
        }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
            Redux Toolkit Core Concepts
          </h3>
          <ul style={{ 
            listStyle: 'none', 
            padding: 0, 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '14px',
            fontSize: '0.85rem'
          }}>
            <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <strong style={{ color: 'var(--primary)' }}>1. configureStore()</strong>
              <span style={{ color: 'var(--text-muted)' }}>Sets up combined reducers, preconfigures Redux DevTools, and embeds default middleware.</span>
            </li>
            <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <strong style={{ color: 'var(--primary)' }}>2. createSlice()</strong>
              <span style={{ color: 'var(--text-muted)' }}>Accepts name, initialState, and reducer functions. Uses Immer to write mutation-style updates safely.</span>
            </li>
            <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <strong style={{ color: 'var(--primary)' }}>3. createAsyncThunk()</strong>
              <span style={{ color: 'var(--text-muted)' }}>Generates promise-lifecycle actions (pending, fulfilled, rejected) automatically for async queries.</span>
            </li>
            <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <strong style={{ color: 'var(--primary)' }}>4. useSelector()</strong>
              <span style={{ color: 'var(--text-muted)' }}>Enables components to extract specific state branches, subscribing to changes to trigger re-renders.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
