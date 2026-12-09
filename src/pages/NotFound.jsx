import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
        <span className="text-7xl" aria-hidden="true">🍽️</span>
        <h1 className="font-display text-6xl font-bold mt-6 mb-3">404</h1>
        <p className="text-xl font-display font-semibold mb-2">This plate's empty.</p>
        <p className="text-char-900/60 dark:text-cream-100/60 mb-8">
          The recipe or page you're looking for doesn't exist — or has been eaten already.
        </p>
        <Link
          to="/"
          className="inline-flex items-center rounded-full bg-tomato-500 hover:bg-tomato-600 text-cream-50 font-semibold px-6 py-3 transition-colors"
        >
          Back to the kitchen
        </Link>
      </motion.div>
    </div>
  );
}
