import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH10_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk10-a-picture', badge: 'A', title: 'Identify the National Park', subtitle: 'Match all 7 parks from photos, states & wildlife', type: 'mcq', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '7 Qs', emoji: '🦏' },
  { id: 'gk10-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each park to its famous animal or state', type: 'match', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '7 Pairs', emoji: '🔗' },
  { id: 'gk10-c-tf', badge: 'C', title: 'True or False & Infopedia', subtitle: 'Dates, desert sanctuaries & wildlife checks', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH10_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk10-m1', left: 'Gir National Park', right: 'Gujarat · Asian Lions' },
  { id: 'gk10-m2', left: 'Bandhavgarh National Park', right: 'Madhya Pradesh · White Tigers' },
  { id: 'gk10-m3', left: 'Keoladeo National Park', right: 'Bharatpur · Migratory birds' },
  { id: 'gk10-m4', left: 'Kaziranga National Park', right: 'Assam · One-Horned Rhinoceros' },
  { id: 'gk10-m5', left: 'Jim Corbett National Park', right: 'Uttarakhand · Oldest (1936)' },
  { id: 'gk10-m6', left: 'Dudhwa National Park', right: 'Uttar Pradesh · Swamp Deer' },
  { id: 'gk10-m7', left: 'Bandipur National Park', right: '80 kms from Mysore · Elephants' },
];

export const GK_CH10_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk10-a-picture': [
    { id: 'gk10-a1', sectionLabel: 'Identify the National Park', prompt: 'Located in Gujarat (est. 18 September 1965); only sanctuary with majestic Asian Lions:', visualEmoji: '🦁', imageUrl: '/images/gk/gk-ch10-gir.jpg', options: ['Gir National Park', 'Kaziranga National Park', 'Bandipur National Park', 'Dudhwa National Park'], correctIndex: 0, explanation: 'Gir National Park in Gujarat is home to Asian Lions.', xp: 15 },
    { id: 'gk10-a2', sectionLabel: 'Identify the National Park', prompt: 'Madhya Pradesh park (declared 2006) famous for its White Tigers:', visualEmoji: '🐯', imageUrl: '/images/gk/gk-ch10-bandhavgarh.jpg', options: ['Gir National Park', 'Bandhavgarh National Park', 'Keoladeo National Park', 'Jim Corbett National Park'], correctIndex: 1, explanation: 'Bandhavgarh National Park is famous for its White Tigers.', xp: 15 },
    { id: 'gk10-a3', sectionLabel: 'Identify the National Park', prompt: 'Man-made wetland in Bharatpur district of Rajasthan for migratory birds:', visualEmoji: '🕊️', imageUrl: '/images/gk/gk-ch10-keoladeo.jpg', options: ['Dudhwa National Park', 'Bandipur National Park', 'Keoladeo National Park', 'Kaziranga National Park'], correctIndex: 2, explanation: 'Keoladeo National Park is in Bharatpur, Rajasthan.', xp: 15 },
    { id: 'gk10-a4', sectionLabel: 'Identify the National Park', prompt: 'Located in Assam; only natural habitat of the endangered One-Horned Rhinoceros:', visualEmoji: '🦏', imageUrl: '/images/gk/gk-ch10-kaziranga.jpg', options: ['Kaziranga National Park', 'Gir National Park', 'Jim Corbett National Park', 'Bandhavgarh National Park'], correctIndex: 0, explanation: 'Kaziranga National Park in Assam protects the One-Horned Rhinoceros.', xp: 15 },
    { id: 'gk10-a5', sectionLabel: 'Identify the National Park', prompt: 'In Uttarakhand, oldest National Park (set up 1936) to protect the Bengal Tiger:', visualEmoji: '🐅', imageUrl: '/images/gk/gk-ch10-jim-corbett.jpg', options: ['Bandipur National Park', 'Dudhwa National Park', 'Gir National Park', 'Jim Corbett National Park'], correctIndex: 3, explanation: 'Jim Corbett National Park was set up in 1936 in Uttarakhand.', xp: 15 },
    { id: 'gk10-a6', sectionLabel: 'Identify the National Park', prompt: 'Uttar Pradesh park declared a Swamp Deer sanctuary in 1958 and Tiger Reserve in 1987:', visualEmoji: '🦌', imageUrl: '/images/gk/gk-ch10-dudhwa.jpg', options: ['Dudhwa National Park', 'Keoladeo National Park', 'Bandhavgarh National Park', 'Kaziranga National Park'], correctIndex: 0, explanation: 'Dudhwa National Park is in Uttar Pradesh.', xp: 15 },
    { id: 'gk10-a7', sectionLabel: 'Identify the National Park', prompt: '80 kms away from Mysore; natural home to elephants and endangered animals:', visualEmoji: '🐘', imageUrl: '/images/gk/gk-ch10-bandipur.jpg', options: ['Kaziranga National Park', 'Bandipur National Park', 'Gir National Park', 'Jim Corbett National Park'], correctIndex: 1, explanation: 'Bandipur National Park is 80 kms from Mysore.', xp: 15 },
  ],
  'gk10-c-tf': [
    { id: 'gk10-c1', sectionLabel: 'True or False & Infopedia', prompt: 'Infopedia: Which desert sanctuary is located in the Rann of Kutch?', visualEmoji: '🏜️', options: ['Wild Ass Sanctuary', 'Gir National Park', 'Keoladeo National Park', 'Bandipur National Park'], correctIndex: 0, explanation: 'Infopedia lists the 294 sq. km. Jaisalmer Desert National Park and the Wild Ass Sanctuary in the Rann of Kutch.', xp: 15 },
    { id: 'gk10-c2', sectionLabel: 'True or False & Infopedia', prompt: 'Jim Corbett National Park was set up in 1936.', visualEmoji: '📅', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk10-c3', sectionLabel: 'True or False & Infopedia', prompt: 'Kaziranga National Park is located in Gujarat.', visualEmoji: '🦏', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Kaziranga is located in Assam. Gir National Park is in Gujarat.', xp: 10 },
    { id: 'gk10-c4', sectionLabel: 'True or False & Infopedia', prompt: 'Infopedia: How large is the Jaisalmer Desert National Park mentioned in the book?', visualEmoji: '📏', options: ['294 sq. km.', '80 sq. km.', '1965 sq. km.', '100 sq. km.'], correctIndex: 0, explanation: 'The book states 294 sq. km. Jaisalmer Desert National Park.', xp: 15 },
    { id: 'gk10-c5', sectionLabel: 'True or False & Infopedia', prompt: 'Dudhwa National Park became a Tiger Reserve in 1987.', visualEmoji: '🐅', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
