import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH28_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk28-a-quiz', badge: 'A', title: 'Hockey Facts & Infopedia', subtitle: 'Players, types, Dhyan Chand & Tokyo Olympics 2020', type: 'mcq', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '7 Qs', emoji: '🏑' },
  { id: 'gk28-b-match', badge: 'B', title: 'Match Field & Facts', subtitle: 'Match hockey terms, dates & records', type: 'match', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '5 Pairs', emoji: '🔗' },
];

export const GK_CH28_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk28-m1', left: 'Hockey wizard', right: 'Dhyan Chand' },
  { id: 'gk28-m2', left: 'Players per team', right: '11 players' },
  { id: 'gk28-m3', left: 'Indian Hockey Federation formed', right: '7 November 1925 (Gwalior)' },
  { id: 'gk28-m4', left: 'First Olympics participation', right: '1928 (Amsterdam)' },
  { id: 'gk28-m5', left: 'Tokyo Olympics 2020 bronze', right: 'Beat Germany 5–4' },
];

export const GK_CH28_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk28-a-quiz': [
    { id: 'gk28-a1', sectionLabel: 'Hockey Facts & Infopedia', prompt: 'How many players are in each opposing field hockey team?', visualEmoji: '👥', options: ['11', '9', '7', '15'], correctIndex: 0, explanation: 'Two opposing teams of 11 players each play hockey.', xp: 12 },
    { id: 'gk28-a2', sectionLabel: 'Hockey Facts & Infopedia', prompt: 'Who is known as the Hockey wizard?', visualEmoji: '⭐', imageUrl: '/images/gk/gk-ch28-dhyan-chand.jpg', options: ['Dhyan Chand', 'Milkha Singh', 'Sachin Tendulkar', 'Rohit Sharma'], correctIndex: 0, explanation: 'Dhyan Chand is celebrated as the Hockey wizard.', xp: 15 },
    { id: 'gk28-a3', sectionLabel: 'Hockey Facts & Infopedia', prompt: 'When and where was the Indian Hockey Federation formed?', visualEmoji: '📅', options: ['7 November 1925 at Gwalior', '1928 at Amsterdam', '2020 at Tokyo', '1863 at London'], correctIndex: 0, explanation: 'Infopedia: Formed on 7 November 1925 at Gwalior.', xp: 15 },
    { id: 'gk28-a4', sectionLabel: 'Hockey Facts & Infopedia', prompt: 'In which year and city did the Indian Hockey team first play in the Olympics?', visualEmoji: '🏅', options: ['1928 in Amsterdam', '1925 in Gwalior', '1984 in Moscow', '2020 in Tokyo'], correctIndex: 0, explanation: 'India first played Olympic hockey in 1928 in Amsterdam.', xp: 15 },
    { id: 'gk28-a5', sectionLabel: 'Hockey Facts & Infopedia', prompt: 'At Tokyo Olympics 2020, India beat which country 5–4 to win the men’s bronze medal after 41 years?', visualEmoji: '🥉', options: ['Germany', 'Australia', 'England', 'Japan'], correctIndex: 0, explanation: 'India defeated Germany 5–4 to win the bronze medal!', xp: 15 },
    { id: 'gk28-a6', sectionLabel: 'Hockey Facts & Infopedia', prompt: 'Which of these is a type of hockey shown in Chapter 28?', visualEmoji: '🏒', imageUrl: '/images/gk/gk-ch28-underwater.jpg', options: ['Underwater Hockey', 'Tree Hockey', 'Cloud Hockey', 'Desert Hockey'], correctIndex: 0, explanation: 'Chapter 28 shows Ice, Inline, Field, Sledge, Air & Underwater Hockey.', xp: 12 },
    { id: 'gk28-a7', sectionLabel: 'Hockey Facts & Infopedia', prompt: 'Hockey players use long sticks that are ______ at the end.', visualEmoji: '🏑', options: ['curved', 'square', 'hollow tubes', 'round balls'], correctIndex: 0, explanation: 'They hit the ball using long sticks curved at the end.', xp: 10 },
  ],
};
