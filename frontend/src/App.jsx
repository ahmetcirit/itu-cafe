import { useState } from 'react';
import LoginPage from './components/LoginPage.jsx';
import CafePage from './components/CafePage.jsx';

const STORAGE_KEY = 'itu-cafe-user';

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export default function App() {
  const [user, setUser] = useState(loadUser);

  const handleLogin = (loggedInUser) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return user
    ? <CafePage user={user} onLogout={handleLogout} />
    : <LoginPage onLogin={handleLogin} />;
}
