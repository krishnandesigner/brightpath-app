import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH9_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk9-a-picture', badge: 'A', title: 'Identify the Leader', subtitle: 'Textbook tick-the-correct quiz on 5 courageous women', type: 'mcq', bgColor: '#FFF1F2', accentColor: '#BE123C', countLabel: '5 Qs', emoji: '👩‍⚖️' },
  { id: 'gk9-b-match', badge: 'B', title: 'Match Leader to Achievement', subtitle: 'Connect each woman leader with her story', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '5 Pairs', emoji: '🔗' },
  { id: 'gk9-c-tf', badge: 'C', title: 'True or False & Infopedia', subtitle: 'Check dates & Justice M Fathima Beevi', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH9_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk9-m1', left: 'Begum Hazrat Mahal', right: 'The ‘Begum of Awadh’' },
  { id: 'gk9-m2', left: 'Rani Laxmi Bai', right: 'Led freedom struggle of 1857' },
  { id: 'gk9-m3', left: 'Annie Besant', right: 'All India Home Rule League (1914)' },
  { id: 'gk9-m4', left: 'Madam Bhikaji Cama', right: 'Unfurled flag in Germany (1907)' },
  { id: 'gk9-m5', left: 'Sarojini Naidu', right: 'The Nightingale of India' },
];

export const GK_CH9_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk9-a-picture': [
    { id: 'gk9-a1', sectionLabel: 'Identify the Leader', prompt: 'She was the ‘Begum of Awadh’ who actively participated in the fight against the Britishers:', visualEmoji: '👑', imageUrl: '/images/gk/gk-ch9-hazrat-mahal.jpg', options: ['Begum Mumtaz Mahal', 'Begum Hazrat Mahal'], correctIndex: 1, explanation: 'Begum Hazrat Mahal was the ‘Begum of Awadh’.', xp: 15 },
    { id: 'gk9-a2', sectionLabel: 'Identify the Leader', prompt: 'First woman freedom fighter who led the freedom struggle of 1857:', visualEmoji: '⚔️', imageUrl: '/images/gk/gk-ch9-laxmi-bai.jpg', options: ['Rani Laxmi Bai', 'Rani Jodha Bai'], correctIndex: 0, explanation: 'Rani Laxmi Bai led the freedom struggle of 1857.', xp: 15 },
    { id: 'gk9-a3', sectionLabel: 'Identify the Leader', prompt: 'Started All India Home Rule League with Lokmanya Tilak in 1914:', visualEmoji: '📜', imageUrl: '/images/gk/gk-ch9-annie-besant.jpg', options: ['Anne Sullivan', 'Annie Besant'], correctIndex: 1, explanation: 'Annie Besant started All India Home Rule League with Lokmanya Tilak in 1914.', xp: 15 },
    { id: 'gk9-a4', sectionLabel: 'Identify the Leader', prompt: 'Unfurled the flag of independence in Germany on 22 August, 1907:', visualEmoji: '🇮🇳', imageUrl: '/images/gk/gk-ch9-bhikaji-cama.jpg', options: ['Madam Curie', 'Madam Bhikaji Cama'], correctIndex: 1, explanation: 'Madam Bhikaji Cama unfurled the flag in Germany in 1907.', xp: 15 },
    { id: 'gk9-a5', sectionLabel: 'Identify the Leader', prompt: 'Called ‘The Nightingale of India’ and first woman Governor of any Indian state:', visualEmoji: '🎤', imageUrl: '/images/gk/gk-ch9-sarojini-naidu.jpg', options: ['Kamala Nehru', 'Sarojini Naidu'], correctIndex: 1, explanation: 'Sarojini Naidu is called ‘The Nightingale of India’.', xp: 15 },
  ],
  'gk9-c-tf': [
    { id: 'gk9-c1', sectionLabel: 'True or False & Infopedia', prompt: 'Who was the first woman judge appointed to the Supreme Court of India (6 October, 1989)?', visualEmoji: '⚖️', options: ['Justice M Fathima Beevi', 'Sarojini Naidu', 'Annie Besant', 'Rani Laxmi Bai'], correctIndex: 0, explanation: 'Infopedia: Justice M Fathima Beevi was appointed on 6 October, 1989 and retired on 29 April, 1992.', xp: 15 },
    { id: 'gk9-c2', sectionLabel: 'True or False & Infopedia', prompt: 'When did Justice M Fathima Beevi retire from the Supreme Court?', visualEmoji: '📅', options: ['29 April, 1992', '22 August, 1907', '6 October, 1989', '1914'], correctIndex: 0, explanation: 'She retired on 29 April, 1992.', xp: 15 },
    { id: 'gk9-c3', sectionLabel: 'True or False & Infopedia', prompt: 'Madam Bhikaji Cama was sent to exile in Europe until 1935.', visualEmoji: '🌍', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk9-c4', sectionLabel: 'True or False & Infopedia', prompt: 'Annie Besant started the All India Home Rule League in 1914.', visualEmoji: '🏛️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk9-c5', sectionLabel: 'True or False & Infopedia', prompt: 'Begum Hazrat Mahal was the first woman Governor of an Indian state.', visualEmoji: '👑', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Sarojini Naidu was the first woman Governor of any Indian state.', xp: 10 },
  ],
};
