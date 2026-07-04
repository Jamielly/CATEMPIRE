import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, X } from 'lucide-react';
import Navbar from './components/shared/Navbar';
import RadarBackground from './components/shared/RadarBackground';
import LandingPage from './components/landing/LandingPage';
import Dashboard from './components/dashboard/Dashboard';
import TrainingAcademy from './components/missions/TrainingAcademy';
import CommanderChat from './components/commander/CommanderChat';
import LeaderboardPage from './components/leaderboard/LeaderboardPage';
import LorePage from './components/lore/LorePage';
import type { Achievement } from './types';

function AchievementPopup({ achievement, onClose }: { achievement: Achievement; onClose: () => void }) {
  const rarityColors = {
    common: 'text-gray-400',
    rare: 'text-blue-400',
    epic: 'text-purple-400',
    legendary: 'text-yellow-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: 50, x: '-50%' }}
      className="fixed bottom-8 left-1/2 z-50 bg-empire-surface border border-red-500/30 rounded-lg p-4 shadow-2xl max-w-sm"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-yellow-500/10 rounded-lg">
          <Star className="w-6 h-6 text-yellow-500" />
        </div>
        <div>
          <p className="text-xs font-orbitron text-yellow-500 uppercase tracking-wider">Achievement Unlocked</p>
          <p className="font-orbitron text-sm font-bold text-white">{achievement.name}</p>
          <p className="text-xs text-gray-400">{achievement.description}</p>
          <span className={`text-[10px] font-orbitron uppercase ${rarityColors[achievement.rarity]}`}>{achievement.rarity}</span>
        </div>
      </div>
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-500 hover:text-white"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [showNav, setShowNav] = useState(false);
  const [recentAchievement, setRecentAchievement] = useState<Achievement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard />;
      case 'missions':
        return <TrainingAcademy />;
      case 'commander':
        return <CommanderChat />;
      case 'leaderboard':
        return <LeaderboardPage />;
      case 'lore':
        return <LorePage />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-empire-black text-white">
      <RadarBackground />
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>
      <AnimatePresence>
        {recentAchievement && (
          <AchievementPopup
            achievement={recentAchievement}
            onClose={() => setRecentAchievement(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
