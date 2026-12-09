import { Routes, Route, Link } from 'react-router-dom';
import { useTheme } from './context/ThemeContext.jsx';
import { TasksPage } from './pages/TaskPage.jsx';
import { TaskDetailsPage } from './pages/TaskDetailPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import { useEffect, useState } from "react";
import RegisterPage from './pages/RegisterPage.jsx';


const API_URL = 'http://localhost:8000';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [user, setUser] = useState(null)

  const checkAuth = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/me`, {
        credentials: 'include',
      });
      setUser(res.ok ? await res.json() : null);
    } catch {
      setUser(null)
    }
  };

  useEffect(() => {
    checkAuth()
  }, []);

  const handleLogout = async () => {
    await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
    });
    setUser(null);
  };


  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
        color: isDark ? '#ffffff' : '#111111',
        padding: '20px',
      }}
    >
      <header
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '20px',
        }}
      >
        <nav style={{ display: 'flex', gap: '12px' }}>
                <Link to="/">Задачи</Link>{" "}
                {user ? (
                  <>
                    <span>{user.email}</span>{" "}
                    <button onClick={handleLogout}>Выйти</button>
                  </>
                ) : (
                  <Link to="/login">Вход</Link>
                )}
                </nav>

        <button type="button" onClick={toggleTheme}>
          {isDark ? 'Светлая тема' : 'Тёмная тема'}
        </button>
      </header>

    <Routes>
      <Route path="/" element={<TasksPage />} />
      <Route path="/tasks/:id" element={<TaskDetailsPage />} />
      <Route path="/register" element={<RegisterPage onAuthSuccess={checkAuth} />} />
      <Route path="/login" element={<LoginPage onAuthSuccess={checkAuth} />} />
    </Routes>
    </div>
  );
}

export default App;