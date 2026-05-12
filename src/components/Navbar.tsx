import { Link } from 'react-router-dom';
import { Menu, X, Heart, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { wishlist } = useWishlist();
  const { user, signIn, logOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav 
      animate={{ 
        height: scrolled ? 64 : 100,
        backgroundColor: scrolled ? 'rgba(253, 252, 251, 0.95)' : 'rgba(253, 252, 251, 0)',
        borderBottomColor: scrolled ? 'rgba(229, 229, 229, 1)' : 'rgba(229, 229, 229, 0)'
      }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b"
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-ink flex items-center justify-center">
            <span className="text-white font-display italic text-xl">L</span>
          </div>
          <span className="text-[10px] font-black tracking-[0.4em] uppercase">Luxe Collections</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-[9px] uppercase tracking-[0.4em] font-black text-brand-muted hover:text-brand-ink transition-all relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-ink group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            <Link to="/wishlist" className="relative group p-2">
              <Heart size={16} className="text-brand-muted group-hover:text-brand-ink transition-colors" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-brand-ink text-white text-[7px] font-black flex items-center justify-center -translate-y-1/4 translate-x-1/4 scale-100 group-hover:scale-110 transition-transform">
                  {wishlist.length}
                </span>
              )}
            </Link>
            {user ? (
              <button 
                onClick={logOut}
                className="text-[9px] uppercase tracking-[0.4em] font-black text-brand-muted hover:text-brand-ink transition-all relative group"
              >
                Sign Out
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-ink group-hover:w-full transition-all duration-300" />
              </button>
            ) : (
              <Link 
                to="/login"
                className="text-[9px] uppercase tracking-[0.4em] font-black text-brand-muted hover:text-brand-ink transition-all relative group"
              >
                Log In
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-ink group-hover:w-full transition-all duration-300" />
              </Link>
            )}
          </div>
          <Link to="/dashboard" className="px-8 py-3 bg-brand-ink text-white text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center gap-2 group">
            {user ? (
              <div className="flex items-center gap-2">
                <User size={12} className="group-hover:scale-110 transition-transform" />
                <span className="truncate max-w-[80px]">{user.displayName || 'Member'}</span>
              </div>
            ) : (
              'The Archive'
            )}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-ink" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-white border-b border-brand-border px-6 py-12 flex flex-col space-y-8 overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-4xl font-display italic tracking-tight text-brand-ink hover:text-brand-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/wishlist"
              onClick={() => setIsOpen(false)}
              className="text-4xl font-display italic tracking-tight text-brand-ink hover:text-brand-accent transition-colors flex items-baseline gap-4"
            >
              Wishlist
              <span className="text-sm font-sans font-black uppercase text-brand-muted">({wishlist.length})</span>
            </Link>
            {user ? (
              <button
                onClick={() => {
                  logOut();
                  setIsOpen(false);
                }}
                className="text-4xl font-display italic tracking-tight text-brand-ink hover:text-brand-accent transition-colors text-left"
              >
                Sign Out
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="text-4xl font-display italic tracking-tight text-brand-ink hover:text-brand-accent transition-colors text-left"
              >
                Sign In
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

