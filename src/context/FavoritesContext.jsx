import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getStorage, setStorage } from '../utils/storage';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => getStorage('favorites', []));
  const [recentSearches, setRecentSearches] = useState(() => getStorage('recentSearches', []));
  const [recentlyViewed, setRecentlyViewed] = useState(() => getStorage('recentlyViewed', []));

  useEffect(() => setStorage('favorites', favorites), [favorites]);
  useEffect(() => setStorage('recentSearches', recentSearches), [recentSearches]);
  useEffect(() => setStorage('recentlyViewed', recentlyViewed), [recentlyViewed]);

  const isFavorite = useCallback((id) => favorites.some((f) => f.id === id), [favorites]);

  const toggleFavorite = useCallback((meal) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === meal.id);
      if (exists) return prev.filter((f) => f.id !== meal.id);
      return [{ id: meal.id, name: meal.name, image: meal.image, category: meal.category, area: meal.area }, ...prev];
    });
  }, []);

  const removeFavorite = useCallback((id) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const addRecentSearch = useCallback((term) => {
    if (!term?.trim()) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((t) => t.toLowerCase() !== term.toLowerCase());
      return [term, ...filtered].slice(0, 8);
    });
  }, []);

  const clearRecentSearches = useCallback(() => setRecentSearches([]), []);

  const addRecentlyViewed = useCallback((meal) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((m) => m.id !== meal.id);
      return [{ id: meal.id, name: meal.name, image: meal.image, category: meal.category }, ...filtered].slice(0, 12);
    });
  }, []);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        recentlyViewed,
        addRecentlyViewed,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
