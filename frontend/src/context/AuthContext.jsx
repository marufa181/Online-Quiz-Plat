import { createContext, useContext, useEffect, useState } from 'react';
import { login as loginRequest, register as registerRequest, fetchMe } from '../services/authService';

const AuthContext = createContext(null);

function readStoredSession() {
  const token = localStorage.getItem('quiz_platform_token');
  const user = localStorage.getItem('quiz_platform_user');

  return {
    token,
    user: user ? JSON.parse(user) : null
  };
}

export function AuthProvider({ children }) {
  const storedSession = readStoredSession();
  const [token, setToken] = useState(storedSession.token);
  const [user, setUser] = useState(storedSession.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function hydrateUser() {
      if (!token) {
        if (mounted) {
          setLoading(false);
        }
        return;
      }

      try {
        const response = await fetchMe(token);
        if (mounted) {
          setUser(response.user);
        }
      } catch (_error) {
        if (mounted) {
          logout();
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    hydrateUser();
    return () => {
      mounted = false;
    };
  }, []);

  function persistSession(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem('quiz_platform_token', nextToken);
    localStorage.setItem('quiz_platform_user', JSON.stringify(nextUser));
  }

  function logout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem('quiz_platform_token');
    localStorage.removeItem('quiz_platform_user');
  }

  async function login(credentials) {
    const response = await loginRequest(credentials);
    persistSession(response.token, response.user);
    return response;
  }

  async function register(credentials) {
    const response = await registerRequest(credentials);
    persistSession(response.token, response.user);
    return response;
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout, setUser, setToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
