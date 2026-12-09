import { motion } from 'framer-motion';
import { FiHeart, FiTarget, FiUsers } from 'react-icons/fi';

const values = [
  { icon: <FiHeart />, title: 'Cooked, not curated', text: 'Every recipe is a real dish someone actually makes — not stock photography.' },
  { icon: <FiTarget />, title: 'Clarity over clutter', text: 'Ingredients and steps you can read at a glance, mid-cook, flour on your hands.' },
  { icon: <FiUsers />, title: 'Built for beginners too', text: 'No jargon, no guesswork — just measurements and instructions that work.' },
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
        <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Our story</span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-2 mb-5">Cooking should feel like play, not paperwork.</h1>
        <p className="text-char-900/70 dark:text-cream-100/70 max-w-xl mx-auto leading-relaxed">
          Forkful started as a weekend project by a home cook tired of scrolling past life stories to find
          a tablespoon measurement. We built the recipe site we wished existed: fast, honest, and focused
          entirely on getting dinner on the table.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-6 mb-16">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-3xl glass shadow-plate p-7 text-center"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-tomato-500/15 text-tomato-500 flex items-center justify-center text-xl mb-4">
              {v.icon}
            </div>
            <h3 className="font-display text-lg font-semibold mb-2">{v.title}</h3>
            <p className="text-sm text-char-900/60 dark:text-cream-100/60">{v.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-[2.5rem] bg-char-950 dark:bg-char-900 text-cream-50 p-10 sm:p-14 text-center"
      >
        <p className="font-display text-2xl sm:text-3xl italic leading-snug max-w-2xl mx-auto">
          "The best recipe is the one you'll actually cook again."
        </p>
      </motion.div>
    </div>
  );
}
