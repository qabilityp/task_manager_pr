import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header>
      <Link to="/">Задачи</Link>
      {user ? (
        <span>
          {user.email} <button onClick={logout}>Выйти</button>
        </span>
      ) : (
        <Link to="/login">Войти</Link>
      )}
    </header>
  );
}