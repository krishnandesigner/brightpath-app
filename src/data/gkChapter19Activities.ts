import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH19_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk19-a-picture', badge: 'A', title: 'Identify the Pioneer', subtitle: 'All 7 world’s firsts with portraits & clues', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '7 Qs', emoji: '🚀' },
  { id: 'gk19-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each pioneer to their achievement', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '7 Pairs', emoji: '🔗' },
  { id: 'gk19-c-tf', badge: 'C', title: 'True or False', subtitle: 'Space, poles, Everest & traveller check', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '4 Qs', emoji: '⚖️' },
];

export const GK_CH19_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk19-m1', left: 'Yuri Gagarin', right: 'First person to go to space' },
  { id: 'gk19-m2', left: 'Reinhold Messner', right: 'Everest without extra oxygen' },
  { id: 'gk19-m3', left: 'George Washington', right: 'First President of the United States' },
  { id: 'gk19-m4', left: 'Roald Amundsen', right: 'First person to reach the South Pole' },
  { id: 'gk19-m5', left: 'Neil Armstrong', right: 'First person to step on the moon' },
  { id: 'gk19-m6', left: 'Fa-Hien', right: 'First Chinese traveller to India' },
  { id: 'gk19-m7', left: 'Robert Peary', right: 'First person to reach the North Pole' },
];

export const GK_CH19_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk19-a-picture': [
    { id: 'gk19-a1', sectionLabel: 'Identify the Pioneer', prompt: 'Who was the first person to go to space?', visualEmoji: '🚀', imageUrl: '/images/gk/gk-ch19-yuri-gagarin.jpg', options: ['Yuri Gagarin', 'Neil Armstrong', 'Robert Peary', 'Roald Amundsen'], correctIndex: 0, explanation: 'Yuri Gagarin was the first person to go to space.', xp: 15 },
    { id: 'gk19-a2', sectionLabel: 'Identify the Pioneer', prompt: 'Who was the first person to climb Mount Everest without supplemental oxygen?', visualEmoji: '🏔️', imageUrl: '/images/gk/gk-ch19-messner.jpg', options: ['Robert Peary', 'Reinhold Messner', 'George Washington', 'Fa-Hien'], correctIndex: 1, explanation: 'Reinhold Messner climbed Everest without supplemental oxygen.', xp: 15 },
    { id: 'gk19-a3', sectionLabel: 'Identify the Pioneer', prompt: 'Who was the first President of the United States?', visualEmoji: '🇺🇸', imageUrl: '/images/gk/gk-ch19-washington.jpg', options: ['George Washington', 'Roald Amundsen', 'Neil Armstrong', 'Yuri Gagarin'], correctIndex: 0, explanation: 'George Washington was the first President of the United States.', xp: 15 },
    { id: 'gk19-a4', sectionLabel: 'Identify the Pioneer', prompt: 'Who was the first person to reach the South Pole?', visualEmoji: '🧭', imageUrl: '/images/gk/gk-ch19-amundsen.jpg', options: ['Robert Peary', 'Yuri Gagarin', 'Roald Amundsen', 'Reinhold Messner'], correctIndex: 2, explanation: 'Roald Amundsen was the first person to reach the South Pole.', xp: 15 },
    { id: 'gk19-a5', sectionLabel: 'Identify the Pioneer', prompt: 'Who was the first person to step on the moon?', visualEmoji: '🌙', imageUrl: '/images/gk/gk-ch19-armstrong.jpg', options: ['Yuri Gagarin', 'Neil Armstrong', 'George Washington', 'Fa-Hien'], correctIndex: 1, explanation: 'Neil Armstrong was the first person to step on the moon.', xp: 15 },
    { id: 'gk19-a6', sectionLabel: 'Identify the Pioneer', prompt: 'Who was the first Chinese traveller to India?', visualEmoji: '🚶', imageUrl: '/images/gk/gk-ch19-fahien.jpg', options: ['Fa-Hien', 'Roald Amundsen', 'Reinhold Messner', 'Robert Peary'], correctIndex: 0, explanation: 'Fa-Hien was the first Chinese traveller to India.', xp: 15 },
    { id: 'gk19-a7', sectionLabel: 'Identify the Pioneer', prompt: 'Who was the first person to reach the North Pole?', visualEmoji: '❄️', imageUrl: '/images/gk/gk-ch19-peary.jpg', options: ['Roald Amundsen', 'Yuri Gagarin', 'Neil Armstrong', 'Robert Peary'], correctIndex: 3, explanation: 'Robert Peary was the first person to reach the North Pole.', xp: 15 },
  ],
  'gk19-c-tf': [
    { id: 'gk19-c1', sectionLabel: 'True or False', prompt: 'Neil Armstrong was the first person to go to space.', visualEmoji: '🚀', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Yuri Gagarin was first in space. Neil Armstrong was first to step on the moon.', xp: 10 },
    { id: 'gk19-c2', sectionLabel: 'True or False', prompt: 'Roald Amundsen was the first person to reach the South Pole.', visualEmoji: '🧭', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk19-c3', sectionLabel: 'True or False', prompt: 'Robert Peary was the first person to reach the North Pole.', visualEmoji: '❄️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk19-c4', sectionLabel: 'True or False', prompt: 'Fa-Hien was the first Chinese traveller to India.', visualEmoji: '📜', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
