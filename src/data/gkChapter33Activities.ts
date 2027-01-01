import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH33_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk33-a-quiz', badge: 'A', title: 'Human Body Quiz', subtitle: 'All 8 body records from Chapter 33', type: 'mcq', bgColor: '#FFF7ED', accentColor: '#C2410C', countLabel: '8 Qs', emoji: '🦴' },
  { id: 'gk33-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each record to the body part', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
  { id: 'gk33-c-info', badge: 'C', title: 'Infopedia Check', subtitle: 'Newborn bones (300) & COVID-19 full form', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '4 Qs', emoji: '💡' },
];

export const GK_CH33_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk33-m1', left: 'Largest muscle', right: 'Gluteus Maximus' },
  { id: 'gk33-m2', left: 'Largest organ', right: 'Skin' },
  { id: 'gk33-m3', left: 'Smallest muscle', right: 'Stapedius' },
  { id: 'gk33-m4', left: 'Largest gland', right: 'Liver' },
  { id: 'gk33-m5', left: 'Largest bone', right: 'Femur' },
  { id: 'gk33-m6', left: 'Bones in adult skeleton', right: '206' },
  { id: 'gk33-m7', left: 'Longest muscle', right: 'Sartorius' },
  { id: 'gk33-m8', left: 'Shortest bone', right: 'Stapes' },
];

export const GK_CH33_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk33-a-quiz': [
    { id: 'gk33-a1', sectionLabel: 'Human Body Quiz', prompt: 'Which is the largest muscle?', visualEmoji: '💪', imageUrl: '/images/gk/gk-ch33-muscular.jpg', options: ['Gluteus Maximus', 'Sartorius', 'Stapedius', 'Bicep'], correctIndex: 0, explanation: 'Gluteus Maximus is the largest muscle.', xp: 12 },
    { id: 'gk33-a2', sectionLabel: 'Human Body Quiz', prompt: 'Which is the largest organ?', visualEmoji: '🧍', options: ['Liver', 'Skin', 'Heart', 'Brain'], correctIndex: 1, explanation: 'Skin is the largest organ.', xp: 12 },
    { id: 'gk33-a3', sectionLabel: 'Human Body Quiz', prompt: 'Which is the smallest muscle?', visualEmoji: '👂', options: ['Stapedius', 'Sartorius', 'Gluteus Maximus', 'Stapes'], correctIndex: 0, explanation: 'Stapedius is the smallest muscle.', xp: 12 },
    { id: 'gk33-a4', sectionLabel: 'Human Body Quiz', prompt: 'Which is the largest gland?', visualEmoji: '🫀', options: ['Skin', 'Liver', 'Heart', 'Lung'], correctIndex: 1, explanation: 'Liver is the largest gland.', xp: 12 },
    { id: 'gk33-a5', sectionLabel: 'Human Body Quiz', prompt: 'Which is the largest bone?', visualEmoji: '🦴', imageUrl: '/images/gk/gk-ch33-skeletal.jpg', options: ['Femur', 'Stapes', 'Rib', 'Skull'], correctIndex: 0, explanation: 'Femur is the largest bone.', xp: 12 },
    { id: 'gk33-a6', sectionLabel: 'Human Body Quiz', prompt: 'How many bones make the adult skeleton?', visualEmoji: '💀', options: ['300', '206', '94', '106'], correctIndex: 1, explanation: 'An adult skeleton has 206 bones.', xp: 12 },
    { id: 'gk33-a7', sectionLabel: 'Human Body Quiz', prompt: 'Which is the longest muscle?', visualEmoji: '🦵', options: ['Sartorius', 'Gluteus Maximus', 'Stapedius', 'Femur'], correctIndex: 0, explanation: 'Sartorius is the longest muscle.', xp: 12 },
    { id: 'gk33-a8', sectionLabel: 'Human Body Quiz', prompt: 'Which is the shortest bone?', visualEmoji: '👂', options: ['Femur', 'Stapes', 'Stapedius', 'Sartorius'], correctIndex: 1, explanation: 'Stapes is the shortest bone.', xp: 12 },
  ],
  'gk33-c-info': [
    { id: 'gk33-c1', sectionLabel: 'Infopedia Check', prompt: 'How many bones does a newborn baby have?', visualEmoji: '👶', options: ['300', '206', '94', '150'], correctIndex: 0, explanation: 'Infopedia: A newborn baby has 300 bones.', xp: 15 },
    { id: 'gk33-c2', sectionLabel: 'Infopedia Check', prompt: 'How many bones fuse together as a baby grows into an adult?', visualEmoji: '🔗', options: ['94', '206', '300', '50'], correctIndex: 0, explanation: '94 bones fuse together (300 - 94 = 206).', xp: 15 },
    { id: 'gk33-c3', sectionLabel: 'Infopedia Check', prompt: 'What is the full form of COVID-19?', visualEmoji: '🦠', options: ['Coronavirus disease 2019', 'Cold Virus 2019', 'Corona Victory 2019', 'Count Virus 2019'], correctIndex: 0, explanation: 'COVID-19 stands for Coronavirus disease 2019.', xp: 15 },
    { id: 'gk33-c4', sectionLabel: 'Infopedia Check', prompt: 'In which year did COVID-19 become a pandemic?', visualEmoji: '🌍', options: ['2020', '2019', '2021', '2018'], correctIndex: 0, explanation: 'Identified in China in 2019 and became a pandemic in 2020.', xp: 12 },
  ],
};
