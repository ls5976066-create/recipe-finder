import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiSend, FiCheck } from 'react-icons/fi';

export default function Newsletter() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [sent, setSent] = useState(false);

  const onSubmit = () => {
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="px-4 sm:px-6 py-16">
      <div className="max-w-4xl mx-auto relative overflow-hidden rounded-[2.5rem] bg-char-950 dark:bg-char-900 text-cream-50 px-6 sm:px-14 py-14 text-center shadow-glass">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-saffron-500/20 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-tomato-500/20 blur-3xl" aria-hidden="true" />

        <span className="text-3xl" aria-hidden="true">✉️</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-3 mb-3">Recipes worth saving</h2>
        <p className="text-cream-100/60 max-w-md mx-auto mb-8">
          One email a week: seasonal recipes, reader favorites, and cooking tips. No spam, ever.
        </p>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 text-herb-400 font-semibold"
          >
            <FiCheck /> You're on the list — welcome!
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" noValidate>
            <div className="flex-1 text-left">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })}
                className="w-full rounded-full px-5 py-3 bg-white/10 border border-white/15 placeholder:text-cream-100/40 outline-none focus-visible:outline-saffron-500 text-sm"
              />
              {errors.email && <p className="text-tomato-400 text-xs mt-1 ml-2">Enter a valid email address.</p>}
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-full bg-saffron-500 hover:bg-saffron-600 text-char-950 font-semibold px-6 py-3 transition-colors shrink-0"
            >
              Subscribe <FiSend size={15} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
