import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH6_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk6-a-picture', badge: 'A', title: 'Identify the Place', subtitle: 'Name each plantation from clues & photos', type: 'mcq', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Qs', emoji: '🍇' },
  { id: 'gk6-b-match', badge: 'B', title: 'Match Place to Plant', subtitle: 'Match all 8 plantation names to their clues', type: 'match', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '8 Pairs', emoji: '🔗' },
  { id: 'gk6-c-tf', badge: 'C', title: 'True or False & Infopedia', subtitle: 'Quick checks on Plantations & pond', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH6_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk6-m1', left: 'Orchard', right: 'Fruit trees are grown' },
  { id: 'gk6-m2', left: 'Greenhouse', right: 'Glass building saving plants from bad weather' },
  { id: 'gk6-m3', left: 'Nursery', right: 'Young plants are grown and sold' },
  { id: 'gk6-m4', left: 'Farm', right: 'Grow crops & rear domestic animals' },
  { id: 'gk6-m5', left: 'Vineyard', right: 'Grapes are grown' },
  { id: 'gk6-m6', left: 'Garden', right: 'Flowers, vegetables & other plants' },
  { id: 'gk6-m7', left: 'Forest', right: 'Large area covered with trees' },
  { id: 'gk6-m8', left: 'Pasture', right: 'Grassy land where farm animals graze' },
];

export const GK_CH6_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk6-a-picture': [
    { id: 'gk6-a1', sectionLabel: 'Identify the Place', prompt: 'A land where fruit trees are grown:', visualEmoji: '🍎', imageUrl: '/images/gk/gk-ch6-orchard.jpg', options: ['Orchard', 'Vineyard', 'Pasture', 'Nursery'], correctIndex: 0, explanation: 'Fruit trees are grown in an orchard.', xp: 12 },
    { id: 'gk6-a2', sectionLabel: 'Identify the Place', prompt: 'A glass building in which plants are grown to save them from bad weather:', visualEmoji: '🏠', options: ['Farm', 'Greenhouse', 'Forest', 'Garden'], correctIndex: 1, explanation: 'A greenhouse protects plants from bad weather.', xp: 12 },
    { id: 'gk6-a3', sectionLabel: 'Identify the Place', prompt: 'A land where young plants are grown and sold:', visualEmoji: '🌱', options: ['Pasture', 'Orchard', 'Nursery', 'Pond'], correctIndex: 2, explanation: 'Young plants are grown and sold in a nursery.', xp: 12 },
    { id: 'gk6-a4', sectionLabel: 'Identify the Place', prompt: 'A land where we grow crops and rear useful or domestic animals:', visualEmoji: '🚜', options: ['Farm', 'Garden', 'Vineyard', 'Forest'], correctIndex: 0, explanation: 'Crops are grown and domestic animals are reared on a farm.', xp: 12 },
    { id: 'gk6-a5', sectionLabel: 'Identify the Place', prompt: 'A place where grapes are grown:', visualEmoji: '🍇', imageUrl: '/images/gk/gk-ch6-vineyard.jpg', options: ['Nursery', 'Orchard', 'Pasture', 'Vineyard'], correctIndex: 3, explanation: 'Grapes are grown in a vineyard.', xp: 12 },
    { id: 'gk6-a6', sectionLabel: 'Identify the Place', prompt: 'A place where flowers, vegetables and other plants are grown:', visualEmoji: '🌷', imageUrl: '/images/gk/gk-ch6-garden.jpg', options: ['Garden', 'Forest', 'Greenhouse', 'Farm'], correctIndex: 0, explanation: 'Flowers, vegetables and other plants are grown in a garden.', xp: 12 },
    { id: 'gk6-a7', sectionLabel: 'Identify the Place', prompt: 'A large area of land which is covered with trees:', visualEmoji: '🌲', imageUrl: '/images/gk/gk-ch6-forest.jpg', options: ['Pasture', 'Forest', 'Nursery', 'Vineyard'], correctIndex: 1, explanation: 'A large area covered with trees is a forest.', xp: 12 },
    { id: 'gk6-a8', sectionLabel: 'Identify the Place', prompt: 'A grassy land where cows, sheep and other farm animals graze:', visualEmoji: '🐑', imageUrl: '/images/gk/gk-ch6-pasture.jpg', options: ['Orchard', 'Greenhouse', 'Pasture', 'Garden'], correctIndex: 2, explanation: 'Farm animals graze on grassy pasture land.', xp: 12 },
  ],
  'gk6-c-tf': [
    { id: 'gk6-c1', sectionLabel: 'True or False & Infopedia', prompt: 'A place where water hyacinth, lotus or water chestnuts grow is called a pond.', visualEmoji: '🪷', options: ['True', 'False'], correctIndex: 0, explanation: 'True! That is the exact Infopedia fact.', xp: 10 },
    { id: 'gk6-c2', sectionLabel: 'True or False & Infopedia', prompt: 'Grapes are grown in a greenhouse made only of water.', visualEmoji: '🍇', options: ['True', 'False'], correctIndex: 1, explanation: 'False! Grapes are grown in a vineyard.', xp: 10 },
    { id: 'gk6-c3', sectionLabel: 'True or False & Infopedia', prompt: 'A nursery is where young plants are grown and sold.', visualEmoji: '🌱', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk6-c4', sectionLabel: 'True or False & Infopedia', prompt: 'Infopedia: Where do water hyacinth, lotus and water chestnuts grow?', visualEmoji: '💧', options: ['Pond', 'Orchard', 'Pasture', 'Vineyard'], correctIndex: 0, explanation: 'They grow in a pond.', xp: 15 },
    { id: 'gk6-c5', sectionLabel: 'True or False & Infopedia', prompt: 'Which building saves plants from bad weather?', visualEmoji: '🏡', options: ['Greenhouse', 'Pasture', 'Forest', 'Orchard'], correctIndex: 0, explanation: 'A greenhouse is a glass building protecting plants from bad weather.', xp: 15 },
  ],
};
