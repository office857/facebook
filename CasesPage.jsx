import { useCMS } from '../../context/CMSContext';
import { analyzeSEO } from '../../utils/seoAnalyzer';

export default function SEOManager() {
  const { pages, notify } = useCMS();

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-title">מנהל SEO כללי</h1>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div className="panel-box">
          <div className="panel-header">🔍 הגדרות SEO גלובליות</div>
          <div className="panel-body">
            <div className="panel-field"><label>כותרת אתר (Brand Title)</label><input className="panel-input" defaultValue="פייסבוק מרקטינג פרו" /></div>
            <div className="panel-field"><label>מפריד כותרת</label><input className="panel-input" defaultValue=" | " /></div>
            <div className="panel-field"><label>תיאור אתר כללי</label><textarea className="panel-input" defaultValue="סוכנות הפרסום המובילה בישראל לפייסבוק ואינסטגרם" /></div>
            <div className="panel-field"><label>Canonical URL בסיס</label><input className="panel-input" defaultValue="https://fbpro.co.il" style={{ direction: 'ltr' }} /></div>
            <div className="panel-field"><label>שפת אתר (hreflang)</label><input className="panel-input" defaultValue="he" /></div>
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-header">📱 Open Graph & Social</div>
          <div className="panel-body">
            <div className="panel-field"><label>OG Type</label><input className="panel-input" defaultValue="website" /></div>
            <div className="panel-field"><label>OG Image ברירת מחדל</label><input className="panel-input" placeholder="URL לתמונה..." /></div>
            <div className="panel-field"><label>Twitter Card Type</label><input className="panel-input" defaultValue="summary_large_image" /></div>
            <div className="panel-field"><label>Facebook App ID</label><input className="panel-input" placeholder="App ID..." /></div>
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-header">🗺️ Sitemap & Robots</div>
          <div className="panel-body">
            <div className="panel-field">
              <label>robots.txt</label>
              <textarea className="panel-input" style={{ fontFamily: 'monospace', direction: 'ltr', textAlign: 'left' }} defaultValue={`User-agent: *\nAllow: /\nSitemap: https://fbpro.co.il/sitemap.xml\nDisallow: /admin/`} />
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Sitemap אוטומטי:</div>
              {pages.filter((p) => p.status === 'published').map((p) => (
                <div key={p.id} style={{ fontSize: 12, color: 'var(--text-muted)', padding: '4px 0', direction: 'ltr', textAlign: 'left' }}>
                  https://fbpro.co.il{p.slug}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-header">📊 ציוני SEO לדפים</div>
          <div className="panel-body">
            {pages.map((p) => {
              const s = analyzeSEO(p.seo);
              return (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{p.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.seo.keyword || 'אין מילת מפתח'}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 60, height: 6, borderRadius: 3, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
                      <div style={{ width: `${s.score}%`, height: '100%', background: s.score >= 70 ? 'var(--success)' : s.score >= 40 ? 'var(--warning)' : 'var(--error)', borderRadius: 3 }} />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 13, color: s.score >= 70 ? 'var(--success)' : s.score >= 40 ? 'var(--warning)' : 'var(--error)' }}>{s.score}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <button className="btn-primary" style={{ marginTop: 24, fontSize: 14, padding: '10px 24px' }} onClick={() => notify('הגדרות SEO נשמרו!')}>💾 שמור הגדרות SEO</button>
    </>
  );
}
