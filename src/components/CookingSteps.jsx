import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiPause, FiRotateCcw, FiCheck } from 'react-icons/fi';

function StepTimer({ stepId }) {
  const [seconds, setSeconds] = useState(300);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');

  return (
    <div className="flex items-center gap-2 mt-3 text-xs font-mono">
      <span className={seconds === 0 ? 'text-tomato-500 font-bold' : 'text-char-900/60 dark:text-cream-100/60'}>
        {mins}:{secs}
      </span>
      <button
        onClick={() => setRunning((r) => !r)}
        aria-label={running ? `Pause timer for step ${stepId}` : `Start timer for step ${stepId}`}
        className="w-6 h-6 flex items-center justify-center rounded-full bg-saffron-500/15 text-saffron-600 dark:text-saffron-400 hover:bg-saffron-500/25"
      >
        {running ? <FiPause size={11} /> : <FiPlay size={11} />}
      </button>
      <button
        onClick={() => { setRunning(false); setSeconds(300); }}
        aria-label={`Reset timer for step ${stepId}`}
        className="w-6 h-6 flex items-center justify-center rounded-full bg-char-900/5 dark:bg-cream-100/10 hover:bg-char-900/10"
      >
        <FiRotateCcw size={11} />
      </button>
    </div>
  );
}

export default function CookingSteps({ steps }) {
  const [done, setDone] = useState(() => new Set());

  const toggleDone = (i) => {
    setDone((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <div className="rounded-3xl glass shadow-plate p-5 sm:p-6">
      <h2 className="font-display text-xl font-semibold mb-4">Cooking Instructions</h2>
      <ol className="space-y-4">
        {steps.map((step, i) => {
          const isDone = done.has(i);
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.3) }}
              className={`flex gap-4 p-4 rounded-2xl border transition-colors ${
                isDone
                  ? 'bg-herb-500/10 border-herb-500/30'
                  : 'bg-white/60 dark:bg-char-800/60 border-char-900/5 dark:border-cream-100/5'
              }`}
            >
              <button
                onClick={() => toggleDone(i)}
                aria-label={isDone ? `Mark step ${i + 1} as not done` : `Mark step ${i + 1} as done`}
                aria-pressed={isDone}
                className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm font-bold transition-colors ${
                  isDone ? 'bg-herb-500 text-cream-50' : 'bg-saffron-500/15 text-saffron-600 dark:text-saffron-400'
                }`}
              >
                {isDone ? <FiCheck size={15} /> : i + 1}
              </button>
              <div className="flex-1">
                <p className={`text-sm leading-relaxed ${isDone ? 'line-through opacity-50' : ''}`}>{step}</p>
                {!isDone && <StepTimer stepId={i + 1} />}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
