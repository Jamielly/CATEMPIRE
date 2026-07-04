import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Award, Star, ChevronRight, Lock, Unlock, Crown, Shield, Zap, Heart } from 'lucide-react';
import { ranks, achievements } from '../../data/mockData';

const userProfile = {
  name: 'Recruit #7749',
  rank: 'Cat Intern',
  score: 650,
  loyalty: 72,
  obedience: 68,
  efficiency: 81,
  catSatisfaction: 76,
  missionsCompleted: 2,
  totalPoints: 250,
  achievements: ['a1', 'a2'],
  currentMission: null,
};

export default function UserProfileCard() {
  const [showRanks, setShowRanks] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);

  const currentRank = ranks.find(r => r.name === userProfile.rank) || ranks[0];
  const nextRank = ranks.find(r => r.minScore > userProfile.score);

  return (
    <div className="space-y-4">
      <div className="card-empire">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
            <User className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <p className="font-orbitron text-sm font-bold text-white">{userProfile.name}</p>
            <div className="flex items-center gap-2">
              <Crown className="w-3 h-3" style={{ color: currentRank.color }} />
              <span className="text-xs font-orbitron" style={{ color: currentRank.color }}>{currentRank.name}</span>
            </div>
          </div>
        </div>
        <div className="space-y-3 mb-4">
          {[
            { label: 'Loyalty', value: userProfile.loyalty, icon: Heart, color: 'text-red-500' },
            { label: 'Obedience', value: userProfile.obedience, icon: Shield, color: 'text-red-400' },
            { label: 'Efficiency', value: userProfile.efficiency, icon: Zap, color: 'text-red-300' },
            { label: 'Cat Satisfaction', value: userProfile.catSatisfaction, icon: Star, color: 'text-red-500' },
          ].map((metric) => (
            <div key={metric.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500 flex items-center gap-1">
                  <metric.icon className={`w-3 h-3 ${metric.color}`} />
                  {metric.label}
                </span>
                <span className="text-red-400 font-orbitron">{metric.value}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${metric.value}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-empire-dark/50 rounded p-2 text-center">
            <p className="text-[10px] text-gray-500">Score</p>
            <p className="font-orbitron text-lg font-bold text-red-500">{userProfile.score}</p>
          </div>
          <div className="bg-empire-dark/50 rounded p-2 text-center">
            <p className="text-[10px] text-gray-500">Missions</p>
            <p className="font-orbitron text-lg font-bold text-red-500">{userProfile.missionsCompleted}</p>
          </div>
        </div>
        {nextRank && (
          <div className="bg-empire-dark/50 rounded p-3">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-gray-500">Next Rank</span>
              <span className="text-red-400 font-orbitron">{nextRank.name}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill" style={{ width: `${(userProfile.score / nextRank.minScore) * 100}%` }} />
            </div>
            <p className="text-[10px] text-gray-500 mt-1 text-right">{userProfile.score} / {nextRank.minScore} pts</p>
          </div>
        )}
      </div>

      <div className="card-empire">
        <button
          onClick={() => setShowRanks(!showRanks)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-red-500" />
            <span className="font-orbitron text-xs text-white tracking-wider">RANKS</span>
          </div>
          <ChevronRight className={`w-4 h-4 text-gray-500 transition-transform ${showRanks ? 'rotate-90' : ''}`} />
        </button>
        <AnimatePresence>
          {showRanks && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-2 mt-3 pt-3 border-t border-empire-border">
                {ranks.map((rank, index) => {
                  const isCurrent = rank.name === currentRank.name;
                  const isUnlocked = userProfile.score >= rank.minScore;
                  return (
                    <div
                      key={rank.id}
                      className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                        isCurrent ? 'bg-red-500/10 border border-red-500/30' : isUnlocked ? 'bg-white/5' : 'opacity-50'
                      }`}
                    >
                      <div className="w-6 h-6 rounded flex items-center justify-center text-xs font-orbitron font-bold" style={{ backgroundColor: rank.color + '20', color: rank.color }}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-orbitron font-bold text-white">{rank.name}</p>
                        <p className="text-[10px] text-gray-500">{rank.minScore} pts</p>
                      </div>
                      {isUnlocked ? <Unlock className="w-3 h-3 text-green-500" /> : <Lock className="w-3 h-3 text-gray-600" />}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="card-empire">
        <button
          onClick={() => setShowAchievements(!showAchievements)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-red-500" />
            <span className="font-orbitron text-xs text-white tracking-wider">ACHIEVEMENTS</span>
            <span className="text-[10px] text-gray-500">({userProfile.achievements.length}/{achievements.length})</span>
          </div>
          <ChevronRight className={`w-4 h-4 text-gray-500 transition-transform ${showAchievements ? 'rotate-90' : ''}`} />
        </button>
        <AnimatePresence>
          {showAchievements && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-2 mt-3 pt-3 border-t border-empire-border">
                {achievements.map((ach) => {
                  const isUnlocked = userProfile.achievements.includes(ach.id);
                  const rarityColors = {
                    common: 'text-gray-400',
                    rare: 'text-blue-400',
                    epic: 'text-purple-400',
                    legendary: 'text-yellow-400',
                  };
                  return (
                    <div
                      key={ach.id}
                      className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                        isUnlocked ? 'bg-white/5' : 'opacity-40'
                      }`}
                    >
                      <div className={`p-1.5 rounded ${isUnlocked ? 'bg-red-500/10' : 'bg-gray-500/10'}`}>
                        <Star className={`w-4 h-4 ${isUnlocked ? 'text-red-500' : 'text-gray-600'}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-medium text-white">{ach.name}</p>
                        <p className="text-[10px] text-gray-500">{ach.description}</p>
                      </div>
                      <span className={`text-[10px] font-orbitron uppercase ${rarityColors[ach.rarity]}`}>{ach.rarity}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
