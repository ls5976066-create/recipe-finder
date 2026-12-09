import { useCallback, useEffect, useMemo, useState } from 'react';
import { mealApi, normalizeMeal } from '../services/mealApi';

export function useMealSearch({ initialQuery = '', initialCategory = '', initialArea = '' } = {}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [area, setArea] = useState(initialArea);
  const [ingredient, setIngredient] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const runSearch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let results = [];
      if (ingredient) {
        results = await mealApi.filterByIngredient(ingredient);
      } else if (category) {
        results = await mealApi.filterByCategory(category);
      } else if (area) {
        results = await mealApi.filterByArea(area);
      } else if (query.trim()) {
        results = query.trim().length === 1
          ? await mealApi.searchByFirstLetter(query.trim())
          : await mealApi.searchByName(query.trim());
      } else {
        results = await mealApi.searchByFirstLetter('c');
      }
      setMeals(results || []);
    } catch (err) {
      setError('Something went wrong fetching recipes. Please try again.');
      setMeals([]);
    } finally {
      setLoading(false);
    }
  }, [query, category, area, ingredient]);

  useEffect(() => {
    runSearch();
  }, [runSearch]);

  const sortedMeals = useMemo(() => {
    const list = [...meals];
    switch (sortBy) {
      case 'az':
        return list.sort((a, b) => a.strMeal.localeCompare(b.strMeal));
      case 'za':
        return list.sort((a, b) => b.strMeal.localeCompare(a.strMeal));
      case 'category':
        return list.sort((a, b) => (a.strCategory || '').localeCompare(b.strCategory || ''));
      default:
        return list;
    }
  }, [meals, sortBy]);

  return {
    query, setQuery,
    category, setCategory,
    area, setArea,
    ingredient, setIngredient,
    sortBy, setSortBy,
    meals: sortedMeals.map((m) => normalizeMeal(m.strInstructions ? m : m)),
    rawMeals: sortedMeals,
    loading,
    error,
    refetch: runSearch,
  };
}
