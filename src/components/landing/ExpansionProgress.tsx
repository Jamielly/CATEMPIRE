import { motion } from 'framer-motion';
import { Globe, MapPin, CheckCircle2, AlertCircle, Shield } from 'lucide-react';
import { territories } from '../../data/mockData';

export default function ExpansionProgress() {
  const statusConfig = {
    conquered: { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/30', label: 'CONQUERED' },
    contested: { icon: AlertCircle, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', label: 'CONTESTED' },
    resistance: { icon: Shield, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30', label: 'RESISTANCE' },
    neutral: { icon: Globe, color: 'text-gray-500', bg: 'bg-gray-500/10', border: 'border-gray-500/30', label: 'NEUTRAL' },
  };

  const conquered = territories.filter(t => t.status === 'conquered').length;
  const contested = territories.filter(t => t.status === 'contested').length;
  const resistance = territories.filter(t => t.status === 'resistance').length;

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-gradient-red">Global Expansion Progress</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            The Empire's territorial conquest status. Resistance is detected in some regions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-1">
            <div className="card-empire mb-6">
              <h3 className="font-orbitron text-sm tracking-wider text-gray-400 mb-6 uppercase">Overall Status</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Conquered</span>
                    <span className="text-green-400 font-orbitron">{conquered}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill bg-green-500" style={{ width: `${(conquered / territories.length) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Contested</span>
                    <span className="text-yellow-400 font-orbitron">{contested}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill bg-yellow-500" style={{ width: `${(contested / territories.length) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Resistance</span>
                    <span className="text-red-400 font-orbitron">{resistance}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill bg-red-600" style={{ width: `${(resistance / territories.length) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="card-empire">
              <h3 className="font-orbitron text-sm tracking-wider text-gray-400 mb-4 uppercase">Global Domination</h3>
              <div className="relative w-48 h-48 mx-auto">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#1a1a1a" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="40" fill="none" stroke="url(#redGradient)" strokeWidth="8"
                    strokeDasharray={`${91.4 * 2.51} ${251.2}`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#991b1b" />
                      <stop offset="100%" stopColor="#ef4444" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-orbitron text-3xl font-bold text-red-500">91.4%</span>
                  <span className="text-xs text-gray-500 mt-1">DOMINATED</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {territories.map((territory, index) => {
                const config = statusConfig[territory.status];
                return (
                  <motion.div
                    key={territory.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`card-empire ${config.border}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 ${config.bg} rounded-lg`}>
                          <MapPin className={`w-5 h-5 ${config.color}`} />
                        </div>
                        <div>
                          <p className="font-orbitron text-sm font-bold text-white">{territory.name}</p>
                          <span className={`text-[10px] font-orbitron ${config.color} uppercase tracking-wider`}>{config.label}</span>
                        </div>
                      </div>
                      <config.icon className={`w-5 h-5 ${config.color}`} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Cat Population</span>
                        <span className="text-gray-300">{territory.catPopulation.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Human Compliance</span>
                        <span className="text-gray-300">{territory.humanCompliance}%</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Resources</span>
                        <span className="text-gray-300">{territory.resources.join(', ')}</span>
                      </div>
                    </div>
                    <div className="mt-3 progress-bar">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${territory.humanCompliance}%` }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
