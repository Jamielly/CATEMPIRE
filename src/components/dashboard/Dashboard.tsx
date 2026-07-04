import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cat, Target, Shield, Zap, Award, TrendingUp } from 'lucide-react';
import WorldMap from './WorldMap';
import IntelligenceCenter from './IntelligenceCenter';
import WorldEvents from './WorldEvents';
import UserProfileCard from './UserProfileCard';

const quickStats = [
  { label: 'Loyalty Score', value: 72, icon: Shield, color: 'text-red-500' },
  { label: 'Obedience', value: 68, icon: Target, color: 'text-red-400' },
  { label: 'Efficiency', value: 81, icon: Zap, color: 'text-red-300' },
  { label: 'Cat Satisfaction', value: 76, icon: Cat, color: 'text-red-500' },
];

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState<'overview' | 'map' | 'intelligence'>('overview');

  return (
    <div className="pt-20 px-4 pb-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-red-500/10 rounded-lg">
            <Cat className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h1 className="font-orbitron text-2xl font-bold text-white">Command Dashboard</h1>
            <p className="text-xs text-gray-500">Human Domestication Program - Recruit #7749</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2 mb-6">
            {(['overview', 'map', 'intelligence'] as const).map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`px-4 py-2 text-xs font-orbitron tracking-wider uppercase rounded-sm transition-all ${
                  activeSection === section
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'text-gray-500 hover:text-white border border-transparent hover:border-gray-700'
                }`}
              >
                {section === 'overview' ? 'Overview' : section === 'map' ? 'World Map' : 'Intelligence'}
              </button>
            ))}
          </div>

          {activeSection === 'overview' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {quickStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card-empire"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                      <span className="text-xs text-gray-500">{stat.label}</span>
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="font-orbitron text-2xl font-bold text-white">{stat.value}%</span>
                      <TrendingUp className="w-3 h-3 text-green-400" />
                    </div>
                    <div className="mt-2 progress-bar">
                      <div className="progress-bar-fill" style={{ width: `${stat.value}%` }} />
                    </div>
                  </motion.div>
                ))}
              </div>
              <WorldMap />
              <IntelligenceCenter />
              <WorldEvents />
            </motion.div>
          )}

          {activeSection === 'map' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <WorldMap />
              <div className="mt-6">
                <WorldEvents />
              </div>
            </motion.div>
          )}

          {activeSection === 'intelligence' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <IntelligenceCenter />
            </motion.div>
          )}
        </div>

        <div className="lg:col-span-1">
          <UserProfileCard />
        </div>
      </div>
    </div>
  );
}
