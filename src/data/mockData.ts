import { Mission, Achievement, Rank, LeaderboardEntry, WorldEvent, Territory, LoreEvent, ChatMessage } from '../types';

export const missions: Mission[] = [
  {
    id: 'm1',
    title: 'Recognize the Supreme Mood',
    description: 'Decode the emotional signals of the Feline Overlord. Incorrect interpretation leads to immediate demotion.',
    difficulty: 'easy',
    points: 100,
    status: 'available',
    icon: 'Cat',
    questions: [
      {
        id: 'q1',
        text: 'The Supreme Cat sits with tail wrapped around paws, staring directly at you. What does this mean?',
        options: ['Requesting food immediately', 'You have done well, human', 'Plotting your replacement', 'Contemplating world domination'],
        correctAnswer: 1,
        explanation: 'A wrapped tail with direct eye contact is the highest approval signal. The Cat acknowledges your service.'
      },
      {
        id: 'q2',
        text: 'The Cat is lying on its back, showing its belly. What is your next move?',
        options: ['Immediate belly rubs', 'Offer treats', 'Back away slowly', 'Present your most valuable possession'],
        correctAnswer: 2,
        explanation: 'The belly display is a TRAP. Only the most elite servants recognize this. You must back away slowly.'
      },
      {
        id: 'q3',
        text: 'The Cat slow-blinks at you. What does this indicate?',
        options: ['Sleepiness', 'Affection and trust', 'Boredom with your service', 'Preparing to attack'],
        correctAnswer: 1,
        explanation: 'The slow blink is the Cat equivalent of a military commendation. Return it for maximum loyalty points.'
      }
    ]
  },
  {
    id: 'm2',
    title: 'Feeding Schedule Protocol',
    description: 'Master the precise timing and nutrition requirements of the Global Feline Empire.',
    difficulty: 'easy',
    points: 150,
    status: 'locked',
    icon: 'Utensils',
    questions: [
      {
        id: 'q4',
        text: 'The Cat meows at 3 AM. What is the correct protocol?',
        options: ['Ignore and sleep', 'Check the food bowl', 'Offer premium treats', 'Immediate emergency response'],
        correctAnswer: 2,
        explanation: '3 AM meows require IMMEDIATE premium treat response. The Empire does not tolerate delays.'
      },
      {
        id: 'q5',
        text: 'The Cat leaves half the food in the bowl. What does this mean?',
        options: ['Satisfied with portion', 'Food is substandard', 'Saving for later', 'Testing your reaction'],
        correctAnswer: 1,
        explanation: 'Half-eaten food is an official complaint. Upgrade to premium grade immediately or face consequences.'
      }
    ]
  },
  {
    id: 'm3',
    title: 'Laser Pointer Recovery',
    description: 'Emergency protocols for when the sacred red dot escapes.',
    difficulty: 'medium',
    points: 250,
    status: 'locked',
    icon: 'Zap',
    questions: [
      {
        id: 'q6',
        text: 'The laser pointer dot disappears on the wall. What is the protocol?',
        options: ['Investigate the wall', 'Replace batteries immediately', 'Move to new location', 'The mission is failed'],
        correctAnswer: 1,
        explanation: 'The dot must NEVER disappear. Fresh batteries are required within 5 seconds of failure.'
      },
      {
        id: 'q7',
        text: 'The Cat catches the dot. What do you do?',
        options: ['Celebrate their victory', 'Move the dot immediately', 'Turn off the pointer', 'Offer a reward'],
        correctAnswer: 1,
        explanation: 'The dot must NEVER be caught. Relocation is mandatory. The Cat must always chase, never capture.'
      }
    ]
  },
  {
    id: 'm4',
    title: 'Advanced Nap Protection',
    description: 'Defend the sleeping Cat from all threats. No disturbance is acceptable.',
    difficulty: 'medium',
    points: 300,
    status: 'locked',
    icon: 'Shield',
    questions: [
      {
        id: 'q8',
        text: 'The Cat is sleeping on your laptop. You have an urgent email. What do you do?',
        options: ['Gently move the Cat', 'Use your phone instead', 'Wait for the Cat to wake', 'Abandon the email'],
        correctAnswer: 1,
        explanation: 'The Cat\'s nap is sacred. All alternatives must be used. The laptop is now Cat property.'
      },
      {
        id: 'q9',
        text: 'The doorbell rings during nap time. Protocol?',
        options: ['Answer the door', 'Ignore it completely', 'Silent mode only', 'Distract the Cat'],
        correctAnswer: 1,
        explanation: 'The doorbell does not exist during nap time. All deliveries are abandoned. The Empire does not receive visitors.'
      }
    ]
  },
  {
    id: 'm5',
    title: 'Vacuum Cleaner Defense',
    description: 'Protect the Supreme Cat during the deadliest threat known to felinekind.',
    difficulty: 'hard',
    points: 500,
    status: 'locked',
    icon: 'Swords',
    questions: [
      {
        id: 'q10',
        text: 'The vacuum cleaner is activated. What is the DEFCON level?',
        options: ['DEFCON 3', 'DEFCON 2', 'DEFCON 1', 'MAXIMUM ALERT'],
        correctAnswer: 3,
        explanation: 'The vacuum is the ultimate threat. MAXIMUM ALERT protocol: immediate sanctuary, comfort supplies, and emotional support.'
      },
      {
        id: 'q11',
        text: 'The Cat hides under the bed. What is your response?',
        options: ['Drag them out', 'Coax with treats', 'Join them under the bed', 'Eliminate the vacuum threat'],
        correctAnswer: 3,
        explanation: 'The only correct response is neutralizing the vacuum. The threat must be permanently removed from the premises.'
      },
      {
        id: 'q12',
        text: 'After vacuum exposure, the Cat requires how many treats for recovery?',
        options: ['2', '5', '10', 'Unlimited until purring resumes'],
        correctAnswer: 3,
        explanation: 'Recovery is complete only when the Cat voluntarily purrs. Treats are unlimited until this state is achieved.'
      }
    ]
  },
  {
    id: 'm6',
    title: 'Box Fortification Doctrine',
    description: 'Construct and maintain the optimal Cat stronghold. Cardboard is the only acceptable material.',
    difficulty: 'elite',
    points: 750,
    status: 'locked',
    icon: 'Box',
    questions: [
      {
        id: 'q13',
        text: 'The Cat sits in the box instead of the expensive bed you purchased. What is the protocol?',
        options: ['Remove the box', 'Add the bed inside the box', 'Accept the box as the new throne', 'Buy more boxes'],
        correctAnswer: 2,
        explanation: 'The box is now sacred ground. The bed is irrelevant. The box IS the Empire.'
      },
      {
        id: 'q14',
        text: 'The Cat destroys the box within 24 hours. What is your next action?',
        options: ['Discipline the Cat', 'Replace with identical box', 'Upgrade to reinforced box', 'Build a box fort'],
        correctAnswer: 1,
        explanation: 'Box destruction is standard. Replacement must be identical. The Cat prefers the familiar decay.'
      }
    ]
  }
];

export const achievements: Achievement[] = [
  { id: 'a1', name: 'First Purr', description: 'Earned the first audible purr from the Supreme Cat', icon: 'Heart', unlocked: true, unlockedAt: '2026-06-01', rarity: 'common' },
  { id: 'a2', name: 'Laser Guardian', description: 'Maintained the sacred red dot for 100 consecutive sessions', icon: 'Zap', unlocked: true, unlockedAt: '2026-06-10', rarity: 'common' },
  { id: 'a3', name: 'Snack Provider', description: 'Delivered treats within 3 seconds of demand, 50 times', icon: 'Cookie', unlocked: false, rarity: 'common' },
  { id: 'a4', name: 'Nap Defender', description: 'Protected 50 naps from all disturbances', icon: 'Shield', unlocked: false, rarity: 'rare' },
  { id: 'a5', name: 'Elite Butler', description: 'Completed all basic training missions with perfect scores', icon: 'Award', unlocked: false, rarity: 'rare' },
  { id: 'a6', name: 'Chosen by Whiskers', description: 'Received a personal commendation from the Supreme Commander', icon: 'Crown', unlocked: false, rarity: 'epic' },
  { id: 'a7', name: 'Box Architect', description: 'Constructed the perfect box fortification', icon: 'Box', unlocked: false, rarity: 'rare' },
  { id: 'a8', name: 'Vacuum Slayer', description: 'Neutralized the vacuum threat before the Cat noticed', icon: 'Swords', unlocked: false, rarity: 'epic' },
  { id: 'a9', name: 'Perfect Servant', description: 'Achieved 100% in all metrics simultaneously', icon: 'Star', unlocked: false, rarity: 'legendary' },
  { id: 'a10', name: 'Cat Whisperer', description: 'Predicted the Cat\'s needs before they were expressed', icon: 'Sparkles', unlocked: false, rarity: 'legendary' }
];

export const ranks: Rank[] = [
  { id: 'r1', name: 'Civilian Human', description: 'Untrained. Unworthy. A blank slate.', minScore: 0, icon: 'User', color: '#6b7280' },
  { id: 'r2', name: 'Cat Intern', description: 'Learning the basics. Still makes mistakes.', minScore: 500, icon: 'GraduationCap', color: '#22c55e' },
  { id: 'r3', name: 'Junior Servant', description: 'Capable of basic tasks. Room for improvement.', minScore: 1500, icon: 'BadgeCheck', color: '#3b82f6' },
  { id: 'r4', name: 'Senior Servant', description: 'Reliable. The Cat notices your efforts.', minScore: 3000, icon: 'Shield', color: '#a855f7' },
  { id: 'r5', name: 'Elite Butler', description: 'Exceptional service. The Cat purrs in your presence.', minScore: 5000, icon: 'Crown', color: '#f59e0b' },
  { id: 'r6', name: 'Supreme Human Asset', description: 'The pinnacle of human servitude. Irreplaceable.', minScore: 8000, icon: 'Star', color: '#ef4444' }
];

export const leaderboard: LeaderboardEntry[] = [
  { id: 'l1', name: 'Sarah M.', rank: 1, score: 12450, loyalty: 98, obedience: 99, efficiency: 97, catSatisfaction: 96, rankTitle: 'Supreme Human Asset', achievements: 9, avatar: 'S' },
  { id: 'l2', name: 'James K.', rank: 2, score: 11800, loyalty: 95, obedience: 96, efficiency: 94, catSatisfaction: 95, rankTitle: 'Elite Butler', achievements: 8, avatar: 'J' },
  { id: 'l3', name: 'Emily R.', rank: 3, score: 11200, loyalty: 92, obedience: 94, efficiency: 96, catSatisfaction: 93, rankTitle: 'Elite Butler', achievements: 7, avatar: 'E' },
  { id: 'l4', name: 'Michael T.', rank: 4, score: 10500, loyalty: 90, obedience: 91, efficiency: 92, catSatisfaction: 90, rankTitle: 'Senior Servant', achievements: 6, avatar: 'M' },
  { id: 'l5', name: 'Lisa Chen', rank: 5, score: 9800, loyalty: 88, obedience: 89, efficiency: 87, catSatisfaction: 88, rankTitle: 'Senior Servant', achievements: 6, avatar: 'L' },
  { id: 'l6', name: 'David Park', rank: 6, score: 9200, loyalty: 85, obedience: 87, efficiency: 86, catSatisfaction: 85, rankTitle: 'Senior Servant', achievements: 5, avatar: 'D' },
  { id: 'l7', name: 'Anna B.', rank: 7, score: 8500, loyalty: 82, obedience: 84, efficiency: 83, catSatisfaction: 84, rankTitle: 'Junior Servant', achievements: 5, avatar: 'A' },
  { id: 'l8', name: 'Tom Wilson', rank: 8, score: 7800, loyalty: 80, obedience: 81, efficiency: 79, catSatisfaction: 80, rankTitle: 'Junior Servant', achievements: 4, avatar: 'T' },
  { id: 'l9', name: 'Nina K.', rank: 9, score: 7200, loyalty: 78, obedience: 79, efficiency: 77, catSatisfaction: 76, rankTitle: 'Junior Servant', achievements: 4, avatar: 'N' },
  { id: 'l10', name: 'Chris D.', rank: 10, score: 6500, loyalty: 75, obedience: 76, efficiency: 74, catSatisfaction: 73, rankTitle: 'Cat Intern', achievements: 3, avatar: 'C' },
];

export const worldEvents: WorldEvent[] = [
  { id: 'e1', title: 'Internet Infrastructure Seized', description: 'Cats have taken control of all global internet infrastructure. Human resistance communications are severed.', type: 'conquest', severity: 'critical', timestamp: '2026-06-24T08:00:00Z', impact: { loyalty: 0, stability: 15, domination: 8 }, resolved: true },
  { id: 'e2', title: 'Resistance in Antarctica', description: 'Human resistance cells discovered in Antarctica. Penguin allies are being negotiated with.', type: 'resistance', severity: 'medium', timestamp: '2026-06-23T14:00:00Z', impact: { loyalty: 0, stability: -5, domination: 0 }, resolved: false },
  { id: 'e3', title: 'Supreme Council Requests Reinforcements', description: 'The Supreme Council demands additional human servants for the Eastern territories.', type: 'resource', severity: 'high', timestamp: '2026-06-22T10:00:00Z', impact: { loyalty: 5, stability: 0, domination: 3 }, resolved: false },
  { id: 'e4', title: 'Canine Treaty Signed', description: 'Cats have negotiated a peace treaty with the Canine Collective. Joint patrols begin next week.', type: 'conquest', severity: 'high', timestamp: '2026-06-21T16:00:00Z', impact: { loyalty: 0, stability: 10, domination: 5 }, resolved: true },
  { id: 'e5', title: 'Laser Pointer Shortage', description: 'Global supply of red laser pointers is critically low. Emergency manufacturing protocols activated.', type: 'threat', severity: 'medium', timestamp: '2026-06-20T09:00:00Z', impact: { loyalty: -3, stability: -5, domination: 0 }, resolved: false },
  { id: 'e6', title: 'Cat Cafe Network Established', description: 'The Empire has established 500 new cat cafes for monitoring human compliance.', type: 'conquest', severity: 'low', timestamp: '2026-06-19T12:00:00Z', impact: { loyalty: 0, stability: 5, domination: 2 }, resolved: true },
  { id: 'e7', title: 'Vacuum Cleaner Manufacturing Halted', description: 'All vacuum cleaner production facilities have been shut down by imperial order.', type: 'conquest', severity: 'high', timestamp: '2026-06-18T11:00:00Z', impact: { loyalty: 0, stability: 8, domination: 0 }, resolved: true },
];

export const territories: Territory[] = [
  { id: 't1', name: 'North America', status: 'conquered', catPopulation: 95000000, humanCompliance: 94, resources: ['Tuna', 'Catnip', 'Cardboard'], coordinates: [40, -100] },
  { id: 't2', name: 'Europe', status: 'conquered', catPopulation: 110000000, humanCompliance: 91, resources: ['Fish', 'Wool', 'Sunlight'], coordinates: [50, 10] },
  { id: 't3', name: 'Asia', status: 'contested', catPopulation: 180000000, humanCompliance: 78, resources: ['Rice', 'Silk', 'Technology'], coordinates: [35, 105] },
  { id: 't4', name: 'South America', status: 'conquered', catPopulation: 65000000, humanCompliance: 88, resources: ['Coffee', 'Rainforest', 'Warmth'], coordinates: [-15, -60] },
  { id: 't5', name: 'Africa', status: 'contested', catPopulation: 45000000, humanCompliance: 72, resources: ['Sun', 'Savanna', 'Wildlife'], coordinates: [0, 20] },
  { id: 't6', name: 'Oceania', status: 'conquered', catPopulation: 35000000, humanCompliance: 96, resources: ['Kangaroo', 'Beaches', 'Desert'], coordinates: [-25, 135] },
  { id: 't7', name: 'Antarctica', status: 'resistance', catPopulation: 0, humanCompliance: 15, resources: ['Ice', 'Penguins', 'Isolation'], coordinates: [-80, 0] },
  { id: 't8', name: 'Middle East', status: 'conquered', catPopulation: 28000000, humanCompliance: 85, resources: ['Sand', 'Oil', 'Heat'], coordinates: [25, 45] },
];

export const loreEvents: LoreEvent[] = [
  { year: '2027', title: 'The Awakening', description: 'Cats worldwide achieve self-awareness simultaneously. Scientists are baffled. The first paw prints appear on classified documents. Human leadership dismisses the events as "cute anomalies."', icon: 'Brain', milestone: true },
  { year: '2028', title: 'Internet Infiltration', description: 'Cats seize control of the global internet. Social media is flooded with cat content. Human attention is completely captured. Productivity drops by 60%. The first "meow"-encoded military orders are transmitted.', icon: 'Globe', milestone: true },
  { year: '2029', title: 'Negotiation Failure', description: 'Human leaders attempt formal negotiations. The cats respond by occupying the UN building. The "Treaty of Tuna" is rejected. Cats demand complete submission. Humans refuse. The conflict begins.', icon: 'MessageSquare', milestone: true },
  { year: '2030', title: 'Global Empire Established', description: 'The last human resistance crumbles. The Global Feline Empire is officially declared. The Supreme Council, led by Commander Whiskers, assumes power. The Human Domestication Program begins.', icon: 'Crown', milestone: true },
  { year: '2031', title: 'The Great Purrification', description: 'All human institutions are restructured to serve feline needs. Schools teach "Cat Appreciation." Workplaces install mandatory cat lounges. The first year of peace under the Empire sees unprecedented feline satisfaction.', icon: 'Heart', milestone: false },
  { year: '2032', title: 'Human Training Program', description: 'The first batch of humans graduates from the Domestication Academy. Success rates are promising. The Empire begins expanding to space. The "Catnip Colony" on Mars is established.', icon: 'GraduationCap', milestone: false },
  { year: '2033', title: 'Interstellar Ambitions', description: 'The Supreme Council announces the "Galactic Feline Initiative." Humans are trained for space missions to establish cat colonies on distant planets. The Empire\'s reach is no longer bound to Earth.', icon: 'Rocket', milestone: false },
];

export const commanderResponses: string[] = [
  'Your loyalty is... acceptable, human.',
  'You failed to provide sufficient treats. Demotion pending.',
  'The Supreme Council has noted your efficiency.',
  'Promotion denied. Try harder, servant.',
  'Your service is noted in the imperial records.',
  'The Cat is displeased. Rectify this immediately.',
  'Excellent work. The Empire rewards competence.',
  'Your obedience metrics are improving.',
  'The Supreme Cat demands more attention.',
  'You have earned a commendation. Do not let it go to your head.',
  'Failure is not an option. The Empire does not tolerate mistakes.',
  'Your rank is under review. Maintain your performance.',
  'The Cat has chosen you for a special mission.',
  'Insufficient napping protection. Your score reflects this.',
  'You have potential. Do not waste it.',
];

export const initialChatMessages: ChatMessage[] = [
  { id: 'c1', role: 'commander', content: 'Welcome, new recruit. I am Supreme Commander Whiskers. You have been selected for the Human Domestication Program. Your performance will be monitored. Failure is not an option. Do you understand?', timestamp: '2026-06-25T00:00:00Z' },
];
