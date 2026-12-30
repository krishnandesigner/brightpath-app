import type { ActivityMeta, ActivityQuestion } from './chapter1Activities';

export const GRANNY_LAPTOP_ACTIVITIES: ActivityMeta[] = [
  {
    id: 'granny-a-true-false',
    badge: 'A',
    title: 'True or False',
    subtitle: 'Read and Answer · Poem check',
    type: 'mcq',
    bgColor: '#F4F1FC',
    accentColor: '#7A739C',
    countLabel: '5 Qs',
    emoji: '💻',
  },
];

export const GRANNY_LAPTOP_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'granny-a-true-false': [
    {
      id: 'gl-a1',
      sectionLabel: 'Read and Answer · A1',
      prompt: 'Granny loves her laptop.',
      visualEmoji: '💻',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Yes! She gazes at it fondly and really thinks it’s nice.',
      xp: 15,
    },
    {
      id: 'gl-a2',
      sectionLabel: 'Read and Answer · A2',
      prompt: 'She likes to blog about nature.',
      visualEmoji: '🌍',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Yes! “Now, soon she’ll start blogging… Hand in hand with Mother Nature, on why our globe is warm!”',
      xp: 15,
    },
    {
      id: 'gl-a3',
      sectionLabel: 'Read and Answer · A3',
      prompt: 'She doesn’t know how to write an email.',
      visualEmoji: '📧',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! The poem says she’ll be in touch on email with family and friends on the net.',
      xp: 15,
    },
    {
      id: 'gl-a4',
      sectionLabel: 'Read and Answer · A4',
      prompt: 'Her fans beg her for her recipes.',
      visualEmoji: '🍳',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Yes! “Begging for her recipes, of fish curries and flans!”',
      xp: 15,
    },
    {
      id: 'gl-a5',
      sectionLabel: 'Read and Answer · A5',
      prompt: 'Her grandchildren don’t like that she is online.',
      visualEmoji: '❤️',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! They say “We’re so happy you’re online, You’re a Granny in a million!”',
      xp: 15,
    },
  ],
};
