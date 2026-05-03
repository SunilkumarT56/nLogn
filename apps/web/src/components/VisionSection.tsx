import React from 'react';
import visionImage from '../assets/image.png';
import interviewImage from '../assets/image copy.png';
import practiceImage from '../assets/Screenshot 2026-05-03 at 7.42.28 PM.png';

const VisionSection: React.FC = () => {
  return (
    <section style={{
      padding: '3rem 0',
      backgroundColor: 'transparent',
      display: 'flex',
      justifyContent: 'center',
      position: 'relative',
      zIndex: 10,
    }}>
      <div className="container" style={{
        maxWidth: '1300px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'center',
          textAlign: 'left'
        }}>
          <div style={{ flex: 1 }}>
            <img 
              src={visionImage} 
              alt="AI and Developers building together" 
              style={{ 
                width: '100%', 
                height: 'auto', 
                borderRadius: '8px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }} 
            />
          </div>

          <div style={{ flex: 1, paddingLeft: '5rem' }}>
            <h2 style={{
              fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              marginBottom: '1.5rem',
              lineHeight: 1.2
            }}>
              Software is no longer written alone.
            </h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              fontWeight: 400,
              marginBottom: '2rem'
            }}>
              Developers now collaborate with AI to move faster, think deeper, and build better systems. This changes how you learn, how you work, and how you grow in this field.
              <br /><br />
              We’re adapting to this reality — and helping you do the same.
            </p>
            <a href="#" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: 500,
              color: 'var(--text)',
              textDecoration: 'none',
              borderBottom: '1px solid var(--text-muted)',
              paddingBottom: '2px',
              transition: 'opacity 0.2s'
            }}
            onMouseOver={(e) => {
              (e.currentTarget as any).style.opacity = '0.7';
              ((e.currentTarget as any).querySelector('span') as any).style.transform = 'translateX(4px)';
            }}
            onMouseOut={(e) => {
              (e.currentTarget as any).style.opacity = '1';
              ((e.currentTarget as any).querySelector('span') as any).style.transform = 'translateX(0)';
            }}
            >
              Learn more <span style={{ transition: 'transform 0.2s ease' }}>&rarr;</span>
            </a>
          </div>
        </div>

        {/* Second Row: Text on Left, Image on Right */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'center',
          textAlign: 'left',
          marginTop: '10rem'
        }}>
          <div style={{ flex: 1, paddingRight: '5rem' }}>
            <h2 style={{
              fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              marginBottom: '1.5rem',
              lineHeight: 1.2
            }}>
              Coding interviews are no longer about syntax alone.
            </h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              fontWeight: 400,
              marginBottom: '2rem'
            }}>
              Developers are expected to think in patterns, optimize under pressure, and solve with precision. This changes how you prepare, how you practice, and how you measure your progress.
              <br /><br />
              We’re building a system that trains you for exactly that.
            </p>
            <a href="#" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: 500,
              color: 'var(--text)',
              textDecoration: 'none',
              borderBottom: '1px solid var(--text-muted)',
              paddingBottom: '2px',
              transition: 'opacity 0.2s'
            }}
            onMouseOver={(e) => {
              (e.currentTarget as any).style.opacity = '0.7';
              ((e.currentTarget as any).querySelector('span') as any).style.transform = 'translateX(4px)';
            }}
            onMouseOut={(e) => {
              (e.currentTarget as any).style.opacity = '1';
              ((e.currentTarget as any).querySelector('span') as any).style.transform = 'translateX(0)';
            }}
            >
              Learn more <span style={{ transition: 'transform 0.2s ease' }}>&rarr;</span>
            </a>
          </div>

          <div style={{ flex: 1 }}>
            <img 
              src={interviewImage} 
              alt="Coding Interviews with AI" 
              style={{ 
                width: '100%', 
                height: 'auto', 
                borderRadius: '8px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }} 
            />
          </div>
        </div>

        {/* Fourth Row: Image on Left, Text on Right (Requested) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'center',
          textAlign: 'left',
          marginTop: '10rem'
        }}>
          <div style={{ flex: 1 }}>
            <img 
              src={practiceImage} 
              alt="Practice Problems from Multiple Sources" 
              style={{ 
                width: '100%', 
                height: 'auto', 
                borderRadius: '8px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }} 
            />
          </div>

          <div style={{ flex: 1, paddingLeft: '5rem' }}>
            <h2 style={{
              fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              marginBottom: '1.5rem',
              lineHeight: 1.2
            }}>
              Practice is no longer limited to one platform.
            </h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              fontWeight: 400,
              marginBottom: '2rem'
            }}>
              Developers now solve problems from across multiple sources — building stronger intuition, exploring diverse patterns, and mastering DSA at scale. This changes how you prepare, how you improve, and how you stand out.
              <br /><br />
              We’ve brought everything together — so you can focus on getting better.
            </p>
            <a href="#" style={learnMoreButtonStyle}
               onMouseOver={handleMouseOver}
               onMouseOut={handleMouseOut}
            >
              Learn more <span style={{ transition: 'transform 0.2s ease' }}>&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const learnMoreButtonStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '1rem',
  fontWeight: 500,
  color: 'var(--text)',
  textDecoration: 'none',
  borderBottom: '1px solid var(--text-muted)',
  paddingBottom: '2px',
  transition: 'opacity 0.2s'
};

const handleMouseOver = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.currentTarget.style.opacity = '0.7';
  (e.currentTarget.querySelector('span') as HTMLSpanElement).style.transform = 'translateX(4px)';
};

const handleMouseOut = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.currentTarget.style.opacity = '1';
  (e.currentTarget.querySelector('span') as HTMLSpanElement).style.transform = 'translateX(0)';
};

export default VisionSection;
