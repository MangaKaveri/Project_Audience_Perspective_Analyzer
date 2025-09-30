import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import AuthModal from './AuthModal';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [authModal, setAuthModal] = React.useState<{
    isOpen: boolean;
    mode: 'login' | 'signup';
  }>({
    isOpen: false,
    mode: 'login'
  });

  const openAuthModal = (mode: 'login' | 'signup') => {
    setAuthModal({ isOpen: true, mode });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, mode: 'login' });
  };

  const switchAuthMode = (mode: 'login' | 'signup') => {
    setAuthModal({ isOpen: true, mode });
  };

  return (
    <>
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-white/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.5 }}
            >
              <BarChart3 size={28} className="text-primary-600" />
            </motion.div>
            <motion.span 
              className="text-xl font-bold text-gray-900"
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              SentimentScope
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              Home
            </Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-primary-600 transition-colors">
              Dashboard
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 transition-colors">
              About
            </Link>
          </nav>

          {/* Vibrant Auth Buttons - Top Right Corner */}
          <div className="hidden md:flex items-center">
            <div className="flex items-center bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-1 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <button 
                onClick={() => openAuthModal('login')}
                className="px-6 py-2.5 text-white/90 hover:text-white hover:bg-white/20 rounded-xl transition-all duration-200 font-medium"
              >
                Log In
              </button>
              <div className="w-px h-6 bg-white/30"></div>
              <button 
                onClick={() => openAuthModal('signup')}
                className="px-6 py-2.5 bg-white text-primary-600 hover:bg-white/95 rounded-xl transition-all duration-200 font-semibold shadow-sm"
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div 
          className="md:hidden bg-white/90 backdrop-blur-md py-4 border-t border-white/20"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 space-y-4">
            <Link 
              to="/" 
              className="block text-gray-700 hover:text-primary-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/dashboard" 
              className="block text-gray-700 hover:text-primary-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
            <Link 
              to="/about" 
              className="block text-gray-700 hover:text-primary-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            
            {/* Mobile Auth Buttons */}
            <div className="flex items-center bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-1 shadow-lg">
              <button 
                onClick={() => {
                  openAuthModal('login');
                  setIsOpen(false);
                }}
                className="flex-1 px-4 py-3 text-white/90 hover:text-white hover:bg-white/20 rounded-xl transition-all duration-200 text-center font-medium"
              >
                Log In
              </button>
              <div className="w-px h-8 bg-white/30"></div>
              <button 
                onClick={() => {
                  openAuthModal('signup');
                  setIsOpen(false);
                }}
                className="flex-1 px-4 py-3 bg-white text-primary-600 hover:bg-white/95 rounded-xl transition-all duration-200 text-center font-semibold shadow-sm"
              >
                Sign Up
              </button>
            </div>
          </div>
        </motion.div>
      )}
      </header>

      <AuthModal
        isOpen={authModal.isOpen}
        onClose={closeAuthModal}
        mode={authModal.mode}
        onSwitchMode={switchAuthMode}
      />
    </>
  );
};

export default Header;