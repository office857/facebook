import { useState } from 'react';
import { useCMS } from '../../context/CMSContext';

export default function CodeInjection() {
  const { pages, globalCode, setGlobalCode, updatePage, notify } = useCMS();
  const [codeTab, setCodeTab] = useState('global');

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-title">הזרקת קוד (Head/Schema)</h1>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14 }}>
        הוסיפו קוד לאזור ה-{'<head>'} של האתר: Google Tag Manager, Facebook Pixel, Schema.org, ועוד. הקוד יוטמע בכל הדפים.
      </p>
      <div className="code-tabs">
        <button className={`code-tab ${codeTab === 'global' ? 'active' : ''}`} onClick={() => setCodeTab('global')}>🌍 גלובלי (כל הדפים)</button>
        {pages.map((p) => (
          <button key={p.id} className={`code-tab ${codeTab === `page-${p.id}` ? 'active' : ''}`} onClick={() => setCodeTab(`page-${p.id}`)}>
            {p.title}
          </button>
        ))}
      </div>
      {codeTab === 'global' ? (
        <textarea className="code-editor" value={globalCode} onChange={(e) => setGlobalCode(e.target.value)} style={{ borderRadius: '0 0 var(--radius) var(--radius)' }} />
      ) : (
        (() => {
          const pid = parseInt(codeTab.replace('page-', ''));
          const pg = pages.find((p) => p.id === pid);
          if (!pg) return null;
          return <textarea className="code-editor" value={pg.headCode} onChange={(e) => updatePage(pid, { headCode: e.target.value })} style={{ borderRadius: '0 0 var(--radius) var(--radius)' }} />;
        })()
      )}
      <button className="btn-primary" style={{ marginTop: 16, fontSize: 14, padding: '10px 24px' }} onClick={() => notify('הקוד נשמר!')}>💾 שמור קוד</button>
    </>
  );
}
