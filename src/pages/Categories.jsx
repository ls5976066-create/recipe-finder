import { useEffect, useState } from 'react';
import CategoryCard from '../components/CategoryCard';
import { GridSkeleton } from '../components/Loader';
import { mealApi } from '../services/mealApi';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mealApi.listCategories().then((cats) => {
      setCategories(cats);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-10 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Browse by</span>
        <h1 className="font-display text-4xl font-semibold mt-1 mb-3">Categories</h1>
        <p className="text-char-900/60 dark:text-cream-100/60 max-w-lg mx-auto">
          From weeknight staples to weekend projects — find your next meal by type.
        </p>
      </div>

      {loading ? (
        <GridSkeleton count={12} />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.idCategory} category={cat} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
