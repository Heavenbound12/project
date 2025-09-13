import React, { useState } from 'react';
import { Search, ShoppingBag, User, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from './auth/AuthModal';
import UserProfile from './UserProfile';

interface HeaderProps {
  onCategoryChange: (category: string) => void;
  onSearchChange: (query: string) => void;
  onGoHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCategoryChange, onSearchChange, onGoHome }) => {
  const { state, dispatch } = useCart();
  const { state: wishlistState } = useWishlist();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [showUserProfile, setShowUserProfile] = useState(false);

  const categories = [
    { id: 'all', name: 'All Shoes' },
    { id: 'bags', name: 'Bags' },
    { id: 'heels', name: 'Heels' },
    { id: 'boots', name: 'Boots' },
    { id: 'loafers', name: 'Loafers' },
    { id: 'sneakers', name: 'Sneakers' },
    { id: 'sandals', name: 'Sandals' }
  ];

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearchChange(query);
  };

  const handleSearchClose = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
    onSearchChange('');
  };

  const handleUserClick = () => {
    if (user) {
      setShowUserProfile(true);
    } else {
      setAuthMode('signin');
      setShowAuthModal(true);
    }
  };

  return (
    <>
      <header className="bg-white shadow-lg sticky top-0 z-50 border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={onGoHome}
              className="text-2xl font-bold text-black tracking-tight hover:text-purple-600 transition-colors duration-200"
            >
              Luxury by Lydia
            </button>
          </div>

          {/* Center Logo */}
          <div className="flex-1 flex justify-center">
            <button onClick={onGoHome}>
              <img
                src="/Untitled design (12).png"
                alt="Luxury by Lydia Logo"
                className="h-16 w-auto object-contain hover:scale-105 transition-transform duration-200"
              />
            </button>
          </div>

          {/* Desktop Navigation */}

          {/* Search and Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="hidden sm:block p-2 text-gray-600 hover:text-purple-600 transition-colors duration-200"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* User Icon */}
            <button 
              onClick={handleUserClick}
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors duration-200"
            >
              <User className="h-5 w-5" />
            </button>

            {/* Wishlist */}
            <button className="relative p-2 text-gray-600 hover:text-purple-600 transition-colors duration-200">
              <Heart className="h-5 w-5" />
              {wishlistState.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {wishlistState.items.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => dispatch({ type: 'TOGGLE_CART' })}
              className="relative p-2 text-gray-600 hover:text-purple-600 transition-colors duration-200"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-purple-600 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              {/* Mobile Search */}
              <div className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearch}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              
            </div>
          </div>
        )}
      </div>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <div className="bg-white border-t border-gray-200 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Search products..."
                className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                autoFocus
              />
              <button
                onClick={handleSearchClose}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />

      {/* User Profile Modal */}
      {showUserProfile && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowUserProfile(false)}
        >
          <div 
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowUserProfile(false)}
              className="absolute -top-4 -right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors z-10"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
            <UserProfile />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;