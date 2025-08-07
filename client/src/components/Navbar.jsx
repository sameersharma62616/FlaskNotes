import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setMenuOpen(false);
    navigate("/login");
  };

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-white/80 shadow-lg px-6 py-3 z-50 border-b border-gray-100">
      <div className="flex justify-between items-center max-w-5xl mx-auto">
        <div className="text-2xl font-extrabold text-blue-400 drop-shadow">NotesApp</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/notes"
            className="px-4 py-1 rounded-lg text-gray-600 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            Notes
          </Link>
          <Link 
            to="/login"
            className="px-4 py-1 rounded-lg text-gray-600 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            Login
          </Link>
          {/* <Link 
            to="/signup"
            className="px-4 py-1 rounded-lg text-gray-600 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            Signup
          </Link> */}
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg font-medium shadow transition"
          >
            Logout
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex items-center text-blue-600 p-2 hover:bg-blue-50 rounded-lg transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden mt-2 mx-2 p-4 rounded-xl bg-white/90 shadow-lg flex flex-col space-y-4 border border-gray-100 animate-fade-in-down">
          <Link
            to="/notes"
            onClick={handleLinkClick}
            className="py-2 px-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition text-lg font-medium"
          >
            Notes
          </Link>
          <Link
            to="/login"
            onClick={handleLinkClick}
            className="py-2 px-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition text-lg font-medium"
          >
            Login
          </Link>
          <Link
            to="/signup"
            onClick={handleLinkClick}
            className="py-2 px-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition text-lg font-medium"
          >
            Signup
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg font-medium shadow w-fit mx-auto transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}