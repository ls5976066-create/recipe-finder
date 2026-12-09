import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiX } from 'react-icons/fi';
import RecipeGrid from '../components/RecipeGrid';
import SearchBar from '../components/SearchBar';
import { mealApi, normalizeMeal } from '../services/mealApi';
import { useFavorites } from '../context/FavoritesContext';

const PAGE_SIZE = 12;

export default function Recipes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allMeals, setAllMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const { favorites } = useFavorites();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const area = searchParams.get('area') || '';
  const ingredient = searchParams.get('ingredient') || '';
  const onlyFavorites = searchParams.get('favorites') === '1';

  useEffect(() => {
    mealApi.listCategoryNames().then((cats) => setCategories(cats.map((c) => c.strCategory)));
    mealApi.listAreas().then((a) => setAreas(a.map((x) => x.strArea)));
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      setPage(1);
      try {
        let results = [];
        if (ingredient) results = await mealApi.filterByIngredient(ingredient);
        else if (category) results = await mealApi.filterByCategory(category);
        else if (area) results = await mealApi.filterByArea(area);
        else if (search) {
          results = search.length === 1
            ? await mealApi.searchByFirstLetter(search)
            : await mealApi.searchByName(search);
        } else {
          const letters = ['c', 'p', 'b'];
          const batches = await Promise.all(letters.map((l) => mealApi.searchByFirstLetter(l)));
          results = batches.flat().filter(Boolean);
        }
        if (!cancelled) setAllMeals((results || []).filter(Boolean));
      } catch {
        if (!cancelled) setError('Something went wrong fetching recipes. Please try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [search, category, area, ingredient]);

  const normalized = useMemo(() => allMeals.map(normalizeMeal), [allMeals]);

  const filtered = useMemo(() => {
    let list = normalized;
    if (onlyFavorites) {
      const favIds = new Set(favorites.map((f) => f.id));
      list = list.filter((m) => favIds.has(m.id));
    }
    const sorted = [...list];
    switch (sortBy) {
      case 'az': return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'za': return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'category': return sorted.sort((a, b) => (a.category || '').localeCompare(b.category || ''));
      default: return sorted;
    }
  }, [normalized, sortBy, onlyFavorites, favorites]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const clearFilters = () => setSearchParams({});

  const activeFilterCount = [category, area, ingredient, onlyFavorites].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-semibold mb-2">
          {search ? `Results for "${search}"` : category || area || 'All Recipes'}
        </h1>
        <p className="text-char-900/60 dark:text-cream-100/60">
          {loading ? 'Searching…' : `${filtered.length} recipe${filtered.length === 1 ? '' : 's'} found`}
        </p>
      </div>

      <div className="mb-6">
        <SearchBar onSearch={(q) => setSearchParams({ search: q })} />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        <button
          onClick={() => setFiltersOpen((o) => !o)}
          className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full glass shadow-plate"
        >
          <FiFilter size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort recipes"
          className="text-sm font-medium px-4 py-2 rounded-full glass shadow-plate outline-none"
        >
          <option value="default">Sort: Newest loaded</option>
          <option value="az">Sort: A–Z</option>
          <option value="za">Sort: Z–A</option>
          <option value="category">Sort: Category</option>
        </select>

        <button
          onClick={() => updateParam('favorites', onlyFavorites ? '' : '1')}
          className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-colors ${
            onlyFavorites ? 'bg-tomato-500 text-cream-50' : 'glass shadow-plate'
          }`}
        >
          ♥ Favorites only
        </button>

        {activeFilterCount > 0 && (
          <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-tomato-500 font-semibold hover:underline">
            <FiX size={14} /> Clear all
          </button>
        )}
      </div>

      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-8"
          >
            <div className="grid sm:grid-cols-3 gap-4 p-5 rounded-3xl glass shadow-plate">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-char-900/50 dark:text-cream-100/50 mb-1.5 block">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => updateParam('category', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-xl bg-white/70 dark:bg-char-800/70 outline-none"
                >
                  <option value="">All categories</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-char-900/50 dark:text-cream-100/50 mb-1.5 block">
                  Cuisine
                </label>
                <select
                  value={area}
                  onChange={(e) => updateParam('area', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-xl bg-white/70 dark:bg-char-800/70 outline-none"
                >
                  <option value="">All cuisines</option>
                  {areas.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-char-900/50 dark:text-cream-100/50 mb-1.5 block">
                  Ingredient
                </label>
                <input
                  type="text"
                  defaultValue={ingredient}
                  placeholder="e.g. chicken_breast"
                  onKeyDown={(e) => e.key === 'Enter' && updateParam('ingredient', e.currentTarget.value)}
                  className="w-full text-sm px-3 py-2 rounded-xl bg-white/70 dark:bg-char-800/70 outline-none placeholder:text-char-900/30"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <RecipeGrid meals={visible} loading={loading} error={error} />

      {hasMore && !loading && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="rounded-full bg-tomato-500 hover:bg-tomato-600 text-cream-50 font-semibold px-8 py-3 transition-colors"
          >
            Load more recipes
          </button>
        </div>
      )}
    </div>
  );
}
