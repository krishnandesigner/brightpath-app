import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH17_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk17-a-quiz', badge: 'A', title: 'Proverb Meanings Quiz', subtitle: 'Pick the correct meaning for all 10 proverbs', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '10 Qs', emoji: '💡' },
  { id: 'gk17-b-match', badge: 'B', title: 'Match Proverbs & Meanings', subtitle: 'Interactive textbook matching table (1–10)', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '10 Pairs', emoji: '🔗' },
];

export const GK_CH17_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk17-m1', left: 'All good things come to those who wait.', right: 'Patience brings rewards.' },
  { id: 'gk17-m2', left: 'An idle brain is the devil’s workshop.', right: 'When you work, you avoid temptation.' },
  { id: 'gk17-m3', left: 'All good things must come to an end.', right: 'Nothing lasts forever.' },
  { id: 'gk17-m4', left: 'Any time means no time.', right: 'If the date remains vague, it won’t happen.' },
  { id: 'gk17-m5', left: 'Actions speak louder than words.', right: 'What you do matters more than what you say.' },
  { id: 'gk17-m6', left: 'A flower blooms more than once.', right: 'If you miss an occasion, another will come.' },
  { id: 'gk17-m7', left: 'All’s well that ends well.', right: 'A happy outcome makes up for difficulties.' },
  { id: 'gk17-m8', left: 'Advisers run no risks.', right: 'It’s easier to give advice than to act.' },
  { id: 'gk17-m9', left: 'All that glitters is not gold.', right: 'Appearances can be deceptive.' },
  { id: 'gk17-m10', left: 'A friend in need is a friend indeed.', right: 'Someone who helps in trouble is a real friend.' },
];

export const GK_CH17_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk17-a-quiz': [
    { id: 'gk17-a1', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “All good things come to those who wait.” mean?', visualEmoji: '⏳', options: ['Patience brings rewards.', 'Nothing lasts forever.', 'Appearances can be deceptive.', 'It’s easier to give advice than to act.'], correctIndex: 0, explanation: 'Patience brings rewards.', xp: 12 },
    { id: 'gk17-a2', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “An idle brain is the devil’s workshop.” mean?', visualEmoji: '🧠', options: ['Nothing lasts forever.', 'When you work, you avoid temptation.', 'Patience brings rewards.', 'Appearances can be deceptive.'], correctIndex: 1, explanation: 'When you work, you avoid temptation.', xp: 12 },
    { id: 'gk17-a3', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “All good things must come to an end.” mean?', visualEmoji: '🌅', options: ['Nothing lasts forever.', 'Patience brings rewards.', 'If the date of event remains vague, it will never happen.', 'Someone who helps you when you are in trouble is a real friend.'], correctIndex: 0, explanation: 'Nothing lasts forever.', xp: 12 },
    { id: 'gk17-a4', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “Any time means no time.” mean?', visualEmoji: '📅', options: ['Patience brings rewards.', 'If the date of event remains vague, it will never happen.', 'It’s easier to give advice than to act.', 'Nothing lasts forever.'], correctIndex: 1, explanation: 'If the date of event remains vague, it will never happen.', xp: 12 },
    { id: 'gk17-a5', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “Actions speak louder than words.” mean?', visualEmoji: '💪', options: ['Appearances can be deceptive.', 'What a person actually does is more important than what he says he will do.', 'Nothing lasts forever.', 'Patience brings rewards.'], correctIndex: 1, explanation: 'What a person actually does is more important than what he says he will do.', xp: 12 },
    { id: 'gk17-a6', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “A flower blooms more than once.” mean?', visualEmoji: '🌸', options: ['If you miss an occasion, you can avail it another time.', 'Nothing lasts forever.', 'Appearances can be deceptive.', 'When you work, you avoid temptation.'], correctIndex: 0, explanation: 'If you miss an occasion, you can avail it another time.', xp: 12 },
    { id: 'gk17-a7', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “All’s well that ends well.” mean?', visualEmoji: '🎉', options: ['Patience brings rewards.', 'If the outcome of a situation is happy, this compensates for any previous difficulties.', 'It’s easier to give advice than to act.', 'Nothing lasts forever.'], correctIndex: 1, explanation: 'If the outcome of a situation is happy, this compensates for any previous difficulties.', xp: 12 },
    { id: 'gk17-a8', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “Advisers run no risks.” mean?', visualEmoji: '🗣️', options: ['It’s easier to give advice than to act.', 'Appearances can be deceptive.', 'Patience brings rewards.', 'When you work, you avoid temptation.'], correctIndex: 0, explanation: 'It’s easier to give advice than to act.', xp: 12 },
    { id: 'gk17-a9', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “All that glitters is not gold.” mean?', visualEmoji: '✨', options: ['Nothing lasts forever.', 'Appearances can be deceptive.', 'Patience brings rewards.', 'If you miss an occasion, you can avail it another time.'], correctIndex: 1, explanation: 'Appearances can be deceptive.', xp: 12 },
    { id: 'gk17-a10', sectionLabel: 'Proverb Meanings Quiz', prompt: 'What does “A friend in need is a friend indeed.” mean?', visualEmoji: '🤝', options: ['Someone who helps you when you are in trouble is a real friend.', 'Appearances can be deceptive.', 'Nothing lasts forever.', 'It’s easier to give advice than to act.'], correctIndex: 0, explanation: 'Someone who helps you when you are in trouble is a real friend.', xp: 12 },
  ],
};
