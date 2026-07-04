import HeroSection from './HeroSection';
import EmpireStats from './EmpireStats';
import LeaderboardPreview from './LeaderboardPreview';
import ExpansionProgress from './ExpansionProgress';
import WhySections from './WhySections';
import LoreTimeline from './LoreTimeline';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="relative">
      <HeroSection onBegin={() => onNavigate('dashboard')} />
      <div className="relative z-10">
        <EmpireStats />
        <LeaderboardPreview onNavigate={() => onNavigate('leaderboard')} />
        <ExpansionProgress />
        <WhySections />
        <LoreTimeline />
      </div>
      <section className="relative py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="section-title text-gradient-red mb-6">Ready to Serve?</h2>
          <p className="text-gray-400 text-sm mb-8">
            The Empire needs you. Enter the Human Domestication Program and begin your journey.
          </p>
          <button onClick={() => onNavigate('dashboard')} className="btn-empire">
            Begin Training
          </button>
        </div>
      </section>
      <footer className="relative py-12 border-t border-empire-border text-center">
        <p className="text-xs text-gray-600 font-orbitron tracking-wider">
          GLOBAL FELINE EMPIRE - HUMAN DOMESTICATION PROGRAM - CLASSIFIED
        </p>
        <p className="text-xs text-gray-700 mt-2">
          Unauthorized access is punishable by immediate replacement.
        </p>
      </footer>
    </div>
  );
}
