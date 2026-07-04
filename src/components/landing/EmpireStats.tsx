import { motion } from 'framer-motion';
import { Globe, Users, Cat, Target, Shield, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Globe, label: 'Territories Conquered', value: '7 of 8', sub: '87.5% Complete', color: 'text-red-500' },
  { icon: Users, label: 'Human Population', value: '8.2B', sub: '92% Compliant', color: 'text-red-400' },
  { icon: Cat, label: 'Cat Population', value: '600M+', sub: 'Growing Rapidly', color: 'text-red-300' },
  { icon: Target, label: 'Domination Progress', value: '91.4%', sub: 'On Target', color: 'text-red-500' },
  { icon: Shield, label: 'Active Operations', value: '2,847', sub: 'Global Scale', color: 'text-red-400' },
  { icon: TrendingUp, label: 'New Recruits', value: '12,394', sub: 'This Week', color: 'text-red-300' },
];

export default function EmpireStats() {
  return (
    <section id="empire-stats" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-gradient-red">Empire Statistics</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Real-time metrics from the Global Feline Empire command center.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, borderColor: 'rgba(220, 38, 38, 0.3)' }}
              className="card-empire"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-500/10 rounded-lg">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{stat.label}</p>
                  <p className="font-orbitron text-2xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-xs text-gray-400">{stat.sub}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
