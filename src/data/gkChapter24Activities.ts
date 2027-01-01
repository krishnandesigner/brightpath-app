import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH24_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk24-a-quiz1', badge: 'A', title: 'Capitals Quiz (1–8)', subtitle: 'Iran, Germany, Australia, Afghanistan, Greece, China, France & Turkey', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '8 Qs', emoji: '🌍' },
  { id: 'gk24-b-quiz2', badge: 'B', title: 'Capitals Quiz (9–16)', subtitle: 'Russia, Austria, Indonesia, Egypt, Ireland, Bangladesh, Canada & Japan', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '8 Qs', emoji: '🗺️' },
  { id: 'gk24-c-match', badge: 'C', title: 'Match Countries & Capitals', subtitle: 'Interactive pairs practice', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '10 Pairs', emoji: '🔗' },
];

export const GK_CH24_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk24-m1', left: 'Iran', right: 'Tehran' },
  { id: 'gk24-m2', left: 'Germany', right: 'Berlin' },
  { id: 'gk24-m3', left: 'Australia', right: 'Canberra' },
  { id: 'gk24-m4', left: 'Greece', right: 'Athens' },
  { id: 'gk24-m5', left: 'China', right: 'Beijing' },
  { id: 'gk24-m6', left: 'Russia', right: 'Moscow' },
  { id: 'gk24-m7', left: 'Austria', right: 'Vienna' },
  { id: 'gk24-m8', left: 'Egypt', right: 'Cairo' },
  { id: 'gk24-m9', left: 'Canada', right: 'Ottawa' },
  { id: 'gk24-m10', left: 'Japan', right: 'Tokyo' },
];

export const GK_CH24_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk24-a-quiz1': [
    { id: 'gk24-a1', sectionLabel: 'Capitals Quiz (1–8)', prompt: 'Unjumble ARHETN — What is the capital of Iran?', visualEmoji: '🇮🇷', options: ['Tehran', 'Kabul', 'Ankara', 'Cairo'], correctIndex: 0, explanation: 'ARHETN unjumbles to Tehran.', xp: 12 },
    { id: 'gk24-a2', sectionLabel: 'Capitals Quiz (1–8)', prompt: 'Unjumble EBRLIN — What is the capital of Germany?', visualEmoji: '🇩🇪', options: ['Vienna', 'Berlin', 'Paris', 'Dublin'], correctIndex: 1, explanation: 'EBRLIN unjumbles to Berlin.', xp: 12 },
    { id: 'gk24-a3', sectionLabel: 'Capitals Quiz (1–8)', prompt: 'Unjumble NACBEARR — What is the capital of Australia?', visualEmoji: '🇦🇺', options: ['Canberra', 'Ottawa', 'Jakarta', 'Tokyo'], correctIndex: 0, explanation: 'NACBEARR unjumbles to Canberra.', xp: 12 },
    { id: 'gk24-a4', sectionLabel: 'Capitals Quiz (1–8)', prompt: 'Unjumble AKBUL — What is the capital of Afghanistan?', visualEmoji: '🇦🇫', options: ['Dhaka', 'Kabul', 'Tehran', 'Cairo'], correctIndex: 1, explanation: 'AKBUL unjumbles to Kabul.', xp: 12 },
    { id: 'gk24-a5', sectionLabel: 'Capitals Quiz (1–8)', prompt: 'Unjumble EATHNS — What is the capital of Greece?', visualEmoji: '🇬🇷', options: ['Athens', 'Ankara', 'Paris', 'Berlin'], correctIndex: 0, explanation: 'EATHNS unjumbles to Athens.', xp: 12 },
    { id: 'gk24-a6', sectionLabel: 'Capitals Quiz (1–8)', prompt: 'Unjumble EIBINGJ — What is the capital of China?', visualEmoji: '🇨🇳', options: ['Tokyo', 'Jakarta', 'Beijing', 'Dhaka'], correctIndex: 2, explanation: 'EIBINGJ unjumbles to Beijing.', xp: 12 },
    { id: 'gk24-a7', sectionLabel: 'Capitals Quiz (1–8)', prompt: 'Unjumble APRIS — What is the capital of France?', visualEmoji: '🇫🇷', options: ['Paris', 'Berlin', 'Vienna', 'Dublin'], correctIndex: 0, explanation: 'APRIS unjumbles to Paris.', xp: 12 },
    { id: 'gk24-a8', sectionLabel: 'Capitals Quiz (1–8)', prompt: 'Unjumble RANKAA — What is the capital of Turkey?', visualEmoji: '🇹🇷', options: ['Kabul', 'Tehran', 'Ankara', 'Moscow'], correctIndex: 2, explanation: 'RANKAA unjumbles to Ankara.', xp: 12 },
  ],
  'gk24-b-quiz2': [
    { id: 'gk24-b1', sectionLabel: 'Capitals Quiz (9–16)', prompt: 'Unjumble SOMCOW — What is the capital of Russia?', visualEmoji: '🇷🇺', options: ['Moscow', 'Berlin', 'Vienna', 'Ottawa'], correctIndex: 0, explanation: 'SOMCOW unjumbles to Moscow.', xp: 12 },
    { id: 'gk24-b2', sectionLabel: 'Capitals Quiz (9–16)', prompt: 'Unjumble EIVNNA — What is the capital of Austria?', visualEmoji: '🇦🇹', options: ['Athens', 'Vienna', 'Dublin', 'Paris'], correctIndex: 1, explanation: 'EIVNNA unjumbles to Vienna.', xp: 12 },
    { id: 'gk24-b3', sectionLabel: 'Capitals Quiz (9–16)', prompt: 'Unjumble AKJARTA — What is the capital of Indonesia?', visualEmoji: '🇮🇩', options: ['Dhaka', 'Beijing', 'Jakarta', 'Tokyo'], correctIndex: 2, explanation: 'AKJARTA unjumbles to Jakarta.', xp: 12 },
    { id: 'gk24-b4', sectionLabel: 'Capitals Quiz (9–16)', prompt: 'Unjumble ARIOC — What is the capital of Egypt?', visualEmoji: '🇪🇬', options: ['Cairo', 'Kabul', 'Tehran', 'Ankara'], correctIndex: 0, explanation: 'ARIOC unjumbles to Cairo.', xp: 12 },
    { id: 'gk24-b5', sectionLabel: 'Capitals Quiz (9–16)', prompt: 'Unjumble UBLIND — What is the capital of Ireland?', visualEmoji: '🇮🇪', options: ['London', 'Dublin', 'Ottawa', 'Paris'], correctIndex: 1, explanation: 'UBLIND unjumbles to Dublin.', xp: 12 },
    { id: 'gk24-b6', sectionLabel: 'Capitals Quiz (9–16)', prompt: 'Unjumble HADKA — What is the capital of Bangladesh?', visualEmoji: '🇧🇩', options: ['Dhaka', 'Kabul', 'Jakarta', 'Cairo'], correctIndex: 0, explanation: 'HADKA unjumbles to Dhaka.', xp: 12 },
    { id: 'gk24-b7', sectionLabel: 'Capitals Quiz (9–16)', prompt: 'Unjumble TOTAWA — What is the capital of Canada?', visualEmoji: '🇨🇦', options: ['Canberra', 'Ottawa', 'Tokyo', 'Dublin'], correctIndex: 1, explanation: 'TOTAWA unjumbles to Ottawa.', xp: 12 },
    { id: 'gk24-b8', sectionLabel: 'Capitals Quiz (9–16)', prompt: 'Unjumble OKTYO — What is the capital of Japan?', visualEmoji: '🇯🇵', options: ['Beijing', 'Jakarta', 'Tokyo', 'Dhaka'], correctIndex: 2, explanation: 'OKTYO unjumbles to Tokyo.', xp: 12 },
  ],
};
