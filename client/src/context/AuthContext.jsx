import { createContext, useEffect, useState } from 'react';
import { TOKEN } from '../services/api.js';
import * as auth from '../services/authService.js';
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN)));

  const logout = () => { localStorage.removeItem(TOKEN); setUser(null); };
  const signIn = async (action, form, message) => {
    const data = await auth[action](form);
    localStorage.setItem(TOKEN, data.token);
    setNotice(message);
    setUser({ name: data.name });
  };

  useEffect(() => {
    window.addEventListener('session-expired', logout);
    if (localStorage.getItem(TOKEN)) {
      auth.getProfile().then((u) => (u ? setUser(u) : logout())).catch(() => {}).finally(() => setLoading(false));
    }
    return () => window.removeEventListener('session-expired', logout);
  }, []);

  return <AuthContext value={{ user, loading, notice, signIn, logout, setUser }}>{children}</AuthContext>;
}
