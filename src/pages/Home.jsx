import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShuffle, FiRefreshCw, FiZap, FiHeart, FiBookOpen } from 'react-icons/fi';
import Hero from '../components/Hero';
import RecipeGrid from '../components/RecipeGrid';
import CategoryCard from '../components/CategoryCard';
import Newsletter from '../components/Newsletter';
import { mealApi, normalizeMeal } from '../services/mealApi';
import { useFavorites } from '../context/FavoritesContext';

const whyChooseUs = [
  { icon: <FiZap />, title: 'Fast & Instant', text: 'Debounced live search across thousands of dishes as you type.' },
  { icon: <FiBookOpen />, title: 'Real Instructions', text: 'Step-by-step cooking directions with exact measurements.' },
  { icon: <FiHeart />, title: 'Save Favorites', text: 'Build your own cookbook that stays with you across visits.' },
];

const testimonials = [
  { name: 'Priya M.', quote: 'Finally a recipe site that loads fast and doesn\'t bury the ingredients under a novel.', role: 'Home cook' },
  { name: 'Daniel O.', quote: 'The favorites feature changed how I meal plan every week.', role: 'Weeknight chef' },
  { name: 'Sana K.', quote: 'Searching by leftover ingredients is genuinely the best feature I\'ve used on a food site.', role: 'Student cook' },
];

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [trending, setTrending] = useState([]);
  const [random, setRandom] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addRecentlyViewed, recentlyViewed } = useFavorites();

  const fetchRandom = async () => {
    const meal = await mealApi.randomMeal();
    setRandom(normalizeMeal(meal));
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [cats, dessert, chicken, beef, rand] = await Promise.all([
          mealApi.listCategories(),
          mealApi.filterByCategory('Dessert'),
          mealApi.filterByCategory('Chicken'),
          mealApi.filterByCategory('Beef'),
          mealApi.randomMeal(),
        ]);
        setCategories(cats.slice(0, 8));
        setFeatured(dessert.slice(0, 8).map(normalizeMeal));
        setLatest(chicken.slice(0, 4).map(normalizeMeal));
        setTrending(beef.slice(0, 4).map(normalizeMeal));
        setRandom(normalizeMeal(rand));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <Hero />

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Explore</span>
            <h2 className="font-display text-3xl font-semibold mt-1">Popular Categories</h2>
          </div>
          <Link to="/categories" className="text-sm font-semibold text-tomato-500 hover:underline hidden sm:block">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {(loading ? Array.from({ length: 8 }) : categories).map((cat, i) => (
            cat ? <CategoryCard key={cat.idCategory} category={cat} index={i} /> : (
              <div key={i} className="skeleton aspect-[4/3] rounded-3xl" />
            )
          ))}
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Handpicked</span>
            <h2 className="font-display text-3xl font-semibold mt-1">Featured Recipes</h2>
          </div>
        </div>
        <RecipeGrid meals={featured} loading={loading} />
      </section>

      {/* Random Recipe Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-saffron-500/15 via-transparent to-tomato-500/15 border border-char-900/5 dark:border-cream-100/10 p-6 sm:p-10 grid md:grid-cols-[auto_1fr] gap-8 items-center"
        >
          {random && (
            <>
              <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-plate ring-4 ring-white/70 dark:ring-char-800/70">
                <img src={random.image} alt={random.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-tomato-500">Feeling lucky?</span>
                <h3 className="font-display text-3xl font-semibold mt-2 mb-3">{random.name}</h3>
                <p className="text-sm text-char-900/60 dark:text-cream-100/60 mb-6">
                  {random.category} · {random.area} cuisine
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/recipe/${random.id}`}
                    onClick={() => addRecentlyViewed(random)}
                    className="inline-flex items-center gap-2 rounded-full bg-tomato-500 hover:bg-tomato-600 text-cream-50 font-semibold px-5 py-2.5 transition-colors"
                  >
                    <FiShuffle size={15} /> View Recipe
                  </Link>
                  <button
                    onClick={fetchRandom}
                    className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 font-semibold hover:bg-saffron-500/10 transition-colors"
                  >
                    <FiRefreshCw size={15} /> Refresh
                  </button>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </section>

      {/* Latest Recipes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Fresh in</span>
          <h2 className="font-display text-3xl font-semibold mt-1">Latest Recipes</h2>
        </div>
        <RecipeGrid meals={latest} loading={loading} />
      </section>

      {/* Trending Meals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Right now</span>
          <h2 className="font-display text-3xl font-semibold mt-1">Trending Meals</h2>
        </div>
        <RecipeGrid meals={trending} loading={loading} />
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Pick up where you left off</span>
            <h2 className="font-display text-3xl font-semibold mt-1">Recently Viewed</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-3">
            {recentlyViewed.map((m) => (
              <Link
                key={m.id}
                to={`/recipe/${m.id}`}
                className="shrink-0 w-40 rounded-2xl overflow-hidden bg-white/70 dark:bg-char-800/70 shadow-plate hover:shadow-glass transition-shadow"
              >
                <img src={m.image} alt={m.name} className="w-full aspect-square object-cover" />
                <p className="text-xs font-semibold p-2 line-clamp-2">{m.name}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Why Forkful</span>
          <h2 className="font-display text-3xl font-semibold mt-1">Cooking, minus the chaos</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl glass p-7 shadow-plate text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl bg-saffron-500/15 text-saffron-600 dark:text-saffron-400 flex items-center justify-center text-xl mb-4">
                {item.icon}
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-char-900/60 dark:text-cream-100/60">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Reviews</span>
          <h2 className="font-display text-3xl font-semibold mt-1">What home cooks say</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl bg-white/70 dark:bg-char-800/70 p-6 shadow-plate"
            >
              <p className="text-sm leading-relaxed mb-4">"{t.quote}"</p>
              <footer className="text-xs font-semibold text-char-900/60 dark:text-cream-100/60">
                {t.name} · {t.role}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
