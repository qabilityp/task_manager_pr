import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

const API_URL = "http://localhost:8000";


export default function LoginPage({ onAuthSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || "Неверный email или пароль");
      }

      if (onAuthSuccess) {
        await onAuthSuccess();
      }
      navigate("/");
    } catch (err) {
      setError(err.message || "Ошибка при входе");
    } finally {
      setIsSubmitting(false);
    }
  }; 


return (
    <form onSubmit={handleSubmit}>
      <h1>Вход</h1>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>

      <label>
        Пароль
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>

      {error && <p>{error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Входим..." : "Войти"}
      </button>

      <p>
        Нет аккаунта? <Link to="/register">Регистрация</Link>
      </p>
      
    </form>
  );
}