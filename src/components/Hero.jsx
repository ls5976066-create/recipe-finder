import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 pb-24 px-4 sm:px-6">
      <div
        className="absolute inset-0 -z-10 bg-grain"
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-saffron-500/20 blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-40 -left-24 w-72 h-72 rounded-full bg-tomato-500/15 blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="ticket-edge inline-block text-xs font-mono uppercase tracking-widest px-3 py-1.5 bg-tomato-500/10 text-tomato-500 mb-5">
            2,000+ recipes, one pantry away
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-[3.6rem] leading-[1.05] font-semibold mb-6">
            Cook something
            <br />
            <span className="italic text-saffron-500">worth</span> the mess.
          </h1>
          <p className="text-lg text-char-900/70 dark:text-cream-100/70 max-w-md mb-8">
            Search thousands of dishes by name, ingredient, or cuisine — with step-by-step
            instructions, real measurements, and video to back it up.
          </p>
          <div className="max-w-lg">
            <SearchBar variant="hero" autoFocus={false} />
          </div>
          <div className="flex items-center gap-4 mt-6 text-sm text-char-900/60 dark:text-cream-100/60">
            <Link to="/recipes" className="font-semibold text-tomato-500 hover:underline">
              Browse all recipes →
            </Link>
            <span className="w-1 h-1 rounded-full bg-current opacity-40" />
            <Link to="/categories" className="font-semibold hover:text-tomato-500">
              Explore categories
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:flex items-center justify-center"
        >
          <div className="absolute w-[26rem] h-[26rem] rounded-full border border-dashed border-char-900/10 dark:border-cream-100/10" />
          <div className="relative w-80 h-80 rounded-full overflow-hidden shadow-plate ring-8 ring-white/60 dark:ring-char-800/60">
            <img
              src="https://www.themealdb.com/images/media/meals/1529444830.jpg"
              alt="Featured seasonal dish plated for the day"
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div
            animate={{ y: [0, -14, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-24 bg-gradient-to-t from-transparent via-cream-50/70 to-transparent blur-xl"
            aria-hidden="true"
          />
          <div className="absolute -bottom-4 -left-4 glass rounded-2xl shadow-glass px-4 py-3">
            <p className="font-display text-2xl font-bold leading-none">4.9<span className="text-sm">/5</span></p>
            <p className="text-xs text-char-900/60 dark:text-cream-100/60 mt-1">Home cook rating</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
