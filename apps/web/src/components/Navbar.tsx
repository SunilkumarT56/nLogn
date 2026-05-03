import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const products = [
    { title: 'Screen', desc: 'Save time and accelerate your hiring' },
    { title: 'Interview', desc: 'Conduct stellar technical interviews' },
    { title: 'Engage', desc: 'Promote your tech brand' },
    { title: 'SkillUp', desc: 'Mobilize your tech talent' },
    { title: 'Chakra', desc: 'Pre-screen with AI interviews' },
  ];

  const features = [
    { title: 'Certified Assessments', desc: 'Launch standardized, role-based tests in minutes' },
    { title: 'Plagiarism Detection', desc: 'Ensure fairness with AI-powered plagiarism detection' },
    { title: 'Real-World Questions', desc: 'Assess technical hires with real-world coding questions' },
    { title: 'Integrations', desc: 'Seamlessly connect with your favorite tools' },
    { title: 'AI Add-on', desc: 'Redefine hiring with integrity, depth and speed.' },
  ];




  const dsaPreparationItems = [
    { title: 'Data Structures', desc: 'Arrays, Trees, Graphs, and more' },
    { title: 'Algorithms', desc: 'Sorting, Searching, Dynamic Programming' },
    { title: 'Interview Prep', desc: 'Curated problems for tech interviews', href: '/interview-prep' },
  ];

  const navLinks = ['Products', 'Prepare', 'Pricing', 'Human Data'];

  return (
    <>
      <nav 
        style={{
          width: '100%',
          backgroundColor: 'var(--bg, #fff)',
          borderBottom: '1px solid var(--border, #f0f0f0)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0.5rem 3rem',
          minHeight: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}>
          {/* Left: Logo + Nav links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
            <a href="/" style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              color: 'var(--text, #0a0a0a)',
              textDecoration: 'none',
              letterSpacing: '-0.04em'
            }}>
              nlogn
            </a>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              {navLinks.map(link => (
                <div 
                  key={link} 
                  style={{ position: 'relative', height: '64px', display: 'flex', alignItems: 'center' }}
                  onMouseEnter={() => setActiveMenu(link)}
                >
                  <a
                    href="#"
                    style={{
                      color: activeMenu === link ? 'var(--text)' : 'var(--text-muted)',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      transition: 'color 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    {link}
                    {(link === 'Products' || link === 'Solutions' || link === 'Resources') && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: activeMenu === link ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                        <path d="M6 9l6 6 6-6"/>
                      </svg>
                    )}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Auth actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a href="/login" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-muted)', textDecoration: 'none', padding: '0.4rem 0.6rem' }}>
              Log In
            </a>
            <a href="/demo" style={secondaryButtonStyle} onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')} onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
              Request Demo
            </a>
            <a href="/register" style={primaryButtonStyle} onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')} onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
              Create free account
            </a>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {(activeMenu === 'Products' || activeMenu === 'Prepare') && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'absolute',
                top: '64px',
                left: activeMenu === 'Products' ? '18rem' : '26rem',
                width: '640px',
                backgroundColor: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
                padding: '1.25rem 1.75rem',
                zIndex: 90
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {activeMenu === 'Products' && (
                  <>
                    {/* Products Column */}
                    <div>
                      <h3 style={columnHeadingStyle}>Products</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {products.map(item => (
                          <div key={item.title} style={menuItemStyle} onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--surface)')} onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
                            <div style={menuItemTitleStyle}>{item.title}</div>
                            <div style={menuItemDescStyle}>{item.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Features Column */}
                    <div>
                      <h3 style={columnHeadingStyle}>Features</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {features.map(item => (
                          <div key={item.title} style={menuItemStyle} onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--surface)')} onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
                            <div style={menuItemTitleStyle}>{item.title}</div>
                            <div style={menuItemDescStyle}>{item.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}



                {activeMenu === 'Prepare' && (
                  <>
                    {/* DSA Preparation Column (Left Side) */}
                    <div>
                      <h3 style={columnHeadingStyle}>DSA Preparation</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {dsaPreparationItems.map(item => (
                          <div 
                            key={item.title} 
                            style={menuItemStyle} 
                            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--surface)')} 
                            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                            onClick={() => {
                              if (item.href) {
                                window.history.pushState({}, '', item.href);
                                window.dispatchEvent(new PopStateEvent('popstate'));
                                setActiveMenu(null);
                              }
                            }}
                          >
                            <div style={menuItemTitleStyle}>{item.title}</div>
                            <div style={menuItemDescStyle}>{item.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Empty Column (Right Side) */}
                    <div></div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

const primaryButtonStyle: React.CSSProperties = {
  fontSize: '0.875rem',
  fontWeight: 700,
  color: 'var(--bg)',
  textDecoration: 'none',
  padding: '0.5rem 1.25rem',
  borderRadius: '6px',
  backgroundColor: 'var(--text)',
  whiteSpace: 'nowrap',
  transition: 'opacity 0.15s'
};

const secondaryButtonStyle: React.CSSProperties = {
  fontSize: '0.875rem',
  fontWeight: 600,
  color: 'var(--text)',
  textDecoration: 'none',
  padding: '0.5rem 1.1rem',
  whiteSpace: 'nowrap',
  border: '1px solid var(--border)',
  borderRadius: '6px',
  transition: 'opacity 0.15s'
};

const columnHeadingStyle: React.CSSProperties = {
  fontSize: '0.7rem',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'var(--text-muted)',
  marginBottom: '0.75rem',
  fontWeight: 500
};

const menuItemStyle: React.CSSProperties = {
  padding: '0.5rem 0.75rem',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'background-color 0.2s',
  margin: '0 -0.75rem'
};

const menuItemTitleStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  fontWeight: 500,
  color: 'var(--text)',
  marginBottom: '0.15rem'
};

const menuItemDescStyle: React.CSSProperties = {
  fontSize: '0.7rem',
  color: 'var(--text-muted)',
  lineHeight: 1.4,
  fontWeight: 400
};

export default Navbar;