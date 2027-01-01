import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH12_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk12-a-picture', badge: 'A', title: 'Identify the Business Leader', subtitle: 'All 8 portraits & companies from Chapter 12', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '8 Qs', emoji: '🏢' },
  { id: 'gk12-b-match', badge: 'B', title: 'Match Leader to Company', subtitle: 'Connect each magnate to their group', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
  { id: 'gk12-c-tf', badge: 'C', title: 'True or False & Infopedia', subtitle: 'Awards, companies & JRD Tata pilot licence', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH12_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk12-m1', left: 'Mukesh Ambani', right: 'Reliance Industries' },
  { id: 'gk12-m2', left: 'Kiran Mazumdar Shaw', right: 'Biocon Limited' },
  { id: 'gk12-m3', left: 'Kumar Mangalam Birla', right: 'Aditya Birla Group' },
  { id: 'gk12-m4', left: 'Gautam Adani', right: 'Adani Group' },
  { id: 'gk12-m5', left: 'Adi Godrej', right: 'Godrej Group' },
  { id: 'gk12-m6', left: 'Savitri Jindal', right: 'O.P. Jindal Group' },
  { id: 'gk12-m7', left: 'Ratan Tata', right: 'Tata Group (Nano)' },
  { id: 'gk12-m8', left: 'Lakshmi Mittal', right: 'ArcelorMittal' },
];

export const GK_CH12_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk12-a-picture': [
    { id: 'gk12-a1', sectionLabel: 'Identify the Business Leader', prompt: 'Chairman of the Reliance Industries:', visualEmoji: '🏭', imageUrl: '/images/gk/gk-ch12-ambani.jpg', options: ['Mukesh Ambani', 'Gautam Adani', 'Adi Godrej', 'Lakshmi Mittal'], correctIndex: 0, explanation: 'Mukesh Ambani is Chairman of Reliance Industries.', xp: 12 },
    { id: 'gk12-a2', sectionLabel: 'Identify the Business Leader', prompt: 'Chairperson of Biocon Limited (Padma Shri & Padma Vibhushan awardee):', visualEmoji: '🧬', imageUrl: '/images/gk/gk-ch12-mazumdar.jpg', options: ['Savitri Jindal', 'Kiran Mazumdar Shaw', 'Sarojini Naidu', 'Mother Teresa'], correctIndex: 1, explanation: 'Kiran Mazumdar Shaw is Chairperson of Biocon Limited.', xp: 12 },
    { id: 'gk12-a3', sectionLabel: 'Identify the Business Leader', prompt: 'Chairman of Aditya Birla Group (present in more than 30 countries):', visualEmoji: '🌐', imageUrl: '/images/gk/gk-ch12-birla.jpg', options: ['Ratan Tata', 'Lakshmi Mittal', 'Kumar Mangalam Birla', 'Mukesh Ambani'], correctIndex: 2, explanation: 'Kumar Mangalam Birla chairs the Aditya Birla Group.', xp: 12 },
    { id: 'gk12-a4', sectionLabel: 'Identify the Business Leader', prompt: 'Ahmedabad-based chairman and founder of the Adani Group:', visualEmoji: '🚢', imageUrl: '/images/gk/gk-ch12-adani.jpg', options: ['Gautam Adani', 'Adi Godrej', 'Ratan Tata', 'Kumar Mangalam Birla'], correctIndex: 0, explanation: 'Gautam Adani founded the Adani Group.', xp: 12 },
    { id: 'gk12-a5', sectionLabel: 'Identify the Business Leader', prompt: 'Chairman of the Godrej Group:', visualEmoji: '🏢', imageUrl: '/images/gk/gk-ch12-godrej.jpg', options: ['Mukesh Ambani', 'Adi Godrej', 'Lakshmi Mittal', 'Gautam Adani'], correctIndex: 1, explanation: 'Adi Godrej is Chairman of the Godrej Group.', xp: 12 },
    { id: 'gk12-a6', sectionLabel: 'Identify the Business Leader', prompt: 'Wealthiest woman of India; chairperson emeritus of O.P. Jindal Group:', visualEmoji: '👩', imageUrl: '/images/gk/gk-ch12-jindal.jpg', options: ['Kiran Mazumdar Shaw', 'Savitri Jindal', 'Annie Besant', 'Sarojini Naidu'], correctIndex: 1, explanation: 'Savitri Jindal was chairperson emeritus of O.P. Jindal Group.', xp: 12 },
    { id: 'gk12-a7', sectionLabel: 'Identify the Business Leader', prompt: 'Chairman of the Tata Group; behind the cheapest car ‘Nano’:', visualEmoji: '🚗', imageUrl: '/images/gk/gk-ch12-ratan-tata.jpg', options: ['Ratan Tata', 'Adi Godrej', 'Mukesh Ambani', 'Kumar Mangalam Birla'], correctIndex: 0, explanation: 'Ratan Tata led the Tata Group and the Nano car.', xp: 12 },
    { id: 'gk12-a8', sectionLabel: 'Identify the Business Leader', prompt: 'Director of the world’s largest steel making company, ArcelorMittal:', visualEmoji: '🏗️', imageUrl: '/images/gk/gk-ch12-mittal.jpg', options: ['Gautam Adani', 'Ratan Tata', 'Lakshmi Mittal', 'Adi Godrej'], correctIndex: 2, explanation: 'Lakshmi Mittal directs ArcelorMittal.', xp: 12 },
  ],
  'gk12-c-tf': [
    { id: 'gk12-c1', sectionLabel: 'True or False & Infopedia', prompt: 'Infopedia: Who obtained the first pilot licence issued in India on 10th February, 1929?', visualEmoji: '✈️', options: ['JRD Tata', 'Ratan Tata', 'Adi Godrej', 'Gautam Adani'], correctIndex: 0, explanation: 'Infopedia: On 10th February, 1929, JRD Tata obtained the first pilot licence issued in India.', xp: 15 },
    { id: 'gk12-c2', sectionLabel: 'True or False & Infopedia', prompt: 'Since ancient times, Indians traded in spices and cotton.', visualEmoji: '🧵', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk12-c3', sectionLabel: 'True or False & Infopedia', prompt: 'ArcelorMittal is the world’s largest steel making company.', visualEmoji: '🏗️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk12-c4', sectionLabel: 'True or False & Infopedia', prompt: 'Aditya Birla Group has its presence in more than 30 countries.', visualEmoji: '🌍', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk12-c5', sectionLabel: 'True or False & Infopedia', prompt: 'When did JRD Tata get the first pilot licence issued in India?', visualEmoji: '📅', options: ['10th February, 1929', '18 September, 1965', '22 August, 1907', '6 October, 1989'], correctIndex: 0, explanation: 'On 10th February, 1929!', xp: 15 },
  ],
};
