import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH13_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk13-a-picture', badge: 'A', title: 'Identify India’s Extremes', subtitle: 'All 10 landmarks & superlatives with photos', type: 'mcq', bgColor: '#FFF7ED', accentColor: '#C2410C', countLabel: '10 Qs', emoji: '🗺️' },
  { id: 'gk13-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each record to its exact name', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '10 Pairs', emoji: '🔗' },
  { id: 'gk13-c-tf', badge: 'C', title: 'True or False', subtitle: 'Check India’s superlatives carefully', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH13_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk13-m1', left: 'The Highest Minar', right: 'Qutub Minar' },
  { id: 'gk13-m2', left: 'The Largest Dome', right: 'Gol Gumbaz' },
  { id: 'gk13-m3', left: 'The Longest Bridge', right: 'Bhupen Hazarika Setu' },
  { id: 'gk13-m4', left: 'The Largest Museum', right: 'Indian Museum' },
  { id: 'gk13-m5', left: 'Largest Hindu Temple Complex', right: 'Akshardham' },
  { id: 'gk13-m6', left: 'The Highest Peak', right: 'Kangchenjunga' },
  { id: 'gk13-m7', left: 'The Highest Statue', right: 'Statue of Unity' },
  { id: 'gk13-m8', left: 'The Highest Dam', right: 'Tehri Dam' },
  { id: 'gk13-m9', left: 'The Smallest Union Territory', right: 'Lakshadweep' },
  { id: 'gk13-m10', left: 'The Longest River', right: 'Ganga' },
];

export const GK_CH13_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk13-a-picture': [
    { id: 'gk13-a1', sectionLabel: 'Identify India’s Extremes', prompt: 'The Highest Minar in India:', visualEmoji: '🗼', imageUrl: '/images/gk/gk-ch13-qutub-minar.jpg', options: ['Qutub Minar', 'Gol Gumbaz', 'Statue of Unity', 'Akshardham'], correctIndex: 0, explanation: 'Qutub Minar is the Highest Minar.', xp: 12 },
    { id: 'gk13-a2', sectionLabel: 'Identify India’s Extremes', prompt: 'The Largest Dome in India:', visualEmoji: '🕌', imageUrl: '/images/gk/gk-ch13-gol-gumbaz.jpg', options: ['Indian Museum', 'Gol Gumbaz', 'Akshardham', 'Qutub Minar'], correctIndex: 1, explanation: 'Gol Gumbaz is the Largest Dome.', xp: 12 },
    { id: 'gk13-a3', sectionLabel: 'Identify India’s Extremes', prompt: 'The Longest Bridge in India (Dhola - Sadiya Bridge):', visualEmoji: '🌉', imageUrl: '/images/gk/gk-ch13-bhupen-setu.jpg', options: ['Tehri Dam', 'Ganga', 'Bhupen Hazarika Setu', 'Lakshadweep'], correctIndex: 2, explanation: 'Bhupen Hazarika Setu (Dhola - Sadiya Bridge) is the Longest Bridge.', xp: 12 },
    { id: 'gk13-a4', sectionLabel: 'Identify India’s Extremes', prompt: 'The Largest Museum in India:', visualEmoji: '🏛️', imageUrl: '/images/gk/gk-ch13-indian-museum.jpg', options: ['Indian Museum', 'Akshardham', 'Gol Gumbaz', 'Qutub Minar'], correctIndex: 0, explanation: 'Indian Museum is the Largest Museum.', xp: 12 },
    { id: 'gk13-a5', sectionLabel: 'Identify India’s Extremes', prompt: 'The Largest Hindu Temple Complex in India:', visualEmoji: '🛕', imageUrl: '/images/gk/gk-ch13-akshardham.jpg', options: ['Gol Gumbaz', 'Akshardham', 'Indian Museum', 'Statue of Unity'], correctIndex: 1, explanation: 'Akshardham is the Largest Hindu Temple Complex.', xp: 12 },
    { id: 'gk13-a6', sectionLabel: 'Identify India’s Extremes', prompt: 'The Highest Peak in India:', visualEmoji: '🏔️', imageUrl: '/images/gk/gk-ch13-kangchenjunga.jpg', options: ['Kangchenjunga', 'Tehri Dam', 'Statue of Unity', 'Qutub Minar'], correctIndex: 0, explanation: 'Kangchenjunga is the Highest Peak.', xp: 12 },
    { id: 'gk13-a7', sectionLabel: 'Identify India’s Extremes', prompt: 'The Highest Statue in India:', visualEmoji: '🗿', imageUrl: '/images/gk/gk-ch13-statue-unity.jpg', options: ['Qutub Minar', 'Akshardham', 'Statue of Unity', 'Gol Gumbaz'], correctIndex: 2, explanation: 'Statue of Unity is the Highest Statue.', xp: 12 },
    { id: 'gk13-a8', sectionLabel: 'Identify India’s Extremes', prompt: 'The Highest Dam in India:', visualEmoji: '💧', imageUrl: '/images/gk/gk-ch13-tehri-dam.jpg', options: ['Tehri Dam', 'Bhupen Hazarika Setu', 'Ganga', 'Lakshadweep'], correctIndex: 0, explanation: 'Tehri Dam is the Highest Dam.', xp: 12 },
    { id: 'gk13-a9', sectionLabel: 'Identify India’s Extremes', prompt: 'The Smallest Union Territory of India:', visualEmoji: '🏝️', imageUrl: '/images/gk/gk-ch13-lakshadweep.jpg', options: ['Lakshadweep', 'Ganga', 'Tehri Dam', 'Kangchenjunga'], correctIndex: 0, explanation: 'Lakshadweep is the Smallest Union Territory.', xp: 12 },
    { id: 'gk13-a10', sectionLabel: 'Identify India’s Extremes', prompt: 'The Longest River of India:', visualEmoji: '🌊', imageUrl: '/images/gk/gk-ch13-ganga.jpg', options: ['Ganga', 'Bhupen Hazarika Setu', 'Tehri Dam', 'Lakshadweep'], correctIndex: 0, explanation: 'Ganga is the Longest River.', xp: 12 },
  ],
  'gk13-c-tf': [
    { id: 'gk13-c1', sectionLabel: 'True or False', prompt: 'India is the seventh largest country in the world by area.', visualEmoji: '🗺️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk13-c2', sectionLabel: 'True or False', prompt: 'Bhupen Hazarika Setu is also known as the Dhola - Sadiya Bridge.', visualEmoji: '🌉', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk13-c3', sectionLabel: 'True or False', prompt: 'Gol Gumbaz is the Longest River of India.', visualEmoji: '🌊', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Gol Gumbaz is the Largest Dome. Ganga is the Longest River.', xp: 10 },
    { id: 'gk13-c4', sectionLabel: 'True or False', prompt: 'Lakshadweep is the Smallest Union Territory of India.', visualEmoji: '🏝️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk13-c5', sectionLabel: 'True or False', prompt: 'Tehri Dam is the Highest Dam of India.', visualEmoji: '💧', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
