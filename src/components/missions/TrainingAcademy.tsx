import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Lock, CheckCircle2 } from 'lucide-react';
import MissionCard from './MissionCard';
import MissionPlayer from './MissionPlayer';
import { missions as initialMissions } from '../../data/mockData';
import type { Mission } from '../../types';

export default function TrainingAcademy() {
  const [missions, setMissions] = useState<Mission[]>(initialMissions);
  const [activeMission, setActiveMission] = useState<Mission | null>(null);
  const [totalScore, setTotalScore] = useState(650);
  const [completedCount, setCompletedCount] = useState(2);

  const handleStartMission = (mission: Mission) => {
    if (mission.status === 'locked') return;
    setActiveMission(mission);
  };

  const handleComplete = (score: number, points: number) => {
    if (!activeMission) return;
    setMissions(prev => prev.map(m => {
      if (m.id === activeMission.id) {
        return { ...m, status: 'completed' };
      }
      // Unlock next mission
      const nextIndex = prev.findIndex(mm => mm.id === activeMission.id) + 1;
      if (m.id === prev[nextIndex]?.id) {
        return { ...m, status: 'available' };
      }
      return m;
    }));
    setTotalScore(prev => prev + points);
    setCompletedCount(prev => prev + 1);
  };

  const handleExit = () => {
    setActiveMission(null);
  };

  return (
    <div className="pt-20 px-4 pb-12 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-red-500/10 rounded-lg">
            <GraduationCap className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h1 className="font-orbitron text-2xl font-bold text-white">Human Training Academy</h1>
            <p className="text-xs text-gray-500">Complete missions to prove your worth to the Empire</p>
          </div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {activeMission ? (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MissionPlayer
              mission={activeMission}
              onComplete={handleComplete}
              onExit={handleExit}
            />
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="card-empire">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-gray-500">Completed</span>
                </div>
                <p className="font-orbitron text-2xl font-bold text-white">{completedCount}</p>
                <p className="text-xs text-gray-500 mt-1">of {missions.length} missions</p>
              </div>
              <div className="card-empire">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-4 h-4 text-red-500" />
                  <span className="text-xs text-gray-500">Total Score</span>
                </div>
                <p className="font-orbitron text-2xl font-bold text-red-500">{totalScore}</p>
                <p className="text-xs text-gray-500 mt-1">points earned</p>
              </div>
              <div className="card-empire">
                <div className="flex items-center gap-2 mb-3">
                  <Lock className="w-4 h-4 text-yellow-500" />
                  <span className="text-xs text-gray-500">Locked</span>
                </div>
                <p className="font-orbitron text-2xl font-bold text-yellow-500">
                  {missions.filter(m => m.status === 'locked').length}
                </p>
                <p className="text-xs text-gray-500 mt-1">missions remaining</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {missions.map((mission, index) => (
                <MissionCard
                  key={mission.id}
                  mission={mission}
                  index={index}
                  onStart={() => handleStartMission(mission)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
