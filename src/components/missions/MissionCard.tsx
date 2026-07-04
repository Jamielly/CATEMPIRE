import { motion } from 'framer-motion';
import { Lock, Play, CheckCircle2, Star, Clock, Zap } from 'lucide-react';
import { Cat, Utensils, Shield, Box, Swords } from 'lucide-react';
import type { Mission } from '../../types';

const difficultyConfig = {
  easy: { color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', label: 'EASY' },
  medium: { color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', label: 'MEDIUM' },
  hard: { color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', label: 'HARD' },
  elite: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', label: 'ELITE' },
};

const iconMap: Record<string, React.ElementType> = {
  Cat, Utensils, Zap, Shield, Swords, Box,
};

interface MissionCardProps {
  mission: Mission;
  index: number;
  onStart: () => void;
}

export default function MissionCard({ mission, index, onStart }: MissionCardProps) {
  const config = difficultyConfig[mission.difficulty];
  const Icon = iconMap[mission.icon] || Cat;
  const isLocked = mission.status === 'locked';
  const isCompleted = mission.status === 'completed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={isLocked ? {} : { scale: 1.02, borderColor: 'rgba(220, 38, 38, 0.3)' }}
      className={`card-empire relative overflow-hidden ${isLocked ? 'opacity-60' : ''}`}
    >
      {isCompleted && (
        <div className="absolute top-3 right-3">
          <CheckCircle2 className="w-5 h-5 text-green-500" />
        </div>
      )}
      {isLocked && (
        <div className="absolute top-3 right-3">
          <Lock className="w-5 h-5 text-gray-600" />
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div className={`p-3 rounded-lg ${config.bg}`}>
          <Icon className={`w-6 h-6 ${config.color}`} />
        </div>
        <div>
          <span className={`text-[10px] font-orbitron tracking-wider uppercase ${config.color}`}>
            {config.label}
          </span>
          <h3 className="font-orbitron text-sm font-bold text-white">{mission.title}</h3>
        </div>
      </div>

      <p className="text-sm text-gray-400 mb-4">{mission.description}</p>

      <div className="flex items-center gap-4 mb-4 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-500" />
          <span>{mission.points} pts</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{mission.questions.length} questions</span>
        </div>
        <div className="flex items-center gap-1">
          <Zap className="w-3 h-3" />
          <span>{mission.difficulty}</span>
        </div>
      </div>

      <button
        onClick={onStart}
        disabled={isLocked}
        className={`w-full py-2.5 rounded-sm font-orbitron text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 ${
          isLocked
            ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
            : isCompleted
            ? 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
            : 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
        }`}
      >
        {isLocked ? (
          <>
            <Lock className="w-3 h-3" /> Locked
          </>
        ) : isCompleted ? (
          <>
            <CheckCircle2 className="w-3 h-3" /> Completed
          </>
        ) : (
          <>
            <Play className="w-3 h-3" /> Start Mission
          </>
        )}
      </button>
    </motion.div>
  );
}
