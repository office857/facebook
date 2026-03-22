import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Icons } from '../../components/Icons';

const sections = [
  { id: '/admin', label: 'לוח בקרה', icon: Icons.dashboard },
  { type: 'section', label: 'תוכן' },
  { id: '/admin/pages', label: 'דפים', icon: Icons.page },
  { id: '/admin/posts', label: 'פוסטים', icon: Icons.blog },
  { type: 'section', label: 'כלים' },
  { id: '/admin/seo', label: 'מנהל SEO (יוסט)', icon: Icons.seo },
  { id: '/admin/code', label: 'הזרקת קוד (Head)', icon: Icons.code },
  { type: 'section', label: 'מערכת' },
  { id: '/admin/access', label: 'הרשאות וגישה', icon: Icons.lock },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        {sections.map((s, i) =>
          s.type === 'section' ? (
            <div key={i} className="sidebar-section">{s.label}</div>
          ) : (
            <button
              key={s.id}
              className={`sidebar-item ${location.pathname === s.id ? 'active' : ''}`}
              onClick={() => navigate(s.id)}
            >
              {s.icon} {s.label}
            </button>
          )
        )}
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
