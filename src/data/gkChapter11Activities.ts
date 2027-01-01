import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH11_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk11-a-picture', badge: 'A', title: 'Identify the Laureate', subtitle: 'All 9 Nobel Prize winners of India with portraits', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '9 Qs', emoji: '🏅' },
  { id: 'gk11-b-match', badge: 'B', title: 'Match Winner to Field & Year', subtitle: 'Connect each Nobel laureate to their award', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '9 Pairs', emoji: '🔗' },
  { id: 'gk11-c-tf', badge: 'C', title: 'True or False', subtitle: 'Quick checks on Nobel years & subjects', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH11_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk11-m1', left: 'Rabindranath Tagore', right: 'Literature (1913)' },
  { id: 'gk11-m2', left: 'C V Raman', right: 'Physics · Scattering of light (1930)' },
  { id: 'gk11-m3', left: 'Har Gobind Khorana', right: 'Physiology & Medicine (1968)' },
  { id: 'gk11-m4', left: 'Mother Teresa', right: 'Peace (1979)' },
  { id: 'gk11-m5', left: 'Amartya Sen', right: 'Welfare Economics (1998)' },
  { id: 'gk11-m6', left: 'Kailash Satyarthi', right: 'Peace (2014)' },
  { id: 'gk11-m7', left: 'S Chandrasekhar', right: 'Physics (1983)' },
  { id: 'gk11-m8', left: 'V Ramakrishnan', right: 'Chemistry (2009)' },
  { id: 'gk11-m9', left: 'Abhijit Banerjee', right: 'Economics (2019)' },
];

export const GK_CH11_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk11-a-picture': [
    { id: 'gk11-a1', sectionLabel: 'Identify the Laureate', prompt: 'First Asian to be awarded the Nobel Prize for Literature in 1913:', visualEmoji: '📚', imageUrl: '/images/gk/gk-ch11-tagore.jpg', options: ['Rabindranath Tagore', 'C V Raman', 'Amartya Sen', 'Abhijit Banerjee'], correctIndex: 0, explanation: 'Rabindranath Tagore won Literature in 1913.', xp: 12 },
    { id: 'gk11-a2', sectionLabel: 'Identify the Laureate', prompt: 'Nobel Prize in Physics (1930) for work on the scattering of light:', visualEmoji: '💡', imageUrl: '/images/gk/gk-ch11-cv-raman.jpg', options: ['S Chandrasekhar', 'C V Raman', 'V Ramakrishnan', 'Har Gobind Khorana'], correctIndex: 1, explanation: 'C V Raman won Physics in 1930.', xp: 12 },
    { id: 'gk11-a3', sectionLabel: 'Identify the Laureate', prompt: 'Winner of the Nobel Prize for Physiology and Medicine in 1968:', visualEmoji: '🧬', imageUrl: '/images/gk/gk-ch11-khorana.jpg', options: ['V Ramakrishnan', 'Abhijit Banerjee', 'Har Gobind Khorana', 'Kailash Satyarthi'], correctIndex: 2, explanation: 'Har Gobind Khorana won Physiology and Medicine in 1968.', xp: 12 },
    { id: 'gk11-a4', sectionLabel: 'Identify the Laureate', prompt: 'First Indian Woman to receive the Nobel Prize for Peace in 1979:', visualEmoji: '🕊️', imageUrl: '/images/gk/gk-ch11-teresa.jpg', options: ['Mother Teresa', 'Sarojini Naidu', 'Savitri Jindal', 'Annie Besant'], correctIndex: 0, explanation: 'Mother Teresa won Peace in 1979.', xp: 12 },
    { id: 'gk11-a5', sectionLabel: 'Identify the Laureate', prompt: 'Awarded the Nobel Prize for welfare economics in 1998:', visualEmoji: '📈', imageUrl: '/images/gk/gk-ch11-amartya-sen.jpg', options: ['Abhijit Banerjee', 'Amartya Sen', 'C V Raman', 'Rabindranath Tagore'], correctIndex: 1, explanation: 'Amartya Sen won Economics in 1998.', xp: 12 },
    { id: 'gk11-a6', sectionLabel: 'Identify the Laureate', prompt: 'Awarded the Nobel Prize for Peace along with Malala Yousafzai in 2014:', visualEmoji: '🕊️', imageUrl: '/images/gk/gk-ch11-satyarthi.jpg', options: ['Kailash Satyarthi', 'S Chandrasekhar', 'Amartya Sen', 'V Ramakrishnan'], correctIndex: 0, explanation: 'Kailash Satyarthi shared the 2014 Peace Prize with Malala Yousafzai.', xp: 12 },
    { id: 'gk11-a7', sectionLabel: 'Identify the Laureate', prompt: 'Awarded the Nobel Prize for Physics in 1983:', visualEmoji: '⭐', imageUrl: '/images/gk/gk-ch11-chandrasekhar.jpg', options: ['C V Raman', 'Har Gobind Khorana', 'S Chandrasekhar', 'Abhijit Banerjee'], correctIndex: 2, explanation: 'S Chandrasekhar won Physics in 1983.', xp: 12 },
    { id: 'gk11-a8', sectionLabel: 'Identify the Laureate', prompt: 'Awarded the Nobel Prize for Chemistry in 2009:', visualEmoji: '🧪', imageUrl: '/images/gk/gk-ch11-ramakrishnan.jpg', options: ['V Ramakrishnan', 'Kailash Satyarthi', 'Amartya Sen', 'Har Gobind Khorana'], correctIndex: 0, explanation: 'V Ramakrishnan won Chemistry in 2009.', xp: 12 },
    { id: 'gk11-a9', sectionLabel: 'Identify the Laureate', prompt: 'Indian American who, with his team, won the Nobel Prize for Economics in 2019:', visualEmoji: '📊', imageUrl: '/images/gk/gk-ch11-banerjee.jpg', options: ['Amartya Sen', 'Rabindranath Tagore', 'S Chandrasekhar', 'Abhijit Banerjee'], correctIndex: 3, explanation: 'Abhijit Banerjee won Economics in 2019.', xp: 12 },
  ],
  'gk11-c-tf': [
    { id: 'gk11-c1', sectionLabel: 'True or False', prompt: 'Rabindranath Tagore was the first Asian to win the Nobel Prize for Literature (1913).', visualEmoji: '📚', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk11-c2', sectionLabel: 'True or False', prompt: 'C V Raman won the Nobel Prize for Chemistry in 1930.', visualEmoji: '💡', options: ['True', 'False'], correctIndex: 1, explanation: 'False! C V Raman won Physics in 1930 for scattering of light.', xp: 10 },
    { id: 'gk11-c3', sectionLabel: 'True or False', prompt: 'Kailash Satyarthi won the Nobel Prize for Peace along with Malala Yousafzai in 2014.', visualEmoji: '🕊️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk11-c4', sectionLabel: 'True or False', prompt: 'Mother Teresa won the Nobel Prize for Peace in 1979.', visualEmoji: '🤍', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk11-c5', sectionLabel: 'True or False', prompt: 'V Ramakrishnan won the Nobel Prize for Chemistry in 2009.', visualEmoji: '🧪', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
