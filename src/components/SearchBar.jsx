import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMic, FiX, FiClock } from 'react-icons/fi';
import { useFavorites } from '../context/FavoritesContext';

export default function SearchBar({ variant = 'default', autoFocus = false, onSearch }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const [listening, setListening] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { recentSearches, addRecentSearch, clearRecentSearches } = useFavorites();

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const submit = (term) => {
    const q = (term ?? value).trim();
    if (!q) return;
    addRecentSearch(q);
    setFocused(false);
    inputRef.current?.blur();
    if (onSearch) onSearch(q);
    else navigate(`/recipes?search=${encodeURIComponent(q)}`);
  };

  const handleVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setListening(true);
      setTimeout(() => setListening(false), 1200);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setValue(transcript);
      submit(transcript);
    };
    recognition.start();
  };

  const isLarge = variant === 'hero';

  return (
    <div className="relative w-full">
      <div
        className={`flex items-center gap-2 glass rounded-full shadow-plate transition-shadow ${
          isLarge ? 'px-5 py-3.5' : 'px-4 py-2.5'
        } ${focused ? 'ring-2 ring-saffron-500/60' : ''}`}
      >
        <FiSearch className="text-char-900/50 dark:text-cream-100/50 shrink-0" size={isLarge ? 20 : 17} />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Search recipes, ingredients, cuisines…"
          aria-label="Search recipes"
          className={`flex-1 bg-transparent outline-none placeholder:text-char-900/40 dark:placeholder:text-cream-100/40 ${
            isLarge ? 'text-base' : 'text-sm'
          }`}
        />
        {value && (
          <button aria-label="Clear search" onClick={() => setValue('')} className="opacity-50 hover:opacity-100">
            <FiX size={16} />
          </button>
        )}
        <button
          onClick={handleVoice}
          aria-label="Search by voice"
          className={`relative shrink-0 rounded-full p-1.5 transition-colors ${
            listening ? 'text-tomato-500' : 'text-char-900/50 dark:text-cream-100/50 hover:text-saffron-500'
          }`}
        >
          {listening && <span className="absolute inset-0 rounded-full bg-tomato-500/20 animate-ping" />}
          <FiMic size={isLarge ? 18 : 15} />
        </button>
        <button
          onClick={() => submit()}
          className={`shrink-0 rounded-full bg-tomato-500 hover:bg-tomato-600 text-cream-50 font-semibold transition-colors ${
            isLarge ? 'px-5 py-2 text-sm' : 'px-4 py-1.5 text-xs'
          }`}
        >
          Search
        </button>
      </div>

      <AnimatePresence>
        {focused && recentSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-0 right-0 mt-2 glass rounded-2xl shadow-glass p-3 z-20"
          >
            <div className="flex items-center justify-between px-1 pb-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-char-900/50 dark:text-cream-100/50">
                Recent searches
              </span>
              <button onClick={clearRecentSearches} className="text-xs text-tomato-500 hover:underline">
                Clear
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  onMouseDown={() => submit(term)}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-char-900/5 dark:bg-cream-100/10 hover:bg-saffron-500/20 transition-colors"
                >
                  <FiClock size={11} /> {term}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
