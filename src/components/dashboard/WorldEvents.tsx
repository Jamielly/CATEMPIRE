import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Swords, Globe, AlertCircle, CheckCircle2, Clock, ChevronDown } from 'lucide-react';
import { worldEvents } from '../../data/mockData';

const typeConfig = {
  conquest: { icon: Globe, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
  resistance: { icon: Swords, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
  resource: { icon: AlertCircle, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  threat: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
};

const severityConfig = {
  low: 'text-gray-400',
  medium: 'text-yellow-400',
  high: 'text-orange-400',
  critical: 'text-red-500',
};

export default function WorldEvents() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('all');

  const filtered = worldEvents.filter((e) => {
    if (filter === 'active') return !e.resolved;
    if (filter === 'resolved') return e.resolved;
    return true;
  });

  return (
    <div className="card-empire">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-orbitron text-sm font-bold tracking-wider text-white">WORLD EVENTS</h3>
        <div className="flex items-center gap-2">
          {(['all', 'active', 'resolved'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2 py-1 text-[10px] font-orbitron tracking-wider uppercase rounded-sm transition-all ${
                filter === f ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-gray-500 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filtered.map((event) => {
          const config = typeConfig[event.type];
          const Icon = config.icon;
          const isExpanded = expanded === event.id;
          return (
            <motion.div
              key={event.id}
              layout
              className={`border rounded-lg p-3 transition-all ${config.border} ${isExpanded ? 'bg-white/5' : ''}`}
            >
              <button
                onClick={() => setExpanded(isExpanded ? null : event.id)}
                className="w-full flex items-center gap-3 text-left"
              >
                <div className={`p-1.5 rounded ${config.bg}`}>
                  <Icon className={`w-4 h-4 ${config.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white truncate">{event.title}</span>
                    <span className={`text-[10px] font-orbitron uppercase ${severityConfig[event.severity]}`}>{event.severity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(event.timestamp).toLocaleDateString()}</span>
                    {event.resolved && (
                      <span className="flex items-center gap-1 text-green-400">
                        <CheckCircle2 className="w-3 h-3" /> Resolved
                      </span>
                    )}
                  </div>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3 mt-3 border-t border-empire-border">
                      <p className="text-sm text-gray-400 mb-3">{event.description}</p>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-empire-dark/50 rounded p-2 text-center">
                          <span className="text-[10px] text-gray-500 block">Loyalty</span>
                          <span className={`text-xs font-orbitron ${event.impact.loyalty > 0 ? 'text-green-400' : event.impact.loyalty < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                            {event.impact.loyalty > 0 ? '+' : ''}{event.impact.loyalty}
                          </span>
                        </div>
                        <div className="bg-empire-dark/50 rounded p-2 text-center">
                          <span className="text-[10px] text-gray-500 block">Stability</span>
                          <span className={`text-xs font-orbitron ${event.impact.stability > 0 ? 'text-green-400' : event.impact.stability < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                            {event.impact.stability > 0 ? '+' : ''}{event.impact.stability}
                          </span>
                        </div>
                        <div className="bg-empire-dark/50 rounded p-2 text-center">
                          <span className="text-[10px] text-gray-500 block">Domination</span>
                          <span className={`text-xs font-orbitron ${event.impact.domination > 0 ? 'text-green-400' : event.impact.domination < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                            {event.impact.domination > 0 ? '+' : ''}{event.impact.domination}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
