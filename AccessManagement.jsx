import { createContext, useContext, useState, useCallback } from 'react';
import { initialPages } from '../data/pages';
import { initialPosts } from '../data/posts';
import { defaultGlobalHeadCode } from '../data/globalCode';

const CMSContext = createContext(null);

export function CMSProvider({ children }) {
  const [pages, setPages] = useState(initialPages);
  const [posts, setPosts] = useState(initialPosts);
  const [globalCode, setGlobalCode] = useState(defaultGlobalHeadCode);
  const [notification, setNotification] = useState(null);

  const notify = useCallback((msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  }, []);

  // Pages CRUD
  const addPage = useCallback(() => {
    const newPage = {
      id: Date.now(),
      title: 'דף חדש',
      slug: '/new-page-' + Date.now(),
      status: 'draft',
      template: 'custom',
      seo: { title: '', desc: '', keyword: '', ogImage: '' },
      content: [],
      headCode: '',
      lastEdit: new Date().toISOString().split('T')[0],
    };
    setPages((prev) => [...prev, newPage]);
    return newPage;
  }, []);

  const updatePage = useCallback((id, updates) => {
    setPages((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }, []);

  const deletePage = useCallback((id) => {
    setPages((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // Posts CRUD
  const addPost = useCallback((authorName) => {
    const newPost = {
      id: Date.now(),
      title: 'פוסט חדש',
      slug: 'new-post-' + Date.now(),
      status: 'draft',
      category: 'כללי',
      author: authorName || 'אנונימי',
      date: new Date().toISOString().split('T')[0],
      excerpt: '',
      content: '',
      seo: { title: '', desc: '', keyword: '' },
      headCode: '',
    };
    setPosts((prev) => [...prev, newPost]);
    return newPost;
  }, []);

  const updatePost = useCallback((id, updates) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }, []);

  const deletePost = useCallback((id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <CMSContext.Provider
      value={{
        pages,
        posts,
        globalCode,
        notification,
        setGlobalCode,
        notify,
        addPage,
        updatePage,
        deletePage,
        addPost,
        updatePost,
        deletePost,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const ctx = useContext(CMSContext);
  if (!ctx) throw new Error('useCMS must be used within CMSProvider');
  return ctx;
}
