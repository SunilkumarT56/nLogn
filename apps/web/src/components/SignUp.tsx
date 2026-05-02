import React, { useState } from 'react';
import { Toast } from './ui/Toast';
import { AnimatePresence } from 'framer-motion';

const SignUp: React.FC = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName.trim() && lastName.trim() && email.trim()) {
      setStep(2);
    }
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3000/api/auth/sign-up/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          name: `${firstName} ${lastName}`.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Sign up failed. Please try again.');
      }

      if (data.token && data.user) {
        console.log('Login Success:', data);
        window.history.pushState({}, '', '/dashboard');
        window.dispatchEvent(new PopStateEvent('popstate'));
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(msg);
      setToast({ message: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        backgroundColor: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: 'var(--font-body)',
      }}>
        {/* Top Right Button */}
        <button 
          onClick={() => {
            window.history.pushState({}, '', '/login');
            window.dispatchEvent(new PopStateEvent('popstate'));
          }}
          style={{
            position: 'absolute',
            top: '5.5rem',
            right: '2.5rem',
            padding: '0.6rem 1.2rem',
            borderRadius: '6px',
            border: '1px solid var(--border)',
            backgroundColor: 'transparent',
            color: 'var(--text)',
            fontSize: '0.9rem',
            fontWeight: 500,
            cursor: 'pointer',
            zIndex: 100,
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--surface)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          Log in
        </button>

        {/* Left Side: Form */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 2rem',
          borderRight: '1px solid var(--border)',
          position: 'relative',
          zIndex: 20
        }}>
          <div style={{ maxWidth: '440px', width: '100%' }}>
            {step === 1 ? (
              <>
                <h1 style={{ 
                  fontSize: 'clamp(2rem, 4vw, 2.8rem)', 
                  fontWeight: 700, 
                  marginBottom: '0.75rem',
                  letterSpacing: '-0.02em',
                  textAlign: 'left'
                }}>
                  Start your free trial
                </h1>
                <p style={{ 
                  color: 'var(--text-muted)', 
                  marginBottom: '2.5rem',
                  fontSize: '1.05rem',
                  textAlign: 'left'
                }}>
                  No credit card required. Sign up with your work email.
                </p>
                
                <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={handleStep1Submit}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <input 
                      type="text" 
                      placeholder="First name" 
                      style={inputStyle} 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                    <input 
                      type="text" 
                      placeholder="Last name" 
                      style={inputStyle} 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                  <input 
                    type="email" 
                    placeholder="Work email address" 
                    style={inputStyle} 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  
                  <button 
                    type="submit" 
                    style={{
                      ...primaryButtonStyle,
                      opacity: !(firstName.trim() && lastName.trim() && email.trim()) ? 0.5 : 1,
                      cursor: !(firstName.trim() && lastName.trim() && email.trim()) ? 'not-allowed' : 'pointer'
                    }}
                    disabled={!(firstName.trim() && lastName.trim() && email.trim())}
                  >
                    Continue
                  </button>
                </form>
                
                <div style={separatorStyle}>
                  <span style={separatorTextStyle}>Or sign up with...</span>
                  <div style={separatorLineStyle} />
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button style={socialButtonStyle} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--surface)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <GoogleIcon /> Google
                  </button>
                  <button style={socialButtonStyle} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--surface)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <MicrosoftIcon /> Microsoft
                  </button>
                </div>
              </>
            ) : (
              <>
                <h1 style={{ 
                  fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', 
                  fontWeight: 700, 
                  marginBottom: '1.5rem',
                  letterSpacing: '-0.02em',
                  textAlign: 'left'
                }}>
                  Create a password
                </h1>
                
                <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
                  <span style={{ color: 'var(--text)', fontSize: '1rem' }}>{email}</span>
                  <button 
                    onClick={() => setStep(1)}
                    style={{ 
                      marginLeft: '0.75rem', 
                      color: '#3b82f6', 
                      background: 'none', 
                      border: 'none', 
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      padding: 0
                    }}
                  >
                    Change
                  </button>
                </div>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={handleFinalSubmit}>
                  <div style={{ textAlign: 'left' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Password</label>
                    <div style={{ position: 'relative' }}>
                      <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                        <LockIcon />
                      </span>
                      <input 
                        type="password" 
                        placeholder="Your password" 
                        style={{ ...inputStyle, paddingLeft: '3rem' }} 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoFocus
                      />
                    </div>
                  </div>


                  <button 
                    type="submit" 
                    style={{
                      ...primaryButtonStyle,
                      opacity: loading ? 0.7 : 1,
                      cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                    disabled={loading}
                  >
                    {loading ? 'Signing up...' : 'Sign up'}
                  </button>

                  <a href="#" style={{ 
                    fontSize: '0.9rem', 
                    color: '#3b82f6', 
                    textAlign: 'left',
                    textDecoration: 'none'
                  }}>Forgot your password?</a>
                </form>

                <p style={{ 
                  fontSize: '0.9rem', 
                  color: 'var(--text-muted)', 
                  marginTop: '2rem',
                  textAlign: 'left'
                }}>
                  Don't have an account? <br/>
                  Contact your administrator or <a href="#" onClick={() => setStep(1)} style={{ color: '#3b82f6', textDecoration: 'none' }}>sign up for a free trial</a>
                </p>
              </>
            )}
            
            <p style={{ 
              fontSize: '0.85rem', 
              color: 'var(--text-muted)', 
              marginTop: '2.5rem', 
              lineHeight: '1.6',
              textAlign: 'center'
            }}>
              By signing up, you agree to our <a href="#" style={{ color: 'var(--text)', textDecoration: 'underline' }}>master subscription agreement</a> and <a href="#" style={{ color: 'var(--text)', textDecoration: 'underline' }}>privacy policy</a>.
            </p>
            
            <div style={{
              marginTop: '3.5rem',
              padding: '1.2rem',
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              textAlign: 'center',
              fontSize: '0.95rem'
            }}>
              Looking to practice your skills? <a href="#" style={{ color: 'var(--text)', fontWeight: 600, borderBottom: '1px solid var(--text)' }}>Join our community</a>
            </div>
          </div>
        </div>

        {/* Right Side: Empty */}
        <div style={{ backgroundColor: 'var(--bg)' }}></div>
      </div>
      <AnimatePresence>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}
      </AnimatePresence>
    </>
  );
};

const primaryButtonStyle: React.CSSProperties = {
  backgroundColor: 'var(--text)',
  color: 'var(--bg)',
  padding: '0.9rem',
  borderRadius: '6px',
  fontWeight: 600,
  marginTop: '0.5rem',
  cursor: 'pointer',
  border: 'none',
  fontSize: '1rem',
  transition: 'opacity 0.2s'
};

const separatorStyle: React.CSSProperties = { 
  textAlign: 'center', 
  margin: '2rem 0', 
  color: 'var(--text-muted)', 
  fontSize: '0.9rem',
  position: 'relative'
};

const separatorTextStyle: React.CSSProperties = { 
  position: 'relative', 
  zIndex: 1, 
  backgroundColor: 'var(--bg)', 
  padding: '0 1rem' 
};

const separatorLineStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: 0,
  right: 0,
  height: '1px',
  backgroundColor: 'var(--border)',
  zIndex: 0
};

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const inputStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: 'rgba(255,255,255,0.02)',
  border: '1px solid var(--border)',
  padding: '1rem 1.25rem',
  borderRadius: '6px',
  color: 'var(--text)',
  fontSize: '1rem',
  outline: 'none',
  transition: 'border-color 0.2s',
  boxSizing: 'border-box'
};

const socialButtonStyle: React.CSSProperties = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.75rem',
  padding: '0.8rem',
  borderRadius: '6px',
  border: '1px solid var(--border)',
  backgroundColor: 'transparent',
  color: 'var(--text)',
  cursor: 'pointer',
  fontSize: '1rem',
  fontWeight: 500,
  transition: 'background-color 0.2s'
};

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const MicrosoftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 23 23">
    <path fill="#f25022" d="M0 0h11v11H0z"/>
    <path fill="#7fba00" d="M12 0h11v11H12z"/>
    <path fill="#00a1f1" d="M0 12h11v11H0z"/>
    <path fill="#ffb900" d="M12 12h11v11H12z"/>
  </svg>
);

export default SignUp;
