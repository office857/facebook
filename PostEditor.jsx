import { createContext, useContext, useState, useCallback } from 'react';
import { initialUsers } from '../data/users';
import { rolePermissions } from '../data/permissions';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(initialUsers);
  const [showLogin, setShowLogin] = useState(false);

  const perms = currentUser ? rolePermissions[currentUser.role] : rolePermissions.viewer;

  const login = useCallback((email) => {
    const user = users.find((u) => u.email === email);
    if (user) {
      setCurrentUser(user);
      setShowLogin(false);
      return { success: true, user };
    }
    return { success: false };
  }, [users]);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const updateUserRole = useCallback((userId, newRole) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)));
  }, []);

  const addUser = useCallback(() => {
    const newUser = {
      id: Date.now(),
      name: 'משתמש חדש',
      email: `new${Date.now()}@fbpro.co.il`,
      role: 'viewer',
      avatar: 'ח',
      lastLogin: '—',
    };
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        perms,
        showLogin,
        setShowLogin,
        login,
        logout,
        updateUserRole,
        addUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
