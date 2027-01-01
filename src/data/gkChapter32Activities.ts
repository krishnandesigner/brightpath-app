import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH32_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk32-a-missions', badge: 'A', title: 'Space Missions Quiz', subtitle: 'Sputnik, Laika, Apollo 11, Rakesh Sharma & Chandrayaan', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '8 Qs', emoji: '🚀' },
  { id: 'gk32-b-quick', badge: 'B', title: 'Quick Space Quiz & Infopedia', subtitle: 'Dennis Tito, ISRO, Kalpana Chawla, Mars 2020', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '7 Qs', emoji: '🪐' },
  { id: 'gk32-c-match', badge: 'C', title: 'Match Pioneers & Missions', subtitle: 'Connect astronauts & spacecraft with years', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '7 Pairs', emoji: '🔗' },
];

export const GK_CH32_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk32-m1', left: 'Sputnik-1', right: 'First artificial satellite (Oct 1957)' },
  { id: 'gk32-m2', left: 'Laika (Sputnik-2)', right: 'First animal in space (Nov 1957)' },
  { id: 'gk32-m3', left: 'Yuri Gagarin', right: 'First human in space (1961)' },
  { id: 'gk32-m4', left: 'Valentina Tereshkova', right: 'First woman in space (1963)' },
  { id: 'gk32-m5', left: 'Apollo 11', right: 'Moon landing (20 July 1969)' },
  { id: 'gk32-m6', left: 'Rakesh Sharma', right: 'First Indian in space (1984)' },
  { id: 'gk32-m7', left: 'Chandrayaan-1', right: 'Launched 22 Oct 2008' },
];

export const GK_CH32_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk32-a-missions': [
    { id: 'gk32-a1', sectionLabel: 'Space Missions Quiz', prompt: 'Which was the first artificial satellite launched into space (October 1957)?', visualEmoji: '🛰️', imageUrl: '/images/gk/gk-ch32-sputnik1.jpg', options: ['Sputnik-1', 'Sputnik-2', 'Apollo 11', 'Chandrayaan-1'], correctIndex: 0, explanation: 'Russian satellite Sputnik-1 was launched in October 1957.', xp: 12 },
    { id: 'gk32-a2', sectionLabel: 'Space Missions Quiz', prompt: 'Who was the first animal to go into space (on Sputnik-2, November 1957)?', visualEmoji: '🐕', imageUrl: '/images/gk/gk-ch32-laika.jpg', options: ['Laika', 'Toto', 'Spot', 'Buddy'], correctIndex: 0, explanation: 'Laika, a Russian dog, was the first animal in space.', xp: 12 },
    { id: 'gk32-a3', sectionLabel: 'Space Missions Quiz', prompt: 'Who became the first woman to travel to space in 1963?', visualEmoji: '👩‍🚀', imageUrl: '/images/gk/gk-ch32-tereshkova.jpg', options: ['Valentina Tereshkova', 'Kalpana Chawla', 'Sunita Williams', 'Sally Ride'], correctIndex: 0, explanation: 'Russian cosmonaut Valentina Tereshkova flew in 1963.', xp: 12 },
    { id: 'gk32-a4', sectionLabel: 'Space Missions Quiz', prompt: 'On 20 July 1969, which spacecraft carried Neil Armstrong, Michael Collins and Edwin Aldrin to the moon?', visualEmoji: '🌕', imageUrl: '/images/gk/gk-ch32-apollo11.jpg', options: ['Apollo 11', 'Soyuz T-11', 'GSLV MK III', 'Atlas V'], correctIndex: 0, explanation: 'Apollo 11 carried them to the moon.', xp: 12 },
    { id: 'gk32-a5', sectionLabel: 'Space Missions Quiz', prompt: 'Who was the first Indian to go into space (1984, Soyuz T-11)?', visualEmoji: '🇮🇳', imageUrl: '/images/gk/gk-ch32-rakesh-sharma.jpg', options: ['Rakesh Sharma', 'Kalpana Chawla', 'Sunita Williams', 'C V Raman'], correctIndex: 0, explanation: 'Rakesh Sharma flew to Soviet Space Station Salyut 7 in 1984.', xp: 12 },
    { id: 'gk32-a6', sectionLabel: 'Space Missions Quiz', prompt: 'When did India’s Chandrayaan-1 land on the moon, making India the fourth country to place its flag there?', visualEmoji: '🚀', imageUrl: '/images/gk/gk-ch32-chandrayaan1.jpg', options: ['14 November 2008', '22 July 2019', '20 July 1969', '18 February 2021'], correctIndex: 0, explanation: 'Launched 22 October 2008; landed successfully 14 November 2008.', xp: 15 },
    { id: 'gk32-a7', sectionLabel: 'Space Missions Quiz', prompt: 'Which launch vehicle carried Chandrayaan-2 on 22 July 2019?', visualEmoji: '🚀', imageUrl: '/images/gk/gk-ch32-chandrayaan2.jpg', options: ['GSLV MK III', 'Atlas V', 'Soyuz T-11', 'Sputnik-2'], correctIndex: 0, explanation: 'GSLV MK III launched Chandrayaan-2.', xp: 15 },
    { id: 'gk32-a8', sectionLabel: 'Space Missions Quiz', prompt: 'What were the names of the Lander and Rover of Chandrayaan-2?', visualEmoji: '🤖', imageUrl: '/images/gk/gk-ch32-pragyan.jpg', options: ['Vikram & Pragyan', 'Perseverance & Ingenuity', 'Sputnik & Soyuz', 'Apollo & Columbia'], correctIndex: 0, explanation: 'Lander: Vikram · Rover: Pragyan (along with the Orbiter).', xp: 15 },
  ],
  'gk32-b-quick': [
    { id: 'gk32-b1', sectionLabel: 'Quick Space Quiz & Infopedia', prompt: 'Name the first space tourist from the USA who paid for his ticket in 2001:', visualEmoji: '🎫', options: ['Dennis Tito', 'Neil Armstrong', 'Edwin Aldrin', 'Alexei Leonov'], correctIndex: 0, explanation: 'Dennis Tito was the first space tourist (2001).', xp: 15 },
    { id: 'gk32-b2', sectionLabel: 'Quick Space Quiz & Infopedia', prompt: 'What is the full form of ISRO?', visualEmoji: '🇮🇳', options: ['Indian Space Research Organisation', 'International Space Rocket Office', 'India Satellite Radio Office', 'Indian Science Research Observatory'], correctIndex: 0, explanation: 'ISRO = Indian Space Research Organisation.', xp: 15 },
    { id: 'gk32-b3', sectionLabel: 'Quick Space Quiz & Infopedia', prompt: 'Which Indian astronaut died when her space shuttle, Columbia, disintegrated while returning to Earth?', visualEmoji: '🌟', options: ['Kalpana Chawla', 'Sunita Williams', 'Valentina Tereshkova', 'Durba Banerjee'], correctIndex: 0, explanation: 'Kalpana Chawla perished aboard Columbia.', xp: 15 },
    { id: 'gk32-b4', sectionLabel: 'Quick Space Quiz & Infopedia', prompt: 'Who was the first cosmonaut to perform a space walk?', visualEmoji: '🧑‍🚀', options: ['Alexei Leonov', 'Yuri Gagarin', 'Michael Collins', 'Rakesh Sharma'], correctIndex: 0, explanation: 'Alexei Leonov performed the first spacewalk.', xp: 15 },
    { id: 'gk32-b5', sectionLabel: 'Quick Space Quiz & Infopedia', prompt: 'Name the America-born Indian astronaut who held the record for longest period in space by a woman:', visualEmoji: '👩‍🚀', options: ['Sunita Williams', 'Kalpana Chawla', 'Valentina Tereshkova', 'Savitri Bai Phule'], correctIndex: 0, explanation: 'Sunita Williams.', xp: 15 },
    { id: 'gk32-b6', sectionLabel: 'Quick Space Quiz & Infopedia', prompt: 'Infopedia: NASA’s Mars 2020 mission included the rover ______ and helicopter ______.', visualEmoji: '🔴', imageUrl: '/images/gk/gk-ch32-mars2020.jpg', options: ['Perseverance & Ingenuity', 'Vikram & Pragyan', 'Apollo & Columbia', 'Sputnik & Soyuz'], correctIndex: 0, explanation: 'Perseverance (rover) & Ingenuity (helicopter).', xp: 15 },
    { id: 'gk32-b7', sectionLabel: 'Quick Space Quiz & Infopedia', prompt: 'Infopedia: In which Martian crater did Mars 2020 touch down on 18 February 2021?', visualEmoji: '🪐', options: ['Jezero', 'Gale', 'Tycho', 'Apollo'], correctIndex: 0, explanation: 'Mars 2020 landed in Jezero crater on 18 February 2021.', xp: 15 },
  ],
};
