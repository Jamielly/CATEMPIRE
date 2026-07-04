import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, AlertTriangle, CheckCircle2, Shield, Swords } from 'lucide-react';
import { territories } from '../../data/mockData';
import type { Territory } from '../../types';

const statusIcons = {
  conquered: CheckCircle2,
  contested: Swords,
  resistance: Shield,
  neutral: MapPin,
};

const statusColors = {
  conquered: 'text-green-500',
  contested: 'text-yellow-500',
  resistance: 'text-red-500',
  neutral: 'text-gray-500',
};

const statusBorders = {
  conquered: 'border-green-500/30',
  contested: 'border-yellow-500/30',
  resistance: 'border-red-500/30',
  neutral: 'border-gray-500/30',
};

export default function WorldMap() {
  const [selected, setSelected] = useState<Territory | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 card-empire">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-orbitron text-sm font-bold tracking-wider text-white">TERRITORIAL MAP</h3>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1 text-green-400"><span className="w-2 h-2 rounded-full bg-green-500" /> Conquered</span>
            <span className="flex items-center gap-1 text-yellow-400"><span className="w-2 h-2 rounded-full bg-yellow-500" /> Contested</span>
            <span className="flex items-center gap-1 text-red-400"><span className="w-2 h-2 rounded-full bg-red-500" /> Resistance</span>
          </div>
        </div>
        <div className="relative aspect-[2/1] bg-empire-dark rounded-lg overflow-hidden">
          <svg viewBox="0 0 360 180" className="w-full h-full">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(220,38,38,0.05)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="360" height="180" fill="url(#grid)" />
            {/* Simplified world map dots for territories */}
            {territories.map((t) => {
              const cx = ((t.coordinates[1] + 180) / 360) * 360;
              const cy = ((-t.coordinates[0] + 90) / 180) * 180;
              const color = t.status === 'conquered' ? '#22c55e' : t.status === 'contested' ? '#eab308' : '#ef4444';
              return (
                <g key={t.id}>
                  <circle cx={cx} cy={cy} r={6} fill={color} opacity="0.3" className="animate-pulse" />
                  <circle cx={cx} cy={cy} r={3} fill={color} />
                  <circle cx={cx} cy={cy} r={12} fill="none" stroke={color} strokeWidth="0.5" opacity="0.5" />
                  <text x={cx} y={cy - 12} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="5" fontFamily="Orbitron">{t.name}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          {territories.map((t) => {
            const Icon = statusIcons[t.status];
            return (
              <button
                key={t.id}
                onClick={() => setSelected(t)}
                className={`p-3 rounded-lg border transition-all text-left ${
                  selected?.id === t.id ? 'border-red-500/50 bg-red-500/10' : 'border-empire-border hover:border-red-500/30'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={`w-3 h-3 ${statusColors[t.status]}`} />
                  <span className="text-xs font-orbitron text-white">{t.name}</span>
                </div>
                <span className="text-[10px] text-gray-500">{t.humanCompliance}% compliance</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="card-empire">
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg ${statusColors[selected.status].replace('text-', 'bg-').replace('500', '500/10')}`}>
                  {(() => {
                    const Icon = statusIcons[selected.status];
                    return <Icon className={`w-5 h-5 ${statusColors[selected.status]}`} />;
                  })()}
                </div>
                <div>
                  <h3 className="font-orbitron text-sm font-bold text-white">{selected.name}</h3>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider">{selected.status}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Cat Population</span>
                  <span className="text-white font-orbitron">{selected.catPopulation.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Human Compliance</span>
                  <span className="text-white font-orbitron">{selected.humanCompliance}%</span>
                </div>
                <div className="space-y-2">
                  <span className="text-xs text-gray-500">Key Resources</span>
                  <div className="flex flex-wrap gap-2">
                    {selected.resources.map((r) => (
                      <span key={r} className="px-2 py-1 text-[10px] bg-red-500/10 text-red-400 rounded border border-red-500/20">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-empire-border">
                  <div className="flex items-center gap-2 text-xs text-yellow-500">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Active operations in this region</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full text-center py-12"
            >
              <MapPin className="w-8 h-8 text-gray-600 mb-3" />
              <p className="text-sm text-gray-500">Select a territory to view details</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
