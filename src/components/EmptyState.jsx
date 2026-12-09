import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function EmptyState({
  icon = '🍽️',
  title = 'Nothing here yet',
  message = 'Try adjusting your search or filters.',
  actionLabel,
  actionTo,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center text-center gap-3 py-20 px-6"
    >
      <span className="text-5xl" aria-hidden="true">{icon}</span>
      <h3 className="font-display text-2xl font-semibold">{title}</h3>
      <p className="text-char-900/60 dark:text-cream-100/60 max-w-sm">{message}</p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-2 inline-flex items-center rounded-full bg-tomato-500 hover:bg-tomato-600 text-cream-50 font-semibold px-5 py-2.5 transition-colors"
        >
          {actionLabel}
        </Link>
      )}
    </motion.div>
  );
}
