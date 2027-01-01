import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH25_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk25-a-picture', badge: 'A', title: 'Name the Parliament', subtitle: 'Identify all 6 parliaments with building photos', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '6 Qs', emoji: '⚖️' },
  { id: 'gk25-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each country to its parliament', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '6 Pairs', emoji: '🔗' },
  { id: 'gk25-c-info', badge: 'C', title: 'Infopedia & Quick Quiz', subtitle: 'India’s Lok Sabha & Rajya Sabha', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '4 Qs', emoji: '🇮🇳' },
];

export const GK_CH25_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk25-m1', left: 'United States of America', right: 'Congress' },
  { id: 'gk25-m2', left: 'Norway', right: 'Storting' },
  { id: 'gk25-m3', left: 'Israel', right: 'Knesset' },
  { id: 'gk25-m4', left: 'Indonesia', right: 'Majlis' },
  { id: 'gk25-m5', left: 'Sweden', right: 'Riksdag' },
  { id: 'gk25-m6', left: 'Japan', right: 'National Diet' },
];

export const GK_CH25_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk25-a-picture': [
    { id: 'gk25-a1', sectionLabel: 'Name the Parliament', prompt: 'What is the Parliament of the United States of America called?', visualEmoji: '🇺🇸', imageUrl: '/images/gk/gk-ch25-usa.jpg', options: ['Congress', 'Storting', 'Knesset', 'Majlis'], correctIndex: 0, explanation: 'USA’s parliament is called Congress.', xp: 15 },
    { id: 'gk25-a2', sectionLabel: 'Name the Parliament', prompt: 'What is the Parliament of Norway called?', visualEmoji: '🇳🇴', imageUrl: '/images/gk/gk-ch25-norway.jpg', options: ['Riksdag', 'Storting', 'National Diet', 'Congress'], correctIndex: 1, explanation: 'Norway’s parliament is called Storting.', xp: 15 },
    { id: 'gk25-a3', sectionLabel: 'Name the Parliament', prompt: 'What is the Parliament of Israel called?', visualEmoji: '🇮🇱', imageUrl: '/images/gk/gk-ch25-israel.jpg', options: ['Majlis', 'Congress', 'Knesset', 'Riksdag'], correctIndex: 2, explanation: 'Israel’s parliament is called Knesset.', xp: 15 },
    { id: 'gk25-a4', sectionLabel: 'Name the Parliament', prompt: 'What is the Parliament of Indonesia called?', visualEmoji: '🇮🇩', imageUrl: '/images/gk/gk-ch25-indonesia.jpg', options: ['Majlis', 'Storting', 'National Diet', 'Knesset'], correctIndex: 0, explanation: 'Indonesia’s parliament is called Majlis.', xp: 15 },
    { id: 'gk25-a5', sectionLabel: 'Name the Parliament', prompt: 'What is the Parliament of Sweden called?', visualEmoji: '🇸🇪', imageUrl: '/images/gk/gk-ch25-sweden.jpg', options: ['Congress', 'Riksdag', 'Majlis', 'Storting'], correctIndex: 1, explanation: 'Sweden’s parliament is called Riksdag.', xp: 15 },
    { id: 'gk25-a6', sectionLabel: 'Name the Parliament', prompt: 'What is the Parliament of Japan called?', visualEmoji: '🇯🇵', imageUrl: '/images/gk/gk-ch25-japan.jpg', options: ['Knesset', 'Majlis', 'Riksdag', 'National Diet'], correctIndex: 3, explanation: 'Japan’s parliament is called National Diet.', xp: 15 },
  ],
  'gk25-c-info': [
    { id: 'gk25-c1', sectionLabel: 'Infopedia & Quick Quiz', prompt: 'Infopedia: Which is the Lower House of India’s Parliament?', visualEmoji: '🇮🇳', options: ['Lok Sabha', 'Rajya Sabha', 'Congress', 'National Diet'], correctIndex: 0, explanation: 'Lok Sabha is the Lower House of India’s Parliament.', xp: 15 },
    { id: 'gk25-c2', sectionLabel: 'Infopedia & Quick Quiz', prompt: 'Infopedia: Which is the Upper House of India’s Parliament?', visualEmoji: '🇮🇳', options: ['Lok Sabha', 'Rajya Sabha', 'Majlis', 'Knesset'], correctIndex: 1, explanation: 'Rajya Sabha is the Upper House of India’s Parliament.', xp: 15 },
    { id: 'gk25-c3', sectionLabel: 'Infopedia & Quick Quiz', prompt: 'Parliament is the place where representatives of the people make laws.', visualEmoji: '⚖️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk25-c4', sectionLabel: 'Infopedia & Quick Quiz', prompt: 'Japan’s Parliament is called Storting.', visualEmoji: '🇯🇵', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Japan’s Parliament is called National Diet. Norway’s is Storting.', xp: 10 },
  ],
};
