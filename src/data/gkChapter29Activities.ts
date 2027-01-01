import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH29_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk29-a-picture', badge: 'A', title: 'Identify the Aquatic Sport', subtitle: 'Name all 8 water sports from photos & clues', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '8 Qs', emoji: '🏄' },
  { id: 'gk29-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each water sport to its description', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
];

export const GK_CH29_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk29-m1', left: 'Water Skiing', right: 'Gliding on water, pulled by speed boat' },
  { id: 'gk29-m2', left: 'Parasailing', right: 'Hanging on parachute towed by power boat' },
  { id: 'gk29-m3', left: 'Jet Skiing', right: 'Racing on a one-man watercraft' },
  { id: 'gk29-m4', left: 'Rafting', right: 'Inflated raft on rough water' },
  { id: 'gk29-m5', left: 'Yachting', right: 'Sailing on a yacht' },
  { id: 'gk29-m6', left: 'Boat Racing', right: 'Using power boat in racing' },
  { id: 'gk29-m7', left: 'Wind Surfing', right: 'Sailing on water with sails' },
  { id: 'gk29-m8', left: 'Water Polo', right: 'Playing with a ball in water' },
];

export const GK_CH29_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk29-a-picture': [
    { id: 'gk29-a1', sectionLabel: 'Identify the Aquatic Sport', prompt: 'Gliding on the surface of water, being pulled by a high-speed boat:', visualEmoji: '🎿', imageUrl: '/images/gk/gk-ch29-water-skiing.jpg', options: ['Water Skiing', 'Rafting', 'Yachting', 'Water Polo'], correctIndex: 0, explanation: 'That is Water Skiing.', xp: 12 },
    { id: 'gk29-a2', sectionLabel: 'Identify the Aquatic Sport', prompt: 'Hanging on a parachute and being towed by a power boat:', visualEmoji: '🪂', imageUrl: '/images/gk/gk-ch29-parasailing.jpg', options: ['Jet Skiing', 'Parasailing', 'Wind Surfing', 'Boat Racing'], correctIndex: 1, explanation: 'That is Parasailing.', xp: 12 },
    { id: 'gk29-a3', sectionLabel: 'Identify the Aquatic Sport', prompt: 'Racing on a one-man watercraft:', visualEmoji: '🚤', imageUrl: '/images/gk/gk-ch29-jet-skiing.jpg', options: ['Water Polo', 'Yachting', 'Jet Skiing', 'Rafting'], correctIndex: 2, explanation: 'That is Jet Skiing.', xp: 12 },
    { id: 'gk29-a4', sectionLabel: 'Identify the Aquatic Sport', prompt: 'Sailing in an inflated raft on rough water:', visualEmoji: '🚣', imageUrl: '/images/gk/gk-ch29-rafting.jpg', options: ['Rafting', 'Water Skiing', 'Parasailing', 'Boat Racing'], correctIndex: 0, explanation: 'That is Rafting.', xp: 12 },
    { id: 'gk29-a5', sectionLabel: 'Identify the Aquatic Sport', prompt: 'Sailing on a yacht:', visualEmoji: '⛵', imageUrl: '/images/gk/gk-ch29-yachting.jpg', options: ['Wind Surfing', 'Yachting', 'Jet Skiing', 'Rafting'], correctIndex: 1, explanation: 'That is Yachting.', xp: 12 },
    { id: 'gk29-a6', sectionLabel: 'Identify the Aquatic Sport', prompt: 'Using power boat in racing:', visualEmoji: '🏁', imageUrl: '/images/gk/gk-ch29-boat-racing.jpg', options: ['Boat Racing', 'Water Polo', 'Parasailing', 'Yachting'], correctIndex: 0, explanation: 'That is Boat Racing.', xp: 12 },
    { id: 'gk29-a7', sectionLabel: 'Identify the Aquatic Sport', prompt: 'Sailing on water with sails:', visualEmoji: '🏄', imageUrl: '/images/gk/gk-ch29-wind-surfing.jpg', options: ['Rafting', 'Jet Skiing', 'Wind Surfing', 'Water Skiing'], correctIndex: 2, explanation: 'That is Wind Surfing.', xp: 12 },
    { id: 'gk29-a8', sectionLabel: 'Identify the Aquatic Sport', prompt: 'Playing with a ball in water:', visualEmoji: '🤽', imageUrl: '/images/gk/gk-ch29-water-polo.jpg', options: ['Water Polo', 'Boat Racing', 'Yachting', 'Parasailing'], correctIndex: 0, explanation: 'That is Water Polo.', xp: 12 },
  ],
};
