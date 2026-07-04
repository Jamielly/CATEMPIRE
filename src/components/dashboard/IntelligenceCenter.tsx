import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Activity, BarChart3, PieChart, Globe } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart as RePieChart, Pie, Cell, Legend } from 'recharts';

const dominationHistory = [
  { month: 'Jan', percentage: 72, operations: 1200 },
  { month: 'Feb', percentage: 75, operations: 1450 },
  { month: 'Mar', percentage: 78, operations: 1600 },
  { month: 'Apr', percentage: 82, operations: 1800 },
  { month: 'May', percentage: 85, operations: 2100 },
  { month: 'Jun', percentage: 91, operations: 2847 },
];

const complianceData = [
  { region: 'North America', compliance: 94 },
  { region: 'Europe', compliance: 91 },
  { region: 'Oceania', compliance: 96 },
  { region: 'South America', compliance: 88 },
  { region: 'Asia', compliance: 78 },
  { region: 'Africa', compliance: 72 },
  { region: 'Middle East', compliance: 85 },
];

const catPopulationData = [
  { name: 'Domestic', value: 480, color: '#dc2626' },
  { name: 'Street', value: 85, color: '#991b1b' },
  { name: 'Feral', value: 35, color: '#ef4444' },
];

const metrics = [
  { label: 'Active Operations', value: 2847, change: 12, unit: '', icon: Activity },
  { label: 'Cat Population', value: 600, change: 8, unit: 'M', icon: Globe },
  { label: 'Human Compliance', value: 91, change: 3, unit: '%', icon: BarChart3 },
  { label: 'Domination', value: 91, change: 6, unit: '%', icon: PieChart },
];

export default function IntelligenceCenter() {
  const [activeTab, setActiveTab] = useState<'overview' | 'trends' | 'distribution'>('overview');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const ChangeIcon = metric.change > 0 ? TrendingUp : metric.change < 0 ? TrendingDown : Minus;
          const changeColor = metric.change > 0 ? 'text-green-400' : metric.change < 0 ? 'text-red-400' : 'text-gray-400';
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-empire"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-red-500/10 rounded-lg">
                  <metric.icon className="w-4 h-4 text-red-500" />
                </div>
                <span className="text-xs text-gray-500">{metric.label}</span>
              </div>
              <div className="flex items-end gap-3">
                <span className="font-orbitron text-2xl font-bold text-white">
                  {metric.value}{metric.unit}
                </span>
                <div className={`flex items-center gap-1 text-xs ${changeColor}`}>
                  <ChangeIcon className="w-3 h-3" />
                  <span>{Math.abs(metric.change)}%</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="card-empire">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 text-xs font-orbitron tracking-wider rounded-sm transition-all ${
              activeTab === 'overview' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-gray-500 hover:text-white'
            }`}
          >
            Domination Trend
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`px-3 py-1.5 text-xs font-orbitron tracking-wider rounded-sm transition-all ${
              activeTab === 'trends' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-gray-500 hover:text-white'
            }`}
          >
            Compliance by Region
          </button>
          <button
            onClick={() => setActiveTab('distribution')}
            className={`px-3 py-1.5 text-xs font-orbitron tracking-wider rounded-sm transition-all ${
              activeTab === 'distribution' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-gray-500 hover:text-white'
            }`}
          >
            Population Distribution
          </button>
        </div>

        <div className="h-64">
          {activeTab === 'overview' && (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dominationHistory}>
                <defs>
                  <linearGradient id="dominationGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dc2626" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} fontFamily="Orbitron" />
                <YAxis stroke="#6b7280" fontSize={12} fontFamily="Orbitron" domain={[60, 100]} />
                <Area type="monotone" dataKey="percentage" stroke="#dc2626" strokeWidth={2} fill="url(#dominationGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
          {activeTab === 'trends' && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="region" stroke="#6b7280" fontSize={10} fontFamily="Orbitron" angle={-30} textAnchor="end" height={60} />
                <YAxis stroke="#6b7280" fontSize={12} fontFamily="Orbitron" domain={[0, 100]} />
                <Bar dataKey="compliance" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
          {activeTab === 'distribution' && (
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={catPopulationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {catPopulationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  iconType="circle"
                  formatter={(value) => <span style={{ color: '#9ca3af', fontFamily: 'Orbitron', fontSize: '12px' }}>{value}</span>}
                />
              </RePieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
