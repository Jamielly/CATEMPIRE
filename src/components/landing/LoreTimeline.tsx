import { motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';
import { loreEvents } from '../../data/mockData';

export default function LoreTimeline() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-gradient-red">The Rise of the Empire</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            A timeline of the events that led to the Global Feline Empire.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-red-500 via-red-500/50 to-transparent" />

          {loreEvents.map((event, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={`relative flex items-start gap-6 mb-12 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    event.milestone ? 'bg-red-500 border-red-500' : 'bg-empire-black border-red-500/50'
                  }`}>
                    {event.milestone && (
                      <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-50" />
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                  isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                }`}>
                  <div className={`card-empire hover:border-red-500/30 transition-all ${
                    event.milestone ? 'border-red-500/30' : ''
                  }`}>
                    <div className={`flex items-center gap-3 mb-3 ${
                      isLeft ? 'md:justify-end' : 'md:justify-start'
                    }`}>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-red-500" />
                        <span className="font-orbitron text-lg font-bold text-red-500">{event.year}</span>
                      </div>
                      {event.milestone && (
                        <Sparkles className="w-4 h-4 text-yellow-500" />
                      )}
                    </div>
                    <h3 className="font-orbitron text-sm font-bold text-white mb-2 tracking-wider uppercase">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{event.description}</p>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
