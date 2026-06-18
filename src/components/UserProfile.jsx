import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  updateProfileAsync,
  logout
} from '../features/user/userSlice';
import {
  selectUserProfile,
  selectUserStatus,
  selectUserError
} from '../features/user/userSelectors';
import { Save, LogOut, User, Mail, ShieldAlert, BadgeInfo } from 'lucide-react';

/**
 * User Profile Settings Component.
 * Integrates async user updating and loading state handlers.
 */
export default function UserProfile() {
  const dispatch = useDispatch();
  const profile = useSelector(selectUserProfile);
  const status = useSelector(selectUserStatus);
  const error = useSelector(selectUserError);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    avatar: ''
  });

  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Sync initial state values
  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        email: profile.email || '',
        role: profile.role || '',
        avatar: profile.avatar || ''
      });
    }
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateProfileAsync(formData))
      .unwrap()
      .then(() => {
        setToast({ show: true, message: 'Profile updated successfully!', type: 'success' });
        setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
      })
      .catch((err) => {
        setToast({ show: true, message: err || 'Failed to update profile.', type: 'danger' });
        setTimeout(() => setToast(prev => ({ ...prev, show: false })), 4000);
      });
  };

  if (!profile) {
    return (
      <div className="card animate-fade-in" style={{ textAlign: 'center', padding: '40px' }}>
        <h2 style={{ marginBottom: '16px' }}>No Active Profile Session</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Please reload the app to log back in.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="btn btn-primary"
        >
          Reload Session
        </button>
      </div>
    );
  }

  const isSaving = status === 'loading';

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Toast Alert Banner */}
      {toast.show && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          padding: '12px 20px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: toast.type === 'success' ? 'var(--success)' : 'var(--danger)',
          color: '#ffffff',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 1000,
          animation: 'slideInRight 0.3s var(--transition-bounce) forwards'
        }}>
          <BadgeInfo size={16} />
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{toast.message}</span>
        </div>
      )}

      {/* Profile HUD card */}
      <div className="card" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        background: 'linear-gradient(135deg, var(--bg-card), var(--primary-light))'
      }}>
        <img 
          src={formData.avatar || profile.avatar} 
          alt="Avatar Preview" 
          style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '4px solid var(--bg-card)',
            boxShadow: 'var(--shadow-md)'
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h2>{profile.name}</h2>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{profile.email}</span>
          <div style={{ marginTop: '8px' }}>
            <span className="badge badge-info">{profile.role}</span>
          </div>
        </div>
      </div>

      {/* Configuration Card Form */}
      <div className="card">
        <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          Profile Settings
        </h3>

        {error && (
          <div style={{
            backgroundColor: 'var(--danger-light)',
            color: 'var(--danger)',
            padding: '12px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.85rem'
          }}>
            <ShieldAlert size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {/* Input Name */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name} 
                  onChange={handleChange}
                  className="form-input" 
                  required
                  disabled={isSaving}
                />
              </div>
            </div>

            {/* Input Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email} 
                onChange={handleChange}
                className="form-input" 
                required
                disabled={isSaving}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {/* Input Role */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Role</label>
              <input 
                type="text" 
                name="role"
                value={formData.role} 
                onChange={handleChange}
                className="form-input"
                disabled={isSaving}
              />
            </div>

            {/* Input Avatar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Avatar URL</label>
              <input 
                type="text" 
                name="avatar"
                value={formData.avatar} 
                onChange={handleChange}
                className="form-input"
                disabled={isSaving}
              />
            </div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '10px',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '20px'
          }}>
            <button 
              type="button" 
              onClick={() => dispatch(logout())}
              className="btn btn-secondary"
              style={{ color: 'var(--danger)', borderColor: 'var(--border-color)' }}
            >
              <LogOut size={16} />
              Logout Session
            </button>

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSaving}
            >
              <Save size={16} />
              {isSaving ? 'Saving Updates...' : 'Save Configuration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
