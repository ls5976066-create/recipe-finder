import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import RecipeCard from '../components/RecipeCard';
import EmptyState from '../components/EmptyState';
import { useFavorites } from '../context/FavoritesContext';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Your cookbook</span>
          <h1 className="font-display text-4xl font-semibold mt-1">Favorites</h1>
        </div>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-2 rounded-full glass shadow-plate px-4 py-2"
        >
          <FiHeart className="fill-tomato-500 text-tomato-500" size={16} />
          <span className="font-semibold text-sm">{favorites.length} saved</span>
        </motion.div>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          icon="🤍"
          title="No favorites yet"
          message="Tap the heart on any recipe to save it here for later."
          actionLabel="Discover recipes"
          actionTo="/recipes"
        />
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
          {favorites.map((meal, i) => (
            <RecipeCard key={meal.id} meal={meal} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
