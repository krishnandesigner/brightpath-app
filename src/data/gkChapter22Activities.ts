import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH22_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk22-a-picture', badge: 'A', title: 'Guess the Country of Origin', subtitle: 'All 9 yummy dishes with real photos', type: 'mcq', bgColor: '#FFF7ED', accentColor: '#C2410C', countLabel: '9 Qs', emoji: '🍕' },
  { id: 'gk22-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each dish to its origin country', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '9 Pairs', emoji: '🔗' },
  { id: 'gk22-c-tf', badge: 'C', title: 'True or False', subtitle: 'Surprising food origin facts!', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH22_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk22-m1', left: 'Chole Bhature', right: 'India' },
  { id: 'gk22-m2', left: 'Chow Mein', right: 'China' },
  { id: 'gk22-m3', left: 'Sushi', right: 'Japan' },
  { id: 'gk22-m4', left: 'Hamburger', right: 'Germany' },
  { id: 'gk22-m5', left: 'Pizza', right: 'Italy' },
  { id: 'gk22-m6', left: 'French Fries', right: 'Belgium' },
  { id: 'gk22-m7', left: 'Ice Cream', right: 'China' },
  { id: 'gk22-m8', left: 'Chocolate', right: 'Central America' },
  { id: 'gk22-m9', left: 'Kebab', right: 'Afghanistan' },
];

export const GK_CH22_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk22-a-picture': [
    { id: 'gk22-a1', sectionLabel: 'Guess the Country of Origin', prompt: 'From which country did Chole Bhature originate?', visualEmoji: '🍛', imageUrl: '/images/gk/gk-ch22-chole-bhature.jpg', options: ['India', 'China', 'Afghanistan', 'Italy'], correctIndex: 0, explanation: 'Chole Bhature originated in India.', xp: 12 },
    { id: 'gk22-a2', sectionLabel: 'Guess the Country of Origin', prompt: 'From which country did Chow Mein originate?', visualEmoji: '🍜', imageUrl: '/images/gk/gk-ch22-chow-mein.jpg', options: ['Japan', 'China', 'Germany', 'Belgium'], correctIndex: 1, explanation: 'Chow Mein originated in China.', xp: 12 },
    { id: 'gk22-a3', sectionLabel: 'Guess the Country of Origin', prompt: 'From which country did Sushi originate?', visualEmoji: '🍣', imageUrl: '/images/gk/gk-ch22-sushi.jpg', options: ['China', 'India', 'Japan', 'Italy'], correctIndex: 2, explanation: 'Sushi originated in Japan.', xp: 12 },
    { id: 'gk22-a4', sectionLabel: 'Guess the Country of Origin', prompt: 'From which country did Hamburger originate?', visualEmoji: '🍔', imageUrl: '/images/gk/gk-ch22-hamburger.jpg', options: ['Germany', 'Belgium', 'Italy', 'Central America'], correctIndex: 0, explanation: 'Hamburger originated in Germany.', xp: 12 },
    { id: 'gk22-a5', sectionLabel: 'Guess the Country of Origin', prompt: 'From which country did Pizza originate?', visualEmoji: '🍕', imageUrl: '/images/gk/gk-ch22-pizza.jpg', options: ['Germany', 'Italy', 'Belgium', 'Japan'], correctIndex: 1, explanation: 'Pizza originated in Italy.', xp: 12 },
    { id: 'gk22-a6', sectionLabel: 'Guess the Country of Origin', prompt: 'From which country did French Fries originate?', visualEmoji: '🍟', imageUrl: '/images/gk/gk-ch22-french-fries.jpg', options: ['Belgium', 'Germany', 'Italy', 'China'], correctIndex: 0, explanation: 'French Fries originated in Belgium.', xp: 12 },
    { id: 'gk22-a7', sectionLabel: 'Guess the Country of Origin', prompt: 'From which country did Ice Cream originate?', visualEmoji: '🍨', imageUrl: '/images/gk/gk-ch22-ice-cream.jpg', options: ['Italy', 'China', 'India', 'Japan'], correctIndex: 1, explanation: 'Ice Cream originated in China.', xp: 12 },
    { id: 'gk22-a8', sectionLabel: 'Guess the Country of Origin', prompt: 'From which region did Chocolate originate?', visualEmoji: '🍫', imageUrl: '/images/gk/gk-ch22-chocolate.jpg', options: ['Central America', 'Belgium', 'Germany', 'Afghanistan'], correctIndex: 0, explanation: 'Chocolate originated in Central America.', xp: 12 },
    { id: 'gk22-a9', sectionLabel: 'Guess the Country of Origin', prompt: 'From which country did Kebab originate?', visualEmoji: '🍢', imageUrl: '/images/gk/gk-ch22-kebab.jpg', options: ['India', 'Japan', 'Afghanistan', 'Italy'], correctIndex: 2, explanation: 'Kebab originated in Afghanistan.', xp: 12 },
  ],
  'gk22-c-tf': [
    { id: 'gk22-c1', sectionLabel: 'True or False', prompt: 'French Fries originated in Belgium.', visualEmoji: '🍟', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk22-c2', sectionLabel: 'True or False', prompt: 'Hamburger originated in Italy.', visualEmoji: '🍔', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Hamburger originated in Germany. Pizza originated in Italy.', xp: 10 },
    { id: 'gk22-c3', sectionLabel: 'True or False', prompt: 'Both Chow Mein and Ice Cream originated in China.', visualEmoji: '🍨', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk22-c4', sectionLabel: 'True or False', prompt: 'Chocolate originated in Central America.', visualEmoji: '🍫', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk22-c5', sectionLabel: 'True or False', prompt: 'Kebab originated in Afghanistan.', visualEmoji: '🍢', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
