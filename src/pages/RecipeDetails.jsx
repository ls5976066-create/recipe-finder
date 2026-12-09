import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShare2, FiPrinter, FiClock, FiGlobe, FiTag, FiCopy, FiCheck } from 'react-icons/fi';
import IngredientList from '../components/IngredientList';
import CookingSteps from '../components/CookingSteps';
import VideoPlayer from '../components/VideoPlayer';
import FavoriteButton from '../components/FavoriteButton';
import RecipeCard from '../components/RecipeCard';
import { Spinner } from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { mealApi, normalizeMeal, estimateCookTime, estimateDifficulty } from '../services/mealApi';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

export default function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const { addRecentlyViewed } = useFavorites();
  const { showToast } = useToast();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    let cancelled = false;
    (async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const raw = await mealApi.lookupById(id);
        if (!raw) {
          if (!cancelled) setNotFound(true);
          return;
        }
        const normalized = normalizeMeal(raw);
        if (cancelled) return;
        setMeal(normalized);
        addRecentlyViewed(normalized);
        if (normalized.category) {
          const others = await mealApi.filterByCategory(normalized.category);
          if (!cancelled) setRelated(others.filter((m) => m.idMeal !== id).slice(0, 4).map(normalizeMeal));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: meal.name, url });
        return;
      } catch {
        // user cancelled share sheet — fall through to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      showToast('Recipe link copied to clipboard', 'success');
      setTimeout(() => setShareCopied(false), 2000);
    } catch {
      showToast('Could not copy the link', 'error');
    }
  };

  if (loading) return <Spinner size={48} />;
  if (notFound || !meal) {
    return <EmptyState icon="🍳" title="Recipe not found" message="This dish may have been taken off the menu." actionLabel="Browse recipes" actionTo="/recipes" />;
  }

  const cookTime = estimateCookTime(meal);
  const difficulty = estimateDifficulty(meal);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 print:px-0">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="grid md:grid-cols-[22rem_1fr] gap-8 items-start mb-10">
          <div className="relative aspect-square w-full max-w-sm mx-auto rounded-full overflow-hidden shadow-plate ring-8 ring-white/70 dark:ring-char-800/70 print:ring-0 print:shadow-none">
            <img src={meal.image} alt={meal.name} className="w-full h-full object-cover" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              {meal.category && (
                <span className="ticket-edge inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 bg-saffron-500/15 text-saffron-600 dark:text-saffron-400">
                  <FiTag size={11} /> {meal.category}
                </span>
              )}
              {meal.area && (
                <span className="ticket-edge inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 bg-herb-500/15 text-herb-600 dark:text-herb-400">
                  <FiGlobe size={11} /> {meal.area}
                </span>
              )}
              <span className="ticket-edge inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 bg-char-900/5 dark:bg-cream-100/10">
                <FiClock size={11} /> {cookTime} min · {difficulty}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight mb-4">{meal.name}</h1>

            {meal.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {meal.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-char-900/5 dark:bg-cream-100/10">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-3 print:hidden">
              <FavoriteButton meal={meal} size={17} className="!w-auto !rounded-full px-4 py-2.5 gap-2 flex-row inline-flex items-center text-sm font-semibold" />
              <button
                onClick={handleShare}
                className="flex items-center gap-2 rounded-full glass shadow-plate px-4 py-2.5 text-sm font-semibold hover:bg-saffron-500/10 transition-colors"
              >
                {shareCopied ? <FiCheck size={15} /> : <FiShare2 size={15} />} Share
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 rounded-full glass shadow-plate px-4 py-2.5 text-sm font-semibold hover:bg-saffron-500/10 transition-colors"
              >
                <FiPrinter size={15} /> Print
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_1.4fr] gap-6 mb-10">
          <IngredientList ingredients={meal.ingredients} />
          <CookingSteps steps={meal.instructions} />
        </div>

        {meal.youtube && (
          <div className="mb-10 print:hidden">
            <h2 className="font-display text-xl font-semibold mb-4">Watch it made</h2>
            <VideoPlayer url={meal.youtube} title={meal.name} />
          </div>
        )}

        {related.length > 0 && (
          <div className="print:hidden">
            <h2 className="font-display text-2xl font-semibold mb-6">More {meal.category}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((m, i) => <RecipeCard key={m.id} meal={m} index={i} />)}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
