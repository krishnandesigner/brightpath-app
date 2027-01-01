import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH18_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk18-a-quiz', badge: 'A', title: 'Who Wrote It? (Q1–Q7)', subtitle: 'Gitanjali, Jungle Book, Oliver Twist, Othello & more', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '7 Qs', emoji: '📚' },
  { id: 'gk18-b-quiz2', badge: 'B', title: 'Who Wrote It? (Q8–Q14)', subtitle: 'War and Peace, Coolie, Sherlock Holmes & more', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '7 Qs', emoji: '✍️' },
  { id: 'gk18-c-match', badge: 'C', title: 'Match Books & Authors', subtitle: 'Textbook matching pairs (1–14)', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '10 Pairs', emoji: '🔗' },
];

export const GK_CH18_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk18-m1', left: 'Gitanjali', right: 'Rabindranath Tagore' },
  { id: 'gk18-m2', left: 'Midnight’s Children', right: 'Salman Rushdie' },
  { id: 'gk18-m3', left: 'Jungle Book', right: 'Rudyard Kipling' },
  { id: 'gk18-m4', left: 'Pride and Prejudice', right: 'Jane Austen' },
  { id: 'gk18-m5', left: 'Gulliver’s Travels', right: 'Jonathan Swift' },
  { id: 'gk18-m6', left: 'Oliver Twist', right: 'Charles Dickens' },
  { id: 'gk18-m7', left: 'Othello', right: 'William Shakespeare' },
  { id: 'gk18-m8', left: 'War and Peace', right: 'Leo Tolstoy' },
  { id: 'gk18-m9', left: 'Alice In Wonderland', right: 'Lewis Carroll' },
  { id: 'gk18-m10', left: 'Adventures of Tom Sawyer', right: 'Mark Twain' },
];

export const GK_CH18_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk18-a-quiz': [
    { id: 'gk18-a1', sectionLabel: 'Who Wrote It? (Q1–Q7)', prompt: 'Who wrote ‘Gitanjali’?', visualEmoji: '📖', options: ['Rabindranath Tagore', 'Salman Rushdie', 'Mulk Raj Anand', 'Leo Tolstoy'], correctIndex: 0, explanation: 'Gitanjali was written by Rabindranath Tagore.', xp: 12 },
    { id: 'gk18-a2', sectionLabel: 'Who Wrote It? (Q1–Q7)', prompt: 'Who wrote ‘Midnight’s Children’?', visualEmoji: '📘', options: ['Jane Austen', 'Salman Rushdie', 'Charles Dickens', 'Mark Twain'], correctIndex: 1, explanation: 'Midnight’s Children was written by Salman Rushdie.', xp: 12 },
    { id: 'gk18-a3', sectionLabel: 'Who Wrote It? (Q1–Q7)', prompt: 'Who wrote ‘Jungle Book’?', visualEmoji: '🐺', options: ['Lewis Carroll', 'Jonathan Swift', 'Rudyard Kipling', 'Arthur Conan Doyle'], correctIndex: 2, explanation: 'Jungle Book was written by Rudyard Kipling.', xp: 12 },
    { id: 'gk18-a4', sectionLabel: 'Who Wrote It? (Q1–Q7)', prompt: 'Who wrote ‘Pride and Prejudice’?', visualEmoji: '📕', options: ['Jane Austen', 'Annie Besant', 'William Shakespeare', 'Leo Tolstoy'], correctIndex: 0, explanation: 'Pride and Prejudice was written by Jane Austen.', xp: 12 },
    { id: 'gk18-a5', sectionLabel: 'Who Wrote It? (Q1–Q7)', prompt: 'Who wrote ‘Gulliver’s Travels’?', visualEmoji: '🧭', options: ['Mark Twain', 'Jonathan Swift', 'Charles Dickens', 'George Bernard Shaw'], correctIndex: 1, explanation: 'Gulliver’s Travels was written by Jonathan Swift.', xp: 12 },
    { id: 'gk18-a6', sectionLabel: 'Who Wrote It? (Q1–Q7)', prompt: 'Who wrote ‘Oliver Twist’?', visualEmoji: '📙', options: ['Charles Dickens', 'Lewis Carroll', 'Salman Rushdie', 'Rudyard Kipling'], correctIndex: 0, explanation: 'Oliver Twist was written by Charles Dickens.', xp: 12 },
    { id: 'gk18-a7', sectionLabel: 'Who Wrote It? (Q1–Q7)', prompt: 'Who wrote ‘Othello’?', visualEmoji: '🎭', options: ['George Bernard Shaw', 'William Shakespeare', 'Leo Tolstoy', 'Arthur Conan Doyle'], correctIndex: 1, explanation: 'Othello was written by William Shakespeare.', xp: 12 },
  ],
  'gk18-b-quiz2': [
    { id: 'gk18-b1', sectionLabel: 'Who Wrote It? (Q8–Q14)', prompt: 'Who wrote ‘War and Peace’?', visualEmoji: '📗', options: ['Leo Tolstoy', 'Charles Dickens', 'Jonathan Swift', 'Mark Twain'], correctIndex: 0, explanation: 'War and Peace was written by Leo Tolstoy.', xp: 12 },
    { id: 'gk18-b2', sectionLabel: 'Who Wrote It? (Q8–Q14)', prompt: 'Who wrote ‘Coolie’?', visualEmoji: '📚', options: ['Mulk Raj Anand', 'Salman Rushdie', 'Rabindranath Tagore', 'Rudyard Kipling'], correctIndex: 0, explanation: 'Coolie was written by Mulk Raj Anand.', xp: 12 },
    { id: 'gk18-b3', sectionLabel: 'Who Wrote It? (Q8–Q14)', prompt: 'Who wrote ‘The Apple Cart’?', visualEmoji: '🍎', options: ['William Shakespeare', 'George Bernard Shaw', 'Jane Austen', 'Lewis Carroll'], correctIndex: 1, explanation: 'The Apple Cart was written by George Bernard Shaw.', xp: 12 },
    { id: 'gk18-b4', sectionLabel: 'Who Wrote It? (Q8–Q14)', prompt: 'Who wrote ‘Wake Up, India’?', visualEmoji: '🇮🇳', options: ['Annie Besant', 'Jane Austen', 'Sarojini Naidu', 'Mother Teresa'], correctIndex: 0, explanation: 'Wake Up, India was written by Annie Besant.', xp: 12 },
    { id: 'gk18-b5', sectionLabel: 'Who Wrote It? (Q8–Q14)', prompt: 'Who wrote ‘The Adventures of Sherlock Holmes’?', visualEmoji: '🔍', options: ['Mark Twain', 'Arthur Conan Doyle', 'Charles Dickens', 'Jonathan Swift'], correctIndex: 1, explanation: 'Sherlock Holmes was written by Arthur Conan Doyle.', xp: 12 },
    { id: 'gk18-b6', sectionLabel: 'Who Wrote It? (Q8–Q14)', prompt: 'Who wrote ‘Alice In Wonderland’?', visualEmoji: '🐰', options: ['Lewis Carroll', 'Rudyard Kipling', 'Leo Tolstoy', 'Mulk Raj Anand'], correctIndex: 0, explanation: 'Alice In Wonderland was written by Lewis Carroll.', xp: 12 },
    { id: 'gk18-b7', sectionLabel: 'Who Wrote It? (Q8–Q14)', prompt: 'Who wrote ‘Adventures of Tom Sawyer’?', visualEmoji: '🛶', options: ['Jonathan Swift', 'Mark Twain', 'Charles Dickens', 'William Shakespeare'], correctIndex: 1, explanation: 'Adventures of Tom Sawyer was written by Mark Twain.', xp: 12 },
  ],
};
