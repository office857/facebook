import { useParams, useNavigate } from 'react-router-dom';
import { useCMS } from '../../context/CMSContext';
import { Icons } from '../../components/Icons';
import SEOPanel from '../../components/SEOPanel';

export default function PageEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pages, updatePage, notify } = useCMS();
  const pg = pages.find((p) => p.id === Number(id));

  if (!pg) return <div style={{ padding: 40 }}>דף לא נמצא</div>;

  const update = (updates) => updatePage(pg.id, updates);

  return (
    <>
      <div className="admin-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button className="action-btn" onClick={() => navigate('/admin/pages')} style={{ fontSize: 20 }}>→</button>
          <h1 className="admin-title">עריכת דף: {pg.title}</h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-outline" style={{ fontSize: 13, padding: '8px 16px' }} onClick={() => {
            update({ status: pg.status === 'published' ? 'draft' : 'published' });
            notify(pg.status === 'published' ? 'הדף הועבר לטיוטה' : 'הדף פורסם!');
          }}>
            {pg.status === 'published' ? 'העבר לטיוטה' : 'פרסם'}
          </button>
          <button className="btn-primary" style={{ fontSize: 13, padding: '8px 16px' }} onClick={() => notify('הדף נשמר!')}>💾 שמירה</button>
        </div>
      </div>

      <div className="editor-container">
        <div>
          <div className="editor-main">
            <div className="panel-field">
              <label style={{ fontSize: 14, fontWeight: 700 }}>כותרת הדף (H1)</label>
              <input
                className="panel-input"
                style={{ fontSize: 24, fontWeight: 800, fontFamily: "'Frank Ruhl Libre', serif", padding: '16px' }}
                value={pg.title}
                onChange={(e) => update({ title: e.target.value })}
              />
            </div>
            <div className="panel-field">
              <label>סלאג (URL)</label>
              <input className="panel-input" style={{ direction: 'ltr', textAlign: 'left' }} value={pg.slug} onChange={(e) => update({ slug: e.target.value })} />
            </div>

            {/* Classic Editor */}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>עורך קלאסי (דמה לוורדפרס):</div>
              <div className="classic-toolbar">
                {['B', 'I', 'U', 'H1', 'H2', 'H3', '¶', '📝 רשימה', '🔗 קישור', '📷 תמונה', '📹 וידאו', '⬜ ציטוט', '📄 טבלה', '—', '↩'].map((btn, i) => (
                  <button key={i}>{btn}</button>
                ))}
              </div>
              <div
                className="classic-editor-body"
                contentEditable
                suppressContentEditableWarning
                style={{ minHeight: 350 }}
              >
                <h2>כותרת משנה (H2) — ערכו את התוכן כאן</h2>
                <p>זהו העורך הקלאסי. כתבו תוכן, הוסיפו כותרות H1, H2, H3, תמונות, טבלאות, רשימות וכל אלמנט שצריך.</p>
                <h3>כותרת משנה נוספת (H3)</h3>
                <p>התוכן תומך בעיצוב מלא: <strong>מודגש</strong>, <em>נטוי</em>, קישורים, ועוד. בדיוק כמו העורך הקלאסי של וורדפרס.</p>
              </div>
            </div>
          </div>

          {/* Per-page code injection */}
          <div className="panel-box" style={{ marginTop: 16 }}>
            <div className="panel-header">{Icons.code} הזרקת קוד לדף זה (Head)</div>
            <div className="panel-body">
              <textarea
                className="code-editor"
                value={pg.headCode}
                onChange={(e) => update({ headCode: e.target.value })}
                placeholder="<!-- הוסיפו קוד Schema, סקריפטים, מטא-תגים -->"
                style={{ minHeight: 150 }}
              />
            </div>
          </div>
        </div>

        <div className="editor-sidebar-panel">
          <div className="panel-box">
            <div className="panel-header">📋 פרסום</div>
            <div className="panel-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                <span>סטטוס:</span>
                <span className={`status-badge status-${pg.status}`}>{pg.status === 'published' ? 'פורסם' : 'טיוטה'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                <span>תבנית:</span><span>{pg.template}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span>עדכון אחרון:</span><span>{pg.lastEdit}</span>
              </div>
            </div>
          </div>
          <SEOPanel seo={pg.seo} onUpdate={(newSeo) => update({ seo: newSeo })} slug={pg.slug} />
        </div>
      </div>
    </>
  );
}
