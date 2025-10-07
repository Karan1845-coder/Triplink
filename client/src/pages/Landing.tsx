import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Sparkles, Users } from 'lucide-react'

export default function Landing() {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(50%_50%_at_50%_50%,black,transparent)]">
        <div className="absolute -top-32 -left-32 size-[600px] rounded-full bg-fuchsia-500/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 size-[600px] rounded-full bg-sky-500/30 blur-3xl" />
      </div>

      <section className="text-center py-16 md:py-24">
        <motion.h1 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.4}} className="text-4xl md:text-6xl font-bold tracking-tight">
          Find Your Perfect Travel Partner
        </motion.h1>
        <motion.p initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.5, delay:0.1}} className="mt-4 text-lg md:text-xl text-slate-600 dark:text-slate-300">
          TripLink uses AI to match you with compatible companions for unforgettable journeys.
        </motion.p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/auth" className="px-5 py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold hover:opacity-90">
            Join Now
          </Link>
          <Link to="/dashboard" className="px-5 py-3 rounded-2xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5">
            Explore
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4 md:gap-6 mt-12">
        <Card icon={<Sparkles />} title="How it works" desc="Tell us your style and interests. Our AI finds compatible partners." />
        <Card icon={<Shield />} title="Safety-first" desc="Verified profiles, SOS, and smart alerts keep you secure." />
        <Card icon={<Users />} title="Top destinations" desc="Discover trending trips and companions headed your way." />
      </section>
    </div>
  )
}

function Card({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="rounded-3xl p-6 bg-white/70 dark:bg-slate-900/60 backdrop-blur border border-black/5 dark:border-white/5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-black/5 dark:bg-white/10">{icon}</div>
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{desc}</p>
    </motion.div>
  )
}
