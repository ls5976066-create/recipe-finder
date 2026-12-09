import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

const api = axios.create({ baseURL: BASE_URL, timeout: 12000 });

const unwrap = (key) => (res) => res.data?.[key] || [];

export const mealApi = {
  searchByName: (name) => api.get('/search.php', { params: { s: name } }).then(unwrap('meals')),
  searchByFirstLetter: (letter) => api.get('/search.php', { params: { f: letter } }).then(unwrap('meals')),
  lookupById: (id) => api.get('/lookup.php', { params: { i: id } }).then((res) => res.data?.meals?.[0] || null),
  randomMeal: () => api.get('/random.php').then((res) => res.data?.meals?.[0] || null),
  listCategories: () => api.get('/categories.php').then(unwrap('categories')),
  listCategoryNames: () => api.get('/list.php', { params: { c: 'list' } }).then(unwrap('meals')),
  listAreas: () => api.get('/list.php', { params: { a: 'list' } }).then(unwrap('meals')),
  listIngredients: () => api.get('/list.php', { params: { i: 'list' } }).then(unwrap('meals')),
  filterByCategory: (category) => api.get('/filter.php', { params: { c: category } }).then(unwrap('meals')),
  filterByIngredient: (ingredient) => api.get('/filter.php', { params: { i: ingredient } }).then(unwrap('meals')),
  filterByArea: (area) => api.get('/filter.php', { params: { a: area } }).then(unwrap('meals')),
};

/** Normalizes a raw TheMealDB meal object into a flat, UI-friendly shape */
export function normalizeMeal(meal) {
  if (!meal) return null;
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push({
        id: `${meal.idMeal}-ing-${i}`,
        name: ing.trim(),
        measure: measure ? measure.trim() : '',
        thumb: `https://www.themealdb.com/images/ingredients/${encodeURIComponent(ing.trim())}-small.png`,
      });
    }
  }

  const instructions = (meal.strInstructions || '')
    .split(/\r?\n+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .flatMap((s) => (s.length > 220 ? s.split(/(?<=[.!?])\s+(?=[A-Z])/) : [s]))
    .filter(Boolean);

  const tags = meal.strTags ? meal.strTags.split(',').map((t) => t.trim()).filter(Boolean) : [];

  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory,
    area: meal.strArea,
    image: meal.strMealThumb,
    tags,
    youtube: meal.strYoutube,
    source: meal.strSource,
    instructions,
    ingredients,
    raw: meal,
  };
}

export function estimateCookTime(meal) {
  // TheMealDB has no cook-time field; derive a stable pseudo-estimate from content length.
  const base = 15;
  const steps = meal?.instructions?.length || 5;
  const ingredientCount = meal?.ingredients?.length || 5;
  const minutes = base + steps * 3 + ingredientCount;
  return Math.min(Math.round(minutes / 5) * 5, 90);
}

export function estimateDifficulty(meal) {
  const count = meal?.ingredients?.length || 0;
  if (count <= 6) return 'Easy';
  if (count <= 11) return 'Medium';
  return 'Hard';
}
