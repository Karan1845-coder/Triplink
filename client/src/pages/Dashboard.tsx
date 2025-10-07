import { motion } from 'framer-motion'

export default function Dashboard() {
  return (
    <div>
      <motion.h2 initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className="text-2xl font-semibold">Recommended Partners</motion.h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({length:6}).map((_,i)=> (
          <motion.div key={i} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay: i*0.03}}
            className="rounded-2xl p-4 bg-white/70 dark:bg-slate-900/60 backdrop-blur border border-black/5 dark:border-white/5 h-40"/>
        ))}
      </div>
    </div>
  )
}
