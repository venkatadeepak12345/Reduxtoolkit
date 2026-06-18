import React from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';

/**
 * Metric Stat Card Component.
 * Supports skeleton load masks and trend indicators (positive/negative).
 */
export default function StatCard({ title, value, change, trend, icon: Icon, loading, error }) {
  const isUp = trend === 'up';

  if (loading) {
    return (
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="skeleton" style={{ width: '100px', height: '16px' }} />
          <div className="skeleton" style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-md)' }} />
        </div>
        <div className="skeleton" style={{ width: '140px', height: '32px' }} />
        <div className="skeleton" style={{ width: '80px', height: '14px' }} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="card" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        gap: '8px', 
        borderStyle: 'dashed', 
        borderColor: 'var(--danger)',
        height: '140px',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 600 }}>Error Loading Data</div>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Tap refresh to retry</span>
      </div>
    );
  }

  return (
    <div className="card" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Visual Accent Layer */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '4px',
        height: '100%',
        backgroundColor: isUp ? 'var(--success)' : 'var(--danger)'
      }} />

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'var(--text-muted)'
      }}>
        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{title}</span>
        {Icon && (
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-main)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)',
            border: '1px solid var(--border-color)'
          }}>
            <Icon size={18} />
          </div>
        )}
      </div>

      <div style={{
        fontSize: '1.85rem',
        fontWeight: 800,
        color: 'var(--text-main)',
        letterSpacing: '-0.02em',
        margin: '2px 0'
      }}>
        {value}
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '0.825rem'
      }}>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2px',
          fontWeight: 700,
          color: isUp ? 'var(--success)' : 'var(--danger)',
          backgroundColor: isUp ? 'var(--success-light)' : 'var(--danger-light)',
          padding: '2px 6px',
          borderRadius: 'var(--radius-sm)'
        }}>
          {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {change}
        </span>
        <span style={{ color: 'var(--text-muted)' }}>since last month</span>
      </div>
    </div>
  );
}
