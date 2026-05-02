import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VisionSection from './components/VisionSection'
import Footer from './components/Footer'
import SignUp from './components/SignUp'
import Login from './components/Login'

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
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg)' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        {path === '/register' ? (
          <SignUp />
        ) : path === '/login' ? (
          <Login />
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
      {path !== '/register' && path !== '/login' && path !== '/dashboard' && <Footer />}
    </div>
  )
}

export default App
