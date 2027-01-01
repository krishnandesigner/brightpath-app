import type { ActivityMeta, ActivityQuestion } from './chapter1Activities';

export const GK_CH35_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk35-a-habits', badge: 'A', title: 'Good or Bad for Environment?', subtitle: 'Tick good habits & cross harmful ones (1–8)', type: 'mcq', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Qs', emoji: '🌱' },
];

export const GK_CH35_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk35-a-habits': [
    { id: 'gk35-a1', sectionLabel: 'Good or Bad for Environment?', prompt: 'Ravi switches off the vehicle’s engine at the traffic light.', visualEmoji: '🚦', options: ['✓ Good', '✗ Bad'], correctIndex: 0, explanation: 'Good! Saves fuel and cuts air pollution.', xp: 12 },
    { id: 'gk35-a2', sectionLabel: 'Good or Bad for Environment?', prompt: 'Sonam burns crackers to celebrate Diwali.', visualEmoji: '🎆', options: ['✓ Good', '✗ Bad'], correctIndex: 1, explanation: 'Bad! Burning crackers causes air and noise pollution.', xp: 12 },
    { id: 'gk35-a3', sectionLabel: 'Good or Bad for Environment?', prompt: 'Sweety throws away used batteries which leak toxic elements polluting the soil and water.', visualEmoji: '🔋', options: ['✓ Good', '✗ Bad'], correctIndex: 1, explanation: 'Bad! Used batteries should be safely recycled, not dumped.', xp: 12 },
    { id: 'gk35-a4', sectionLabel: 'Good or Bad for Environment?', prompt: 'Rohit convinced his mother to use a solar water heater instead of the wood burning stove.', visualEmoji: '☀️', options: ['✓ Good', '✗ Bad'], correctIndex: 0, explanation: 'Good! Solar energy is clean and saves trees.', xp: 12 },
    { id: 'gk35-a5', sectionLabel: 'Good or Bad for Environment?', prompt: 'Rahul plays music softly keeping in mind that he is not disturbing anyone.', visualEmoji: '🎧', options: ['✓ Good', '✗ Bad'], correctIndex: 0, explanation: 'Good! Avoids noise pollution.', xp: 12 },
    { id: 'gk35-a6', sectionLabel: 'Good or Bad for Environment?', prompt: 'Arpith always carries a cloth shopping bag and refuses unnecessary carry bags.', visualEmoji: '🛍️', options: ['✓ Good', '✗ Bad'], correctIndex: 0, explanation: 'Good! Cuts down plastic waste.', xp: 12 },
    { id: 'gk35-a7', sectionLabel: 'Good or Bad for Environment?', prompt: 'Shruti always puts plastic bags, ice cream cups, wrappers of snacks etc. in the compost pit.', visualEmoji: '🗑️', options: ['✓ Good', '✗ Bad'], correctIndex: 1, explanation: 'Bad! Plastics do not decompose in a compost pit.', xp: 12 },
    { id: 'gk35-a8', sectionLabel: 'Good or Bad for Environment?', prompt: 'Ajeet buys cold drinks sold in glass bottles.', visualEmoji: '🥤', options: ['✓ Good', '✗ Bad'], correctIndex: 1, explanation: 'Marked ✗ (Bad) in the checked textbook key (avoid packaged cold drinks, though glass itself is recyclable compared to plastic).', xp: 12 },
  ],
};
