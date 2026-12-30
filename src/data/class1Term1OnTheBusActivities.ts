import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const C1T1_ON_THE_BUS_ACTIVITIES: ActivityMeta[] = [
  {
    id: 'c1t1-bus-a-tick',
    badge: 'A',
    title: 'Read and Answer',
    subtitle: 'Tick the correct answers about the bus',
    type: 'mcq',
    bgColor: '#FEF2E8',
    accentColor: '#C46A2C',
    countLabel: '3 Qs',
    emoji: '🚌',
  },
  {
    id: 'c1t1-bus-b-match',
    badge: 'B',
    title: 'Match the Bus Sounds',
    subtitle: 'Wipers, babies, children & door',
    type: 'match',
    bgColor: '#FEF9E6',
    accentColor: '#9A884A',
    countLabel: '4 Pairs',
    emoji: '🎶',
  },
];

export const C1T1_BUS_MATCH_PAIRS: MatchPair[] = [
  { id: 'bs1', left: 'The wipers on the bus go', right: 'swish, swish, swish.' },
  { id: 'bs2', left: 'The babies on the bus go', right: 'waa, waa, waa.' },
  { id: 'bs3', left: 'The children on the bus go', right: 'chatter, chatter, chatter.' },
  { id: 'bs4', left: 'The door on the bus goes', right: 'open and shut.' },
];

export const C1T1_ON_THE_BUS_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'c1t1-bus-a-tick': [
    {
      id: 'c1t1-bus-a1',
      sectionLabel: 'A · Read and Answer',
      prompt: 'The ______ on the bus go round and round.',
      visualEmoji: '🚌',
      imageUrl: '/images/c1-on-the-bus-front.jpg',
      options: ['lights', 'wheels'],
      correctIndex: 1,
      explanation: 'The wheels on the bus go round and round.',
      xp: 10,
    },
    {
      id: 'c1t1-bus-a2',
      sectionLabel: 'A · Read and Answer',
      prompt: 'The bus goes through the ______ .',
      visualEmoji: '🏘️',
      imageUrl: '/images/c1-on-the-bus-main.jpg',
      options: ['village', 'town'],
      correctIndex: 1,
      explanation: '“All through the town.”',
      xp: 10,
    },
    {
      id: 'c1t1-bus-a3',
      sectionLabel: 'A · Read and Answer',
      prompt: 'The horn on the bus goes ______ .',
      visualEmoji: '📣',
      imageUrl: '/images/c1-on-the-bus-front.jpg',
      options: ['pom, pom, pom', 'ding-dong'],
      correctIndex: 0,
      explanation: 'The horn on the bus goes pom! pom! pom!',
      xp: 10,
    },
  ],
};
