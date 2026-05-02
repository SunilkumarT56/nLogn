import React from 'react';

const Navbar: React.FC = () => {
  return (
    <>
      {/* Navbar */}
      <nav style={{
        width: '100%',
        backgroundColor: 'var(--bg, #fff)',
        borderBottom: '1px solid var(--border, #f0f0f0)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0.5rem 3rem',
          minHeight: '64px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}>

          {/* Left: Logo + Nav links together */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            {/* Logo */}
            <a href="/" style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              color: 'var(--text, #0a0a0a)',
              textDecoration: 'none',
              letterSpacing: '-0.04em',
              whiteSpace: 'nowrap'
            }}>
              nlogn
            </a>

            {/* Nav links */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
              fontSize: '0.9rem',
              fontWeight: 500
            }}>
              {['Problems', 'Contests', 'Leaderboard', 'Editorial'].map(link => (
                <a
                  key={link}
                  href="#"
                  style={{
                    color: 'var(--text-muted, #444)',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.15s'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text, #0a0a0a)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted, #444)')}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Auth actions */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            flexShrink: 0
          }}>
            {/* Log In — plain text */}
            <a href="/login" style={{
              fontSize: '0.9rem',
              fontWeight: 500,
              color: 'var(--text-muted, #444)',
              textDecoration: 'none',
              padding: '0.4rem 0.6rem'
            }}>
              Log In
            </a>

            {/* Request Demo — no border */}
            <a href="/demo" style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              color: 'var(--text, #0a0a0a)',
              textDecoration: 'none',
              padding: '0.5rem 1.1rem',
              whiteSpace: 'nowrap',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderRadius: '6px',
              transition: 'opacity 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.65')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Request Demo
            </a>

            {/* Create account — solid fill, HackerRank style */}
            <a href="/register" style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              color: 'var(--bg, #fff)',
              textDecoration: 'none',
              padding: '0.5rem 1.25rem',
              borderRadius: '6px',
              backgroundColor: 'var(--text, #0a0a0a)',
              whiteSpace: 'nowrap',
              transition: 'opacity 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Create free account
            </a>
          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;