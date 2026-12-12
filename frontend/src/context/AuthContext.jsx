import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '@/services/authService';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    authService.me().then((data) => setUser(data.user)).catch(() => {}).finally(() => setReady(true));
    const expire = () => setUser(null);
    window.addEventListener('campusflow:unauthorized', expire);
    return () => window.removeEventListener('campusflow:unauthorized', expire);
  }, []);

  const apply = (data) => {
    setUser(data.user);
    return data.user;
  };

  const value = {
    user,
    ready,
    login: (data) => authService.login(data).then(apply),
    register: (data) => authService.register(data).then(apply),
    updateProfile: (data) => authService.updateProfile(data).then(apply),
    logout: () => authService.logout().catch(() => {}).finally(() => setUser(null)),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
