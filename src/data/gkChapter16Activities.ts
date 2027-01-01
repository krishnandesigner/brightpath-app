import type { ActivityMeta, ActivityQuestion, MatchPair } from './chapter1Activities';

export const GK_CH16_ACTIVITIES: ActivityMeta[] = [
  { id: 'gk16-a-stories1', badge: 'A', title: 'Story Quiz (Q1–Q6)', subtitle: 'Jack, Mermaid, Lion, Monkey, Popeye & 3 Pigs', type: 'mcq', bgColor: '#E6F4FF', accentColor: '#0F6EA8', countLabel: '6 Qs', emoji: '🧚' },
  { id: 'gk16-b-stories2', badge: 'B', title: 'Story Quiz (Q7–Q12)', subtitle: 'Hansel, Pinocchio, Goldilocks, Oz, Dove & Cinderella', type: 'mcq', bgColor: '#FEF7E6', accentColor: '#B45309', countLabel: '6 Qs', emoji: '🏰' },
  { id: 'gk16-c-match', badge: 'C', title: 'Clue Corner Match', subtitle: 'Match story clues to their exact answers', type: 'match', bgColor: '#EEF6F1', accentColor: '#2E7D4F', countLabel: '6 Pairs', emoji: '🔗' },
];

export const GK_CH16_MATCH_PAIRS: MatchPair[] = [
  { id: 'gk16-m1', left: 'Jack and the Beanstalk', right: 'His Cow' },
  { id: 'gk16-m2', left: 'Little Mermaid’s age', right: '15 years' },
  { id: 'gk16-m3', left: 'Statue in Crystal City, Texas', right: 'Popeye' },
  { id: 'gk16-m4', left: 'Wizard of Oz lived in', right: 'Emerald City' },
  { id: 'gk16-m5', left: 'Puppet made by Geppetto', right: 'Pinocchio' },
  { id: 'gk16-m6', left: 'Cinderella’s coach vegetable', right: 'Pumpkin' },
];

export const GK_CH16_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'gk16-a-stories1': [
    { id: 'gk16-a1', sectionLabel: 'Story Quiz (Q1–Q6)', prompt: 'In the story ‘Jack and the Beanstalk’, what does Jack sell?', visualEmoji: '🌱', imageUrl: '/images/gk/gk-ch16-jack.jpg', options: ['His cow', 'A golden hen', 'His horse', 'A pumpkin'], correctIndex: 0, explanation: 'Jack sells his cow.', xp: 12 },
    { id: 'gk16-a2', sectionLabel: 'Story Quiz (Q1–Q6)', prompt: 'How old was the Little Mermaid when she swam upto the surface of the sea?', visualEmoji: '🧜‍♀️', imageUrl: '/images/gk/gk-ch16-mermaid.jpg', options: ['10 years', '15 years', '12 years', '18 years'], correctIndex: 1, explanation: 'She was 15 years old.', xp: 12 },
    { id: 'gk16-a3', sectionLabel: 'Story Quiz (Q1–Q6)', prompt: '“Pardon me O King”, cried the little mouse. This is a line from which story?', visualEmoji: '🦁', imageUrl: '/images/gk/gk-ch16-lion-mouse.jpg', options: ['The Three Little Pigs', 'The Lion and The Mouse', 'Hansel and Gretel', 'Cinderella'], correctIndex: 1, explanation: 'This famous line is from The Lion and The Mouse.', xp: 12 },
    { id: 'gk16-a4', sectionLabel: 'Story Quiz (Q1–Q6)', prompt: '“I am going to drown you and take your heart back to my wife”. Who wants whose heart?', visualEmoji: '🐊', imageUrl: '/images/gk/gk-ch16-monkey-croc.jpg', options: ['The crocodile wants the monkey’s heart', 'The monkey wants the lion’s heart', 'The wolf wants the pig’s heart', 'The lion wants the mouse’s heart'], correctIndex: 0, explanation: 'The crocodile wants the monkey’s heart.', xp: 12 },
    { id: 'gk16-a5', sectionLabel: 'Story Quiz (Q1–Q6)', prompt: 'Which cartoon character has a statue created in his honour in Crystal City, Texas?', visualEmoji: '💪', imageUrl: '/images/gk/gk-ch16-popeye.jpg', options: ['Mickey Mouse', 'Popeye', 'Pinocchio', 'Goofy'], correctIndex: 1, explanation: 'Popeye has a statue in Crystal City, Texas.', xp: 12 },
    { id: 'gk16-a6', sectionLabel: 'Story Quiz (Q1–Q6)', prompt: 'In ‘The Three Little Pigs’, who huffed and puffed and blew the houses of the two pigs?', visualEmoji: '🐺', imageUrl: '/images/gk/gk-ch16-three-pigs.jpg', options: ['The Wicked Wolf', 'The Giant', 'The Hunter', 'The Crocodile'], correctIndex: 0, explanation: 'The Wicked Wolf blew down the two pigs’ houses.', xp: 12 },
  ],
  'gk16-b-stories2': [
    { id: 'gk16-b1', sectionLabel: 'Story Quiz (Q7–Q12)', prompt: 'In the story ‘Hansel and Gretel’, who pushed the wicked witch into the oven?', visualEmoji: '🍭', imageUrl: '/images/gk/gk-ch16-hansel.jpg', options: ['Gretel', 'Goldilocks', 'Cinderella', 'Alice'], correctIndex: 0, explanation: 'Gretel pushed the wicked witch into the oven.', xp: 12 },
    { id: 'gk16-b2', sectionLabel: 'Story Quiz (Q7–Q12)', prompt: 'What was the name of the puppet made by Geppetto?', visualEmoji: '🪵', imageUrl: '/images/gk/gk-ch16-pinocchio.jpg', options: ['Popeye', 'Pinocchio', 'Peter Pan', 'Oliver'], correctIndex: 1, explanation: 'Pinocchio was the puppet made by Geppetto.', xp: 12 },
    { id: 'gk16-b3', sectionLabel: 'Story Quiz (Q7–Q12)', prompt: 'What was the name of the girl who had long golden hair?', visualEmoji: '👱‍♀️', imageUrl: '/images/gk/gk-ch16-goldilocks.jpg', options: ['Gretel', 'Cinderella', 'Goldilocks', 'Alice'], correctIndex: 2, explanation: 'Goldilocks had long golden hair.', xp: 12 },
    { id: 'gk16-b4', sectionLabel: 'Story Quiz (Q7–Q12)', prompt: 'In which city did the ‘Wizard of Oz’ live?', visualEmoji: '💚', imageUrl: '/images/gk/gk-ch16-oz.jpg', options: ['Crystal City', 'Emerald City', 'Golden City', 'Ruby City'], correctIndex: 1, explanation: 'The Wizard of Oz lived in the Emerald City.', xp: 12 },
    { id: 'gk16-b5', sectionLabel: 'Story Quiz (Q7–Q12)', prompt: 'Whom did the ant save from the hunter by biting on the hunter’s bare ankle?', visualEmoji: '🕊️', imageUrl: '/images/gk/gk-ch16-ant-dove.jpg', options: ['The Dove', 'The Mouse', 'The Rabbit', 'The Monkey'], correctIndex: 0, explanation: 'The ant saved The Dove by biting the hunter’s ankle.', xp: 12 },
    { id: 'gk16-b6', sectionLabel: 'Story Quiz (Q7–Q12)', prompt: 'Which vegetable was used by the Fairy Godmother to make a coach for Cinderella?', visualEmoji: '🎃', imageUrl: '/images/gk/gk-ch16-cinderella.jpg', options: ['Carrot', 'Potato', 'Pumpkin', 'Tomato'], correctIndex: 2, explanation: 'She turned a pumpkin into a coach for Cinderella.', xp: 12 },
  ],
};
