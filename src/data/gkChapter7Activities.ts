import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH7_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk7-a-picture', badge: 'A', title: 'Identify the Festival', subtitle: 'Look at all 5 harvest celebration photos', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '5 Qs', emoji: '🎉' },
  { id: 'gk7-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each festival to its special detail', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '5 Pairs', emoji: '🔗' },
  { id: 'gk7-c-tf', badge: 'C', title: 'True or False & Infopedia', subtitle: 'Check harvest festival facts', type: 'mcq', bgColor: '#FFF1F2', accentColor: '#BE123C', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH7_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk7-m1', left: 'Bihu', right: 'Traditional harvest folk dance festival' },
  { id: 'gk7-m2', left: 'Baisakhi', right: 'Colourful harvest dance with drums' },
  { id: 'gk7-m3', left: 'Pongal', right: 'Harvest feast served on banana leaf' },
  { id: 'gk7-m4', left: 'Onam', right: 'State festival of Kerala' },
  { id: 'gk7-m5', left: 'Basant Panchami', right: 'Bright yellow spring celebration' },
];

export const GK_CH7_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk7-a-picture': [
    { id: 'gk7-a1', sectionLabel: 'Identify the Festival', prompt: 'Look at Picture 1. Identify this harvest festival:', visualEmoji: '💃', imageUrl: '/images/gk/gk-ch7-bihu.jpg', options: ['Bihu', 'Pongal', 'Onam', 'Baisakhi'], correctIndex: 0, explanation: 'Picture 1 shows Bihu.', xp: 15 },
    { id: 'gk7-a2', sectionLabel: 'Identify the Festival', prompt: 'Look at Picture 2. Which vibrant festival with drums is this?', visualEmoji: '🥁', imageUrl: '/images/gk/gk-ch7-baisakhi.jpg', options: ['Onam', 'Baisakhi', 'Basant Panchami', 'Pongal'], correctIndex: 1, explanation: 'Picture 2 shows Baisakhi.', xp: 15 },
    { id: 'gk7-a3', sectionLabel: 'Identify the Festival', prompt: 'Look at Picture 3. Which harvest feast festival is this?', visualEmoji: '🍲', imageUrl: '/images/gk/gk-ch7-pongal.jpg', options: ['Bihu', 'Basant Panchami', 'Pongal', 'Baisakhi'], correctIndex: 2, explanation: 'Picture 3 shows Pongal.', xp: 15 },
    { id: 'gk7-a4', sectionLabel: 'Identify the Festival', prompt: 'Look at Picture 4. It is the State festival of Kerala, also called ‘Festival of Rain Flowers’:', visualEmoji: '🌼', imageUrl: '/images/gk/gk-ch7-onam.jpg', options: ['Onam', 'Bihu', 'Pongal', 'Baisakhi'], correctIndex: 0, explanation: 'Picture 4 shows Onam.', xp: 15 },
    { id: 'gk7-a5', sectionLabel: 'Identify the Festival', prompt: 'Look at Picture 5. Identify this bright yellow spring festival:', visualEmoji: '💛', imageUrl: '/images/gk/gk-ch7-basant.jpg', options: ['Pongal', 'Onam', 'Baisakhi', 'Basant Panchami'], correctIndex: 3, explanation: 'Picture 5 shows Basant Panchami.', xp: 15 },
  ],
  'gk7-c-tf': [
    { id: 'gk7-c1', sectionLabel: 'True or False & Infopedia', prompt: 'Onam is the State festival of Kerala.', visualEmoji: '🌴', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk7-c2', sectionLabel: 'True or False & Infopedia', prompt: 'Onam is also called the ‘Festival of Rain Flowers’.', visualEmoji: '🌸', options: ['True', 'False'], correctIndex: 0, explanation: 'True! That is the exact Infopedia fact.', xp: 10 },
    { id: 'gk7-c3', sectionLabel: 'True or False & Infopedia', prompt: 'Harvest is celebrated when the crops are ripe and have been gathered.', visualEmoji: '🌾', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk7-c4', sectionLabel: 'True or False & Infopedia', prompt: 'Which festival is called the ‘Festival of Rain Flowers’?', visualEmoji: '🌺', options: ['Onam', 'Bihu', 'Pongal', 'Basant Panchami'], correctIndex: 0, explanation: 'Infopedia: Onam is the State festival of Kerala, also called the ‘Festival of Rain Flowers’.', xp: 15 },
    { id: 'gk7-c5', sectionLabel: 'True or False & Infopedia', prompt: 'Bihu is NOT a harvest festival.', visualEmoji: '🥁', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Bihu is one of the five harvest festivals in Chapter 7.', xp: 10 },
  ],
};
