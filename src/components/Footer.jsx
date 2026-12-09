import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiYoutube, FiFacebook } from 'react-icons/fi';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/categories', label: 'Categories' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const categories = ['Beef', 'Chicken', 'Dessert', 'Pasta', 'Seafood', 'Vegetarian'];

export default function Footer() {
  return (
    <footer className="border-t border-char-900/10 dark:border-cream-100/10 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🍲</span>
            <span className="font-display text-xl font-bold">Fork<span className="text-tomato-500">ful</span></span>
          </Link>
          <p className="text-sm text-char-900/60 dark:text-cream-100/60 max-w-xs mb-5">
            A recipe discovery platform for cooks who want real instructions, real measurements,
            and dishes worth repeating.
          </p>
          <div className="flex gap-3">
            {[FiInstagram, FiTwitter, FiYoutube, FiFacebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media link"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-char-900/5 dark:bg-cream-100/10 hover:bg-tomato-500 hover:text-cream-50 transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-char-900/60 dark:text-cream-100/60">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-tomato-500 transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-3">Categories</h4>
          <ul className="space-y-2 text-sm text-char-900/60 dark:text-cream-100/60">
            {categories.map((c) => (
              <li key={c}>
                <Link to={`/recipes?category=${c}`} className="hover:text-tomato-500 transition-colors">{c}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-char-900/10 dark:border-cream-100/10 py-5 px-4 sm:px-6">
        <p className="text-center text-xs text-char-900/50 dark:text-cream-100/50">
          © {new Date().getFullYear()} Forkful. Recipe data courtesy of TheMealDB. Built for home cooks everywhere.
        </p>
      </div>
    </footer>
  );
}
