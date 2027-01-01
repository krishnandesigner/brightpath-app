import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH27_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk27-a-picture', badge: 'A', title: 'Identify the Champion', subtitle: 'Name all 8 famous sports personalities from photos', type: 'mcq', bgColor: '#FFF1F2', accentColor: '#BE123C', countLabel: '8 Qs', emoji: '🏆' },
  { id: 'gk27-b-match', badge: 'B', title: 'Match Star to Sport', subtitle: 'Pair each personality with their sport', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
];

export const GK_CH27_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk27-m1', left: 'Rohit Sharma', right: 'Cricket' },
  { id: 'gk27-m2', left: 'Usain Bolt', right: 'Athletics (Sprinting)' },
  { id: 'gk27-m3', left: 'Chanu Saikhom Mirabai', right: 'Weightlifting' },
  { id: 'gk27-m4', left: 'Serena Williams', right: 'Tennis' },
  { id: 'gk27-m5', left: 'P V Sindhu', right: 'Badminton' },
  { id: 'gk27-m6', left: 'Novak Djokovic', right: 'Tennis' },
  { id: 'gk27-m7', left: 'Lionel Messi', right: 'Football' },
  { id: 'gk27-m8', left: 'Vishwanathan Anand', right: 'Chess' },
];

export const GK_CH27_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk27-a-picture': [
    { id: 'gk27-a1', sectionLabel: 'Identify the Champion', prompt: 'Look at Picture 1. Who is this Indian sports personality?', visualEmoji: '🏏', imageUrl: '/images/gk/gk-ch27-rohit.jpg', options: ['Rohit Sharma', 'Vishwanathan Anand', 'Lionel Messi', 'Novak Djokovic'], correctIndex: 0, explanation: 'Picture 1 is Rohit Sharma.', xp: 12 },
    { id: 'gk27-a2', sectionLabel: 'Identify the Champion', prompt: 'Look at Picture 2. Who is this world-famous athlete?', visualEmoji: '🏃', imageUrl: '/images/gk/gk-ch27-usain.jpg', options: ['Lionel Messi', 'Usain Bolt', 'Rohit Sharma', 'Novak Djokovic'], correctIndex: 1, explanation: 'Picture 2 is Usain Bolt.', xp: 12 },
    { id: 'gk27-a3', sectionLabel: 'Identify the Champion', prompt: 'Look at Picture 3. Who is this Olympic medallist?', visualEmoji: '🏋️', imageUrl: '/images/gk/gk-ch27-mirabai.jpg', options: ['P V Sindhu', 'Serena Williams', 'Chanu Saikhom Mirabai', 'Savitri Jindal'], correctIndex: 2, explanation: 'Picture 3 is Chanu Saikhom Mirabai.', xp: 12 },
    { id: 'gk27-a4', sectionLabel: 'Identify the Champion', prompt: 'Look at Picture 4. Who is this tennis champion?', visualEmoji: '🎾', imageUrl: '/images/gk/gk-ch27-serena.jpg', options: ['Serena Williams', 'P V Sindhu', 'Chanu Saikhom Mirabai', 'Annie Besant'], correctIndex: 0, explanation: 'Picture 4 is Serena Williams.', xp: 12 },
    { id: 'gk27-a5', sectionLabel: 'Identify the Champion', prompt: 'Look at Picture 5. Who is this Indian Olympic badminton star?', visualEmoji: '🏸', imageUrl: '/images/gk/gk-ch27-sindhu.jpg', options: ['Chanu Saikhom Mirabai', 'P V Sindhu', 'Serena Williams', 'Sarojini Naidu'], correctIndex: 1, explanation: 'Picture 5 is P V Sindhu.', xp: 12 },
    { id: 'gk27-a6', sectionLabel: 'Identify the Champion', prompt: 'Look at Picture 6. Who is this tennis champion?', visualEmoji: '🎾', imageUrl: '/images/gk/gk-ch27-djokovic.jpg', options: ['Novak Djokovic', 'Lionel Messi', 'Usain Bolt', 'Rohit Sharma'], correctIndex: 0, explanation: 'Picture 6 is Novak Djokovic.', xp: 12 },
    { id: 'gk27-a7', sectionLabel: 'Identify the Champion', prompt: 'Look at Picture 7. Who is this football superstar?', visualEmoji: '⚽', imageUrl: '/images/gk/gk-ch27-messi.jpg', options: ['Usain Bolt', 'Novak Djokovic', 'Lionel Messi', 'Vishwanathan Anand'], correctIndex: 2, explanation: 'Picture 7 is Lionel Messi.', xp: 12 },
    { id: 'gk27-a8', sectionLabel: 'Identify the Champion', prompt: 'Look at Picture 8. Who is this legendary chess player?', visualEmoji: '♟️', imageUrl: '/images/gk/gk-ch27-anand.jpg', options: ['Rohit Sharma', 'Vishwanathan Anand', 'Lionel Messi', 'Usain Bolt'], correctIndex: 1, explanation: 'Picture 8 is Vishwanathan Anand.', xp: 12 },
  ],
};
