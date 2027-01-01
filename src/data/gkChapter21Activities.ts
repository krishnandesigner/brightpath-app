import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH21_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk21-a-picture', badge: 'A', title: 'Identify the Reformer', subtitle: 'All 8 portraits & contributions from Chapter 21', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '8 Qs', emoji: '🤝' },
  { id: 'gk21-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each reformer to their life work', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
  { id: 'gk21-c-tf', badge: 'C', title: 'True or False & Infopedia', subtitle: 'Braille script & reformer quick checks', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '4 Qs', emoji: '⚖️' },
];

export const GK_CH21_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk21-m1', left: 'Henry Dunant', right: 'Founder of Red Cross' },
  { id: 'gk21-m2', left: 'Louis Braille', right: 'Developed Braille' },
  { id: 'gk21-m3', left: 'William Wilberforce', right: 'Abolished Slavery' },
  { id: 'gk21-m4', left: 'Nelson Mandela', right: 'Abolished Apartheid' },
  { id: 'gk21-m5', left: 'Emmeline Pankhurst', right: 'Women’s Voting Rights' },
  { id: 'gk21-m6', left: 'Raja Ram Mohan Roy', right: 'Abolished Sati Pratha' },
  { id: 'gk21-m7', left: 'Florence Nightingale', right: 'Developed Art of Nursing' },
  { id: 'gk21-m8', left: 'Maria Montessori', right: 'Developed Nursery System' },
];

export const GK_CH21_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk21-a-picture': [
    { id: 'gk21-a1', sectionLabel: 'Identify the Reformer', prompt: 'Founder of Red Cross:', visualEmoji: '➕', imageUrl: '/images/gk/gk-ch21-dunant.jpg', options: ['Henry Dunant', 'Louis Braille', 'William Wilberforce', 'Nelson Mandela'], correctIndex: 0, explanation: 'Henry Dunant founded the Red Cross.', xp: 12 },
    { id: 'gk21-a2', sectionLabel: 'Identify the Reformer', prompt: 'Developed Braille:', visualEmoji: '⠿', imageUrl: '/images/gk/gk-ch21-braille.jpg', options: ['Henry Dunant', 'Louis Braille', 'Raja Ram Mohan Roy', 'Maria Montessori'], correctIndex: 1, explanation: 'Louis Braille developed Braille.', xp: 12 },
    { id: 'gk21-a3', sectionLabel: 'Identify the Reformer', prompt: 'Abolished Slavery:', visualEmoji: '🕊️', imageUrl: '/images/gk/gk-ch21-wilberforce.jpg', options: ['Nelson Mandela', 'Henry Dunant', 'William Wilberforce', 'Louis Braille'], correctIndex: 2, explanation: 'William Wilberforce worked to abolish slavery.', xp: 12 },
    { id: 'gk21-a4', sectionLabel: 'Identify the Reformer', prompt: 'Abolished Apartheid:', visualEmoji: '✊', imageUrl: '/images/gk/gk-ch21-mandela.jpg', options: ['Nelson Mandela', 'William Wilberforce', 'Raja Ram Mohan Roy', 'Henry Dunant'], correctIndex: 0, explanation: 'Nelson Mandela abolished apartheid.', xp: 12 },
    { id: 'gk21-a5', sectionLabel: 'Identify the Reformer', prompt: 'Women’s Voting Rights:', visualEmoji: '🗳️', imageUrl: '/images/gk/gk-ch21-pankhurst.jpg', options: ['Maria Montessori', 'Emmeline Pankhurst', 'Florence Nightingale', 'Mother Teresa'], correctIndex: 1, explanation: 'Emmeline Pankhurst fought for women’s voting rights.', xp: 12 },
    { id: 'gk21-a6', sectionLabel: 'Identify the Reformer', prompt: 'Abolished Sati Pratha:', visualEmoji: '📜', imageUrl: '/images/gk/gk-ch21-raja-ram.jpg', options: ['Raja Ram Mohan Roy', 'Nelson Mandela', 'Henry Dunant', 'William Wilberforce'], correctIndex: 0, explanation: 'Raja Ram Mohan Roy worked to abolish Sati Pratha.', xp: 12 },
    { id: 'gk21-a7', sectionLabel: 'Identify the Reformer', prompt: 'Developed Art of Nursing:', visualEmoji: '🪔', imageUrl: '/images/gk/gk-ch21-nightingale.jpg', options: ['Maria Montessori', 'Emmeline Pankhurst', 'Florence Nightingale', 'Sarojini Naidu'], correctIndex: 2, explanation: 'Florence Nightingale developed the Art of Nursing.', xp: 12 },
    { id: 'gk21-a8', sectionLabel: 'Identify the Reformer', prompt: 'Developed Nursery System:', visualEmoji: '🏫', imageUrl: '/images/gk/gk-ch21-montessori.jpg', options: ['Florence Nightingale', 'Maria Montessori', 'Emmeline Pankhurst', 'Mother Teresa'], correctIndex: 1, explanation: 'Maria Montessori developed the Nursery System.', xp: 12 },
  ],
  'gk21-c-tf': [
    { id: 'gk21-c1', sectionLabel: 'True or False & Infopedia', prompt: 'Infopedia: Braille is an alphabet written in raised dots for blind people to read by hand.', visualEmoji: '⠿', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk21-c2', sectionLabel: 'True or False & Infopedia', prompt: 'Maria Montessori founded the Red Cross.', visualEmoji: '➕', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Henry Dunant founded the Red Cross. Maria Montessori developed the Nursery System.', xp: 10 },
    { id: 'gk21-c3', sectionLabel: 'True or False & Infopedia', prompt: 'Raja Ram Mohan Roy abolished Sati Pratha.', visualEmoji: '📜', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk21-c4', sectionLabel: 'True or False & Infopedia', prompt: 'Which script is written in raised dots for the blind?', visualEmoji: '📖', options: ['Braille', 'Sanskrit', 'Latin', 'Morse'], correctIndex: 0, explanation: 'Braille is the script for the blind.', xp: 15 },
  ],
};
