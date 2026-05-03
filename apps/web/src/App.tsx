import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VisionSection from './components/VisionSection'
import Footer from './components/Footer'
import SignUp from './components/SignUp'
import Login from './components/Login'
import CompanyPrep from './components/CompanyPrep'

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setPath(window.location.pathname);
    };
    
    // Listen for custom navigation events or standard ones
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  return (
    <div style={{ 
      backgroundColor: 'var(--bg)',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      {/* Global Dim Wash - Only on landing page to prevent extra scroll space on short auth pages */}
      {!(path.startsWith('/register') || path.startsWith('/login') || path.startsWith('/dashboard') || path.startsWith('/interview-prep')) && (
        <div style={{
          position: 'absolute',
          top: '800px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100vw',
          height: '800px',
          background: 'radial-gradient(ellipse at top, rgba(255,255,255,0.03) 0%, transparent 80%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />
      )}

      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        {path === '/register' ? (
          <SignUp />
        ) : path === '/login' ? (
          <Login />
        ) : path === '/interview-prep' ? (
          <CompanyPrep />
        ) : path === '/dashboard' ? (
          <div style={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            backgroundColor: 'var(--bg)',
            color: 'var(--text)'
          }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 300, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              working
            </h1>
          </div>
        ) : (
          <>
            <Hero />
            <VisionSection />
          </>
        )}
      </main>
      {!(path.startsWith('/register') || path.startsWith('/login') || path.startsWith('/dashboard') || path.startsWith('/interview-prep')) && <Footer />}
    </div>
  )
}

export default App
