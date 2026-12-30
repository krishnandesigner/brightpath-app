import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const SNAKE_MOVEMENT_PAIRS: MatchPair[] = [
  { id: 'sm1', left: 'ducks', right: 'swim' },
  { id: 'sm2', left: 'tigers', right: 'spring' },
  { id: 'sm3', left: 'frogs', right: 'leap' },
  { id: 'sm4', left: 'snakes', right: 'slither' },
  { id: 'sm5', left: 'crows', right: 'fly' },
];

export const SNAKE_SOUND_PAIRS: MatchPair[] = [
  { id: 'ss1', left: 'ducks', right: 'quack' },
  { id: 'ss2', left: 'tigers', right: 'roar' },
  { id: 'ss3', left: 'frogs', right: 'croak' },
  { id: 'ss4', left: 'snakes', right: 'hiss' },
  { id: 'ss5', left: 'crows', right: 'caw' },
];

export const SILENT_SNAKE_ACTIVITIES: ActivityMeta[] = [
  {
    id: 't2p-snake-a-read',
    badge: 'A',
    title: 'Read and Answer',
    subtitle: 'Complete the sentences from the poem',
    type: 'mcq',
    bgColor: '#EEF6F1',
    accentColor: '#4E8A6E',
    countLabel: '5 Qs',
    emoji: '🐍',
  },
  {
    id: 't2p-snake-c1-movement',
    badge: 'C1',
    title: 'Match Animal & Movement',
    subtitle: 'Pair each animal with how it moves',
    type: 'match',
    bgColor: '#EFF7F6',
    accentColor: '#4D8E88',
    countLabel: '5 Pairs',
    emoji: '🐸',
  },
  {
    id: 't2p-snake-c2-sound',
    badge: 'C2',
    title: 'Match Animal & Sound',
    subtitle: 'Pair each animal with its sound',
    type: 'match',
    bgColor: '#FEF9E6',
    accentColor: '#9A884A',
    countLabel: '5 Pairs',
    emoji: '🦆',
  },
];

export const SILENT_SNAKE_QUESTIONS: Record<string, ActivityQuestion[]> = {
  't2p-snake-a-read': [
    {
      id: 't2ps-a1',
      sectionLabel: 'Read and Answer · A1',
      prompt: 'Birds _______________.',
      visualEmoji: '🐦',
      options: [
        'go fluttering in the air.',
        'run and skip.',
        'rise and dip.',
      ],
      correctIndex: 0,
      explanation: 'The poem begins: “The birds go fluttering in the air,”',
      xp: 15,
    },
    {
      id: 't2ps-a2',
      sectionLabel: 'Read and Answer · A2',
      prompt: 'Rabbits _______________.',
      visualEmoji: '🐇',
      options: [
        'race along the bough.',
        'run and skip.',
        'say ‘croak!’',
      ],
      correctIndex: 1,
      explanation: 'Line 2 says: “The rabbits run and skip.”',
      xp: 15,
    },
    {
      id: 't2ps-a3',
      sectionLabel: 'Read and Answer · A3',
      prompt: 'Squirrels _______________.',
      visualEmoji: '🐿️',
      options: [
        'go creepy-creep.',
        'rise and dip.',
        'race along the bough.',
      ],
      correctIndex: 2,
      explanation: 'Line 3 says: “Brown squirrels race along the bough,”',
      xp: 15,
    },
    {
      id: 't2ps-a4',
      sectionLabel: 'Read and Answer · A4',
      prompt: 'Mayflies _______________.',
      visualEmoji: '🪰',
      options: [
        'rise and dip.',
        'run and skip.',
        'say ‘croak!’',
      ],
      correctIndex: 0,
      explanation: 'Line 4 says: “The mayflies rise and dip.”',
      xp: 15,
    },
    {
      id: 't2ps-a5',
      sectionLabel: 'Read and Answer · A5',
      prompt: 'Frogs _______________.',
      visualEmoji: '🐸',
      options: [
        'hum quietly.',
        'say ‘croak!’',
        'go fluttering in the air.',
      ],
      correctIndex: 1,
      explanation: 'Stanza 2 says: “The squirrels chat, the frogs say ‘croak!’”',
      xp: 15,
    },
  ],
};
