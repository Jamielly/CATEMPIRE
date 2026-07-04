import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cat, Menu, X, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'missions', label: 'Academy' },
    { id: 'commander', label: 'Commander' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'lore', label: 'Lore' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-empire-black/90 backdrop-blur-md border-b border-empire-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => onNavigate('landing')}
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <Cat className="w-8 h-8 text-red-500" />
              <div className="absolute inset-0 bg-red-500/20 rounded-full blur-xl" />
            </div>
            <div className="flex flex-col">
              <span className="font-orbitron text-sm font-bold tracking-wider text-white">
                CATEMPIRE
              </span>
              <span className="text-[10px] text-red-400/60 tracking-widest uppercase">
                Human Domestication Program
              </span>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 text-xs font-orbitron tracking-wider uppercase transition-all duration-300 rounded-sm ${
                  currentPage === item.id
                    ? 'text-red-500 bg-red-500/10 border border-red-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-sm">
              <ChevronRight className="w-3 h-3 text-red-400" />
              <span className="text-xs font-orbitron text-red-400">RECRUIT #7749</span>
            </div>
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-empire-black border-b border-empire-border"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                className={`block w-full px-4 py-3 text-xs font-orbitron tracking-wider uppercase text-left transition-all ${
                  currentPage === item.id
                    ? 'text-red-500 bg-red-500/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
