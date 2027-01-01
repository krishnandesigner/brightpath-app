import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH15_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk15-a-picture', badge: 'A', title: 'Name the Creator', subtitle: 'Identify creators of all 8 famous cartoon characters', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '8 Qs', emoji: '🐭' },
  { id: 'gk15-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each cartoon character to its creator', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
  { id: 'gk15-c-tf', badge: 'C', title: 'True or False & Infopedia', subtitle: 'Winnie-the-Pooh & creator quick checks', type: 'mcq', bgColor: '#FFF1F2', accentColor: '#BE123C', countLabel: '4 Qs', emoji: '⚖️' },
];

export const GK_CH15_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk15-m1', left: 'Alice', right: 'Lewis Carroll' },
  { id: 'gk15-m2', left: 'Bagheera', right: 'Rudyard Kipling' },
  { id: 'gk15-m3', left: 'Chacha Chaudhary', right: 'Pran Kumar Sharma' },
  { id: 'gk15-m4', left: 'Goofy', right: 'Art Babbitt' },
  { id: 'gk15-m5', left: 'Betty Boop', right: 'Max Fleischer' },
  { id: 'gk15-m6', left: 'Mickey Mouse', right: 'Walt Disney' },
  { id: 'gk15-m7', left: 'Shin-chan', right: 'Yoshito Usui' },
  { id: 'gk15-m8', left: 'Spiderman', right: 'Stan Lee & Steve Ditko' },
];

export const GK_CH15_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk15-a-picture': [
    { id: 'gk15-a1', sectionLabel: 'Name the Creator', prompt: 'Who created Alice?', visualEmoji: '👗', imageUrl: '/images/gk/gk-ch15-alice.jpg', options: ['Lewis Carroll', 'Walt Disney', 'Art Babbitt', 'Rudyard Kipling'], correctIndex: 0, explanation: 'Alice was created by Lewis Carroll.', xp: 12 },
    { id: 'gk15-a2', sectionLabel: 'Name the Creator', prompt: 'Who created Bagheera?', visualEmoji: '🐆', imageUrl: '/images/gk/gk-ch15-bagheera.jpg', options: ['Max Fleischer', 'Rudyard Kipling', 'Yoshito Usui', 'Lewis Carroll'], correctIndex: 1, explanation: 'Bagheera was created by Rudyard Kipling.', xp: 12 },
    { id: 'gk15-a3', sectionLabel: 'Name the Creator', prompt: 'Who created Chacha Chaudhary?', visualEmoji: '👴', imageUrl: '/images/gk/gk-ch15-chacha.jpg', options: ['Walt Disney', 'Stan Lee & Steve Ditko', 'Pran Kumar Sharma', 'Art Babbitt'], correctIndex: 2, explanation: 'Chacha Chaudhary was created by Pran Kumar Sharma.', xp: 12 },
    { id: 'gk15-a4', sectionLabel: 'Name the Creator', prompt: 'Who created Goofy?', visualEmoji: '🐶', imageUrl: '/images/gk/gk-ch15-goofy.jpg', options: ['Art Babbitt', 'Max Fleischer', 'Lewis Carroll', 'Yoshito Usui'], correctIndex: 0, explanation: 'Goofy was created by Art Babbitt.', xp: 12 },
    { id: 'gk15-a5', sectionLabel: 'Name the Creator', prompt: 'Who created Betty Boop?', visualEmoji: '🎀', imageUrl: '/images/gk/gk-ch15-betty-boop.jpg', options: ['Rudyard Kipling', 'Max Fleischer', 'Pran Kumar Sharma', 'Walt Disney'], correctIndex: 1, explanation: 'Betty Boop was created by Max Fleischer.', xp: 12 },
    { id: 'gk15-a6', sectionLabel: 'Name the Creator', prompt: 'Who created Mickey Mouse?', visualEmoji: '🐭', imageUrl: '/images/gk/gk-ch15-mickey.jpg', options: ['Yoshito Usui', 'Art Babbitt', 'Walt Disney', 'Stan Lee & Steve Ditko'], correctIndex: 2, explanation: 'Mickey Mouse was created by Walt Disney.', xp: 12 },
    { id: 'gk15-a7', sectionLabel: 'Name the Creator', prompt: 'Who created Shin-chan?', visualEmoji: '👦', imageUrl: '/images/gk/gk-ch15-shinchan.jpg', options: ['Yoshito Usui', 'Max Fleischer', 'Lewis Carroll', 'Walt Disney'], correctIndex: 0, explanation: 'Shin-chan was created by Yoshito Usui.', xp: 12 },
    { id: 'gk15-a8', sectionLabel: 'Name the Creator', prompt: 'Who created Spiderman?', visualEmoji: '🕷️', imageUrl: '/images/gk/gk-ch15-spiderman.jpg', options: ['Pran Kumar Sharma', 'Rudyard Kipling', 'Art Babbitt', 'Stan Lee & Steve Ditko'], correctIndex: 3, explanation: 'Spiderman was created by Stan Lee & Steve Ditko.', xp: 12 },
  ],
  'gk15-c-tf': [
    { id: 'gk15-c1', sectionLabel: 'True or False & Infopedia', prompt: 'Infopedia: Who created Winnie-the-Pooh?', visualEmoji: '🐻', options: ['A.A. Milne', 'Walt Disney', 'Lewis Carroll', 'Rudyard Kipling'], correctIndex: 0, explanation: 'Infopedia: Winnie-the-Pooh was created by an English author, A.A. Milne.', xp: 15 },
    { id: 'gk15-c2', sectionLabel: 'True or False & Infopedia', prompt: 'Walt Disney created Mickey Mouse.', visualEmoji: '🐭', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk15-c3', sectionLabel: 'True or False & Infopedia', prompt: 'Pran Kumar Sharma created Spiderman.', visualEmoji: '🕷️', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Pran Kumar Sharma created Chacha Chaudhary. Stan Lee & Steve Ditko created Spiderman.', xp: 10 },
    { id: 'gk15-c4', sectionLabel: 'True or False & Infopedia', prompt: 'A.A. Milne was an English author.', visualEmoji: '📖', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
