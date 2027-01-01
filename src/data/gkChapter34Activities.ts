import type { ActivityMeta, ActivityQuestion } from './chapter1Activities';

export const GK_CH34_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk34-a-mcq', badge: 'A', title: 'Tick the Correct Options', subtitle: 'All 10 textbook Computer Quiz MCQs', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '10 Qs', emoji: '💻' },
];

export const GK_CH34_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk34-a-mcq': [
    { id: 'gk34-a1', sectionLabel: 'Tick the Correct Options', prompt: 'Which of the following protects your computer?', visualEmoji: '🛡️', options: ['Antivirus', 'Virus'], correctIndex: 0, explanation: 'Antivirus protects your computer from harmful viruses.', xp: 12 },
    { id: 'gk34-a2', sectionLabel: 'Tick the Correct Options', prompt: 'Microsoft Excel is a ______ software.', visualEmoji: '📊', options: ['spreadsheet', 'presentation'], correctIndex: 0, explanation: 'Microsoft Excel is spreadsheet software.', xp: 12 },
    { id: 'gk34-a3', sectionLabel: 'Tick the Correct Options', prompt: 'The Intel company manufactures:', visualEmoji: '🔌', options: ['software', 'silicon chips'], correctIndex: 1, explanation: 'Intel manufactures silicon chips (processors).', xp: 12 },
    { id: 'gk34-a4', sectionLabel: 'Tick the Correct Options', prompt: 'Google Search is a:', visualEmoji: '🔎', options: ['web search engine', 'type of computer'], correctIndex: 0, explanation: 'Google Search is a web search engine.', xp: 12 },
    { id: 'gk34-a5', sectionLabel: 'Tick the Correct Options', prompt: '______ is the latest version of Microsoft Operating System.', visualEmoji: '🪟', options: ['Windows 8', 'Windows 11'], correctIndex: 1, explanation: 'Windows 11 is the latest version listed.', xp: 12 },
    { id: 'gk34-a6', sectionLabel: 'Tick the Correct Options', prompt: 'What is the full form of GIGO?', visualEmoji: '♻️', options: ['Go In Go Out', 'Garbage In Garbage Out'], correctIndex: 1, explanation: 'GIGO stands for Garbage In Garbage Out.', xp: 12 },
    { id: 'gk34-a7', sectionLabel: 'Tick the Correct Options', prompt: 'RAM stands for:', visualEmoji: '🧠', options: ['Rapid Access Memory', 'Random Access Memory'], correctIndex: 1, explanation: 'RAM stands for Random Access Memory.', xp: 12 },
    { id: 'gk34-a8', sectionLabel: 'Tick the Correct Options', prompt: 'Which of the following is NOT a computer language?', visualEmoji: '🗣️', options: ['JAVA', 'TAMIL'], correctIndex: 1, explanation: 'TAMIL is a spoken language, not a computer language. JAVA is a computer language.', xp: 12 },
    { id: 'gk34-a9', sectionLabel: 'Tick the Correct Options', prompt: 'Web Camera is an:', visualEmoji: '📷', options: ['input device', 'output device'], correctIndex: 0, explanation: 'A Web Camera captures images/video into the computer, so it is an input device.', xp: 12 },
    { id: 'gk34-a10', sectionLabel: 'Tick the Correct Options', prompt: 'What is called as the brain of the computer?', visualEmoji: '⚡', options: ['CPU', 'UPS'], correctIndex: 0, explanation: 'CPU (Central Processing Unit) is the brain of the computer.', xp: 12 },
  ],
};
