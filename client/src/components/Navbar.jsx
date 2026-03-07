import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../utils/api';

function Navbar({ isAuthenticated, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      onLogout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed');
    }
  };

  return (
    <header>
      <nav className="navbar">
        <Link to="/" className="logo">MyBlog</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          {isAuthenticated ? (
            <>
              <Link to="/admin">Admin</Link>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
