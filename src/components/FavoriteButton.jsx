import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

export default function FavoriteButton({ meal, size = 18, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const [ripple, setRipple] = useState(false);
  const active = isFavorite(meal.id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(meal);
    setRipple(true);
    setTimeout(() => setRipple(false), 600);
    showToast(active ? `Removed "${meal.name}" from favorites` : `Saved "${meal.name}" to favorites`, active ? 'info' : 'success');
  };

  return (
    <button
      onClick={handleClick}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      aria-pressed={active}
      className={`relative flex items-center justify-center w-9 h-9 rounded-full glass shadow-plate overflow-hidden ${className}`}
    >
      <AnimatePresence>
        {ripple && (
          <motion.span
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute w-6 h-6 rounded-full bg-tomato-500"
          />
        )}
      </AnimatePresence>
      <motion.span whileTap={{ scale: 0.75 }} animate={{ scale: active ? [1, 1.3, 1] : 1 }} transition={{ duration: 0.35 }}>
        <FiHeart
          size={size}
          className={active ? 'fill-tomato-500 text-tomato-500' : 'text-char-900 dark:text-cream-100'}
        />
      </motion.span>
    </button>
  );
}
