import React, { Suspense, lazy, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Globe = lazy(() => import('./Globe'));
import { CardDemo } from './CardDemo';

const words = ["millisecond", "second", "move", "decision"];

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typewriter logic
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 40 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting]);

  // Cursor blink logic
  useEffect(() => {
    const timeout = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout);
  }, [blink]);

  return (
    <section style={{
      padding: '6rem 0 8rem',
      textAlign: 'center',
      position: 'relative',
      minHeight: '1100px',
    }}>
      {/* Globe Background in Left Corner */}
      <div style={{
        position: 'absolute',
        bottom: '450px',
        left: '-200px',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.5,
      }}>
        <Suspense fallback={null}>
          <Globe size={1300} />
        </Suspense>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <h1 style={{
          fontSize: 'clamp(3rem, 8vw, 5.2rem)',
          maxWidth: '1000px',
          margin: '0 auto',
          fontWeight: 400,
          letterSpacing: '-0.02em',
          color: 'var(--text)'
        }}>
          <span style={{ display: 'block' }}>
            Where every{' '}
            <span style={{ color: 'var(--text-muted)' }}>
              {words[index].substring(0, subIndex)}
              <span style={{ opacity: blink ? 1 : 0, fontWeight: 300 }}>|</span>
            </span>
          </span>
          <span style={{ display: 'block' }}>is a verdict.</span>
        </h1>

        <p style={{
          fontSize: '1.1rem',
          fontWeight: 500,
          color: 'var(--text-muted)',
          maxWidth: '650px',
          margin: '24px auto 0',
          lineHeight: 1.5
        }}>
          Practice problems that push you. Compete in contests that rank you. Know exactly where you stand.
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1.2rem',
          marginTop: '40px'
        }}>
          <button className="btn btn-primary" style={{ padding: '0.7rem 1.8rem', fontSize: '0.875rem' }}>
            Start a free trial
          </button>
          <button className="btn btn-secondary" style={{ padding: '0.7rem 1.8rem', fontSize: '0.875rem' }}>
            For developers
          </button>
        </div>

        {/* Centered Quote Before Dim */}
        <div style={{
          position: 'absolute',
          top: '550px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          textAlign: 'center',
          zIndex: 10
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: 300,
            color: '#d4d4d4',
            letterSpacing: '-0.02em'
          }}>
            The next generation of developers won’t work without AI.
          </h3>
        </div>

        {/* Dim color wash / spotlight below the hero text */}
        <div style={{
          position: 'absolute',
          top: '700px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100vw',
          height: '1000px',
          background: 'radial-gradient(ellipse at top, rgba(255,255,255,0.03) 0%, transparent 60%)',
          pointerEvents: 'none',
          zIndex: -1
        }} />

        {/* Vision Section */}
        <div style={{
          maxWidth: '1300px',
          margin: '22rem auto 0',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'flex-start',
          textAlign: 'left'
        }}>
          {/* Left: Text Content */}
          <div style={{ maxWidth: '600px' }}>
            <h2 style={{
              fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              marginBottom: '1.5rem',
              lineHeight: 1.2
            }}>
              The future belongs to developers who work with AI.
            </h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              fontWeight: 400
            }}>
              We're entering a phase where humans and intelligent systems build side by side. This shifts what it means to be skilled, how teams operate, and how companies evaluate talent. Everything is evolving — fast.
            </p>

            <a href="#" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginTop: '2rem',
              fontSize: '1rem',
              fontWeight: 500,
              color: 'var(--text)',
              textDecoration: 'none',
              transition: 'opacity 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Learn more <span style={{ transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>&rarr;</span>
            </a>
          </div>

          {/* Right: Card */}
          <div style={{ marginTop: '-4rem' }}>
            <CardDemo />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
