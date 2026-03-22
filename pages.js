import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import { Notification, LoginModal } from './components/Notification';

// Public pages
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import CasesPage from './pages/CasesPage';
import ContactPage from './pages/ContactPage';

// Admin
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import { PagesAdmin, PostsAdmin } from './admin/ContentAdmin';
import PageEditor from './admin/PageEditor';
import PostEditor from './admin/PostEditor';
import PageBuilder from './admin/PageBuilder';
import CodeInjection from './admin/CodeInjection';
import SEOManager from './admin/SEOManager';
import AccessManagement from './admin/AccessManagement';

function ProtectedRoute({ children }) {
  const { currentUser, setShowLogin } = useAuth();
  if (!currentUser) {
    setShowLogin(true);
    return <Navigate to="/" replace />;
  }
  return children;
}

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Notification />
      <LoginModal />
      <Header />

      <main style={{ flex: 1 }}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="pages" element={<PagesAdmin />} />
            <Route path="pages/:id/edit" element={<PageEditor />} />
            <Route path="pages/:id/builder" element={<PageBuilder />} />
            <Route path="posts" element={<PostsAdmin />} />
            <Route path="posts/:id/edit" element={<PostEditor />} />
            <Route path="seo" element={<SEOManager />} />
            <Route path="code" element={<CodeInjection />} />
            <Route path="access" element={<AccessManagement />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAdmin && <Footer />}
    </div>
  );
}
