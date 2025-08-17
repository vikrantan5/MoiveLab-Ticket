import React, { useState } from 'react';
import { Film, User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onAuthClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAuthClick }) => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg backdrop-blur-md bg-opacity-95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center space-x-2">
            <Film className="h-8 w-8 md:h-10 md:w-10 text-red-600" />
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              MovieLab
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-red-400 transition-colors">
              Home
            </a>
            <a href="#movies" className="hover:text-red-400 transition-colors">
              Movies
            </a>
            {user?.role === 'admin' && (
              <a href="#admin" className="hover:text-red-400 transition-colors">
                Admin
              </a>
            )}
          </nav>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 px-3 py-2 bg-gray-800 rounded-lg">
                  <User className="h-5 w-5" />
                  <span className="font-medium">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-900 hover:bg-opacity-20 rounded-lg transition-all"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="bg-red-600 hover:bg-red-700 px-6 py-2.5 rounded-lg transition-all duration-200 font-semibold transform hover:scale-105"
              >
                Login / Register
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-2">
              <a
                href="#home"
                className="hover:text-red-400 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#movies"
                className="hover:text-red-400 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Movies
              </a>
              {user?.role === 'admin' && (
                <a
                  href="#admin"
                  className="hover:text-red-400 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Admin
                </a>
              )}
              {user ? (
                <div className="pt-2 border-t border-gray-800">
                  <div className="flex items-center space-x-2 py-2">
                    <User className="h-5 w-5" />
                    <span>{user.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-1 text-red-400 hover:text-red-300 transition-colors py-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onAuthClick();
                    setIsMenuOpen(false);
                  }}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors mt-2"
                >
                  Login / Register
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;