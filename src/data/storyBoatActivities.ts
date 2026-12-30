import type { ActivityMeta, ActivityQuestion } from './chapter1Activities';

export const STORY_BOAT_ACTIVITIES: ActivityMeta[] = [
  {
    id: 't2p-boat-a-read',
    badge: 'A',
    title: 'Read and Answer',
    subtitle: 'Tick the correct answers',
    type: 'mcq',
    bgColor: '#ECF4FD',
    accentColor: '#567996',
    countLabel: '4 Qs',
    emoji: '⛵',
  },
];

export const STORY_BOAT_QUESTIONS: Record<string, ActivityQuestion[]> = {
  't2p-boat-a-read': [
    {
      id: 't2pb-a1',
      sectionLabel: 'Read and Answer · A1',
      prompt: 'Here, ‘climb aboard with me’ means',
      visualEmoji: '📖',
      options: ['get into a boat with me.', 'read a story with me.'],
      correctIndex: 1,
      explanation:
        'The poet uses a “story boat” as an image for reading a story together!',
      xp: 20,
    },
    {
      id: 't2pb-a2',
      sectionLabel: 'Read and Answer · A2',
      prompt: 'Here, ‘sail to anywhere’ suggests',
      visualEmoji: '🌍',
      options: ['sail to any country.', 'go anywhere through stories.'],
      correctIndex: 1,
      explanation:
        'Through imagination in stories, we can visit any place in the world.',
      xp: 20,
    },
    {
      id: 't2pb-a3',
      sectionLabel: 'Read and Answer · A3',
      prompt:
        'The poet suggests that ‘we can learn a lot of stuff’ from sailing a story boat. This means that',
      visualEmoji: '🐘',
      options: [
        'we can learn a lot from stories.',
        'boat journeys can teach us a lot.',
      ],
      correctIndex: 0,
      explanation:
        'The poem gives examples of fun things we learn from reading storybooks.',
      xp: 20,
    },
    {
      id: 't2pb-a4',
      sectionLabel: 'Read and Answer · A4',
      prompt:
        'In the poem, ‘when the summer gets too hot, we’ll sail in seas of snow!’ means that',
      visualEmoji: '❄️',
      options: [
        'we can escape from summer by sailing to cold climates.',
        'when things are uncomfortable, we can lose ourselves in an imaginary world through storybooks.',
      ],
      correctIndex: 1,
      explanation:
        'Storybooks take us into imaginary worlds that help us feel happy even on hot, uncomfortable days.',
      xp: 20,
    },
  ],
};
