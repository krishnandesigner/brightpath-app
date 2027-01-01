import type { ActivityMeta, ActivityQuestion } from './chapter1Activities';

export const GK_CH37_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk37-a-odd', badge: 'A', title: 'Spot the Odd One Out', subtitle: 'All 7 visual logic puzzles from page 48', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '7 Qs', emoji: '🧩' },
];

export const GK_CH37_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk37-a-odd': [
    { id: 'gk37-a1', sectionLabel: 'Spot the Odd One Out', prompt: 'Row 1: Which one is the odd one out?', visualEmoji: '🧩', imageUrl: '/images/gk/gk-ch37-q1.jpg', options: ['a', 'b', 'c', 'd'], correctIndex: 3, explanation: 'Option d is the odd one out because it has an extra vertical line on the right.', xp: 15 },
    { id: 'gk37-a2', sectionLabel: 'Spot the Odd One Out', prompt: 'Row 2: Which one is the odd one out?', visualEmoji: '➡️', imageUrl: '/images/gk/gk-ch37-q2.jpg', options: ['a', 'b', 'c', 'd'], correctIndex: 2, explanation: 'Option c is the odd one out because both arrows point inward to the center (a, b and d have one arrow pointing in and one outward).', xp: 15 },
    { id: 'gk37-a3', sectionLabel: 'Spot the Odd One Out', prompt: 'Row 3: Which letter is the odd one out?', visualEmoji: '🔤', imageUrl: '/images/gk/gk-ch37-q3.jpg', options: ['a (A)', 'b (B)', 'c (E)', 'd (F)'], correctIndex: 3, explanation: 'Option d (F) is NOT symmetrical along the dashed line, whereas A, B and E are symmetrical.', xp: 15 },
    { id: 'gk37-a4', sectionLabel: 'Spot the Odd One Out', prompt: 'Row 4: Which shape pair is the odd one out?', visualEmoji: '🔷', imageUrl: '/images/gk/gk-ch37-q4.jpg', options: ['a', 'b', 'c', 'd'], correctIndex: 3, explanation: 'Option d has a square inside a rectangle (different shapes), while a, b and c have matching inner and outer shapes.', xp: 15 },
    { id: 'gk37-a5', sectionLabel: 'Spot the Odd One Out', prompt: 'Row 5: Which angle diagram is the odd one out?', visualEmoji: '📐', imageUrl: '/images/gk/gk-ch37-q5.jpg', options: ['a', 'b', 'c', 'd'], correctIndex: 2, explanation: 'Option c shows a single 90° right angle, while a, b and d show a ray meeting a straight line.', xp: 15 },
    { id: 'gk37-a6', sectionLabel: 'Spot the Odd One Out', prompt: 'Row 6: Which number is the odd one out?', visualEmoji: '🔢', imageUrl: '/images/gk/gk-ch37-q6.jpg', options: ['a (33)', 'b (34)', 'c (44)', 'd (55)'], correctIndex: 1, explanation: 'Option b (34) has different digits; 33, 44 and 55 are all repeated-digit multiples of 11.', xp: 15 },
    { id: 'gk37-a7', sectionLabel: 'Spot the Odd One Out', prompt: 'Row 7: Which dot-and-triangle box is the odd one out?', visualEmoji: '🔺', imageUrl: '/images/gk/gk-ch37-q7.jpg', options: ['a', 'b', 'c', 'd'], correctIndex: 2, explanation: 'In option c the red dot faces the flat base of the triangle; in a, b and d it faces the pointed tip (vertex).', xp: 15 },
  ],
};
