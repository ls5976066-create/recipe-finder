import RecipeCard from './RecipeCard';
import EmptyState from './EmptyState';
import { GridSkeleton } from './Loader';

export default function RecipeGrid({ meals, loading, error }) {
  if (loading) return <GridSkeleton />;

  if (error) {
    return <EmptyState icon="⚠️" title="Something burned" message={error} />;
  }

  if (!meals || meals.length === 0) {
    return (
      <EmptyState
        icon="🔎"
        title="No recipes found"
        message="Try a different search term, category, or ingredient."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
      {meals.map((meal, i) => (
        <RecipeCard key={meal.id} meal={meal} index={i} />
      ))}
    </div>
  );
}
