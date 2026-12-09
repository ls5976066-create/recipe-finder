import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock } from 'react-icons/fi';
import FavoriteButton from './FavoriteButton';
import { estimateCookTime, estimateDifficulty } from '../services/mealApi';

const difficultyColor = {
  Easy: 'bg-herb-500/15 text-herb-600 dark:text-herb-400',
  Medium: 'bg-saffron-500/15 text-saffron-600 dark:text-saffron-400',
  Hard: 'bg-tomato-500/15 text-tomato-600 dark:text-tomato-400',
};

export default function RecipeCard({ meal, index = 0 }) {
  const cookTime = estimateCookTime(meal);
  const difficulty = estimateDifficulty(meal);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
      className="group relative rounded-3xl bg-white/70 dark:bg-char-800/70 shadow-plate hover:shadow-glass transition-shadow duration-300"
    >
      <Link to={`/recipe/${meal.id}`} className="block" aria-label={`View recipe for ${meal.name}`}>
        <div className="relative p-4 pb-0">
          <div className="relative aspect-square w-full overflow-hidden rounded-full shadow-plate ring-4 ring-white/70 dark:ring-char-700/70">
            <img
              src={meal.image}
              alt={meal.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="absolute top-6 right-6">
            <FavoriteButton meal={meal} size={16} />
          </div>
        </div>

        <div className="p-5 pt-4 text-center">
          {meal.category && (
            <span className="inline-block text-[11px] tracking-wide uppercase font-mono text-saffron-600 dark:text-saffron-400 mb-1">
              {meal.category} {meal.area ? `· ${meal.area}` : ''}
            </span>
          )}
          <h3 className="font-display text-lg font-semibold leading-snug line-clamp-2">{meal.name}</h3>

          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="ticket-edge inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 bg-char-900/5 dark:bg-cream-100/10">
              <FiClock size={12} /> {cookTime} min
            </span>
            <span className={`ticket-edge text-xs font-mono px-2.5 py-1 ${difficultyColor[difficulty]}`}>
              {difficulty}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
