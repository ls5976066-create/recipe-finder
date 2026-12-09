import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Link
        to={`/recipes?category=${encodeURIComponent(category.strCategory)}`}
        className="group relative flex flex-col items-center rounded-3xl overflow-hidden bg-white/70 dark:bg-char-800/70 shadow-plate hover:shadow-glass transition-all duration-300 hover:-translate-y-1"
      >
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <img
            src={category.strCategoryThumb}
            alt={category.strCategory}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-char-950/70 via-char-950/10 to-transparent" />
          <h3 className="absolute bottom-3 left-4 font-display text-xl font-semibold text-cream-50">
            {category.strCategory}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}
