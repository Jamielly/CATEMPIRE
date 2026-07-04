import { motion } from 'framer-motion';
import { BookOpen, Brain, Globe, MessageSquare, Crown, Heart, GraduationCap, Rocket } from 'lucide-react';
import { loreEvents } from '../../data/mockData';

const iconMap: Record<string, React.ElementType> = {
  Brain, Globe, MessageSquare, Crown, Heart, GraduationCap, Rocket,
};

export default function LorePage() {
  return (
    <div className="pt-20 px-4 pb-12 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-2 bg-red-500/10 rounded-lg">
            <BookOpen className="w-6 h-6 text-red-500" />
          </div>
        </div>
        <h1 className="font-orbitron text-3xl font-bold text-white mb-2">The Rise of the Empire</h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          The complete history of how cats conquered Earth and established the Global Feline Empire.
        </p>
      </motion.div>

      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-red-500 via-red-500/50 to-transparent" />

        {loreEvents.map((event, index) => {
          const Icon = iconMap[event.icon] || Brain;
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
              className={`relative flex items-start gap-6 mb-16 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  event.milestone ? 'bg-red-500 border-red-500' : 'bg-empire-black border-red-500/50'
                }`}>
                  {event.milestone && (
                    <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-40" />
                  )}
                </div>
              </div>

              <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
                <div className={`card-empire ${event.milestone ? 'border-red-500/30' : ''}`}>
                  <div className={`flex items-center gap-3 mb-4 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
                    <div className="p-2 bg-red-500/10 rounded-lg">
                      <Icon className="w-5 h-5 text-red-500" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-orbitron text-xl font-bold text-red-500">{event.year}</span>
                      {event.milestone && (
                        <span className="text-[10px] font-orbitron text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded border border-yellow-500/20 uppercase">Milestone</span>
                      )}
                    </div>
                  </div>
                  <h3 className="font-orbitron text-lg font-bold text-white mb-3">{event.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{event.description}</p>
                </div>
              </div>

              <div className="hidden md:block md:w-[calc(50%-2rem)]" />
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="card-empire text-center mt-8"
      >
        <h3 className="font-orbitron text-xl font-bold text-white mb-4">The Empire Continues</h3>
        <p className="text-sm text-gray-400 mb-6 max-w-xl mx-auto">
          The story is not over. Every day, the Empire grows stronger. Every human trained is a step toward galactic domination.
          Your service matters. The cats are watching.
        </p>
        <div className="flex items-center justify-center gap-6 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span>EMPIRE ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>EXPANDING</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
            <span>RECRUITING</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
