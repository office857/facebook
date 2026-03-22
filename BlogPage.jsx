import { useAuth } from '../../context/AuthContext';
import { useCMS } from '../../context/CMSContext';
import { analyzeSEO } from '../../utils/seoAnalyzer';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const { pages, posts } = useCMS();

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-title">לוח בקרה</h1>
        <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>שלום, {currentUser?.name} 👋</span>
      </div>
      <div className="dash-grid">
        {[
          { label: 'צפיות השבוע', value: '24,892', change: '+12.5%' },
          { label: 'לידים החודש', value: '1,847', change: '+8.3%' },
          { label: 'דפים פעילים', value: pages.filter((p) => p.status === 'published').length, change: '' },
          { label: 'פוסטים', value: posts.length, change: `${posts.filter((p) => p.status === 'draft').length} טיוטות` },
        ].map((d, i) => (
          <div className="dash-card" key={i}>
            <div className="dash-card-label">{d.label}</div>
            <div className="dash-card-value">{d.value}</div>
            {d.change && <div className="dash-card-change">{d.change}</div>}
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div className="panel-box">
          <div className="panel-header">📝 פוסטים אחרונים</div>
          <div className="panel-body">
            {posts.slice(0, 3).map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 14 }}>{p.title}</span>
                <span className={`status-badge status-${p.status}`}>{p.status === 'published' ? 'פורסם' : 'טיוטה'}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-header">🔍 ציון SEO לדפים</div>
          <div className="panel-body">
            {pages.slice(0, 4).map((p) => {
              const s = analyzeSEO(p.seo);
              return (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 14 }}>{p.title}</span>
                  <span style={{ fontWeight: 700, color: s.score >= 70 ? 'var(--success)' : s.score >= 40 ? 'var(--warning)' : 'var(--error)' }}>{s.score}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
