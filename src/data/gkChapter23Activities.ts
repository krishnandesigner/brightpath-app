import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH23_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk23-a-picture', badge: 'A', title: 'Identify the Wonder', subtitle: 'All 10 wonders of the world with photos', type: 'mcq', bgColor: '#FFF7ED', accentColor: '#C2410C', countLabel: '10 Qs', emoji: '🏛️' },
  { id: 'gk23-b-match', badge: 'B', title: 'Clue Corner Match', subtitle: 'Match each wonder to its country or fact', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '8 Pairs', emoji: '🔗' },
  { id: 'gk23-c-tf', badge: 'C', title: 'True or False', subtitle: 'Check dates, heights & locations', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#6341D4', countLabel: '5 Qs', emoji: '⚖️' },
];

export const GK_CH23_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk23-m1', left: 'The Great Wall of China', right: '7th century BC · Protect China' },
  { id: 'gk23-m2', left: 'Petra', right: 'Jordan · Rock-cut architecture' },
  { id: 'gk23-m3', left: 'Taj Mahal', right: 'Built by Shah Jahan for Mumtaz Mahal' },
  { id: 'gk23-m4', left: 'Hagia Sophia', right: 'Turkey · Cathedral → Mosque → Museum → Mosque' },
  { id: 'gk23-m5', left: 'The Temple of Artemis', right: 'Also known as ‘Temple of Diana’' },
  { id: 'gk23-m6', left: 'Victoria Falls', right: 'Zambezi river · Zambia & Zimbabwe' },
  { id: 'gk23-m7', left: 'The Lighthouse of Alexandria', right: 'Egypt · 393 to 450 ft. tall' },
  { id: 'gk23-m8', left: 'The Great Pyramid of Giza', right: 'Only ancient wonder that still exists' },
];

export const GK_CH23_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk23-a-picture': [
    { id: 'gk23-a1', sectionLabel: 'Identify the Wonder', prompt: 'Constructed in the 7th century BC to protect the empire of China:', visualEmoji: '🧱', imageUrl: '/images/gk/gk-ch23-great-wall.jpg', options: ['The Great Wall of China', 'Petra', 'Taj Mahal', 'Hagia Sophia'], correctIndex: 0, explanation: 'The Great Wall of China was built in the 7th century BC.', xp: 12 },
    { id: 'gk23-a2', sectionLabel: 'Identify the Wonder', prompt: 'An archaeological city of Jordan famous for its rock-cut architecture:', visualEmoji: '🏜️', imageUrl: '/images/gk/gk-ch23-petra.jpg', options: ['Hagia Sophia', 'Petra', 'The Temple of Artemis', 'Victoria Falls'], correctIndex: 1, explanation: 'Petra is in Jordan.', xp: 12 },
    { id: 'gk23-a3', sectionLabel: 'Identify the Wonder', prompt: 'It is the 5th largest statue of Jesus in the world:', visualEmoji: '🗽', imageUrl: '/images/gk/gk-ch23-christ.jpg', options: ['Christ the Redeemer', 'The Great Pyramid of Giza', 'The Lighthouse of Alexandria', 'Taj Mahal'], correctIndex: 0, explanation: 'Christ the Redeemer is the 5th largest statue of Jesus.', xp: 12 },
    { id: 'gk23-a4', sectionLabel: 'Identify the Wonder', prompt: 'Constructed by Shah Jahan in memory of his beloved wife Mumtaz Mahal:', visualEmoji: '🕌', imageUrl: '/images/gk/gk-ch23-taj-mahal.jpg', options: ['Petra', 'Hagia Sophia', 'Taj Mahal', 'The Temple of Artemis'], correctIndex: 2, explanation: 'Taj Mahal was built by Mughal ruler Shah Jahan.', xp: 12 },
    { id: 'gk23-a5', sectionLabel: 'Identify the Wonder', prompt: 'A cathedral in Turkey converted into a mosque by Mehmat II; museum in 1935, mosque again in 2020:', visualEmoji: '🏛️', imageUrl: '/images/gk/gk-ch23-hagia-sophia.jpg', options: ['Hagia Sophia', 'The Temple of Artemis', 'Petra', 'The Lighthouse of Alexandria'], correctIndex: 0, explanation: 'Hagia Sophia is in Turkey.', xp: 12 },
    { id: 'gk23-a6', sectionLabel: 'Identify the Wonder', prompt: 'Situated near present Turkey; also known as ‘Temple of Diana’:', visualEmoji: '🏛️', imageUrl: '/images/gk/gk-ch23-artemis.jpg', options: ['The Temple of Artemis', 'The Hanging Gardens of Babylon', 'Petra', 'Hagia Sophia'], correctIndex: 0, explanation: 'The Temple of Artemis was rebuilt three times before 401.', xp: 12 },
    { id: 'gk23-a7', sectionLabel: 'Identify the Wonder', prompt: 'One of the wonders that may have been purely legendary:', visualEmoji: '🌿', imageUrl: '/images/gk/gk-ch23-babylon.jpg', options: ['Victoria Falls', 'The Hanging Gardens of Babylon', 'The Great Wall of China', 'Taj Mahal'], correctIndex: 1, explanation: 'The Hanging Gardens of Babylon may have been legendary.', xp: 12 },
    { id: 'gk23-a8', sectionLabel: 'Identify the Wonder', prompt: 'A waterfall on the Zambezi river between Zambia and Zimbabwe:', visualEmoji: '💧', imageUrl: '/images/gk/gk-ch23-victoria-falls.jpg', options: ['Victoria Falls', 'The Lighthouse of Alexandria', 'Petra', 'The Great Pyramid of Giza'], correctIndex: 0, explanation: 'Victoria Falls lies between Zambia and Zimbabwe.', xp: 12 },
    { id: 'gk23-a9', sectionLabel: 'Identify the Wonder', prompt: 'Tower (393–450 ft.) built between 280 and 247 BC at Alexandria, Egypt:', visualEmoji: '🗼', imageUrl: '/images/gk/gk-ch23-lighthouse.jpg', options: ['The Great Pyramid of Giza', 'The Lighthouse of Alexandria', 'Hagia Sophia', 'Christ the Redeemer'], correctIndex: 1, explanation: 'The Lighthouse of Alexandria stood on the island of Pharaohs.', xp: 12 },
    { id: 'gk23-a10', sectionLabel: 'Identify the Wonder', prompt: 'The only ancient wonder that still exists; tallest human-made structure for nearly 4000 years:', visualEmoji: '🔺', imageUrl: '/images/gk/gk-ch23-giza.jpg', options: ['The Great Pyramid of Giza', 'Taj Mahal', 'Petra', 'The Great Wall of China'], correctIndex: 0, explanation: 'The Great Pyramid of Giza still stands in Egypt.', xp: 12 },
  ],
  'gk23-c-tf': [
    { id: 'gk23-c1', sectionLabel: 'True or False', prompt: 'Petra is located in Jordan and is famous for rock-cut architecture.', visualEmoji: '🏜️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk23-c2', sectionLabel: 'True or False', prompt: 'The Temple of Artemis is also known as ‘Temple of Diana’.', visualEmoji: '🏛️', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk23-c3', sectionLabel: 'True or False', prompt: 'Victoria Falls is located in China.', visualEmoji: '💧', options: ['True', 'False'], correctIndex: 1, explanation: 'False! It is on the Zambezi river between Zambia and Zimbabwe.', xp: 10 },
    { id: 'gk23-c4', sectionLabel: 'True or False', prompt: 'The Great Pyramid of Giza stood as the tallest human-made structure for nearly 4000 years.', visualEmoji: '🔺', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
    { id: 'gk23-c5', sectionLabel: 'True or False', prompt: 'Hagia Sophia became a museum in 1935 and was reclassified as a mosque in 2020.', visualEmoji: '🕌', options: ['True', 'False'], correctIndex: 0, explanation: 'True!', xp: 10 },
  ],
};
