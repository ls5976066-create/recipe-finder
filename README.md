# Forkful — Premium Recipe Finder

A fully responsive, premium recipe discovery site built with React 19, Vite, and Tailwind CSS,
powered by [TheMealDB API](https://www.themealdb.com/api.php).

## Design

- **Palette:** warm charcoal dark mode with saffron, tomato-red, and herb-green accents; ivory cream light mode.
- **Type:** Fraunces (display serif) + Plus Jakarta Sans (body) + JetBrains Mono (measurements/times).
- **Signature element:** recipe images are masked into a circular "plate," with cook time / difficulty
  shown as torn ticket-stub badges — a nod to a dinner plate and a kitchen order ticket.

## Tech Stack

React 19 · Vite · Tailwind CSS · React Router DOM · Axios · Framer Motion · React Icons ·
React Hook Form · Local Storage

## Getting Started

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Features

- Home, Recipes, Recipe Details, Categories, Favorites, About, Contact, and 404 pages
- Instant + debounced search by name, first letter, ingredient, category, or cuisine
- Filters (category / cuisine / ingredient) and sorting (A–Z, Z–A, category)
- Favorites saved to Local Storage, with a dedicated Favorites page and counter
- Recently viewed recipes, recent searches, and theme preference all persisted locally
- Dark / light mode toggle with system-preference detection
- Ingredient list with copy-all button, shopping-list hook, and scrollable long-list support
- Numbered cooking steps with an optional per-step 5-minute timer
- Embedded YouTube video, share (Web Share API + clipboard fallback), and print support
- Random recipe generator, related recipes, skeleton loaders, toasts, and scroll-to-top
- Voice search UI (uses the Web Speech API where supported)
- Accessible: keyboard navigation, ARIA labels, visible focus states, reduced-motion support

## Folder Structure

```
src/
  assets/
  components/       Navbar, Hero, SearchBar, RecipeCard, RecipeGrid, CategoryCard,
                     IngredientList, CookingSteps, VideoPlayer, FavoriteButton, Loader,
                     EmptyState, ThemeToggle, Newsletter, Footer, ScrollToTop
  pages/             Home, Recipes, RecipeDetails, Categories, Favorites, About, Contact, NotFound
  context/           ThemeContext, FavoritesContext, ToastContext
  hooks/             useDebounce, useMealSearch
  services/          mealApi.js (TheMealDB integration + normalization helpers)
  utils/             storage.js (Local Storage helpers)
```

## Notes

- TheMealDB's free API does not return a cook-time field, so cook time and difficulty are
  derived deterministically from ingredient/step counts (see `estimateCookTime` /
  `estimateDifficulty` in `services/mealApi.js`) — swap in real data if you upgrade to a
  richer API tier.
- Ingredient thumbnails are loaded from TheMealDB's ingredient image CDN and hidden gracefully
  if a given ingredient has no image.
