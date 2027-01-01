import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH8_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk8-a-picture', badge: 'A', title: 'Identify the Scientist', subtitle: 'Crossword clues for all 8 ancient Indian geniuses', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '8 Qs', emoji: '🔭' },
  { id: 'gk8-b-match', badge: 'B', title: 'Match Scientist to Work', subtitle: 'Connect each scholar with their contribution', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
  { id: 'gk8-c-tf', badge: 'C', title: 'True or False', subtitle: 'Check ancient Indian science facts', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH8_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk8-m1', left: 'Charaka', right: 'The Father of Indian Medicine' },
  { id: 'gk8-m2', left: 'Bhaskaracharya', right: 'Wrote ‘Siddhanta Shiromani’' },
  { id: 'gk8-m3', left: 'Panini', right: 'Wrote ‘Ashtadhyayi’ (Sanskrit grammar)' },
  { id: 'gk8-m4', left: 'Brahmagupta', right: 'Gifted ‘zero’ to the world' },
  { id: 'gk8-m5', left: 'Sushruta', right: 'The Father of Surgery' },
  { id: 'gk8-m6', left: 'Chanakya', right: 'Helped establish the Mauryan Empire' },
  { id: 'gk8-m7', left: 'Aryabhatta', right: 'Earth is round & moves on its axis' },
  { id: 'gk8-m8', left: 'Patanjali', right: 'Founder of the Yoga system' },
];

export const GK_CH8_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk8-a-picture': [
    { id: 'gk8-a1', sectionLabel: 'Identify the Scientist', prompt: 'He is known as ‘The Father of Indian Medicine’:', visualEmoji: '🩺', imageUrl: '/images/gk/gk-ch8-charaka.jpg', options: ['Charaka', 'Sushruta', 'Patanjali', 'Panini'], correctIndex: 0, explanation: 'Charaka is known as ‘The Father of Indian Medicine’.', xp: 12 },
    { id: 'gk8-a2', sectionLabel: 'Identify the Scientist', prompt: 'A great mathematician and astronomer who wrote ‘Siddhanta Shiromani’:', visualEmoji: '📜', imageUrl: '/images/gk/gk-ch8-bhaskara.jpg', options: ['Aryabhatta', 'Bhaskaracharya', 'Chanakya', 'Charaka'], correctIndex: 1, explanation: 'Bhaskaracharya wrote ‘Siddhanta Shiromani’.', xp: 12 },
    { id: 'gk8-a3', sectionLabel: 'Identify the Scientist', prompt: 'An ancient grammarian who wrote ‘Ashtadhyayi’ — 3,959 rules of Sanskrit grammar:', visualEmoji: '📖', imageUrl: '/images/gk/gk-ch8-panini.jpg', options: ['Brahmagupta', 'Patanjali', 'Panini', 'Sushruta'], correctIndex: 2, explanation: 'Panini wrote ‘Ashtadhyayi’.', xp: 12 },
    { id: 'gk8-a4', sectionLabel: 'Identify the Scientist', prompt: 'A great mathematician who gifted ‘zero’ to the world:', visualEmoji: '0️⃣', imageUrl: '/images/gk/gk-ch8-brahmagupta.jpg', options: ['Brahmagupta', 'Chanakya', 'Charaka', 'Panini'], correctIndex: 0, explanation: 'Brahmagupta gifted ‘zero’ to the world.', xp: 12 },
    { id: 'gk8-a5', sectionLabel: 'Identify the Scientist', prompt: 'An ancient surgeon known as ‘The Father of Surgery’:', visualEmoji: '⚕️', imageUrl: '/images/gk/gk-ch8-sushruta.jpg', options: ['Patanjali', 'Charaka', 'Aryabhatta', 'Sushruta'], correctIndex: 3, explanation: 'Sushruta is known as ‘The Father of Surgery’.', xp: 12 },
    { id: 'gk8-a6', sectionLabel: 'Identify the Scientist', prompt: 'A great politician and economist who helped establish the Mauryan Empire:', visualEmoji: '🏛️', imageUrl: '/images/gk/gk-ch8-chanakya.jpg', options: ['Chanakya', 'Panini', 'Bhaskaracharya', 'Brahmagupta'], correctIndex: 0, explanation: 'Chanakya helped establish the Mauryan Empire.', xp: 12 },
    { id: 'gk8-a7', sectionLabel: 'Identify the Scientist', prompt: 'He discovered that the earth is round and moves on its axis:', visualEmoji: '🌍', imageUrl: '/images/gk/gk-ch8-aryabhatta.jpg', options: ['Sushruta', 'Aryabhatta', 'Charaka', 'Patanjali'], correctIndex: 1, explanation: 'Aryabhatta discovered that the earth is round and moves on its axis.', xp: 12 },
    { id: 'gk8-a8', sectionLabel: 'Identify the Scientist', prompt: 'He was the founder of the Yoga system:', visualEmoji: '🧘', imageUrl: '/images/gk/gk-ch8-patanjali.jpg', options: ['Panini', 'Brahmagupta', 'Patanjali', 'Chanakya'], correctIndex: 2, explanation: 'Patanjali founded the Yoga system.', xp: 12 },
  ],
  'gk8-c-tf': [
    { id: 'gk8-c1', sectionLabel: 'True or False', prompt: 'Panini’s ‘Ashtadhyayi’ contains 3,959 rules of Sanskrit grammar.', visualEmoji: '📚', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk8-c2', sectionLabel: 'True or False', prompt: 'Charaka is known as ‘The Father of Surgery’.', visualEmoji: '🩺', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Sushruta is the Father of Surgery. Charaka is the Father of Indian Medicine.', xp: 10 },
    { id: 'gk8-c3', sectionLabel: 'True or False', prompt: 'Patanjali was the founder of the Yoga system.', visualEmoji: '🧘', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk8-c4', sectionLabel: 'True or False', prompt: 'Aryabhatta discovered that the earth is round and moves on its axis.', visualEmoji: '🌍', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk8-c5', sectionLabel: 'True or False', prompt: 'Chanakya helped establish the Mauryan Empire.', visualEmoji: '🏛️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
