import { useState } from 'react';
import { FiCopy, FiCheck, FiShoppingCart } from 'react-icons/fi';
import { useToast } from '../context/ToastContext';

export default function IngredientList({ ingredients, servings = 1, onAddToShoppingList }) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = async () => {
    const text = ingredients
      .map((ing) => `${ing.measure ? ing.measure + ' ' : ''}${ing.name}`.trim())
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showToast('Ingredients copied to clipboard', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Could not copy — try selecting the text manually', 'error');
    }
  };

  return (
    <div className="rounded-3xl glass shadow-plate p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl font-semibold">
          Ingredients <span className="text-char-900/40 dark:text-cream-100/40 text-sm font-body">({ingredients.length})</span>
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            aria-label="Copy all ingredients"
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-char-900/5 dark:bg-cream-100/10 hover:bg-saffron-500/20 transition-colors"
          >
            {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
            {copied ? 'Copied' : 'Copy all'}
          </button>
          {onAddToShoppingList && (
            <button
              onClick={onAddToShoppingList}
              aria-label="Add ingredients to shopping list"
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-herb-500/15 text-herb-600 dark:text-herb-400 hover:bg-herb-500/25 transition-colors"
            >
              <FiShoppingCart size={13} /> Add to list
            </button>
          )}
        </div>
      </div>

      <ul className="max-h-96 overflow-y-auto pr-1 divide-y divide-char-900/5 dark:divide-cream-100/5">
        {ingredients.map((ing) => (
          <li key={ing.id} className="flex items-center gap-3 py-2.5">
            <img
              src={ing.thumb}
              alt=""
              loading="lazy"
              onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
              className="w-9 h-9 rounded-full object-cover bg-char-900/5 dark:bg-cream-100/10 shrink-0"
            />
            <span className="flex-1 text-sm font-medium">{ing.name}</span>
            <span className="text-xs font-mono text-char-900/60 dark:text-cream-100/60 shrink-0">
              {ing.measure || '—'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
