import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH36_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk36-a-picture', badge: 'A', title: 'Identify the Hobby', subtitle: 'Name all 8 leisure time hobbies from photos', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '8 Qs', emoji: '🎨' },
  { id: 'gk36-b-match', badge: 'B', title: 'Match Hobby & Clue', subtitle: 'Connect each hobby with what you do', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
];

export const GK_CH36_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk36-m1', left: 'Gardening', right: 'Watering & caring for plants' },
  { id: 'gk36-m2', left: 'Stamp Collecting', right: 'Saving colourful postage stamps' },
  { id: 'gk36-m3', left: 'Dancing', right: 'Moving rhythmically to music' },
  { id: 'gk36-m4', left: 'Painting', right: 'Creating art on canvas with colours' },
  { id: 'gk36-m5', left: 'Cooking', right: 'Preparing tasty dishes in kitchen' },
  { id: 'gk36-m6', left: 'Photography', right: 'Taking pictures with a camera' },
  { id: 'gk36-m7', left: 'Coin Collecting', right: 'Saving rare & old coins' },
  { id: 'gk36-m8', left: 'Singing', right: 'Performing songs with voice & mic' },
];

export const GK_CH36_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk36-a-picture': [
    { id: 'gk36-a1', sectionLabel: 'Identify the Hobby', prompt: 'Look at Picture 1. Identify this hobby:', visualEmoji: '🌷', imageUrl: '/images/gk/gk-ch36-gardening.jpg', options: ['Gardening', 'Painting', 'Cooking', 'Photography'], correctIndex: 0, explanation: 'Picture 1 shows Gardening.', xp: 12 },
    { id: 'gk36-a2', sectionLabel: 'Identify the Hobby', prompt: 'Look at Picture 2. Identify this hobby:', visualEmoji: '✉️', imageUrl: '/images/gk/gk-ch36-stamps.jpg', options: ['Coin Collecting', 'Stamp Collecting', 'Dancing', 'Singing'], correctIndex: 1, explanation: 'Picture 2 shows Stamp Collecting.', xp: 12 },
    { id: 'gk36-a3', sectionLabel: 'Identify the Hobby', prompt: 'Look at Picture 3. Identify this hobby:', visualEmoji: '💃', imageUrl: '/images/gk/gk-ch36-dancing.jpg', options: ['Singing', 'Painting', 'Dancing', 'Cooking'], correctIndex: 2, explanation: 'Picture 3 shows Dancing.', xp: 12 },
    { id: 'gk36-a4', sectionLabel: 'Identify the Hobby', prompt: 'Look at Picture 4. Identify this hobby:', visualEmoji: '🎨', imageUrl: '/images/gk/gk-ch36-painting.jpg', options: ['Painting', 'Photography', 'Gardening', 'Stamp Collecting'], correctIndex: 0, explanation: 'Picture 4 shows Painting.', xp: 12 },
    { id: 'gk36-a5', sectionLabel: 'Identify the Hobby', prompt: 'Look at Picture 5. Identify this hobby:', visualEmoji: '🍳', imageUrl: '/images/gk/gk-ch36-cooking.jpg', options: ['Gardening', 'Cooking', 'Dancing', 'Coin Collecting'], correctIndex: 1, explanation: 'Picture 5 shows Cooking.', xp: 12 },
    { id: 'gk36-a6', sectionLabel: 'Identify the Hobby', prompt: 'Look at Picture 6. Identify this hobby:', visualEmoji: '📷', imageUrl: '/images/gk/gk-ch36-photography.jpg', options: ['Photography', 'Painting', 'Singing', 'Stamp Collecting'], correctIndex: 0, explanation: 'Picture 6 shows Photography.', xp: 12 },
    { id: 'gk36-a7', sectionLabel: 'Identify the Hobby', prompt: 'Look at Picture 7. Identify this hobby:', visualEmoji: '🪙', imageUrl: '/images/gk/gk-ch36-coins.jpg', options: ['Stamp Collecting', 'Cooking', 'Coin Collecting', 'Gardening'], correctIndex: 2, explanation: 'Picture 7 shows Coin Collecting.', xp: 12 },
    { id: 'gk36-a8', sectionLabel: 'Identify the Hobby', prompt: 'Look at Picture 8. Identify this hobby:', visualEmoji: '🎤', imageUrl: '/images/gk/gk-ch36-singing.jpg', options: ['Dancing', 'Singing', 'Photography', 'Painting'], correctIndex: 1, explanation: 'Picture 8 shows Singing.', xp: 12 },
  ],
};
