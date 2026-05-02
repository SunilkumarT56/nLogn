import React, { useEffect, useState } from 'react';

const TerminalWindow: React.FC = () => {
  const [linesVisible, setLinesVisible] = useState(0);

  const lines = [
    { text: '$ judge-cli benchmark --target 2196B.cpp --threads 8 --mem 256M', color: '#38bdf8' },
    { text: '[INFO] Compiling target with GCC 13.2.0 (O3 optimization)...', color: '#888888' },
    { text: '[SUCCESS] Compilation finished in 412ms.', color: '#4ade80' },
    { text: '[INFO] Running test suite against 1500 hidden test cases...', color: '#888888' },
    { text: '[====      ] 40% (600/1500) - TLE expected on tc #601', color: '#facc15' },
    { text: '[========  ] 80% (1200/1500) - Memory spikes detected', color: '#facc15' },
    { text: '[==========] 100% (1500/1500) - Completed', color: '#4ade80' },
    { text: ' ', color: 'transparent' },
    { text: 'Result: ACCEPTED', color: '#4ade80', bold: true },
    { text: 'Max Time: 12ms | Max Memory: 4.1MB | Overall Verdict: PASSED', color: '#f8fafc' },
    { text: '$ _', color: '#888888', blink: true }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLinesVisible(prev => {
        if (prev < lines.length) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 400); // Reveal a new line every 400ms for a typing effect
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      backgroundColor: '#0A0A0A',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid var(--border)',
      fontFamily: '"Fira Code", "JetBrains Mono", "Courier New", Courier, monospace',
      fontSize: '0.9rem',
      lineHeight: '1.6',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      width: '100%',
    }}>
      {/* Terminal Header */}
      <div style={{
        backgroundColor: '#121212',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid #222',
        gap: '8px'
      }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
        <span style={{ marginLeft: '12px', color: '#666', fontSize: '0.8rem', fontWeight: 500 }}>judge-cli — bash — 80x24</span>
      </div>
      
      {/* Terminal Body */}
      <div style={{ padding: '24px', minHeight: '300px', display: 'flex', flexDirection: 'column' }}>
        {lines.map((line, index) => (
          <div 
            key={index} 
            style={{ 
              opacity: index < linesVisible ? 1 : 0,
              color: line.color,
              fontWeight: line.bold ? 600 : 400,
              transition: 'opacity 0.2s',
              whiteSpace: 'pre-wrap',
              marginBottom: '4px'
            }}
          >
            {line.text}
          </div>
        ))}
        {linesVisible >= lines.length && (
          <style>
            {`
              @keyframes blink {
                0%, 100% { opacity: 1; }
                50% { opacity: 0; }
              }
            `}
          </style>
        )}
      </div>
    </div>
  );
};

export default TerminalWindow;
