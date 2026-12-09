import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiCheck, FiSend } from 'react-icons/fi';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [sent, setSent] = useState(false);
  const { showToast } = useToast();

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    setSent(true);
    reset();
    showToast('Message sent — we\'ll get back to you soon', 'success');
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-saffron-600 dark:text-saffron-400">Say hello</span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-2">Get in Touch</h1>
      </div>

      <div className="grid md:grid-cols-[1fr_1.3fr] gap-8">
        <div className="space-y-5">
          {[
            { icon: <FiMail />, label: 'Email', value: 'hello@forkful.app' },
            { icon: <FiPhone />, label: 'Phone', value: '+1 (555) 012-3456' },
            { icon: <FiMapPin />, label: 'Studio', value: 'Remote-first, worldwide' },
          ].map((c) => (
            <div key={c.label} className="flex items-center gap-4 rounded-2xl glass shadow-plate p-5">
              <div className="w-10 h-10 rounded-full bg-saffron-500/15 text-saffron-600 dark:text-saffron-400 flex items-center justify-center shrink-0">
                {c.icon}
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-char-900/50 dark:text-cream-100/50">{c.label}</p>
                <p className="font-semibold text-sm">{c.value}</p>
              </div>
            </div>
          ))}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="rounded-3xl glass shadow-plate p-6 sm:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-char-900/50 dark:text-cream-100/50 mb-1.5 block">Name</label>
              <input
                id="name"
                aria-invalid={!!errors.name}
                {...register('name', { required: true })}
                className="w-full rounded-xl px-4 py-2.5 bg-white/70 dark:bg-char-800/70 outline-none focus-visible:outline-saffron-500 text-sm"
              />
              {errors.name && <p className="text-tomato-500 text-xs mt-1">Name is required.</p>}
            </div>
            <div>
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-char-900/50 dark:text-cream-100/50 mb-1.5 block">Email</label>
              <input
                id="email"
                type="email"
                aria-invalid={!!errors.email}
                {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })}
                className="w-full rounded-xl px-4 py-2.5 bg-white/70 dark:bg-char-800/70 outline-none focus-visible:outline-saffron-500 text-sm"
              />
              {errors.email && <p className="text-tomato-500 text-xs mt-1">Valid email required.</p>}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wide text-char-900/50 dark:text-cream-100/50 mb-1.5 block">Subject</label>
            <input
              id="subject"
              aria-invalid={!!errors.subject}
              {...register('subject', { required: true })}
              className="w-full rounded-xl px-4 py-2.5 bg-white/70 dark:bg-char-800/70 outline-none focus-visible:outline-saffron-500 text-sm"
            />
            {errors.subject && <p className="text-tomato-500 text-xs mt-1">Subject is required.</p>}
          </div>

          <div>
            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-char-900/50 dark:text-cream-100/50 mb-1.5 block">Message</label>
            <textarea
              id="message"
              rows={5}
              aria-invalid={!!errors.message}
              {...register('message', { required: true, minLength: 10 })}
              className="w-full rounded-xl px-4 py-2.5 bg-white/70 dark:bg-char-800/70 outline-none focus-visible:outline-saffron-500 text-sm resize-none"
            />
            {errors.message && <p className="text-tomato-500 text-xs mt-1">Message should be at least 10 characters.</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 w-full rounded-full bg-tomato-500 hover:bg-tomato-600 disabled:opacity-60 text-cream-50 font-semibold px-6 py-3 transition-colors"
          >
            {sent ? <><FiCheck size={16} /> Sent!</> : <>Send Message <FiSend size={15} /></>}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
