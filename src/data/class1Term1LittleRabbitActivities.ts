import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const C1T1_LITTLE_RABBIT_ACTIVITIES: ActivityMeta[] = [
  {
    id: 'c1t1-rabbit-match',
    badge: 'A',
    title: 'Match the Actions',
    subtitle: 'Rabbit, ears, nose & eyes',
    type: 'match',
    bgColor: '#EEF6F1',
    accentColor: '#4E8A6E',
    countLabel: '4 Pairs',
    emoji: '🐰',
  },
  {
    id: 'c1t1-rabbit-quiz',
    badge: 'B',
    title: 'Poem Recall',
    subtitle: 'Quick lines from The Little Rabbit',
    type: 'mcq',
    bgColor: '#FEF9E6',
    accentColor: '#9A884A',
    countLabel: '4 Qs',
    emoji: '🌸',
  },
];

export const C1T1_RABBIT_ACTION_MATCH_PAIRS: MatchPair[] = [
  { id: 'rb1', left: '🐰 Little rabbit', right: 'hop, hop, hop' },
  { id: 'rb2', left: '👂 His ears', right: 'flop, flop, flop' },
  { id: 'rb3', left: '👃 His nose', right: 'wink, wink, wink' },
  { id: 'rb4', left: '👀 His eyes', right: 'blink, blink, blink' },
];

export const C1T1_LITTLE_RABBIT_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'c1t1-rabbit-quiz': [
    {
      id: 'c1t1-rb1',
      sectionLabel: 'Reading for Fun · The Little Rabbit',
      prompt: '“I saw a little rabbit go ______ .”',
      visualEmoji: '🐰',
      imageUrl: '/images/c1-little-rabbit.jpg',
      options: ['hop, hop, hop', 'flop, flop, flop', 'wink, wink, wink', 'blink, blink, blink'],
      correctIndex: 0,
      explanation: 'I saw a little rabbit go hop, hop, hop.',
      xp: 10,
    },
    {
      id: 'c1t1-rb2',
      sectionLabel: 'Reading for Fun · The Little Rabbit',
      prompt: '“I saw his ears go ______ .”',
      visualEmoji: '👂',
      imageUrl: '/images/c1-little-rabbit.jpg',
      options: ['flop, flop, flop', 'hop, hop, hop', 'wink, wink, wink', 'blink, blink, blink'],
      correctIndex: 0,
      explanation: 'I saw his ears go flop, flop, flop.',
      xp: 10,
    },
    {
      id: 'c1t1-rb3',
      sectionLabel: 'Reading for Fun · The Little Rabbit',
      prompt: '“I saw his nose go ______ .”',
      visualEmoji: '👃',
      imageUrl: '/images/c1-little-rabbit.jpg',
      options: ['wink, wink, wink', 'blink, blink, blink', 'hop, hop, hop', 'flop, flop, flop'],
      correctIndex: 0,
      explanation: 'I saw his nose go wink, wink, wink.',
      xp: 10,
    },
    {
      id: 'c1t1-rb4',
      sectionLabel: 'Reading for Fun · The Little Rabbit',
      prompt: 'What did the little rabbit do when the girl asked him to stay?',
      visualEmoji: '🏃',
      imageUrl: '/images/c1-little-rabbit.jpg',
      options: ['He looked at her and hopped away', 'He went to sleep', 'He sang a song', 'He climbed a tree'],
      correctIndex: 0,
      explanation: '“He looked at me and he hopped away.”',
      xp: 10,
    },
  ],
};
