import React from 'react';

const CodeEditor: React.FC = () => {
  return (
    <div style={{
      backgroundColor: '#1E1E1E',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid var(--border)',
      fontFamily: '"Fira Code", "JetBrains Mono", "Courier New", Courier, monospace',
      fontSize: '1.05rem',
      lineHeight: '1.6',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      width: '100%',
    }}>
      {/* Editor Header */}
      <div style={{
        backgroundColor: '#252526',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid #333',
        gap: '8px'
      }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
        <span style={{ marginLeft: '12px', color: '#969696', fontSize: '0.8rem' }}>2196B.cpp</span>
      </div>
      
      {/* Editor Body */}
      <div style={{ padding: '20px', overflowX: 'auto', color: '#D4D4D4' }}>
        <pre style={{ margin: 0 }}>
<span style={{ color: '#C586C0' }}>#include</span> <span style={{ color: '#CE9178' }}>&lt;iostream&gt;</span>{'\n'}
<span style={{ color: '#C586C0' }}>#include</span> <span style={{ color: '#CE9178' }}>&lt;vector&gt;</span>{'\n'}
<span style={{ color: '#C586C0' }}>using namespace</span> <span style={{ color: '#4EC9B0' }}>std</span>;{'\n'}
{'\n'}
<span style={{ color: '#C586C0' }}>#define</span> <span style={{ color: '#9CDCFE' }}>ll</span> <span style={{ color: '#569CD6' }}>long long</span>{'\n'}
{'\n'}
<span style={{ color: '#4EC9B0' }}>ll</span> <span style={{ color: '#DCDCAA' }}>solve</span>(vector&lt;<span style={{ color: '#4EC9B0' }}>ll</span>&gt; &amp;arr, <span style={{ color: '#4EC9B0' }}>ll</span> n) {'{'}
    <span style={{ color: '#4EC9B0' }}>ll</span> count <span style={{ color: '#D4D4D4' }}>=</span> <span style={{ color: '#B5CEA8' }}>0</span>;
    <span style={{ color: '#C586C0' }}>for</span>(<span style={{ color: '#4EC9B0' }}>ll</span> i <span style={{ color: '#D4D4D4' }}>=</span> <span style={{ color: '#B5CEA8' }}>0</span> ; i <span style={{ color: '#D4D4D4' }}>&lt;</span> n ; i<span style={{ color: '#D4D4D4' }}>++</span>) {'{'}
        <span style={{ color: '#C586C0' }}>for</span>(<span style={{ color: '#569CD6' }}>int</span> j <span style={{ color: '#D4D4D4' }}>=</span> <span style={{ color: '#B5CEA8' }}>0</span> ; j <span style={{ color: '#D4D4D4' }}>&lt;</span> n ; j<span style={{ color: '#D4D4D4' }}>++</span>) {'{'}
            <span style={{ color: '#C586C0' }}>if</span>(i <span style={{ color: '#D4D4D4' }}>==</span> j) <span style={{ color: '#C586C0' }}>continue</span>;
            <span style={{ color: '#C586C0' }}>if</span>((arr[i] <span style={{ color: '#D4D4D4' }}>*</span> arr[j]) <span style={{ color: '#D4D4D4' }}>==</span> (j <span style={{ color: '#D4D4D4' }}>-</span> i)) count<span style={{ color: '#D4D4D4' }}>++</span>;
        {'}'}
    {'}'}
    <span style={{ color: '#C586C0' }}>return</span> count;
{'}'}
        </pre>
      </div>
    </div>
  );
};

export default CodeEditor;
