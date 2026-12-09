import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className={`relative flex items-center w-14 h-8 rounded-full px-1 transition-colors duration-300 border ${
        isDark ? 'bg-char-800 border-char-600' : 'bg-cream-200 border-char-900/10'
      } ${className}`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className={`flex items-center justify-center w-6 h-6 rounded-full shadow-md ${
          isDark ? 'bg-saffron-500 ml-6' : 'bg-tomato-500 ml-0'
        }`}
      >
        {isDark ? <FiMoon size={13} className="text-char-950" /> : <FiSun size={13} className="text-cream-50" />}
      </motion.span>
    </button>
  );
}
