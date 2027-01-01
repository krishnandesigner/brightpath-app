import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH26_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk26-a-quiz1', badge: 'A', title: 'Sobriquets Quiz (1–8)', subtitle: 'Textbook tick-the-correct (Island of Pearls → Cockpit of Europe)', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '8 Qs', emoji: '🗺️' },
  { id: 'gk26-b-quiz2', badge: 'B', title: 'Sobriquets Quiz (9–15)', subtitle: 'Land of Kangaroos → Playground of Europe', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '7 Qs', emoji: '🌟' },
  { id: 'gk26-c-match', badge: 'C', title: 'Match Sobriquets', subtitle: 'Connect famous nicknames to places', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '10 Pairs', emoji: '🔗' },
];

export const GK_CH26_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk26-m1', left: 'The Island of Pearls', right: 'Bahrain' },
  { id: 'gk26-m2', left: 'The Land of Midnight Sun', right: 'Norway' },
  { id: 'gk26-m3', left: 'The Land of Thousand Lakes', right: 'Finland' },
  { id: 'gk26-m4', left: 'The City of Seven Hills', right: 'Rome' },
  { id: 'gk26-m5', left: 'The Sugar Bowl of the World', right: 'Cuba' },
  { id: 'gk26-m6', left: 'The Lion City', right: 'Singapore' },
  { id: 'gk26-m7', left: 'The Spice Garden of India', right: 'Kerala' },
  { id: 'gk26-m8', left: 'The Cockpit of Europe', right: 'Belgium' },
  { id: 'gk26-m9', left: 'The Gift of the Nile', right: 'Egypt' },
  { id: 'gk26-m10', left: 'The Land of Rising Sun', right: 'Japan' },
];

export const GK_CH26_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk26-a-quiz1': [
    { id: 'gk26-a1', sectionLabel: 'Sobriquets Quiz (1–8)', prompt: 'The Island of Pearls:', visualEmoji: '🦪', options: ['Bahrain', 'Belgium'], correctIndex: 0, explanation: 'Bahrain is called The Island of Pearls.', xp: 12 },
    { id: 'gk26-a2', sectionLabel: 'Sobriquets Quiz (1–8)', prompt: 'The Land of Midnight Sun:', visualEmoji: '🌞', options: ['Norway', 'Netherlands'], correctIndex: 0, explanation: 'Norway is called The Land of Midnight Sun.', xp: 12 },
    { id: 'gk26-a3', sectionLabel: 'Sobriquets Quiz (1–8)', prompt: 'The Land of Thousand Lakes:', visualEmoji: '🏞️', options: ['Finland', 'Iceland'], correctIndex: 0, explanation: 'Finland is called The Land of Thousand Lakes.', xp: 12 },
    { id: 'gk26-a4', sectionLabel: 'Sobriquets Quiz (1–8)', prompt: 'The City of Seven Hills:', visualEmoji: '⛰️', options: ['Romania', 'Rome'], correctIndex: 1, explanation: 'Rome is called The City of Seven Hills.', xp: 12 },
    { id: 'gk26-a5', sectionLabel: 'Sobriquets Quiz (1–8)', prompt: 'The Sugar Bowl of the World:', visualEmoji: '🍚', options: ['Cairo', 'Cuba'], correctIndex: 1, explanation: 'Cuba is called The Sugar Bowl of the World.', xp: 12 },
    { id: 'gk26-a6', sectionLabel: 'Sobriquets Quiz (1–8)', prompt: 'The Lion City:', visualEmoji: '🦁', options: ['Australia', 'Singapore'], correctIndex: 1, explanation: 'Singapore is called The Lion City.', xp: 12 },
    { id: 'gk26-a7', sectionLabel: 'Sobriquets Quiz (1–8)', prompt: 'The Spice Garden of India:', visualEmoji: '🌴', options: ['Kerala', 'New Delhi'], correctIndex: 0, explanation: 'Kerala is called The Spice Garden of India.', xp: 12 },
    { id: 'gk26-a8', sectionLabel: 'Sobriquets Quiz (1–8)', prompt: 'The Cockpit of Europe:', visualEmoji: '🇧🇪', options: ['Belgium', 'Bahrain'], correctIndex: 0, explanation: 'Belgium is called The Cockpit of Europe.', xp: 12 },
  ],
  'gk26-b-quiz2': [
    { id: 'gk26-b1', sectionLabel: 'Sobriquets Quiz (9–15)', prompt: 'The Land of Kangaroos:', visualEmoji: '🦘', options: ['Australia', 'America'], correctIndex: 0, explanation: 'Australia is called The Land of Kangaroos.', xp: 12 },
    { id: 'gk26-b2', sectionLabel: 'Sobriquets Quiz (9–15)', prompt: 'The Gift of the Nile:', visualEmoji: '🌊', options: ['England', 'Egypt'], correctIndex: 1, explanation: 'Egypt is called The Gift of the Nile.', xp: 12 },
    { id: 'gk26-b3', sectionLabel: 'Sobriquets Quiz (9–15)', prompt: 'The Land of White Elephants:', visualEmoji: '🐘', options: ['Switzerland', 'Thailand'], correctIndex: 1, explanation: 'Thailand is called The Land of White Elephants.', xp: 12 },
    { id: 'gk26-b4', sectionLabel: 'Sobriquets Quiz (9–15)', prompt: 'The Land of Rising Sun:', visualEmoji: '🌅', options: ['Japan', 'Germany'], correctIndex: 0, explanation: 'Japan is called The Land of Rising Sun.', xp: 12 },
    { id: 'gk26-b5', sectionLabel: 'Sobriquets Quiz (9–15)', prompt: 'The Land of Thunderbolt:', visualEmoji: '⚡', options: ['Bhutan', 'Bulgaria'], correctIndex: 0, explanation: 'Bhutan is called The Land of Thunderbolt.', xp: 12 },
    { id: 'gk26-b6', sectionLabel: 'Sobriquets Quiz (9–15)', prompt: 'The Holy Land:', visualEmoji: '🕊️', options: ['Israel', 'Pakistan'], correctIndex: 0, explanation: 'Israel is called The Holy Land.', xp: 12 },
    { id: 'gk26-b7', sectionLabel: 'Sobriquets Quiz (9–15)', prompt: 'The Playground of Europe:', visualEmoji: '🏔️', options: ['Switzerland', 'Tanzania'], correctIndex: 0, explanation: 'Switzerland is called The Playground of Europe.', xp: 12 },
  ],
};
