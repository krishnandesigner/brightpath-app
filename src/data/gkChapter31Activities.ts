import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH31_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk31-a-picture', badge: 'A', title: 'Identify the Calamity', subtitle: 'Name all 6 natural disasters from photos & clues', type: 'mcq', bgColor: '#FFF1F2', accentColor: '#BE123C', countLabel: '6 Qs', emoji: '🌋' },
  { id: 'gk31-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each calamity to its cause', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '6 Pairs', emoji: '🔗' },
];

export const GK_CH31_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk31-m1', left: 'Volcano', right: 'Lava, magma & ash come out' },
  { id: 'gk31-m2', left: 'Drought', right: 'Long period of no rain; cracked soil' },
  { id: 'gk31-m3', left: 'Storm', right: 'Violent wind & heavy rainfall' },
  { id: 'gk31-m4', left: 'Flood', right: 'Overflowing water from rivers' },
  { id: 'gk31-m5', left: 'Earthquake', right: 'Sudden shaking of the earth' },
  { id: 'gk31-m6', left: 'Tsunami', right: 'Huge sea waves from undersea quake' },
];

export const GK_CH31_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk31-a-picture': [
    { id: 'gk31-a1', sectionLabel: 'Identify the Calamity', prompt: 'An opening in the earth’s crust through which lava, magma and ash come out:', visualEmoji: '🌋', imageUrl: '/images/gk/gk-ch31-volcano.jpg', options: ['Volcano', 'Drought', 'Flood', 'Tsunami'], correctIndex: 0, explanation: 'That is a Volcano.', xp: 15 },
    { id: 'gk31-a2', sectionLabel: 'Identify the Calamity', prompt: 'A long period of no rain which makes the soil dry and crack:', visualEmoji: '☀️', imageUrl: '/images/gk/gk-ch31-drought.jpg', options: ['Flood', 'Drought', 'Storm', 'Earthquake'], correctIndex: 1, explanation: 'That is a Drought.', xp: 15 },
    { id: 'gk31-a3', sectionLabel: 'Identify the Calamity', prompt: 'Violent wind accompanied by heavy rainfall causing loss of life and property:', visualEmoji: '⛈️', imageUrl: '/images/gk/gk-ch31-storm-1.jpg', options: ['Volcano', 'Earthquake', 'Storm', 'Drought'], correctIndex: 2, explanation: 'That is a Storm.', xp: 15 },
    { id: 'gk31-a4', sectionLabel: 'Identify the Calamity', prompt: 'Overflowing of water from rivers submerging vast areas of land:', visualEmoji: '🌊', imageUrl: '/images/gk/gk-ch31-flood-1.jpg', options: ['Flood', 'Tsunami', 'Drought', 'Volcano'], correctIndex: 0, explanation: 'That is a Flood.', xp: 15 },
    { id: 'gk31-a5', sectionLabel: 'Identify the Calamity', prompt: 'A sudden shaking of the earth which makes many buildings fall down:', visualEmoji: '🏚️', imageUrl: '/images/gk/gk-ch31-earthquake.jpg', options: ['Storm', 'Earthquake', 'Volcano', 'Flood'], correctIndex: 1, explanation: 'That is an Earthquake.', xp: 15 },
    { id: 'gk31-a6', sectionLabel: 'Identify the Calamity', prompt: 'Huge sea waves caused by an earthquake under the sea:', visualEmoji: '🌊', imageUrl: '/images/gk/gk-ch31-tsunami.jpg', options: ['Drought', 'Volcano', 'Tsunami', 'Storm'], correctIndex: 2, explanation: 'That is a Tsunami.', xp: 15 },
  ],
};
