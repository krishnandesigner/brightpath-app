import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH30_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk30-a-quiz', badge: 'A', title: 'Sports World Quiz', subtitle: 'Football, Badminton, Cricket, Table-tennis & Polo', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '6 Qs', emoji: '⚽' },
  { id: 'gk30-b-match', badge: 'B', title: 'Match Sport to Fact', subtitle: 'Connect each sport with its key detail', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '5 Pairs', emoji: '🔗' },
];

export const GK_CH30_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk30-m1', left: 'Football', right: 'Modern rules written in 1863' },
  { id: 'gk30-m2', left: 'Badminton', right: 'Shuttlecock · Racquet upto 68 cm' },
  { id: 'gk30-m3', left: 'Cricket', right: '11 players each · Central strip = pitch' },
  { id: 'gk30-m4', left: 'Table-tennis', right: 'Indoor table game · Small racquets' },
  { id: 'gk30-m5', left: 'Polo', right: 'Played with stick & ball on horse-back' },
];

export const GK_CH30_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk30-a-quiz': [
    { id: 'gk30-a1', sectionLabel: 'Sports World Quiz', prompt: 'In which year were the rules of modern day football written?', visualEmoji: '⚽', imageUrl: '/images/gk/gk-ch30-football.jpg', options: ['1863', '1928', '1936', '1857'], correctIndex: 0, explanation: 'The rules of modern football were written in 1863.', xp: 15 },
    { id: 'gk30-a2', sectionLabel: 'Sports World Quiz', prompt: 'Up to how long can a badminton racquet be?', visualEmoji: '🏸', imageUrl: '/images/gk/gk-ch30-badminton.jpg', options: ['68 cm', '11 cm', '100 cm', '30 cm'], correctIndex: 0, explanation: 'A badminton racquet can be upto 68 cm long.', xp: 15 },
    { id: 'gk30-a3', sectionLabel: 'Sports World Quiz', prompt: 'In Cricket, what is the central strip between the wickets called?', visualEmoji: '🏏', imageUrl: '/images/gk/gk-ch30-cricket.jpg', options: ['Pitch', 'Court', 'Ring', 'Goal line'], correctIndex: 0, explanation: 'The central strip between the wickets is called the pitch.', xp: 15 },
    { id: 'gk30-a4', sectionLabel: 'Sports World Quiz', prompt: 'How many players are on each team in Cricket?', visualEmoji: '👥', options: ['11', '6', '5', '15'], correctIndex: 0, explanation: 'Cricket is played by two teams of 11 players each.', xp: 12 },
    { id: 'gk30-a5', sectionLabel: 'Sports World Quiz', prompt: 'Which indoor game is played on a table divided into two equal courts with a net in the middle?', visualEmoji: '🏓', imageUrl: '/images/gk/gk-ch30-table-tennis.jpg', options: ['Table-tennis', 'Polo', 'Cricket', 'Football'], correctIndex: 0, explanation: 'Table-tennis uses a light weight ball and small racquets.', xp: 12 },
    { id: 'gk30-a6', sectionLabel: 'Sports World Quiz', prompt: 'Which game is played with a stick and a ball on horse-back?', visualEmoji: '🐎', imageUrl: '/images/gk/gk-ch30-polo.jpg', options: ['Polo', 'Cricket', 'Badminton', 'Table-tennis'], correctIndex: 0, explanation: 'Indian Polo was introduced in the 13th century.', xp: 15 },
  ],
};
