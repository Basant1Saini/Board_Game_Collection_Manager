import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 flex justify-between items-center">
      <Link to="/" className="font-bold text-lg">🎲 Game Manager</Link>
      {user && (
        <div className="flex gap-4 items-center">
          <span className="text-sm">Hi, {user.name}</span>
          <Link to="/games/new" className="bg-white text-indigo-600 px-3 py-1 rounded text-sm font-medium">
            + Add Game
          </Link>
          <button onClick={handleLogout} className="text-sm underline">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
