import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiHeart } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { useFavorites } from '../context/FavoritesContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/categories', label: 'Categories' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { favorites } = useFavorites();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-plate py-2' : 'bg-transparent py-4'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between" aria-label="Primary">
        <Link to="/" className="flex items-center gap-2 group" aria-label="Forkful home">
          <span className="text-2xl" aria-hidden="true">🍲</span>
          <span className="font-display text-xl font-bold tracking-tight">
            Fork<span className="text-tomato-500">ful</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                  isActive
                    ? 'text-tomato-500'
                    : 'text-char-900/70 dark:text-cream-100/70 hover:text-tomato-500'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/favorites" className="relative hidden sm:flex" aria-label={`Favorites (${favorites.length})`}>
            <FiHeart size={20} className="hover:text-tomato-500 transition-colors" />
            {favorites.length > 0 && (
              <span className="absolute -top-2 -right-2 flex items-center justify-center w-4 h-4 rounded-full bg-tomato-500 text-[10px] font-bold text-cream-50">
                {favorites.length > 9 ? '9+' : favorites.length}
              </span>
            )}
          </Link>
          <ThemeToggle />
          <button
            className="lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-1 px-4 pt-3 pb-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-medium ${
                      isActive ? 'bg-tomato-500/10 text-tomato-500' : 'text-char-900/70 dark:text-cream-100/70'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
