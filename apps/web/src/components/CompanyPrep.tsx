import React from 'react';

const companies = [
  { name: 'Google', count: 312, freq: 'VERY HIGH', active: true, domain: 'google.com' },
  { name: 'Amazon', count: 289, freq: 'VERY HIGH', domain: 'amazon.com' },
  { name: 'Meta', count: 201, freq: 'HIGH', domain: 'meta.com' },
  { name: 'Microsoft', count: 247, freq: 'HIGH', domain: 'microsoft.com' },
  { name: 'Apple', count: 134, freq: 'MEDIUM', domain: 'apple.com' },
  { name: 'Netflix', count: 98, freq: 'MEDIUM', domain: 'netflix.com' },
  { name: 'Adobe', count: 112, freq: 'MEDIUM', domain: 'adobe.com' },
  { name: 'DE Shaw', count: 87, freq: 'HIGH', domain: 'deshaw.com' },
  { name: 'Stripe', count: 73, freq: 'MEDIUM', domain: 'stripe.com' },
  { name: 'Uber', count: 145, freq: 'HIGH', domain: 'uber.com' },
  { name: 'Atlassian', count: 66, freq: 'LOW', domain: 'atlassian.com' },
  { name: 'Airbnb', count: 91, freq: 'MEDIUM', domain: 'airbnb.com' },
];

const problems = [
  { id: '001', title: 'Two Sum', difficulty: 'EASY', freq: 5 },
  { id: '002', title: 'Longest Substring Without Repeating Characters', difficulty: 'MED', freq: 4 },
  { id: '003', title: 'Median of Two Sorted Arrays', difficulty: 'HARD', freq: 4 },
  { id: '004', title: 'Trapping Rain Water', difficulty: 'HARD', freq: 4 },
  { id: '005', title: 'Word Ladder', difficulty: 'HARD', freq: 4 },
  { id: '006', title: 'Meeting Rooms II', difficulty: 'MED', freq: 4 },
  { id: '007', title: 'Serialize and Deserialize Binary Tree', difficulty: 'HARD', freq: 4 },
  { id: '008', title: 'Valid Parentheses', difficulty: 'EASY', freq: 4 },
  { id: '009', title: 'Number of Islands', difficulty: 'MED', freq: 4 },
  { id: '010', title: 'LRU Cache', difficulty: 'MED', freq: 4 },
  { id: '011', title: 'Jump Game II', difficulty: 'MED', freq: 4 },
];

const topics = [
  'ARRAYS', 'GRAPHS', 'DP', 'TREES', 'SLIDING WINDOW', 'BACKTRACK',
  'GREEDY', 'HEAP', 'TRIE', 'UNION FIND', 'BIT MANIP'
];

const CompanyPrep: React.FC = () => {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--bg, #000)',
      color: 'var(--text, #fff)',
      padding: '4rem 2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      boxSizing: 'border-box'
    }}>
      
      {/* Header Section */}
      <div style={{ marginBottom: '3rem', position: 'relative' }}>
        <div style={{ 
          position: 'absolute', top: '-100px', left: '-20%', width: '140%', height: '300px',
          background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.03) 0%, transparent 60%)',
          pointerEvents: 'none', zIndex: 0
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--text-muted, #888)', marginBottom: '1rem', textTransform: 'uppercase', fontWeight: 600 }}>
            Company Prep
          </div>
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            fontWeight: 300, 
            letterSpacing: '-0.03em', 
            color: '#fff', 
            marginBottom: '1rem', 
            lineHeight: 1.1 
          }}>
            Practice by <span style={{ color: 'var(--text-muted, #666)' }}>Company</span>
          </h1>
          <div style={{ fontSize: '1.1rem', color: 'var(--text-muted, #888)', fontWeight: 400, letterSpacing: '0.05em', wordSpacing: '0.2rem', marginBottom: '4rem' }}>
            Curated problem sets &middot; Frequency ranked &middot; Real interview data
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '4rem', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
        <input 
          type="text" 
          placeholder="Search problems..." 
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#fff',
            padding: '0.75rem 1.25rem',
            borderRadius: '12px',
            width: '280px',
            outline: 'none',
            fontSize: '0.9rem',
            transition: 'border-color 0.2s',
            backdropFilter: 'blur(10px)'
          }}
          onFocus={e => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
          onBlur={e => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
        />
        {['All', 'FAANG', 'Startups', 'Finance', 'Product'].map((filter, i) => (
          <button key={filter} style={{
            backgroundColor: i === 0 ? '#fff' : 'rgba(255, 255, 255, 0.03)',
            border: `1px solid ${i === 0 ? '#fff' : 'rgba(255, 255, 255, 0.1)'}`,
            color: i === 0 ? '#000' : '#fff',
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: i === 0 ? 600 : 500,
            transition: 'all 0.2s ease',
            backdropFilter: 'blur(10px)'
          }}
          onMouseEnter={e => { if (i !== 0) { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'; } }}
          onMouseLeave={e => { if (i !== 0) { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; } }}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Companies Header */}
      <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: '#555', marginBottom: '1rem', textTransform: 'uppercase' }}>
        Companies
      </div>

      {/* Companies Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '4rem'
      }}>
        {companies.map(company => (
          <div key={company.name} style={{
            backgroundColor: company.active ? 'rgba(255, 255, 255, 0.03)' : 'transparent',
            border: `1px solid ${company.active ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)'}`,
            padding: '1.5rem',
            borderRadius: '16px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
            e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)';
            if (!company.active) e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.borderColor = company.active ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)';
            e.currentTarget.style.boxShadow = 'none';
            if (!company.active) e.currentTarget.style.backgroundColor = 'transparent';
          }}
          >
            {company.active && <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '40%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)' }} />}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <div style={{ 
                width: '28px', 
                height: '28px', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                borderRadius: '6px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '4px',
                overflow: 'hidden'
              }}>
                {company.name === 'DE Shaw' ? (
                  <div style={{ 
                    fontSize: '14px', 
                    fontWeight: 800, 
                    color: '#fff', 
                    fontFamily: 'serif',
                    textShadow: '0 0 10px rgba(255,255,255,0.3)'
                  }}>D</div>
                ) : (
                  <img 
                    src={`https://www.google.com/s2/favicons?sz=64&domain=${company.domain}`} 
                    alt={company.name} 
                    style={{ width: '20px', height: '20px', objectFit: 'contain' }} 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.innerHTML = `<div style="font-size: 12px; font-weight: 700; color: #fff;">${company.name[0]}</div>`;
                    }}
                  />
                )}
              </div>
              <div style={{ fontWeight: 600, color: company.active ? '#fff' : 'var(--text-muted, #888)' }}>{company.name}</div>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 300, color: company.active ? '#fff' : 'var(--text-muted, #666)' }}>{company.count}</div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', color: '#555', fontWeight: 600 }}>{company.freq}</div>
          </div>
        ))}
      </div>

      <div style={{ height: '1px', backgroundColor: '#222', margin: '3rem 0' }}></div>

      {/* Main Content Split */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '4rem' }}>
        
        {/* Left Side: Problem List */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.8rem', letterSpacing: '0.1em', color: '#666' }}>
              GOOGLE &middot; 312 PROBLEMS
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['ALL', 'EASY', 'MED', 'HARD'].map((tab, i) => (
                <button key={tab} style={{
                  backgroundColor: i === 0 ? 'rgba(255,255,255,0.1)' : 'transparent',
                  border: `1px solid ${i === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)'}`,
                  color: i === 0 ? '#fff' : '#888',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  fontWeight: 600,
                  transition: 'all 0.2s'
                }}>
                  {tab}
                </button>
              ))}
            </div>

            <div style={{ fontSize: '0.75rem', color: '#555' }}>
              Sorted by Frequency
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {problems.map(p => (
              <div key={p.id} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '1rem',
                borderRadius: '12px',
                border: '1px solid transparent',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = 'transparent';
              }}
              >
                <div style={{ width: '40px', color: 'var(--text-muted, #666)', fontSize: '0.85rem' }}>{p.id}</div>
                <div style={{ flex: 1, color: '#e0e0e0', fontWeight: 400, fontSize: '0.95rem' }}>{p.title}</div>
                
                <div style={{ 
                  fontSize: '0.65rem', 
                  fontWeight: 600,
                  padding: '0.25rem 0.6rem', 
                  borderRadius: '20px',
                  backgroundColor: p.difficulty === 'EASY' ? 'rgba(34, 197, 94, 0.1)' : p.difficulty === 'MED' ? 'rgba(234, 179, 8, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: p.difficulty === 'EASY' ? '#22c55e' : p.difficulty === 'MED' ? '#eab308' : '#ef4444',
                  marginRight: '1.5rem',
                  minWidth: '45px',
                  textAlign: 'center',
                  letterSpacing: '0.05em'
                }}>
                  {p.difficulty}
                </div>

                <div style={{ display: 'flex', gap: '3px' }}>
                  {[...Array(5)].map((_, i) => (
                    <div key={i} style={{
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      backgroundColor: i < p.freq ? '#fff' : 'rgba(255, 255, 255, 0.1)'
                    }} />
                  ))}
                </div>
              </div>
            ))}
            <div style={{ color: 'var(--text-muted, #666)', marginTop: '1rem', fontSize: '0.9rem', textAlign: 'center', padding: '1rem', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '12px' }}>... 301 more problems</div>
          </div>
        </div>

        {/* Right Side: Dashboard */}
        <div>
          {/* Progress */}
          <div style={{ marginBottom: '3rem', padding: '1.5rem', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--text-muted, #888)', marginBottom: '1rem', fontWeight: 600 }}>
              YOUR PROGRESS
            </div>
            <div style={{ fontSize: '3rem', fontWeight: 300, color: '#fff', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>
              28%
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted, #666)', marginBottom: '1.5rem' }}>
              88 / 312 solved
            </div>
            <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ width: '28%', height: '100%', background: 'linear-gradient(90deg, #666, #fff)', borderRadius: '2px' }} />
            </div>
          </div>

          {/* By Difficulty */}
          <div style={{ marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: '#555', marginBottom: '1rem' }}>
              BY DIFFICULTY
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'EASY', count: 98, color: '#22c55e', w: '60%' },
                { label: 'MED', count: 141, color: '#eab308', w: '80%' },
                { label: 'HARD', count: 73, color: '#ef4444', w: '30%' }
              ].map(d => (
                <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.75rem' }}>
                  <div style={{ width: '40px', color: d.color }}>{d.label}</div>
                  <div style={{ flex: 1, height: '2px', backgroundColor: '#222' }}>
                    <div style={{ width: d.w, height: '100%', backgroundColor: d.color }} />
                  </div>
                  <div style={{ color: '#666' }}>{d.count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Topics */}
          <div style={{ marginBottom: '3rem', padding: '1.5rem', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--text-muted, #888)', marginBottom: '1.5rem', fontWeight: 600 }}>
              TOPICS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {topics.map(t => (
                <div key={t} style={{
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.65rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted, #aaa)',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                  e.currentTarget.style.color = 'var(--text-muted, #aaa)';
                }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: '#555', marginBottom: '1rem' }}>
              QUICK STATS
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1, border: '1px solid #222', padding: '1rem' }}>
                <div style={{ fontSize: '0.65rem', color: '#555', marginBottom: '0.5rem' }}>STREAK</div>
                <div style={{ fontSize: '1.5rem', color: '#fff' }}>7d</div>
              </div>
              <div style={{ flex: 1, border: '1px solid #222', padding: '1rem' }}>
                <div style={{ fontSize: '0.65rem', color: '#555', marginBottom: '0.5rem' }}>RANK</div>
                <div style={{ fontSize: '1.5rem', color: '#fff' }}>#284</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CompanyPrep;
