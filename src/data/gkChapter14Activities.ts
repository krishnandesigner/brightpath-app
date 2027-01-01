import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH14_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk14-a-blanks', badge: 'A', title: 'Quiz India (Part 1)', subtitle: 'States, planned city, Bharat Ratna & firsts (Q1–Q7)', type: 'mcq', bgColor: '#FFF7ED', accentColor: '#C2410C', countLabel: '7 Qs', emoji: '🇮🇳' },
  { id: 'gk14-b-blanks2', badge: 'B', title: 'Quiz India (Part 2)', subtitle: 'Population, awards, river, anthem & pilots (Q8–Q14)', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '7 Qs', emoji: '🏆' },
  { id: 'gk14-c-match', badge: 'C', title: 'Clue Corner Match', subtitle: 'Match iconic Indian firsts & titles', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '7 Pairs', emoji: '🔗' },
  { id: 'gk14-d-tf', badge: 'D', title: 'True or False & Infopedia', subtitle: 'Quick country facts check', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '4 Qs', emoji: '⚖️' },
];

export const GK_CH14_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk14-m1', left: 'Chandigarh', right: 'Only planned city of India' },
  { id: 'gk14-m2', left: 'Sachin Tendulkar', right: 'First sportsperson Bharat Ratna' },
  { id: 'gk14-m3', left: 'JRD Tata', right: 'First licenced pilot of India' },
  { id: 'gk14-m4', left: 'Savitri Bai Phule', right: 'First woman teacher of India' },
  { id: 'gk14-m5', left: 'Mother Teresa', right: 'First Indian woman Nobel winner' },
  { id: 'gk14-m6', left: 'Acharya Vinoba Bhave', right: 'First Indian Ramon Magsaysay Award' },
  { id: 'gk14-m7', left: 'Durba Banerjee', right: 'First woman air pilot of India' },
];

export const GK_CH14_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk14-a-blanks': [
    { id: 'gk14-a1', sectionLabel: 'Quiz India (Part 1)', prompt: 'India has ______ States and ______ Union Territories.', visualEmoji: '🗺️', imageUrl: '/images/gk/gk-ch14-india-map.jpg', options: ['28, 8', '29, 7', '28, 9', '27, 8'], correctIndex: 0, explanation: 'India has 28 States and 8 Union Territories.', xp: 12 },
    { id: 'gk14-a2', sectionLabel: 'Quiz India (Part 1)', prompt: '______ is the only planned city of India.', visualEmoji: '🏙️', options: ['Chandigarh', 'Mumbai', 'Jaipur', 'Kolkata'], correctIndex: 0, explanation: 'Chandigarh is the only planned city of India.', xp: 12 },
    { id: 'gk14-a3', sectionLabel: 'Quiz India (Part 1)', prompt: '______ was the first Indian sports person to receive the Bharat Ratna.', visualEmoji: '🏏', options: ['Milkha Singh', 'Sachin Tendulkar', 'Virat Kohli', 'Dhyan Chand'], correctIndex: 1, explanation: 'Sachin Tendulkar was the first Indian sportsperson to receive the Bharat Ratna.', xp: 12 },
    { id: 'gk14-a4', sectionLabel: 'Quiz India (Part 1)', prompt: 'The ______ Ocean is named after India.', visualEmoji: '🌊', options: ['Pacific', 'Atlantic', 'Indian', 'Arctic'], correctIndex: 2, explanation: 'The Indian Ocean is named after India.', xp: 12 },
    { id: 'gk14-a5', sectionLabel: 'Quiz India (Part 1)', prompt: 'The first licenced pilot of India was ______.', visualEmoji: '✈️', options: ['JRD Tata', 'Ratan Tata', 'Durba Banerjee', 'C V Raman'], correctIndex: 0, explanation: 'JRD Tata was the first licenced pilot of India.', xp: 12 },
    { id: 'gk14-a6', sectionLabel: 'Quiz India (Part 1)', prompt: 'The first struggle of India’s independence started in ______.', visualEmoji: '📅', options: ['1857', '1947', '1914', '1907'], correctIndex: 0, explanation: 'The first struggle of India’s independence started in 1857.', xp: 12 },
    { id: 'gk14-a7', sectionLabel: 'Quiz India (Part 1)', prompt: 'The first woman teacher of India was ______.', visualEmoji: '👩‍🏫', options: ['Sarojini Naidu', 'Savitri Bai Phule', 'Mother Teresa', 'Annie Besant'], correctIndex: 1, explanation: 'Savitri Bai Phule was the first woman teacher of India.', xp: 12 },
  ],
  'gk14-b-blanks2': [
    { id: 'gk14-b1', sectionLabel: 'Quiz India (Part 2)', prompt: 'India has the ______ population in the world.', visualEmoji: '👥', options: ['smallest', 'largest', 'second smallest', 'lowest'], correctIndex: 1, explanation: 'The chapter notes India has the largest population in the world.', xp: 12 },
    { id: 'gk14-b2', sectionLabel: 'Quiz India (Part 2)', prompt: 'The first Indian woman to receive the Nobel Prize was ______.', visualEmoji: '🕊️', imageUrl: '/images/gk/gk-ch14-mother-teresa.jpg', options: ['Mother Teresa', 'Sarojini Naidu', 'Savitri Bai Phule', 'Durba Banerjee'], correctIndex: 0, explanation: 'Mother Teresa was the first Indian woman to receive the Nobel Prize.', xp: 12 },
    { id: 'gk14-b3', sectionLabel: 'Quiz India (Part 2)', prompt: 'The first Indian to receive the Ramon Magsaysay Award was ______.', visualEmoji: '🏅', imageUrl: '/images/gk/gk-ch14-vinoba-bhave.jpg', options: ['Acharya Vinoba Bhave', 'Amartya Sen', 'JRD Tata', 'C V Raman'], correctIndex: 0, explanation: 'Acharya Vinoba Bhave was the first Indian to receive the Ramon Magsaysay Award.', xp: 12 },
    { id: 'gk14-b4', sectionLabel: 'Quiz India (Part 2)', prompt: '______ is the longest river of India.', visualEmoji: '🌊', options: ['Ganga', 'Yamuna', 'Kaveri', 'Narmada'], correctIndex: 0, explanation: 'Ganga is the longest river of India.', xp: 12 },
    { id: 'gk14-b5', sectionLabel: 'Quiz India (Part 2)', prompt: '______ is the National Anthem of India.', visualEmoji: '🎶', options: ['Jana Gana Mana', 'Vande Mataram', 'Sare Jahan Se Achha', 'Ae Mere Watan'], correctIndex: 0, explanation: 'Jana Gana Mana is the National Anthem of India.', xp: 12 },
    { id: 'gk14-b6', sectionLabel: 'Quiz India (Part 2)', prompt: '______ is the smallest Union Territory of India.', visualEmoji: '🏝️', options: ['Delhi', 'Lakshadweep', 'Chandigarh', 'Goa'], correctIndex: 1, explanation: 'Lakshadweep is the smallest Union Territory of India.', xp: 12 },
    { id: 'gk14-b7', sectionLabel: 'Quiz India (Part 2)', prompt: 'The first woman air pilot of India was ______.', visualEmoji: '👩‍✈️', options: ['Durba Banerjee', 'Savitri Bai Phule', 'Mother Teresa', 'Sarojini Naidu'], correctIndex: 0, explanation: 'Durba Banerjee was the first woman air pilot of India.', xp: 12 },
  ],
  'gk14-d-tf': [
    { id: 'gk14-d1', sectionLabel: 'True or False & Infopedia', prompt: 'India is the world’s largest democracy with respect for basic human rights.', visualEmoji: '🇮🇳', options: ['True', 'False'], correctIndex: 0, explanation: 'True! That is the exact Infopedia fact.', xp: 10 },
    { id: 'gk14-d2', sectionLabel: 'True or False & Infopedia', prompt: 'India has 28 States and 8 Union Territories.', visualEmoji: '🗺️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk14-d3', sectionLabel: 'True or False & Infopedia', prompt: 'The Pacific Ocean is named after India.', visualEmoji: '🌊', options: ['True', 'False'], correctIndex: 1, explanation: 'False! The Indian Ocean is named after India.', xp: 10 },
    { id: 'gk14-d4', sectionLabel: 'True or False & Infopedia', prompt: 'The first struggle of India’s independence started in 1857.', visualEmoji: '📜', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
