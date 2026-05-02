import React from 'react';

const AnnouncementBar: React.FC = () => {
  return (
    <div style={{
      width: '100%',
      backgroundColor: 'var(--bg)',
      borderBottom: '1px solid var(--border)',
      padding: '0.75rem 0',
      textAlign: 'center',
      fontSize: '0.85rem',
      fontWeight: 500,
      color: 'var(--text)'
    }}>
      🚀 Our April release is live! <a href="#" style={{ color: 'var(--text)', textDecoration: 'underline', marginLeft: '0.5rem', opacity: 0.8 }}>See what's new →</a>
    </div>
  );
};

export default AnnouncementBar;
