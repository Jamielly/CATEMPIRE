import { motion } from 'framer-motion';
import { Cat, ChevronRight, AlertTriangle } from 'lucide-react';

interface HeroSectionProps {
  onBegin: () => void;
}

export default function HeroSection({ onBegin }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <AlertTriangle className="w-5 h-5 text-red-500" />
          <span className="font-orbitron text-xs tracking-[0.3em] text-red-400 uppercase">
            CLASSIFIED: EYES ONLY
          </span>
          <AlertTriangle className="w-5 h-5 text-red-500" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <Cat className="w-24 h-24 text-red-500 mx-auto mb-6" />
            <div className="absolute inset-0 bg-red-500/20 rounded-full blur-3xl scale-150" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight"
        >
          <span className="text-gradient-red glow-text">HUMANITY</span>
          <br />
          <span className="text-white/90">LOST.</span>{' '}
          <span className="text-gradient-red glow-text">TRAINING</span>
          <br />
          <span className="text-white/90">BEGINS.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-4"
        >
          The Global Feline Empire is searching for loyal human servants.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-sm text-gray-500 mb-12"
        >
          Failure to comply will result in immediate replacement.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button onClick={onBegin} className="btn-empire flex items-center gap-2 group">
            <span>Begin Domestication</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('empire-stats');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-empire-outline"
          >
            Learn More
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 flex items-center justify-center gap-8 text-xs text-gray-600"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span>EMPIRE ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>RECRUITING</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
            <span>DEFCON 3</span>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-empire-black to-transparent" />
    </section>
  );
}
