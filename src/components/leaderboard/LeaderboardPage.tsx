import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, TrendingUp, TrendingDown, ArrowUpRight, Crown, Filter } from 'lucide-react';
import { leaderboard } from '../../data/mockData';

type SortField = 'score' | 'loyalty' | 'obedience' | 'efficiency' | 'catSatisfaction' | 'achievements';

const medals = [
  { icon: Crown, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
  { icon: Medal, color: 'text-gray-300', bg: 'bg-gray-500/10', border: 'border-gray-500/30' },
  { icon: Star, color: 'text-amber-600', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
];

export default function LeaderboardPage() {
  const [sortField, setSortField] = useState<SortField>('score');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');

  const sorted = [...leaderboard].sort((a, b) => {
    const diff = b[sortField] - a[sortField];
    return sortDir === 'desc' ? diff : -diff;
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const sortButtons: { field: SortField; label: string }[] = [
    { field: 'score', label: 'Score' },
    { field: 'loyalty', label: 'Loyalty' },
    { field: 'obedience', label: 'Obedience' },
    { field: 'efficiency', label: 'Efficiency' },
    { field: 'catSatisfaction', label: 'Cat Satisfaction' },
    { field: 'achievements', label: 'Achievements' },
  ];

  return (
    <div className="pt-20 px-4 pb-12 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-red-500/10 rounded-lg">
            <Trophy className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h1 className="font-orbitron text-2xl font-bold text-white">Global Leaderboard</h1>
            <p className="text-xs text-gray-500">The Empire's most devoted servants ranked by performance</p>
          </div>
        </div>
      </motion.div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {sorted.slice(0, 3).map((entry, index) => {
          const medal = medals[index];
          const Icon = medal.icon;
          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`card-empire ${medal.border} text-center`}
            >
              <div className={`w-16 h-16 rounded-full ${medal.bg} flex items-center justify-center mx-auto mb-4`}>
                <Icon className={`w-8 h-8 ${medal.color}`} />
              </div>
              <div className={`w-10 h-10 rounded-full mx-auto mb-3 flex items-center justify-center font-orbitron text-lg font-bold ${medal.color} ${medal.bg}`}>
                {entry.rank}
              </div>
              <h3 className="font-orbitron text-lg font-bold text-white mb-1">{entry.name}</h3>
              <p className="text-xs text-gray-500 mb-4">{entry.rankTitle}</p>
              <div className="font-orbitron text-3xl font-bold text-red-500 mb-4">
                {entry.score.toLocaleString()}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-empire-dark/50 rounded p-2">
                  <span className="text-gray-500">Loyalty</span>
                  <p className="text-white font-orbitron">{entry.loyalty}%</p>
                </div>
                <div className="bg-empire-dark/50 rounded p-2">
                  <span className="text-gray-500">Obedience</span>
                  <p className="text-white font-orbitron">{entry.obedience}%</p>
                </div>
                <div className="bg-empire-dark/50 rounded p-2">
                  <span className="text-gray-500">Efficiency</span>
                  <p className="text-white font-orbitron">{entry.efficiency}%</p>
                </div>
                <div className="bg-empire-dark/50 rounded p-2">
                  <span className="text-gray-500">Achievements</span>
                  <p className="text-white font-orbitron">{entry.achievements}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Sort controls */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
        {sortButtons.map((btn) => {
          const isActive = sortField === btn.field;
          return (
            <button
              key={btn.field}
              onClick={() => handleSort(btn.field)}
              className={`flex items-center gap-1 px-3 py-1.5 text-[10px] font-orbitron tracking-wider uppercase rounded-sm transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'text-gray-500 hover:text-white border border-transparent hover:border-gray-700'
              }`}
            >
              {btn.label}
              {isActive && (
                sortDir === 'desc' ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />
              )}
            </button>
          );
        })}
      </div>

      {/* Full table */}
      <div className="card-empire overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-empire-border">
                <th className="text-left px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Rank</th>
                <th className="text-left px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Recruit</th>
                <th className="text-left px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Rank Title</th>
                <th className="text-right px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Score</th>
                <th className="text-right px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Loyalty</th>
                <th className="text-right px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Obedience</th>
                <th className="text-right px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Efficiency</th>
                <th className="text-right px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Cat Sat.</th>
                <th className="text-right px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Achievements</th>
                <th className="text-right px-4 py-3 text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((entry, index) => (
                <motion.tr
                  key={entry.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`border-b border-empire-border/50 hover:bg-white/5 transition-colors ${
                    index < 3 ? 'bg-red-500/5' : ''
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-orbitron text-xs font-bold ${
                      index === 0 ? 'bg-yellow-500/20 text-yellow-500' :
                      index === 1 ? 'bg-gray-500/20 text-gray-400' :
                      index === 2 ? 'bg-amber-500/20 text-amber-500' :
                      'bg-empire-dark text-gray-500'
                    }`}>
                      {entry.rank}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center font-orbitron text-xs font-bold text-red-500">
                        {entry.avatar}
                      </div>
                      <span className="text-sm text-white font-medium">{entry.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-gray-400">{entry.rankTitle}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-orbitron text-sm font-bold text-red-500">{entry.score.toLocaleString()}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs text-gray-400">{entry.loyalty}%</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs text-gray-400">{entry.obedience}%</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs text-gray-400">{entry.efficiency}%</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs text-gray-400">{entry.catSatisfaction}%</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs text-yellow-500">{entry.achievements}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <ArrowUpRight className={`w-4 h-4 inline ${index < 5 ? 'text-green-500' : 'text-gray-600'}`} />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
