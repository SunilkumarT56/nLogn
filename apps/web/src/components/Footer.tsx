import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer style={{
      position: 'relative',
      width: '100%',
      paddingTop: '3rem',
      paddingBottom: '1.5rem',
      overflow: 'hidden',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      backgroundColor: 'var(--bg)'
    }}>
      <div style={{
        maxWidth: '1300px',
        margin: '0 auto',
        padding: '0 2rem',
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '4rem'
      }}>
        
        {/* Left Side: Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '300px' }}>
          <a href="/" style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            color: 'var(--text)',
            textDecoration: 'none',
            letterSpacing: '-0.04em'
          }}>
            nLogn
          </a>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
            © copyright nLogn 2024. All rights reserved.
          </p>
        </div>

        {/* Right Side: Link Columns */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '4rem'
        }}>
          {/* Pages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: 'var(--text)', fontSize: '1rem', fontWeight: 600, margin: 0 }}>Pages</h4>
            <a href="#" style={linkStyle}>Problems</a>
            <a href="#" style={linkStyle}>Contests</a>
            <a href="#" style={linkStyle}>Leaderboard</a>
            <a href="#" style={linkStyle}>Editorial</a>
            <a href="#" style={linkStyle}>Pricing</a>
          </div>

          {/* Socials */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: 'var(--text)', fontSize: '1rem', fontWeight: 600, margin: 0 }}>Socials</h4>
            <a href="#" style={linkStyle}>Twitter</a>
            <a href="#" style={linkStyle}>LinkedIn</a>
            <a href="#" style={linkStyle}>GitHub</a>
            <a href="#" style={linkStyle}>Discord</a>
          </div>

          {/* Legal */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: 'var(--text)', fontSize: '1rem', fontWeight: 600, margin: 0 }}>Legal</h4>
            <a href="#" style={linkStyle}>Privacy Policy</a>
            <a href="#" style={linkStyle}>Terms of Service</a>
            <a href="#" style={linkStyle}>Cookie Policy</a>
          </div>

          {/* Register */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: 'var(--text)', fontSize: '1rem', fontWeight: 600, margin: 0 }}>Register</h4>
            <a href="/register" style={linkStyle}>Sign Up</a>
            <a href="/login" style={linkStyle}>Login</a>
            <a href="#" style={linkStyle}>Forgot Password</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

const linkStyle: React.CSSProperties = {
  color: 'var(--text-muted)',
  textDecoration: 'none',
  fontSize: '0.9rem',
  transition: 'color 0.2s ease',
};

export default Footer;
