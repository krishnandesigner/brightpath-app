import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH20_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk20-a-quiz', badge: 'A', title: 'Guess the Original Name', subtitle: 'All 11 famous nicknames + Infopedia', type: 'mcq', bgColor: '#FFF1F2', accentColor: '#BE123C', countLabel: '11 Qs', emoji: '🏷️' },
  { id: 'gk20-b-match', badge: 'B', title: 'Match Nicknames', subtitle: 'Pair famous titles with original names', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '10 Pairs', emoji: '🔗' },
  { id: 'gk20-c-info', badge: 'C', title: 'Infopedia & Quick Quiz', subtitle: 'The Flying Sikh & The Master Blaster', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '4 Qs', emoji: '⭐' },
];

export const GK_CH20_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk20-m1', left: 'Nightingale of India', right: 'Sarojini Naidu' },
  { id: 'gk20-m2', left: 'Saint of the Gutters', right: 'Mother Teresa' },
  { id: 'gk20-m3', left: 'Punjab Kesari', right: 'Lala Lajpat Rai' },
  { id: 'gk20-m4', left: 'Bard of Avon', right: 'William Shakespeare' },
  { id: 'gk20-m5', left: 'Iron Duke', right: 'Arthur Wellesley' },
  { id: 'gk20-m6', left: 'Maid of Orleans', right: 'Joan of Arc' },
  { id: 'gk20-m7', left: 'Man of Destiny', right: 'Napoleon Bonaparte' },
  { id: 'gk20-m8', left: 'The Enlightened One', right: 'Gautam Buddha' },
  { id: 'gk20-m9', left: 'Il Duce', right: 'Benito Mussolini' },
  { id: 'gk20-m10', left: 'Lady with the Lamp', right: 'Florence Nightingale' },
];

export const GK_CH20_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk20-a-quiz': [
    { id: 'gk20-a1', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘Nightingale of India’?', visualEmoji: '🎤', options: ['Sarojini Naidu', 'Mother Teresa', 'Florence Nightingale', 'Joan of Arc'], correctIndex: 0, explanation: 'Sarojini Naidu is called Nightingale of India.', xp: 12 },
    { id: 'gk20-a2', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘Saint of the Gutters’?', visualEmoji: '🕊️', imageUrl: '/images/gk/gk-ch20-teresa.jpg', options: ['Florence Nightingale', 'Mother Teresa', 'Sarojini Naidu', 'Joan of Arc'], correctIndex: 1, explanation: 'Mother Teresa is called Saint of the Gutters.', xp: 12 },
    { id: 'gk20-a3', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘Punjab Kesari’?', visualEmoji: '🦁', options: ['Lala Lajpat Rai', 'Milkha Singh', 'Sachin Tendulkar', 'Gautam Buddha'], correctIndex: 0, explanation: 'Lala Lajpat Rai is called Punjab Kesari.', xp: 12 },
    { id: 'gk20-a4', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘Bard of Avon’?', visualEmoji: '🎭', options: ['William Shakespeare', 'Napoleon Bonaparte', 'Arthur Wellesley', 'Benito Mussolini'], correctIndex: 0, explanation: 'William Shakespeare is called Bard of Avon.', xp: 12 },
    { id: 'gk20-a5', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘Iron Duke’?', visualEmoji: '🛡️', options: ['Arthur Wellesley, 1st duke of Wellington', 'Napoleon Bonaparte', 'Adolf Hitler', 'Benito Mussolini'], correctIndex: 0, explanation: 'Arthur Wellesley, 1st duke of Wellington is known as the Iron Duke.', xp: 12 },
    { id: 'gk20-a6', sectionLabel: 'Guess the Original Name', prompt: 'Who was known as ‘Fuhrer’?', visualEmoji: '📜', options: ['Benito Mussolini', 'Adolf Hitler', 'Arthur Wellesley', 'Napoleon Bonaparte'], correctIndex: 1, explanation: 'Adolf Hitler was known as Fuhrer.', xp: 12 },
    { id: 'gk20-a7', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘Maid of Orleans’?', visualEmoji: '⚔️', options: ['Joan of Arc', 'Florence Nightingale', 'Sarojini Naidu', 'Mother Teresa'], correctIndex: 0, explanation: 'Joan of Arc is called Maid of Orleans.', xp: 12 },
    { id: 'gk20-a8', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘Man of Destiny’?', visualEmoji: '👑', imageUrl: '/images/gk/gk-ch20-napoleon.jpg', options: ['Napoleon Bonaparte', 'William Shakespeare', 'Gautam Buddha', 'Lala Lajpat Rai'], correctIndex: 0, explanation: 'Napoleon Bonaparte is called Man of Destiny.', xp: 12 },
    { id: 'gk20-a9', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘The Enlightened One’?', visualEmoji: '🪷', imageUrl: '/images/gk/gk-ch20-buddha.jpg', options: ['Gautam Buddha', 'Lala Lajpat Rai', 'William Shakespeare', 'Napoleon Bonaparte'], correctIndex: 0, explanation: 'Gautam Buddha is called The Enlightened One.', xp: 12 },
    { id: 'gk20-a10', sectionLabel: 'Guess the Original Name', prompt: 'Who was known as ‘Il Duce’?', visualEmoji: '📜', options: ['Benito Mussolini', 'Adolf Hitler', 'Arthur Wellesley', 'Napoleon Bonaparte'], correctIndex: 0, explanation: 'Benito Mussolini was known as Il Duce.', xp: 12 },
    { id: 'gk20-a11', sectionLabel: 'Guess the Original Name', prompt: 'Who is known as ‘Lady with the Lamp’?', visualEmoji: '🪔', options: ['Florence Nightingale', 'Mother Teresa', 'Sarojini Naidu', 'Joan of Arc'], correctIndex: 0, explanation: 'Florence Nightingale is called Lady with the Lamp.', xp: 12 },
  ],
  'gk20-c-info': [
    { id: 'gk20-c1', sectionLabel: 'Infopedia & Quick Quiz', prompt: 'Infopedia: What is the nickname of Milkha Singh?', visualEmoji: '🏃', options: ['The Flying Sikh', 'The Master Blaster', 'Punjab Kesari', 'Man of Destiny'], correctIndex: 0, explanation: 'Milkha Singh is nicknamed The Flying Sikh.', xp: 15 },
    { id: 'gk20-c2', sectionLabel: 'Infopedia & Quick Quiz', prompt: 'Infopedia: What is the nickname of Sachin Tendulkar?', visualEmoji: '🏏', options: ['The Flying Sikh', 'The Master Blaster', 'Iron Duke', 'Bard of Avon'], correctIndex: 1, explanation: 'Sachin Tendulkar is nicknamed The Master Blaster.', xp: 15 },
    { id: 'gk20-c3', sectionLabel: 'Infopedia & Quick Quiz', prompt: 'Gautam Buddha is known as ‘The Enlightened One’.', visualEmoji: '🪷', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk20-c4', sectionLabel: 'Infopedia & Quick Quiz', prompt: 'Florence Nightingale is known as ‘Saint of the Gutters’.', visualEmoji: '🪔', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Florence Nightingale is Lady with the Lamp. Mother Teresa is Saint of the Gutters.', xp: 10 },
  ],
};
