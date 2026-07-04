export interface Mission {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'elite';
  points: number;
  status: 'locked' | 'available' | 'in_progress' | 'completed';
  icon: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface Rank {
  id: string;
  name: string;
  description: string;
  minScore: number;
  icon: string;
  color: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  rank: number;
  score: number;
  loyalty: number;
  obedience: number;
  efficiency: number;
  catSatisfaction: number;
  rankTitle: string;
  achievements: number;
  avatar: string;
}

export interface WorldEvent {
  id: string;
  title: string;
  description: string;
  type: 'conquest' | 'resistance' | 'resource' | 'threat';
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  impact: {
    loyalty: number;
    stability: number;
    domination: number;
  };
  resolved: boolean;
}

export interface Territory {
  id: string;
  name: string;
  status: 'conquered' | 'contested' | 'resistance' | 'neutral';
  catPopulation: number;
  humanCompliance: number;
  resources: string[];
  coordinates: [number, number];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'commander';
  content: string;
  timestamp: string;
}

export interface UserProfile {
  name: string;
  rank: string;
  score: number;
  loyalty: number;
  obedience: number;
  efficiency: number;
  catSatisfaction: number;
  missionsCompleted: number;
  totalPoints: number;
  achievements: string[];
  currentMission: string | null;
}

export interface IntelligenceMetric {
  label: string;
  value: number;
  maxValue: number;
  change: number;
  unit: string;
}

export interface LoreEvent {
  year: string;
  title: string;
  description: string;
  icon: string;
  milestone: boolean;
}
