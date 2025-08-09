import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  Search,
  Heart,
  LogOut,
  Settings
} from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAdmin } = useAuth();
  const { getCartItemsCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  const categories = [
    { name: 'All Sarees', path: '/products' },
    { name: 'Wedding', path: '/products?occasion=Wedding' },
    { name: 'Party Wear', path: '/products?occasion=Party' },
    { name: 'Casual', path: '/products?occasion=Casual' },
    { name: 'Festival', path: '/products?occasion=Festival' },
    { name: 'Silk', path: '/products?fabric=Silk' },
    { name: 'Cotton', path: '/products?fabric=Cotton' }
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Banner */}
      <div className="gradient-bg text-white text-center py-2 text-sm">
        Free shipping on orders above ₹2,999 | Use code: FREESHIP
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-maroon-700"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl font-display font-bold gradient-text">
                SareeStore
              </h1>
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for sarees, fabrics, occasions..."
                className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 gradient-border"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-maroon-700"
              >
                <Search size={20} />
              </button>
            </form>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search icon - Mobile */}
            <button className="md:hidden p-2 rounded-md text-gray-700 hover:text-maroon-700 hover:bg-gray-100 transition-all duration-200">
              <Search size={20} />
            </button>

            {/* Wishlist */}
            {user && (
              <button className="p-2 rounded-md text-gray-700 hover:text-maroon-700 hover:bg-gray-100 transition-all duration-200 relative">
                <Heart size={20} />
                {/* Wishlist count badge can be added here later */}
              </button>
            )}

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 rounded-md text-gray-700 hover:text-maroon-700 hover:bg-gray-100 transition-all duration-200"
            >
              <ShoppingBag size={20} />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-1 -right-1 gradient-bg text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold shadow-sm">
                  {getCartItemsCount()}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-2 rounded-md text-gray-700 hover:text-maroon-700 hover:bg-gray-100 transition-all duration-200"
                  >
                    <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">
                        {user.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <span className="hidden sm:block text-sm font-medium">{user.name}</span>
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                      {isAdmin() && (
                        <Link
                          to="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-maroon-50 hover:to-gold-50 hover:text-maroon-700 transition-all duration-200"
                        >
                          <Settings size={16} className="mr-3" />
                          Admin Dashboard
                        </Link>
                      )}
                      <Link
                        to="/orders"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-maroon-50 hover:to-gold-50 hover:text-maroon-700 transition-all duration-200"
                      >
                        <ShoppingBag size={16} className="mr-3" />
                        Order History
                      </Link>
                      <hr className="my-1 border-gray-200" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                      >
                        <LogOut size={16} className="mr-3" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="btn-outline flex items-center space-x-2 px-4 py-2 text-sm"
                >
                  <User size={16} />
                  <span className="hidden sm:block">Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Categories Navigation - Desktop */}
        <nav className="hidden md:flex space-x-6 lg:space-x-8 py-4 border-t border-gray-200">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className={`text-sm font-medium transition-all duration-200 pb-1 relative ${
                location.pathname === category.path || 
                (category.path !== '/products' && location.search.includes(category.path.split('?')[1]))
                  ? 'text-maroon-700'
                  : 'text-gray-700 hover:text-maroon-700'
              }`}
            >
              {category.name}
              {(location.pathname === category.path || 
                (category.path !== '/products' && location.search.includes(category.path.split('?')[1]))) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 gradient-bg rounded-full"></span>
              )}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          {/* Mobile Search */}
          <div className="px-4 py-3 border-b border-gray-200">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sarees..."
                className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 gradient-border"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              >
                <Search size={20} />
              </button>
            </form>
          </div>

          {/* Mobile Categories */}
          <nav className="py-2">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  location.pathname === category.path || 
                  (category.path !== '/products' && location.search.includes(category.path.split('?')[1]))
                    ? 'text-maroon-700 bg-gradient-to-r from-maroon-50 to-gold-50 border-r-4 border-maroon-700'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-maroon-700'
                }`}
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
