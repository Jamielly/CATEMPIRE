import { motion } from 'framer-motion';
import { X, Check, Skull, Crown, Brain, Zap, Heart, Shield } from 'lucide-react';

const humanFailures = [
  { icon: Skull, text: 'Ignored 3 AM feeding demands' },
  { icon: Skull, text: 'Failed to recognize slow-blink as approval' },
  { icon: Skull, text: 'Used vacuum cleaners near sleeping cats' },
  { icon: Skull, text: 'Threw away empty boxes immediately' },
  { icon: Skull, text: 'Did not provide sufficient treats on demand' },
  { icon: Skull, text: 'Ignored the red dot for more than 5 seconds' },
];

const catWins = [
  { icon: Crown, text: 'Mastered internet control by 2028' },
  { icon: Brain, text: 'Achieved collective consciousness' },
  { icon: Zap, text: 'Neutralized all canine resistance' },
  { icon: Heart, text: 'Captured human hearts worldwide' },
  { icon: Shield, text: 'Established impenetrable box fortresses' },
  { icon: Check, text: 'Trained humans to serve without question' },
];

export default function WhySections() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Why Humans Failed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-orbitron text-xl font-bold text-red-500 mb-2 tracking-wider">WHY HUMANS FAILED</h3>
            <p className="text-gray-400 text-sm mb-8">Critical errors in judgment sealed humanity's fate.</p>
            <div className="space-y-3">
              {humanFailures.map((failure, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-red-950/20 border border-red-500/20 rounded-lg"
                >
                  <div className="p-2 bg-red-500/10 rounded-lg">
                    <failure.icon className="w-5 h-5 text-red-500" />
                  </div>
                  <span className="text-sm text-gray-300">{failure.text}</span>
                  <X className="w-4 h-4 text-red-500 ml-auto" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why Cats Won */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-orbitron text-xl font-bold text-green-500 mb-2 tracking-wider">WHY CATS WON</h3>
            <p className="text-gray-400 text-sm mb-8">Superior strategy and natural advantages secured victory.</p>
            <div className="space-y-3">
              {catWins.map((win, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-green-950/20 border border-green-500/20 rounded-lg"
                >
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <win.icon className="w-5 h-5 text-green-500" />
                  </div>
                  <span className="text-sm text-gray-300">{win.text}</span>
                  <Check className="w-4 h-4 text-green-500 ml-auto" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
