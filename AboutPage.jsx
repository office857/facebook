import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCMS } from '../../context/CMSContext';
import { analyzeSEO } from '../../utils/seoAnalyzer';
import { Icons } from '../../components/Icons';

export function PagesAdmin() {
  const { perms } = useAuth();
  const { pages, addPage, deletePage, notify } = useCMS();
  const navigate = useNavigate();

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-title">ניהול דפים</h1>
        <button className="btn-primary" style={{ fontSize: 14, padding: '10px 20px' }} onClick={() => {
          const p = addPage();
          navigate(`/admin/pages/${p.id}/edit`);
          notify('דף חדש נוצר');
        }}>{Icons.plus} דף חדש</button>
      </div>
      <table className="cms-table">
        <thead><tr><th>כותרת</th><th>סלאג</th><th>סטטוס</th><th>SEO</th><th>עדכון אחרון</th><th>פעולות</th></tr></thead>
        <tbody>
          {pages.map((p) => {
            const s = analyzeSEO(p.seo);
            return (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.title}</td>
                <td style={{ direction: 'ltr', textAlign: 'left', color: 'var(--text-muted)', fontSize: 13 }}>{p.slug}</td>
                <td><span className={`status-badge status-${p.status}`}>{p.status === 'published' ? 'פורסם' : 'טיוטה'}</span></td>
                <td><span style={{ fontWeight: 700, color: s.score >= 70 ? 'var(--success)' : s.score >= 40 ? 'var(--warning)' : 'var(--error)' }}>{s.score}%</span></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{p.lastEdit}</td>
                <td style={{ display: 'flex', gap: 4 }}>
                  <button className="action-btn" title="עריכה" onClick={() => navigate(`/admin/pages/${p.id}/edit`)}>{Icons.edit}</button>
                  <button className="action-btn" title="בונה דפים" onClick={() => navigate(`/admin/pages/${p.id}/builder`)}>{Icons.grid}</button>
                  {perms.delete && <button className="action-btn" title="מחיקה" onClick={() => { deletePage(p.id); notify('הדף נמחק'); }}>{Icons.trash}</button>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export function PostsAdmin() {
  const { currentUser, perms } = useAuth();
  const { posts, addPost, deletePost, notify } = useCMS();
  const navigate = useNavigate();

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-title">ניהול פוסטים</h1>
        <button className="btn-primary" style={{ fontSize: 14, padding: '10px 20px' }} onClick={() => {
          const p = addPost(currentUser?.name);
          navigate(`/admin/posts/${p.id}/edit`);
          notify('פוסט חדש נוצר');
        }}>{Icons.plus} פוסט חדש</button>
      </div>
      <table className="cms-table">
        <thead><tr><th>כותרת</th><th>קטגוריה</th><th>מחבר</th><th>סטטוס</th><th>תאריך</th><th>פעולות</th></tr></thead>
        <tbody>
          {posts.map((p) => (
            <tr key={p.id}>
              <td style={{ fontWeight: 600 }}>{p.title}</td>
              <td style={{ fontSize: 13 }}>{p.category}</td>
              <td style={{ fontSize: 13 }}>{p.author}</td>
              <td><span className={`status-badge status-${p.status}`}>{p.status === 'published' ? 'פורסם' : 'טיוטה'}</span></td>
              <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{p.date}</td>
              <td style={{ display: 'flex', gap: 4 }}>
                <button className="action-btn" onClick={() => navigate(`/admin/posts/${p.id}/edit`)}>{Icons.edit}</button>
                {perms.delete && <button className="action-btn" onClick={() => { deletePost(p.id); notify('הפוסט נמחק'); }}>{Icons.trash}</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
