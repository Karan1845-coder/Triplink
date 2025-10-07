import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="flex flex-col items-center text-center gap-8">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-extrabold"
      >
        Find Your Perfect Travel Partner
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-2xl text-lg opacity-80"
      >
        TripLink uses AI to match you with compatible companions based on your interests, travel style, and destination preferences. Safety-first, modern design, and real-time chat.
      </motion.p>
      <div className="flex gap-4">
        <Link to="/auth" className="glass px-6 py-3 rounded-xl hover:scale-105 transition">Join Now</Link>
        <Link to="/auth" className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition">Login</Link>
      </div>
      <section className="grid md:grid-cols-3 gap-4 w-full max-w-5xl mt-8">
        {[
          { title: 'How it works', text: 'Onboard, set preferences, and get personalized recommendations.' },
          { title: 'Safety', text: 'Verified badges, SOS alerts, and share live location.' },
          { title: 'Top Destinations', text: 'Explore trending destinations and find matches nearby.' },
        ].map((c) => (
          <div key={c.title} className="glass p-6 rounded-2xl text-left">
            <h3 className="text-xl font-semibold mb-2">{c.title}</h3>
            <p className="opacity-80">{c.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
