import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import './Navbar.css';

export function Navbar() {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Car Build Tracker</Link>
      </div>
      <div className="navbar-links">
        <Link to="/archive">Feed</Link>
        {isLoggedIn ? (
          <>
            <Link to="/garage">Garage</Link>
            <Link to="/builds">My Builds</Link>
            <Link to="/costs">Costs</Link>
            <button onClick={handleLogout} className="secondary">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
