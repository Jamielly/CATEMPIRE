import { motion } from 'framer-motion';
import { Trophy, Medal, Star, ChevronRight } from 'lucide-react';
import { leaderboard } from '../../data/mockData';

interface LeaderboardPreviewProps {
  onNavigate: () => void;
}

export default function LeaderboardPreview({ onNavigate }: LeaderboardPreviewProps) {
  const top3 = leaderboard.slice(0, 3);
  const positions = [
    { icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
    { icon: Medal, color: 'text-gray-300', bg: 'bg-gray-500/10', border: 'border-gray-500/30' },
    { icon: Star, color: 'text-amber-600', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  ];

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-gradient-red">Human Loyalty Rankings</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            The Empire recognizes its most devoted servants. Climb the ranks or be replaced.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {top3.map((entry, index) => {
            const pos = positions[index];
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className={`card-empire ${pos.border} relative overflow-hidden`}
              >
                <div className={`absolute top-4 right-4 p-2 ${pos.bg} rounded-lg`}>
                  <pos.icon className={`w-5 h-5 ${pos.color}`} />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-full ${pos.bg} flex items-center justify-center text-lg font-bold font-orbitron ${pos.color}`}>
                    {entry.avatar}
                  </div>
                  <div>
                    <p className="font-orbitron text-lg font-bold text-white">{entry.name}</p>
                    <p className="text-xs text-gray-400">{entry.rankTitle}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-empire-dark/50 rounded p-2">
                    <p className="text-xs text-gray-500">Score</p>
                    <p className="font-orbitron text-lg font-bold text-red-400">{entry.score.toLocaleString()}</p>
                  </div>
                  <div className="bg-empire-dark/50 rounded p-2">
                    <p className="text-xs text-gray-500">Achievements</p>
                    <p className="font-orbitron text-lg font-bold text-red-400">{entry.achievements}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Loyalty', value: entry.loyalty },
                    { label: 'Obedience', value: entry.obedience },
                    { label: 'Efficiency', value: entry.efficiency },
                    { label: 'Cat Satisfaction', value: entry.catSatisfaction },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500">{metric.label}</span>
                        <span className="text-red-400">{metric.value}%</span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${metric.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <button onClick={onNavigate} className="btn-empire-outline flex items-center gap-2 mx-auto">
            <span>View Full Rankings</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
