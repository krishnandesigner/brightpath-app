import type {
  BadgeItem,
  CompetitionEvent,
  DashboardTile,
  LeaderboardEntry,
  LessonChapter,
  QuizQuestion,
  SubjectInfo,
} from '../types/domain';

export const DASHBOARD_TILES: DashboardTile[] = [
  {
    id: 'learn',
    number: '01',
    title: 'Chapters',
    description: 'Read lessons, stories & poems',
    shortTag: 'Chapters & Audio',
    artwork: '/images/tile3d-learn.jpg',
    bgColor: '#a09bf0',
    accentColor: '#FFFFFF',
    borderColor: '#5B4CE6',
  },
  {
    id: 'practice',
    number: '02',
    title: 'Activities',
    description: 'Solve, play and grow every day',
    shortTag: 'Quizzes & Tests',
    artwork: '/images/tile3d-practice.svg',
    bgColor: '#9adaaf',
    accentColor: '#0E3B1E',
    borderColor: '#1D7A40',
  },
  {
    id: 'challenge',
    number: '03',
    title: 'Challenge',
    description: 'Fun quick duels with friends',
    shortTag: '1v1 Quick Duel',
    artwork: '/images/tile3d-challenge.jpg',
    bgColor: '#f4a9a6',
    accentColor: '#3D1515',
    borderColor: '#C9413D',
  },
  {
    id: 'competition',
    number: '04',
    title: 'Exam',
    description: 'Shine bright in class exams',
    shortTag: 'Exams & Tests',
    artwork: '/images/tile3d-exam.jpg',
    bgColor: '#ffde7c',
    accentColor: '#3D2B00',
    borderColor: '#B87A00',
  },
  {
    id: 'ai-tutor',
    number: '05',
    title: 'AI Tutor',
    description: 'Ask anything & learn easily',
    shortTag: 'Voice & Chat',
    artwork: '/images/tile3d-ai-tutor.jpg',
    bgColor: '#9bd3f3',
    accentColor: '#0A2F4A',
    borderColor: '#0F6EA8',
  },
  {
    id: 'progress',
    number: '06',
    title: 'My Progress',
    description: 'Track stars, badges & scores',
    shortTag: 'Badges & Insights',
    artwork: '/images/tile3d-progress.jpg',
    bgColor: '#f3b2da',
    accentColor: '#3F0F2D',
    borderColor: '#B82B7F',
  },
  {
    id: 'puzzle',
    number: '07',
    title: 'Puzzle',
    description: 'Play word scramble, memory match & maze games',
    shortTag: 'Brain Games & Fun',
    artwork: '/images/tile3d-puzzle.svg',
    bgColor: '#FFD1A9',
    accentColor: '#5C2600',
    borderColor: '#D96218',
  },
  {
    id: 'treasure-hunt',
    number: '08',
    title: 'Treasure Hunt',
    description: 'Exciting adventure game coming soon',
    shortTag: 'Coming Soon',
    artwork: '/images/tile3d-treasure-hunt.png',
    bgColor: '#96e6df',
    accentColor: '#0A3B38',
    borderColor: '#0F766E',
  },
];

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'english',
    name: 'English Language',
    shortName: 'English',
    emoji: '📖',
    bgColor: '#EEF6F1',
    accentColor: '#4E8A6E',
    description: 'Ribbon Term 1, 2 & 3 chapters and activities',
  },
  {
    id: 'hindi',
    name: 'Hindi (चाँदनी)',
    shortName: 'Hindi',
    emoji: '🪔',
    bgColor: '#FEF2E8',
    accentColor: '#C46A2C',
    description: 'हिन्दी पाठ और अभ्यास',
  },
  {
    id: 'malayalam',
    name: 'Malayalam (മലയാളം)',
    shortName: 'Malayalam',
    emoji: '🌺',
    bgColor: '#F4F1FC',
    accentColor: '#7A739C',
    description: 'മലയാളം പാഠങ്ങളും പ്രവർത്തനങ്ങളും',
  },
  {
    id: 'evs',
    name: '(EVS) Environmental Studies',
    shortName: 'EVS',
    emoji: '🌱',
    bgColor: '#EEF6EC',
    accentColor: '#4E8A6E',
    description: 'Nature, environment and everyday science chapters',
  },
  {
    id: 'science',
    name: 'Science',
    shortName: 'Science',
    emoji: '🔬',
    bgColor: '#ECFDF5',
    accentColor: '#059669',
    description: 'Plants, living things, experiments and everyday science',
  },
  {
    id: 'computer',
    name: 'Computer Science',
    shortName: 'Computer',
    emoji: '💻',
    bgColor: '#E6F4FF',
    accentColor: '#0F6EA8',
    description: 'Memory, storage devices, software and digital skills',
  },
  {
    id: 'gk',
    name: 'General Knowledge (GK)',
    shortName: 'GK',
    emoji: '🌍',
    bgColor: '#FEF7E6',
    accentColor: '#B45309',
    description: 'Plants, animals, nature facts and amazing discoveries',
  },
];

export interface TermContentEntry {
  label: string;
  page: number;
  kind: 'poem' | 'chapter' | 'sub' | 'section';
  chapterNumber?: number;
  chapterId?: string;
}

export const RIBBON_TERM_1_META = {
  subject: 'English',
  term: 'Ribbon Term 1' as const,
  authors: 'Uma Raman, Nina Sehgal',
  illustrations: 'Blue Fish',
};

export const RIBBON_TERM_1_CONTENTS: TermContentEntry[] = [
  {
    label: 'The English Exam',
    page: 5,
    kind: 'chapter',
    chapterNumber: 1,
    chapterId: 'eng-c4-t1-exam',
  },
  { label: 'EA for Listening & Speaking', page: 15, kind: 'sub' },
  {
    label: 'The Way to School',
    page: 17,
    kind: 'chapter',
    chapterNumber: 2,
    chapterId: 'eng-c4-t1-way-school',
  },
  { label: 'EA for Listening & Speaking', page: 25, kind: 'sub' },
  {
    label: 'Make Room for Elephants',
    page: 26,
    kind: 'poem',
    chapterId: 'eng-c4-t1-elephants',
  },
  { label: 'Mina’s Letter', page: 27, kind: 'chapter', chapterNumber: 3 },
  { label: 'EA for Listening & Speaking', page: 35, kind: 'sub' },
  { label: 'The ‘Veggy’ Lion', page: 37, kind: 'poem', chapterId: 'eng-c4-t1-veggy-lion' },
  {
    label: 'Yuuki and the Tsunami',
    page: 39,
    kind: 'chapter',
    chapterNumber: 4,
    chapterId: 'eng-c4-t1-yuuki-tsunami',
  },
  { label: 'Enrichment Activities', page: 49, kind: 'section' },
  { label: 'Listening Text', page: 51, kind: 'section' },
  { label: 'Grammar Worksheets', page: 52, kind: 'section' },
  { label: 'Revision Worksheet', page: 58, kind: 'section' },
  { label: 'Detailed Contents', page: 60, kind: 'section' },
];

export const RIBBON_TERM_3_META = {
  subject: 'English',
  term: 'Ribbon Term 3' as const,
  authors: 'Uma Raman, Nina Sehgal',
  illustrations: 'Blue Fish',
};

export const RIBBON_TERM_3_CONTENTS: TermContentEntry[] = [
  { label: 'Laughing Song', page: 5, kind: 'poem', chapterId: 'eng-c4-laughing-song' },
  {
    label: 'The Demon and the Dancer',
    page: 6,
    kind: 'chapter',
    chapterNumber: 1,
    chapterId: 'eng-c4-demon-dancer',
  },
  { label: 'EA for Listening & Speaking', page: 14, kind: 'sub' },
  {
    label: 'An Adventure',
    page: 15,
    kind: 'chapter',
    chapterNumber: 2,
    chapterId: 'eng-c4-adventure',
  },
  { label: 'EA for Listening & Speaking', page: 24, kind: 'sub' },
  { label: 'Granny’s Little Laptop', page: 26, kind: 'poem', chapterId: 'eng-c4-granny-laptop' },
  {
    label: 'The Lake of the Moon',
    page: 28,
    kind: 'chapter',
    chapterNumber: 3,
    chapterId: 'eng-c4-lake-moon',
  },
  { label: 'EA for Listening & Speaking', page: 35, kind: 'sub' },
  { label: 'Enrichment Activities', page: 37, kind: 'section' },
  { label: 'Listening Text', page: 39, kind: 'section' },
  { label: 'Grammar Worksheets', page: 40, kind: 'section' },
  { label: 'Revision Worksheet', page: 46, kind: 'section' },
  { label: 'Detailed Contents', page: 48, kind: 'section' },
];

export const LESSON_CHAPTERS: LessonChapter[] = [
  {
    id: 'eng-c4-t1-exam',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 1,
    title: 'The English Exam',
    subtitle: 'Comic story · Illustrations by Vandana Bist',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '📝',
    storyIntro: 'Raghu was very excited. He had his English exam that day.',
    narrationText: 'Ribbon Term 1, English Chapter 1: The English Exam.',
    getSetGo: {
      prompt:
        'Do you enjoy going to school? What do you enjoy most in school? Discuss with your partner. What are your favourite subjects and activities in school?',
      paragraphs: [],
      imageUrl: '/images/t1-ch1-p1-playground.jpg',
      imageAlt: 'School children reading, playing with a ball, and playing chess in the playground',
      questions: [],
    },
    storyContent: {
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/t1-ch1-p2-1.jpg',
          imageAlt: 'Raghu smiling happily at his desk before his English exam',
          paragraphs: [
            'Raghu was very excited. He had his English exam that day. It was his favourite subject.',
            'Raghu: “English is my favourite subject. I hope I do well in my exam today.”',
          ],
        },
        {
          imageUrl: '/images/t1-ch1-p2-2.jpg',
          imageAlt: 'The teacher smiling and distributing question papers in class',
          paragraphs: [
            'Soon it was time for the exam to begin. The teacher started distributing the question papers. Raghu waited impatiently.',
            'Raghu: “I am so eager to write the exam. I wonder if questions on my favourite lessons will be included.”',
          ],
        },
        {
          imageUrl: '/images/t1-ch1-p2-3.jpg',
          imageAlt: 'Raghu looking shocked and worried while holding the Maths question paper',
          paragraphs: [
            'When Raghu got the question paper he was shocked. He couldn’t believe his eyes.',
            'Raghu: “There are four spoons and six plates on each table . . . How many . . .? What is this? This is not the English paper!”',
            'Raghu: “Ma’am, there is something wrong!”',
          ],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [],
        panels: [
          {
            imageUrl: '/images/t1-ch1-p3-1.jpg',
            imageAlt: 'The whole class looking at Raghu as the teacher speaks to him',
            paragraphs: [
              'The whole class looked at Raghu. They couldn’t understand what was wrong.',
              'Teacher: “What’s the matter, Raghu? Are you all right?”',
              'Raghu: “There’s been a mistake, Ma’am. This is a Maths paper.”',
            ],
          },
          {
            imageUrl: '/images/t1-ch1-p3-2.jpg',
            imageAlt: 'The teacher speaking kindly to worried Raghu',
            paragraphs: [
              'The teacher spoke kindly to Raghu.',
              'Teacher: “Of course it’s Maths. Today is the Maths exam.”',
              'Raghu: “No! no! It can’t be. Today is the English exam.”',
            ],
          },
          {
            imageUrl: '/images/t1-ch1-p3-3.jpg',
            imageAlt: 'Raghu explaining to the teacher that he checked the datesheet',
            paragraphs: [
              'Everyone was surprised at Raghu’s words.',
              'Teacher: “I think you must have mixed up the dates. Did you check the datesheet?”',
              'Raghu: “Yes, Ma’am. I had checked it this morning. Today we were supposed to have our English exam.”',
            ],
          },
          {
            imageUrl: '/images/t1-ch1-p3-4.jpg',
            imageAlt: 'Raghu in tears holding his paper while classmates look concerned',
            paragraphs: [
              'Raghu was in tears. He didn’t know what to do. He just stared at the paper.',
              'Teacher: “Raghu, don’t be so upset. Read the questions. I’m sure you will be able to answer most of them.”',
              'Raghu: “But I had prepared for English today!”',
              'Classmate: “Well, the English exam is tomorrow.”',
            ],
          },
          {
            imageUrl: '/images/t1-ch1-p3-5.jpg',
            imageAlt: 'Raghu confused and holding his head at his desk',
            paragraphs: [
              'Raghu was totally confused and couldn’t think clearly.',
              'Raghu: “What if I do badly in Maths? It was supposed to be the English exam today!”',
            ],
          },
        ],
      },
      {
        paragraphs: [],
        panels: [
          {
            imageUrl: '/images/t1-ch1-p4-1.jpg',
            imageAlt: 'Raghu tossing and muttering in his bed while dreaming',
            paragraphs: [
              'Raghu kept on speaking to himself.',
              'Raghu: “It was supposed to be English today . . . I know it was supposed to be English today . . .”',
            ],
          },
          {
            imageUrl: '/images/t1-ch1-p4-2.jpg',
            imageAlt: 'Raghu’s mother waking him up from the bad dream',
            paragraphs: [
              'Raghu’s mother noticed him kicking around in his bed, muttering something.',
              'Mother: “Raghu, wake up! You must be having a bad dream. Wake up!”',
              'Raghu: “Oh Mummy . . . where am I?”',
              'Mother: “In your bed of course!”',
            ],
          },
          {
            imageUrl: '/images/t1-ch1-p4-3.jpg',
            imageAlt: 'Raghu sitting up in bed smiling and talking with his mother by the window',
            paragraphs: [
              'Raghu looked around. He was indeed in his bed at home.',
              'Raghu: “It must have been a dream! Oh Mummy, I had such a bad dream!”',
              'Mother: “Calm down and tell me all about it.”',
            ],
          },
        ],
      },
      {
        imageUrl: '/images/t1-ch1-p5.jpg',
        imageAlt: 'Comic panel: Raghu hugging his smiling mother on the first day of holidays',
        paragraphs: [
          'Raghu told his mother about his dream.',
          'Raghu: “Mummy, I dreamt that I went to the school to appear for my English exam. I found that we had the Maths exam that day. I was in such a panic!”',
          'Mother: “Oh, you poor boy! Have you forgotten your exams are over? Today is your first holiday. Relax and enjoy your holidays!”',
        ],
        author: 'Illustrations by Vandana Bist',
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t1-way-school',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 2,
    title: 'The Way to School',
    subtitle: 'Story reading · Mini, Vijay & Uncle Anand',
    durationMin: 10,
    xpReward: 55,
    illustrationEmoji: '🚌',
    storyIntro: 'Mini and Vijay were very excited. Their parents had gone out of town and Uncle Anand, their father’s brother, had come over to look after them.',
    narrationText: 'Ribbon Term 1, English Chapter 2: The Way to School.',
    getSetGo: {
      prompt: 'Take turns with your partner to trace the route',
      paragraphs: [],
      imageUrl: '/images/t1-ch2-p1-map.jpg',
      imageAlt: 'Illustrated map showing well, park, palace, stable, temple, market, and forest',
      questions: [
        'from the well to the temple.',
        'from the stable to the market.',
      ],
    },
    storyContent: {
      paragraphs: [
        'Mini and Vijay were very excited. Their parents had gone out of town and Uncle Anand, their father’s brother, had come over to look after them.',
        'Uncle Anand was great fun. He always thought of exciting things to do. The last time he stayed with them, he had taken them to see the shooting of a film that his friend was making. For days after that, Mini went around pretending to shoot a film. Her friends had to hold things like lights and cameras while Mini held a paper cone to her mouth and shouted out directions.',
        '“Have you got everything?” asked Uncle Anand as the two children set off to catch the school bus.',
        '“Yes,” said the children.',
      ],
      inlineNotes: [
        { term: 'come over', meaning: 'here, come to stay' },
        { term: 'birdbrains', meaning: 'silly, a word used to tease someone' },
        { term: 'vintage cars', meaning: 'very old famous cars' },
        { term: 'wailed', meaning: 'here, spoke in a loud complaining voice' },
      ],
      inlineNotesAfterIndex: 1,
      panels: [
        {
          imageUrl: '/images/t1-ch2-p2-bye.jpg',
          imageAlt: 'Uncle Anand waving goodbye to Mini and Vijay as they leave for school',
          paragraphs: [
            'Uncle Anand: “See you after school. I’ll have a wonderful surprise for you when you get back!”',
            'Mini & Vijay: “Yay!”',
            '“Oh, tell us what the surprise is! Tell us now, please,” begged the children.',
            '“No, no, it is time for the bus. You will miss it, if you don’t go right now.”',
            'So the children started walking towards the bus stop.',
            '“I wonder what Uncle is planning,” said Mini.',
            '“I bet he’ll take us to watch that football match,” said Vijay.',
            '“Who wants to see a boring match? Maybe he will take us to the bird park.”',
            '“Bird park? Only birdbrains want to see birds,” said Vijay.',
            'By this time they had reached the bus stop but they couldn’t see any of their friends. Only Murali’s mother was there.',
            '“Oh, you missed the bus. It just left,” she said.',
            '“What will we do now?” Mini started to cry.',
            '“Don’t be such a crybaby! We can ask Uncle Anand to take us,” said Vijay.',
            'Both the children ran back home. “We missed the bus,” they told Uncle Anand.',
            '“Well, you can take a holiday and we can go and see the vintage cars at India Gate,” said Uncle Anand with a twinkle in his eye.',
            '“Oh, no, we have a football match with Class 4C! I can’t miss that!” wailed Vijay.',
            '“I have to go to school. I have a test,” said Mini.',
          ],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/t1-ch2-p3-top.jpg',
        imageAlt: 'Vijay comforting Mini while she looks worried about missing the bus',
        paragraphs: [
          '“All right, don’t get upset! Tell me the way and I’ll drop you in the car,” said Uncle Anand. “Do you know the way to your school?”',
          '“Yes, Yes! We take the same route every day,” both the children cried. So the children got into the car with Uncle Anand.',
          'Mini: “Go straight down Ring Road.”',
          'Vijay: “Yes, now there is the big hoarding of the new gymnasium. Uncle, you have to turn left now.”',
          'Uncle Anand: “But I thought your school was on the right somewhere here.”',
          'Vijay: “No, we have to go this way.”',
          'Uncle Anand: “Okay, if you say so.”',
          'Vijay: “Now, go under that bridge!”',
          'Mini: “Yes, yes, into that lane where Usha lives!”',
          'Uncle Anand: “Are you sure? I somehow feel we are going away from your school!”',
          'Vijay: “No, no, Uncle! I’m sure this is the way.”',
          'Mini: “See, that is where Monu lives. We have to go around the park and straight towards the metro station.”',
          'Vijay: “Now take a U-turn past the metro station.”',
          'Mini: “Now go down this road and then turn left.”',
          'Uncle Anand: “But we have come back to the place where we turned left!”',
          'Mini: “Yes, see, there is the school gate.”',
          'Uncle Anand: “That is what I said earlier. We could have turned right here!”',
        ],
        inlineNotes: [
          { term: 'hoarding', meaning: 'a large board to display advertisements' },
        ],
        inlineNotesAfterIndex: 6,
        panels: [
          {
            imageUrl: '/images/t1-ch2-p3-car.jpg',
            imageAlt: 'Uncle Anand driving Mini and Vijay in a red car outside the school gate',
            paragraphs: [
              'Uncle Anand: “Why did you make me go around all those roads?”',
              'Mini & Vijay: “But that is our bus route. We only know that way!”',
            ],
          },
        ],
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t1-elephants',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 2.5,
    kind: 'poem',
    title: 'Make Room for Elephants',
    subtitle: 'READING FOR FUN',
    durationMin: 3,
    xpReward: 25,
    illustrationEmoji: '🐘',
    storyIntro: 'I know the world’s a crowded place, And elephants do take up space…',
    narrationText: 'Make Room for Elephants by Ruskin Bond.',
    poemContent: {
      subtitle: 'READING FOR FUN',
      stanzas: [
        [
          'I know the world’s a crowded place,',
          'And elephants do take up space,',
          'But if it makes a difference, Lord,',
          'I’d gladly share my room and board.',
        ],
        [
          'A baby elephant would do . . .',
          'But, if he brings his mother too,',
          'There’s Dad’s garage. He wouldn’t mind.',
          'To elephants he’s more than kind.',
        ],
        [
          'But I wonder what our Mum would say',
          'If the elephant’s father came to stay!',
        ],
      ],
      author: 'Ruskin Bond',
      imageUrl: '/images/t1-poem-elephants.jpg',
      imageAlt: 'A smiling boy playing ball with a happy baby elephant in the garage',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t1-minas-letter',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 3,
    title: 'Mina’s Letter',
    subtitle: 'Letters between Mina & Nanu',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '✉️',
    storyIntro: 'Mina calls her grandfather Nanu. He is her mother’s father. Mina wrote a letter to Nanu about her new friend.',
    narrationText: 'Ribbon Term 1, English Chapter 3: Mina’s Letter.',
    getSetGo: {
      prompt:
        'Talk to three of your classmates and find out their favourite TV programme, game/sport, and food.',
      paragraphs: [],
      imageUrl: '/images/t1-ch3-p1-tv.jpg',
      imageAlt: 'A boy eating popcorn and watching TV with his puppy beside him',
      questions: [],
    },
    storyContent: {
      intro:
        'Mina calls her grandfather Nanu. He is her mother’s father. Mina wrote a letter to Nanu about her new friend. Read what she wrote.',
      paragraphs: [
        '15 July 2020',
        'Dear Nanu,',
        'A new girl joined our class today. Miss asked her to sit in front and told the class to show her around and be friends with her. But nobody spoke to her. She was wearing a pretty bracelet and had a new bag. She wore her hair in two long plaits tied up with ribbons. Manu and Asim stared at her plaits. Then they whispered to each other and laughed. She must have felt uncomfortable because she looked away.',
        'Gauri said she looked proud and stuck-up! I thought she looked lonely and sad. She did not know anyone. So I went up to her and said, “Hello!”',
        'The new girl smiled and suddenly looked happy. I asked her to sit next to me and we started talking. I was glad that I had said ‘hello’ because she is a really nice person. The funny thing is that she too is called Mina, short for Amina. She has come from Mumbai. Her mother is going to work here.',
        'We have become good friends and are interested in the same things. We plan to do things together. We have also decided to call ourselves The Mina Duo. Isn’t that cool?',
      ],
      inlineNotes: [
        { term: 'looked away', meaning: 'looked the other way' },
        { term: 'she looked proud and stuck-up', meaning: 'she looked as if she thought very highly of herself' },
        { term: 'Duo', meaning: 'here, pair' },
      ],
      inlineNotesAfterIndex: 4,
      panels: [
        {
          imageUrl: '/images/t1-ch3-p2-mina.jpg',
          imageAlt: 'Mina writing her letter to Nanu with a thought bubble showing The Mina Duo talking happily in class',
          paragraphs: [],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'How are you and Nani? When will you visit us? I really miss you both.',
          'With lots of love,',
          'Your loving granddaughter,',
          'Mina',
          'Now read the letter that Mina’s grandfather wrote in reply.',
          '19 July 2020',
          'Dear Mina,',
          'I am so glad that you spoke to the new girl. It is very difficult when you first go to a new place. Mina must have felt scared and lonely. You made her feel welcome. When you are warm and friendly towards people, they also show their love and affection for you. I’m really proud of you.',
          'Nani and I are busy making different kinds of snacks and sweets for you. When we are through, we will pack them all in a big box and come to Bengaluru. I look forward to meeting the other Mina.',
          'With lots of love,',
          'Yours lovingly,',
          'Nanu',
        ],
        inlineNotes: [
          { term: 'look forward to', meaning: 'eagerly wait to' },
        ],
        inlineNotesAfterIndex: 8,
        panels: [
          {
            imageUrl: '/images/t1-ch3-p3-nanu.jpg',
            imageAlt: 'Nanu smiling and writing a reply letter to Mina under a pink desk lamp',
            paragraphs: [],
          },
        ],
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t1-veggy-lion',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 3.5,
    kind: 'poem',
    title: 'The ‘Veggy’ Lion',
    subtitle: 'Poem',
    durationMin: 4,
    xpReward: 25,
    illustrationEmoji: '🦁',
    storyIntro: 'I’m a vegetarian lion, I’ve given up all meat…',
    narrationText: 'The Veggy Lion by Spike Milligan.',
    poemContent: {
      stanzas: [
        [
          'I’m a vegetarian lion,',
          'I’ve given up all meat,',
          'I’ve given up all roaring',
          'All I do is go tweet-tweet.',
        ],
        [
          'I never ever sink my claws',
          'Into some animal’s skin,',
          'It only lets the blood run out',
          'And lets the germs rush in.',
        ],
        [
          'I used to be ferocious,',
          'I even tried to kill!',
          'But the sight of all the blood',
          'Made me feel quite ill.',
        ],
        [
          'I once attacked an elephant',
          'I sprang straight at his head.',
          'I woke up three days later',
          'In a jungle hospital bed.',
        ],
        [
          'Now I just eat carrots,',
          'They’re easy to kill,',
          '’Cos when I pounce upon them,',
          'They all remain quite still!',
        ],
      ],
      inlineNotes: [
        { term: 'ferocious', meaning: 'fierce, cruel and violent' },
        { term: '’Cos', meaning: 'because' },
      ],
      author: 'Spike Milligan',
      imageUrl: '/images/t1-poem-veggy-lion.jpg',
      imageAlt: 'A smiling crowned lion sitting on a rock holding a carrot',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t1-yuuki-tsunami',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 4,
    title: 'Yuuki and the Tsunami',
    subtitle: 'Play by Elaine Lindy',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '🌊',
    storyIntro:
      'The people of a small village in Japan get ready to celebrate a good rice harvest. But Mother Nature has other plans in store for them.',
    narrationText: 'Ribbon Term 1, English Chapter 4: Yuuki and the Tsunami.',
    getSetGo: {
      prompt: 'This play is set in Japan. Here are some interesting facts about Japan.',
      paragraphs: [
        '• The Japanese name for Japan is Nihon or Nippon, which means ‘the sun’s origin’. That is one of the reasons why Japan is often called ‘The Land of the Rising Sun’.',
        '• Japan is made up of 6852 islands.',
        '• The ancient warriors of Japan were known as samurai.',
        '• Some of the well-known Japanese companies are Honda, Toyota, Sony, Canon, Toshiba and Panasonic.',
        '• Japan is the birthplace of several martial arts, such as karate, judo and sumo wrestling.',
      ],
      imageUrl: '/images/t1-ch4-p1-sumo.jpg',
      imageAlt: 'Two smiling sumo wrestlers standing opposite each other',
      questions: [],
    },
    storyContent: {
      intro:
        'The people of a small village in Japan get ready to celebrate a good rice harvest. But Mother Nature has other plans in store for them.',
      paragraphs: [
        'CHARACTERS',
        'Yuuki, a young Japanese boy',
        'Yuuki’s father, Yuuki’s mother',
        'First villager, Second villager, Village boy',
        'As the curtain opens, Yuuki’s parents and Yuuki are outside their home. They are getting ready for a festival that night to celebrate a fine rice crop. They are carrying paper lanterns, baskets of food, flowers and other kinds of decorations.',
        'Yuuki (hands a garland of silk flowers to his father): “Father, I cannot reach the branches of the tree. Will you help me, please?”',
        'Father (takes the garland from Yuuki): “These flowers are very pretty, Yuuki. Our friends and neighbours will see them tonight when we celebrate our rice harvest.” (strings the flowers across the branches of a tree)',
        'Yuuki: “Thank you, Father, that is better. (eagerly) Father, tell me again about Grandfather.”',
        'Father: “Everyone in our village remembers your grandfather. He was the one who taught us how to grow rice. Everyone respected him because he was so smart.”',
      ],
      panels: [
        {
          imageUrl: '/images/t1-ch4-p2-garland.jpg',
          imageAlt: 'Yuuki and his father hanging a garland of flowers on a tree outside their house',
          paragraphs: [],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/t1-ch4-p3-yuuki.jpg',
        imageAlt: 'Yuuki spreading his arms to keep his balance in front of two rice stacks',
        paragraphs: [
          'Yuuki’s mother steps out of the house. First Villager, Village Boy and other villagers walk back and forth across the stage in small groups. They are decorating the village.',
          'Mother: “There you two are! We have a lot to do before tonight, you know. If this is going to be a great celebration, then we better get to work!”',
          'Father: “Yuuki and I were just talking about Grandfather.”',
          'Mother: “Yes, we all miss Grandfather, Yuuki, but we remember him every day by doing things the way he taught us. (to Yuuki’s father) Okay, dear! That’s enough memories for today. Let’s get cracking! Yuuki can work by himself for a while.”',
          'Father: “I’ll come with you, dear.”',
          'Mother (gives a basket of fruits to Yuuki): “Yuuki, I want you to take this fruit basket to the sea and make sure that the fruits are washed clean and dried by the time I return.” (Mother walks offstage.)',
          'Father: “You know how she gets worked up before a festival. I had better go and help her.” (quickly runs offstage after Mother)',
          'First villager, Village boy and other villagers have been walking back and forth across the stage behind Yuuki and his family. Suddenly Yuuki feels the earth shake under his feet but no one else seems to notice.',
          'Yuuki (surprised): “What was that? The earth moved!”',
          'The earth moves again. The villagers drop whatever they are carrying and bend their knees as if trying to keep their balance. The movement stops and the villagers start laughing, relieved.',
          'First Villager: “Losing your balance there?”',
        ],
        inlineNotes: [
          { term: 'Let’s get cracking', meaning: 'here, let’s start work immediately' },
          { term: 'worked up', meaning: 'excited but tense' },
        ],
        inlineNotesAfterIndex: 6,
      },
      {
        paragraphs: [
          'Second Villager: “No way! I have the sure-footedness of a mountain goat!”',
          'Yuuki (seriously): “Wait! The earth moved under my feet! I think it was an earthquake!”',
          'Second Villager: “We have not had an earthquake for a long time. What makes you think we are going to have one now?”',
          'First Villager: “You just don’t know how to have fun, Yuuki. Always working! Just like your grandfather.”',
          'All the villagers pick up what they had dropped and start going about their business again as if nothing had happened.',
          'Yuuki (loudly): “Wait! (Yuuki looks at the back wall of the room and puts up a hand to shade his eyes. With the other hand, he points over the heads of the people in the audience.) I saw the houses below move! Look! The sea has turned black. Now it looks like the sea is running backwards, away from our village! (to audience) Now I remember what Grandfather had said! The sea would turn black and run away from the shore just before . . . just before . . . a tsunami!”',
          'All the villagers walk to where Yuuki is standing.',
          'First Villager: “Look! I have never seen anything like this before! Look how far the ocean has pulled back! We can see parts of the beach that we never saw before!”',
        ],
        inlineNotes: [
          {
            term: 'sure-footedness of a mountain goat',
            meaning: 'excellent balance of a mountain goat',
          },
          { term: 'start going about their business', meaning: 'start to work' },
          {
            term: 'tsunami',
            meaning: 'huge waves in the sea, caused by earthquakes below the sea',
          },
        ],
        inlineNotesAfterIndex: 0,
        panels: [
          {
            imageUrl: '/images/t1-ch4-p4-point.jpg',
            imageAlt: 'Yuuki pointing towards the sea as two villagers look on in surprise',
            paragraphs: [],
          },
        ],
      },
      {
        paragraphs: [
          'Second Villager: “Yes! Let’s go to the beach right away. Imagine all the beautiful shells we will be able to find! We can string them together.”',
          'As the villagers leave the stage to run towards the beach, Yuuki waves his arms and tries to stop them.',
          'Yuuki: “Wait! Wait, everyone! Come back! There is terrible danger! My grandfather told me that this is just what happens before a tsunami!”',
          'Second Villager: “What are you talking about, Yuuki?”',
          'All the villagers except the Village Boy leave the stage laughing, to head for the beach. Yuuki knows he has to find a way to get the villagers to move up the mountain quickly. He takes a log of wood from the fire in front of his house and runs to the side of the stage and pretends to set the rice stacks on fire. While he is doing this, the Village Boy sits down in front of Yuuki’s house and watches him. Yuuki touches the burning log to the rice crop in several places. Then he runs to the front of the stage facing the audience.',
          'Yuuki: “Fire! Fire! Everyone run to the mountain! Quick!” (throws down the burning branch and runs offstage)',
          'All the villagers are standing together on top of the mountain, including Yuuki, Mother and Father. Everyone is panting as if they have run a long distance on a hot afternoon. Everyone looks angry and upset.',
          'Village Boy (steps forward and points to Yuuki): “Yuuki is crazy! He set fire to the rice crop! (to the rest of the villagers) He did it on purpose! I saw him!”',
          'Yuuki: “Look! Look! (points over the heads of the people in the audience) A tsunami! (All the characters on stage gasp, clasp each other’s hands or hide their faces in their hands with fear.) It was just how Grandfather had described a tsunami. Everything he had said would happen has come true. First comes the earthquake. Then, the sea turns black and pulls away from the land. Then, the tsunami comes and everything is swept away.”',
          'Village Boy (sadly): “Our village has been swept away, it is gone. The tsunami took it away like it was never there.”',
          'Yuuki: “I am so sorry that I burned the rice stacks. I had to find a way to get everyone to the top of the mountain.”',
        ],
        inlineNotes: [
          { term: 'rice stacks', meaning: 'large piles of rice crops' },
          { term: 'panting', meaning: 'breathing heavily' },
          { term: 'clasp', meaning: 'hold tightly' },
        ],
        inlineNotesAfterIndex: 0,
      },
      {
        imageUrl: '/images/t1-ch4-p6-end.jpg',
        imageAlt: 'First Villager, Father, Yuuki, and Mother smiling safely together on the mountain',
        paragraphs: [
          'Father: “Yuuki, you saved us all!”',
          'First Villager: “You were right after all, Yuuki. It was an earthquake.”',
          'Father: “Tonight, we were all going to celebrate our rice harvest.”',
          'Mother: “Now we will celebrate that all of us (looks around) . . . all of us . . . are still alive!”',
          'All the other villagers cheer and congratulate Yuuki and bow to him and his parents.',
        ],
        author: 'Elaine Lindy',
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t2-magpie-lesson',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 1,
    title: 'The Magpie’s Lesson',
    subtitle: 'Story about how birds build their nests',
    durationMin: 10,
    xpReward: 55,
    illustrationEmoji: '🐦',
    storyIntro:
      'Magpies are found in North America, Europe, Asia, Africa and Australia. They are black and white in colour. They are sociable and curious, and therefore love to pick up different things.',
    narrationText: 'Ribbon Term 2, English Chapter 1: The Magpie’s Lesson.',
    getSetGo: {
      prompt: 'Read a few fun facts about birds.',
      paragraphs: [
        '• Birds do not have teeth, but they do have a bone in their tongues.',
        '• Birds use their keen eyesight to find food. They use their beaks and claws to get bugs, worms, small mammals, fish, fruit, grain or nectar.',
        '• Male birds often have brightly coloured feathers.',
        '• The ostrich, the fastest running bird, cannot fly.',
      ],
      imageUrl: '/images/t2-ch1-p1-fountain.jpg',
      imageAlt: 'Colourful birds splashing and flying around a garden fountain',
      questions: [],
    },
    storyContent: {
      intro:
        'Magpies are found in North America, Europe, Asia, Africa and Australia. They are black and white in colour. They are sociable and curious, and therefore love to pick up different things.',
      imageUrl: '/images/t2-ch1-p2-magpie.jpg',
      imageAlt: 'A black and white magpie perched on a branch',
      paragraphs: [
        'Years and years ago – ever so many years ago – only one bird in the whole world knew how to build a nest. That wise bird was the magpie.',
        'One day all the other birds went to the magpie. They wanted to learn how to build nests. They begged the magpie to teach them.',
        '“Indeed, I will be glad to teach you,” said Mrs Magpie. “Just watch and listen to me. First, you must choose a tall tree, like this great oak. Then take sticks . . .”',
        '“A tree,” broke in the bold eagle, “a tree here in this valley! No trees nor valleys for me! My nest shall be on the highest cliff of the mountain.”',
        'And away flew the eagle without waiting to hear more of the magpie’s lesson. To this day he puts together a few rough sticks on a rocky mountain cliff and calls them a nest.',
        'The magpie began again. “Take sticks like these,” she said, “to a high branch.”',
        '“Are you a fool?” cried the lark. “Don’t you know that the first strong wind will blow your nest to the ground?”',
        '“And the first boy who comes this way will throw stones at it,” added Mrs Bobolink.',
        '“No high branches for us,” sang the lark and the bobolink together. And down they flew into the tall grass of',
      ],
      inlineNotes: [
        { term: 'sociable', meaning: 'fond of company' },
        { term: 'broke in', meaning: 'here, interrupted' },
        {
          term: 'cliff',
          meaning: 'a high area of land with steep side, usually next to the sea',
        },
      ],
      inlineNotesAfterIndex: 4,
      panels: [
        {
          imageUrl: '/images/t2-ch1-p2-birds.jpg',
          imageAlt: 'Photos of a bobolink, an oriole, and a whip-poor-will',
          paragraphs: [],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'the meadow. There they have made their nests ever since.',
          'Mrs Magpie didn’t even look at the birds flying away. “Weave the sticks together so, in and out,” she said cheerfully. “That will make the bottom of the nest.”',
          '“I’ll not set my nest on a branch like that,” spoke up the oriole. “The wind surely would blow it off, as the lark just said.”',
          'And the oriole flew away and hung her nest from little twigs. There you may see it even today, swinging in the wind far out at the end of a long branch.',
          '“Cover the inside of your nest with mud,” Mrs Magpie went on.',
          '“Then line it with soft grass, so.”',
          '“Dear, dear, so much work to make a nest!” yawned the whip-poor-will. “I’m not going to take the trouble.” And that lazy bird hasn’t made a nest from that day to this. She just lays her eggs in a hollow in the ground, or perhaps on a log.',
          '“Who, who, who would go to all that trouble?” hooted the owl. “I think I have a better plan.”',
          'She looked very wise, but said no more. You can guess what her plan was when you find her eggs in a crow’s or a hawk’s old nest!',
          '“Now take more mud and sticks,” began the magpie once more. “You should build a dome over your nest. That is to hide the little ones and to keep out the rain.”',
          '“Oh, never mind the dome,” said the robin. “I will cover my little ones with my wings. I can hide them and keep off the rain.”',
          '“You are right, Mrs Robin,” said the crow. “We have no use for domes.”',
          'And to this day, neither robins nor',
        ],
        inlineNotes: [
          { term: 'meadow', meaning: 'open grassy area' },
          { term: 'dome', meaning: 'rounded, roof-like structure' },
        ],
        inlineNotesAfterIndex: 12,
        panels: [
          {
            imageUrl: '/images/t2-ch1-p3-birds.jpg',
            imageAlt: 'Photos of a whip-poor-will, a robin, and a lark',
            paragraphs: [],
          },
        ],
      },
      {
        imageUrl: '/images/t2-ch1-p4-nest.jpg',
        imageAlt: 'A magpie’s nest made of sticks and mud',
        paragraphs: [
          'crows have built domes over their nests.',
          'Mrs Magpie went on building her nest, just as she knew it ought to be built. Soon it was done, dome and all.',
          '“Indeed, Mrs Magpie,” said the swallows, “we like your nest. The dome is a fine thing, but why should we build it? There are plenty of domes already built; we only need to make our nests under them.”',
          'Ever since then many swallows build their nests on buildings, often under a roof or a window ledge. Others have made theirs under roofs of open barns; and still others under eaves.',
          'So all the birds flew away and left Mrs Magpie without saying ‘thank you.’ Each one built her nest as she pleased. And each one thought her way so much better than the magpie’s.',
          'The magpie still builds her nest at the top of a high tree. She makes it of mud and sticks, and covers it with a dome to make it comfortable and cozy.',
        ],
        inlineNotes: [
          {
            term: 'barns',
            meaning: 'large buildings where animals or crops are kept',
          },
          { term: 'eaves', meaning: 'the lower edges of a roof' },
        ],
        inlineNotesAfterIndex: 2,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t2-silent-snake',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 1.5,
    kind: 'poem',
    title: 'The Silent Snake',
    subtitle: 'Poem',
    durationMin: 3,
    xpReward: 25,
    illustrationEmoji: '🐍',
    storyIntro: 'The birds go fluttering in the air, The rabbits run and skip…',
    narrationText: 'The Silent Snake.',
    poemContent: {
      stanzas: [
        [
          'The birds go fluttering in the air,',
          'The rabbits run and skip.',
          'Brown squirrels race along the bough,',
          'The mayflies rise and dip.',
          'But while these creatures play and leap',
          'The silent snake goes creepy-creep!',
        ],
        [
          'The birdies sing and whistle loud,',
          'The busy insects hum.',
          'The squirrels chat, the frogs say ‘croak!’',
          'But the snake is always dumb.',
          'With not a sound through grasses deep,',
          'The silent snake goes creepy-creep.',
        ],
      ],
      inlineNotes: [
        { term: 'bough', meaning: 'branch' },
        { term: 'mayflies', meaning: 'winged insects that live close to water' },
        { term: 'dip', meaning: 'here, go down' },
        { term: 'is always dumb', meaning: 'does not make any noise' },
        { term: 'grasses deep', meaning: 'thick and tall grass' },
      ],
      author: 'Anonymous',
      imageUrl: '/images/t2-poem-snake.jpg',
      imageAlt: 'A smiling red snake moving through tall grass with rabbits, a frog, mayflies, a ladybug, an ant, and a spider',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t2-tree-spirit',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 2,
    title: 'The Tree Spirit',
    subtitle: 'Folk tale about a king and a tree spirit',
    durationMin: 10,
    xpReward: 55,
    illustrationEmoji: '🌳',
    storyIntro:
      'Folk tales are stories that are passed down from generation to generation by word of mouth. Read this beautiful folk tale about a king and a tree spirit.',
    narrationText: 'Ribbon Term 2, English Chapter 2: The Tree Spirit.',
    getSetGo: {
      prompt:
        'Trees help us in many ways. Look at these pictures and name at least five uses of trees.',
      paragraphs: [],
      imageUrl: '/images/t2-ch2-p1-uses.jpg',
      imageAlt:
        'Pictures showing uses of trees: books and paper, shade, thatched hut, wooden house, furniture, medicines, food on banana leaf, and homes for birds and squirrels',
      questions: [],
    },
    storyContent: {
      intro:
        'Folk tales are stories that are passed down from generation to generation by word of mouth. Read this beautiful folk tale about a king and a tree spirit.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/t2-ch2-p2-1.jpg',
          imageAlt: 'The king thinking on his throne about a palace with a single column',
          paragraphs: [
            'There was once a king in a faraway land. He had a grand idea.',
            'King: “I want a beautiful palace. It must be supported by a single column in the centre.”',
          ],
        },
        {
          imageUrl: '/images/t2-ch2-p2-2.jpg',
          imageAlt: 'The king giving an order to his chief minister',
          paragraphs: [
            'The king called his chief minister.',
            'King: “Send men to our forests. Tell them to cut down the biggest and strongest tree they can find and bring it to me.”',
            'Minister: “Yes, Your Majesty.”',
          ],
        },
        {
          imageUrl: '/images/t2-ch2-p2-3.jpg',
          imageAlt: 'Foresters returning to tell the king the forest trees are too gigantic',
          paragraphs: [
            'The minister sent out thirty foresters. After a few days, they returned.',
            'Forester: “There are many gigantic trees in the forest. We cannot carry them and bring them to the city.”',
            'King: “Very well. Find a tree in the city parks. Bring it to me in seven days.”',
          ],
        },
        {
          imageUrl: '/images/t2-ch2-p2-4.jpg',
          imageAlt: 'People begging the foresters not to cut the sal tree',
          paragraphs: [
            'The foresters found a splendid sal tree that grew near the palace. They decided to cut it down.',
            'Villagers: “O please do not harm this strong and beautiful tree. It is the home of an ancient and wise spirit who has protected us all for generations.”',
            'Forester: “It is the king’s order.”',
          ],
        },
        {
          imageUrl: '/images/t2-ch2-p2-5.jpg',
          imageAlt: 'The foresters speaking respectfully to the sal tree spirit',
          paragraphs: [
            'The foresters spoke respectfully to the tree spirit.',
            'Forester: “You must leave the tree within seven days. The king needs the wood from this tree to build his new palace.”',
            'Tree Spirit: “This must not be allowed to happen.”',
          ],
        },
      ],
      inlineNotes: [
        { term: 'spirit', meaning: 'an imaginary creature such as a fairy or elf' },
        {
          term: 'column',
          meaning: 'here, tall, strong pillar which can support or decorate a building',
        },
        {
          term: 'foresters',
          meaning: 'people who work in forests and take care of the trees and animals',
        },
        { term: 'gigantic', meaning: 'huge' },
      ],
    },
    extraPages: [
      {
        paragraphs: [],
        panels: [
          {
            imageUrl: '/images/t2-ch2-p3-1.jpg',
            imageAlt: 'The sad tree spirit deciding to visit the king',
            paragraphs: [
              'The tree spirit became sad.',
              'Tree Spirit: “I will visit the king and try to change his mind.”',
            ],
          },
          {
            imageUrl: '/images/t2-ch2-p3-2.jpg',
            imageAlt: 'The tree spirit appearing in the king’s dream',
            paragraphs: [
              'That night, the tree spirit appeared before the king in his dreams.',
              'Tree Spirit: “I am the spirit of the sal tree. O King, I was as free as a breeze. But today I learned of your plan to cut the tree down. I have come to beg you to change your mind.”',
            ],
          },
          {
            imageUrl: '/images/t2-ch2-p3-3.jpg',
            imageAlt: 'The king refusing the tree spirit in his dream',
            paragraphs: [
              'The king was not moved.',
              'King: “No, I cannot. Yours is the only tree strong enough to support the palace.”',
              'Tree Spirit: “O King! For a thousand years people have worshipped me. Birds have their nests on my branches. People rest under my shade.”',
            ],
          },
          {
            imageUrl: '/images/t2-ch2-p3-4.jpg',
            imageAlt: 'The tree spirit asking to be cut into three parts',
            paragraphs: [
              'The king heard the spirit, but insisted.',
              'King: “That may be true, but I cannot spare you.”',
              'Tree Spirit: “Then, mighty King, please cut me in three parts. First cut away the green part. Next, cut my middle with its hundred strong arms and hands. Last of all, cut my trunk.”',
            ],
          },
          {
            imageUrl: '/images/t2-ch2-p3-5.jpg',
            imageAlt: 'The king asking why the tree spirit wants to suffer three times',
            paragraphs: [
              'The king was surprised at the strange request.',
              'King: “But why do you want to suffer three times?”',
              'Tree Spirit: “Yes, I do. Dozens of young sal trees have sprung up around me. If you cut me with one stroke, they will all be crushed under my weight. But if I fall in three pieces, some of the little ones may still thrive. Do you grant my wish?”',
            ],
          },
        ],
        inlineNotes: [
          { term: 'sprung up around me', meaning: 'grown around me' },
          { term: 'thrive', meaning: 'grow healthy and strong' },
        ],
      },
      {
        paragraphs: [],
        panels: [
          {
            imageUrl: '/images/t2-ch2-p4-1.jpg',
            imageAlt: 'The king thinking thoughtfully by the window under the moon',
            paragraphs: [
              'The king thought about the spirit’s words all night.',
              'King: “The tree spirit is so kind and wise. What a great sacrifice it is prepared to make.”',
            ],
          },
          {
            imageUrl: '/images/t2-ch2-p4-2.jpg',
            imageAlt: 'The king telling his minister to build the column of stone instead of wood',
            paragraphs: [
              'The next morning, the king called the minister and his foresters.',
              'King: “I have changed my mind. The column will be built of stone, not wood. This is because a very noble spirit lives in the sal tree.”',
              'Minister: “Thank you, Your Majesty!”',
            ],
          },
        ],
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t2-story-boat',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 2.5,
    kind: 'poem',
    title: 'Story Boat',
    subtitle: 'Poem',
    durationMin: 3,
    xpReward: 25,
    illustrationEmoji: '⛵',
    storyIntro: 'It’s time to read a story, so climb aboard with me…',
    narrationText: 'Story Boat by Bobbi Katz.',
    poemContent: {
      stanzas: [
        [
          'It’s time to read a story,',
          'so climb aboard with me,',
          'and we can sail a story boat',
          'across a magic sea.',
        ],
        [
          'We can visit jungles',
          'or rub noses with a bear.',
          'We can visit anyplace',
          'and sail to anywhere.',
        ],
        [
          'We can learn a lot of stuff',
          'from sailing story boats –',
          'like how to ride on elephants',
          'or how skunks got striped coats.',
        ],
        [
          'We can meet a bunch of kids',
          'that we’ll be glad to know,',
          'and when the summer gets too hot,',
          'we’ll sail in seas of snow!',
        ],
      ],
      inlineNotes: [
        { term: 'stuff', meaning: 'here, things' },
        {
          term: 'skunks',
          meaning: 'striped animals found in North and South America',
        },
      ],
      author: 'Bobbi Katz',
      imageUrl: '/images/t2-poem-story-boat.jpg',
      imageAlt:
        'Children sailing on a giant red book boat with a storybook sail, elephant, bear, and squirrel',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-t2-cricket',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 3,
    title: 'Girls Can’t Play Cricket',
    subtitle: 'Story about Sudha, Priti & their cricket match',
    durationMin: 10,
    xpReward: 55,
    illustrationEmoji: '🏏',
    storyIntro:
      'The boys thought that girls could not play cricket. Did the girls prove them wrong?',
    narrationText: 'Ribbon Term 2, English Chapter 3: Girls Can’t Play Cricket.',
    storyContent: {
      intro:
        'The boys thought that girls could not play cricket. Did the girls prove them wrong?',
      paragraphs: [
        'Sumit waited for his friends to arrive at the playground. When they came, three boys and two girls, they were all excited to see the cricket set Sumit had got for his birthday.',
        '“Let’s make two teams and play a match,” said Sumit. “I’ll be the captain of one team. Rajan, you can be the captain of the other. You can select your team and I’ll select mine.”',
        'They started calling out the names. “Ajay . . . Vicky . . .”',
        'The girls waited for their names to be called out. When neither of the captains called out their names, Sudha asked, “What about us?”',
        '“Well . . . girls can’t play cricket,” said Sumit. “You can watch us play,” he added kindly.',
        '“Yes. You can cheer your favourite team,” said Rajan.',
        'The girls got so angry that they turned and walked back home. “It’s not fair. We’re friends. We should be playing together!” cried Sudha.',
        '“We should teach them a lesson!” said Priti.',
        'Sudha’s mother heard the girls talking. “What’s the matter, girls? You look upset,” she said.',
        'The girls explained what had happened to them.',
        '“I know what you can do,” said Sudha’s mother. “Make your own',
      ],
      inlineNotes: [
        {
          term: 'cricket set',
          meaning: 'the things one needs to play cricket, such as bat, ball, pads and gloves',
        },
        {
          term: 'cheer your favourite team',
          meaning: 'clap and shout to encourage your team',
        },
      ],
      inlineNotesAfterIndex: 5,
      panels: [
        {
          imageUrl: '/images/t2-ch3-p1-boys.jpg',
          imageAlt: 'Boys excitedly playing with a cricket set while Sudha and Priti stand surprised',
          paragraphs: [],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/t2-ch3-p2-practice.jpg',
        imageAlt: 'Sudha’s mother teaching Sudha and Priti how to bat and bowl',
        paragraphs: [
          'cricket team and challenge the boys to a match.”',
          '“But we don’t have a cricket set,” said Sudha.',
          '“And we don’t know how to play cricket,” said Priti.',
          '“Don’t worry about that,” said Sudha’s mother. “I can teach you. I was the captain of the girls’ cricket team at school. How would you like a cricket set for your birthday next week, Sudha?”',
          '“Oh, Mummy! You’re great!” cried Sudha as she kissed her.',
          'For the next two weeks, Sudha and Priti practised batting, bowling and fielding. Sudha’s mother taught them all the techniques and rules. Priti’s mother also joined them. Soon they became quite good at the game. Sudha was especially good at bowling.',
          '“Let’s go to the playground and show the boys,” said Sudha. The girls and their mothers went to the playground and set up the stumps and bails.',
          'Soon the boys arrived. They laughed when they saw the girls playing cricket.',
          '“How about a match?” asked Sudha.',
          '“Don’t be silly. Girls can’t play cricket,” said Sumit.',
          '“Why don’t you play with us and find out?” said Sudha’s mother.',
          '“Will you also play, Aunty?” asked Ajay.',
          '“If you don’t mind,” said Sudha’s mother. “Otherwise, two girls against four boys wouldn’t be fair.”',
          'The boys were a little surprised. “All right, Aunty, but please be careful. We don’t want you to get hurt,” said Sumit.',
          'The match started. The boys won the toss and Sumit was the first to bat. He hit the very first ball for four runs.',
          '“Come on, Sudha,” shouted Priti.',
        ],
        inlineNotes: [
          { term: 'stumps', meaning: 'three wooden sticks that form the wicket' },
          { term: 'bails', meaning: 'small pieces of wood kept on top of the stumps' },
        ],
        inlineNotesAfterIndex: 6,
      },
      {
        paragraphs: [
          '“Bowl your fast ones.”',
          'Sumit hit two more runs but he was out on the next ball. Clean bowled! He couldn’t believe it.',
          'It was Rajan’s turn next. The balls were so fast that the first two just whizzed past him. He realized that he would have to try his best. It would not be an easy victory. He hit the next ball high for six runs! The boys jumped with joy. Rajan made fifteen runs and then he was run out. Ajay and Vicky made another four runs each and then they too were out. They had scored twenty-nine runs in all!',
          '“Don’t worry. We’ll get the girls out in no time,” said Rajan. Sudha faced Rajan nervously as he bowled the first ball. It missed the stumps by an inch – just saved!',
          '‘I mustn’t be nervous,’ thought Sudha as she faced Rajan again. This time she hit the ball for one run. Slowly the runs began to pile up. Two runs . . . three runs . . . another one and then she hit a four! Soon she had made fifteen runs. The boys were getting worried when all of a sudden Sudha was clean bowled!',
          '“It’s your turn, Priti,” she called out. “Don’t get nervous.” Sumit bowled to Priti and she hit the ball for four runs.',
          '“Come on, Sumit,” shouted Rajan. “Don’t let them win!”',
          'Priti hit six more runs before she was out. Now it was her mother’s turn. She was clean bowled on the first ball!',
        ],
        inlineNotes: [
          { term: 'Clean bowled', meaning: 'The bails fell off the stumps.' },
          { term: 'whizzed past him', meaning: 'flew past him' },
          { term: 'nervous', meaning: 'scared' },
        ],
        inlineNotesAfterIndex: 7,
        panels: [
          {
            imageUrl: '/images/t2-ch3-p3-match.jpg',
            imageAlt: 'Sudha swinging the cricket bat while the boys and mothers watch and cheer',
            paragraphs: [],
          },
        ],
      },
      {
        paragraphs: [
          '“You’ll have to make five runs somehow, Mummy,” said Sudha, as her mother went in to bat. She scored two runs. There were no runs in the next over.',
          '“Hurry up, Mummy,” called out Sudha.',
          'The ball flew in the air for four runs! They had done it. They had won the game! The girls jumped with joy. The boys clapped for them.',
          '“We’ll play together from now on,” said Sumit. “And now we all know . . .”',
          '“Girls can play cricket!” everyone joined in.',
        ],
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-laughing-song',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 0,
    kind: 'poem',
    title: 'Laughing Song',
    subtitle: 'READING FOR FUN',
    durationMin: 4,
    xpReward: 25,
    illustrationEmoji: '🎶',
    storyIntro: 'When the green woods laugh with the voice of joy…',
    narrationText: 'Laughing Song by William Blake.',
    poemContent: {
      subtitle: 'READING FOR FUN',
      isSong: true,
      stanzas: [
        [
          'When the green woods laugh with the voice of joy,',
          'And the dimpling stream runs laughing by;',
          'When the air does laugh with our merry wit,',
          'And the green hill laughs with the noise of it;',
        ],
        [
          'When the meadows laugh with the lively green,',
          'And the grasshopper laughs in the merry scene,',
          'When Mary and Susan and Emily',
          'With their sweet round mouths sing “Ha, ha, he!”',
        ],
        [
          'When the painted birds laugh in the shade,',
          'Where our table with cherries and nuts is spread:',
          'Come live and be merry, and join with me,',
          'To sing the sweet chorus of “Ha, ha, he!”',
        ],
      ],
      inlineNotes: [
        {
          term: 'dimpling',
          meaning: 'waves and curls on the water caused by the movement of the stream',
        },
        { term: 'merry wit', meaning: 'here, happy conversation' },
        {
          term: 'the meadows laugh with the lively green',
          meaning: 'the open grassy land seems to laugh when its green grass sways',
        },
        { term: 'painted birds', meaning: 'brightly coloured birds' },
      ],
      author: 'William Blake',
      imageUrl: '/images/ch0-laughing-song.jpg',
      imageAlt: 'Three laughing girls with colourful painted birds and a green grasshopper by a stream',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-demon-dancer',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 1,
    title: 'The Demon and the Dancer',
    subtitle: 'Story reading, King Midas warm-up & word meanings',
    durationMin: 10,
    xpReward: 60,
    illustrationEmoji: '👑',
    storyIntro:
      'The demon Bhasmasura was very clever but he was too proud of his power. Read the story to find out what happened to him.',
    narrationText:
      'English Chapter 1: The Demon and the Dancer. Have you read the story of King Midas? Read along with the story of Bhasmasura.',
    getSetGo: {
      prompt: 'Have you read the story of King Midas? Here is a part of the story.',
      paragraphs: [
        'There was a king called Midas. Once he was granted a wish by a god – everything he touched would turn to gold.',
        'The king was very happy. Whatever he touched actually turned into gold. One morning his daughter came running towards him. As soon as he took her into his arms . . .',
      ],
      imageUrl: '/images/ch1-king-midas.jpg',
      imageAlt: 'King Midas welcoming his daughter inside a golden palace',
      questions: [
        'What do you think happened after that?',
        'Was King Midas sad or happy?',
        'Do you think he prayed that his ‘golden touch’ be taken away?',
      ],
    },
    storyContent: {
      intro:
        'The demon Bhasmasura was very clever but he was too proud of his power. Read the story to find out what happened to him.',
      imageUrl: '/images/ch1-bhasmasura.jpg',
      imageAlt: 'Bhasmasura praying peacefully in a sunny forest with two squirrels nearby',
      paragraphs: [
        'Once upon a time, there was a demon who was very clever. He studied and worked very hard. Soon he knew all that there was to know.',
        'However, that was not enough for him. He wanted to be the most powerful being in the world. So he went into a forest. He prayed so hard and for so long that the god of power was moved.',
        'The god appeared before him and said, “I am pleased with you! What do you want?” The demon opened his eyes and fell at the god’s feet.',
        '“Not much, My Lord! I just want to be the most powerful person in the world.”',
        '“How do you want to be powerful?” the god wanted to know. “Do you want to be the strongest? Do you want to be the wisest?”',
        'The young demon had thought it all out. He wanted to be strong and powerful. He also wanted to live forever and control everyone.',
        'So he said, “Lord, please grant me a wish. Whenever I place my hand on someone’s head, that person should at once be reduced to ashes.”',
        'The god was worried about giving somebody such a nasty and powerful weapon. However, since he had given the demon his word he had to grant the wish. So the young demon became known as Bhasmasura – the demon of ashes.',
        'Bhasmasura went mad with his power. He first went around the forest touching animals on the head and',
      ],
    },
    wordMeanings: [
      { term: 'was moved', meaning: 'here, was happy with the demon’s devotion' },
      { term: 'given the demon his word', meaning: 'promised the demon' },
    ],
    extraPages: [
      {
        imageUrl: '/images/ch1-dance-page3.jpg',
        imageAlt: 'The young dancer and Bhasmasura dancing with their hands on their heads while startled villagers watch',
        paragraphs: [
          'reducing them to ashes. Then he began to touch every living being on the head, turning them to ashes. After that he ran around the world shouting, “Let me see who can defeat me!”',
          'The people of the world got very frightened. They didn’t know how to control this demon. So they hid in their houses and prayed that something would happen to stop him.',
          'Now Bhasmasura enjoyed one thing very much – he loved to dance. One day when he was walking through the town, he suddenly heard the tinkling of anklets. Bhasmasura turned towards the sound and stood still.',
          'He saw a young woman dancing most gracefully. The dancer too saw him and instead of running away in terror, she asked, “Can you dance like me?”',
          '“Of course I can,” said Bhasmasura.',
          '“Then do what I do,” said the dancer.',
          'That was enough for Bhasmasura. He started dancing as gracefully as the young woman. The dancer whirled around and bent down and so did he. She touched her feet and straightened up. He did the same. She did all kinds of actions and Bhasmasura copied each one of them. Then she put her hand on her head and twirled around. Bhasmasura did the same!',
          'What do you think happened next? In a second, Bhasmasura was reduced to a pile of ashes.',
          'People rushed out to celebrate. They wanted to thank the young dancer. They looked around for her but they couldn’t find her anywhere!',
        ],
        inlineNotes: [
          { term: 'anklets', meaning: 'chains with bells, worn around the ankles' },
          { term: 'twirled around', meaning: 'turned around quickly and lightly' },
        ],
        inlineNotesAfterIndex: 2,
        author: 'Poile Sengupta',
      },
    ],
    keyPoints: [
      'A wish can become dangerous when someone is greedy or too proud.',
      'Bhasmasura studied hard and prayed in the forest until the god of power appeared.',
      'The god kept his promise ("given the demon his word") even though he was worried.',
    ],
    examples: [
      { title: 'King Midas', detail: 'Wished everything he touched turned to gold', visualEmoji: '👑' },
      { title: 'Bhasmasura', detail: 'Called the "demon of ashes"', visualEmoji: '🧘' },
      { title: 'Pride & Flaw', detail: 'Being too proud can lead to trouble', visualEmoji: '💡' },
    ],
    funFact:
      'In Sanskrit, "bhasma" means ashes and "asura" means demon — so Bhasmasura literally means "the demon of ashes"!',
  },
  {
    id: 'eng-c4-adventure',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 2,
    title: 'An Adventure',
    subtitle: 'Story reading · Seema & Arun in Vishnupur',
    durationMin: 12,
    xpReward: 65,
    illustrationEmoji: '🗺️',
    storyIntro: 'Read about Seema and Arun’s adventure in the small town of Vishnupur.',
    narrationText: 'English Chapter 2: An Adventure.',
    getSetGo: {
      prompt:
        'Bimla was going to meet her friends at the monument, but has lost her way. Help Bimla find her way to the monument.',
      paragraphs: [],
      imageUrl: '/images/ch2-bimla-maze.jpg',
      imageAlt: 'Maze activity to help Bimla find her way to the monument',
      questions: [],
    },
    storyContent: {
      intro: 'Read about Seema and Arun’s adventure in the small town of Vishnupur.',
      imageUrl: '/images/ch2-page16.jpg',
      imageAlt: 'Seema and Arun running and playing near the old temple in Vishnupur',
      paragraphs: [
        '“Let’s go,” said Seema, “or it will be time for lunch before we know it.”',
        '“Yes, let’s go towards the old temple,” said Arun, her twin brother.',
        'As always, they had come to Vishnupur for a vacation with their grandparents. It was a small, quiet town surrounded by green hills and some ancient ruins. They particularly loved going for walks and spent hours exploring the old temple in a fort nearby. Sometimes they pretended to be rulers of an ancient kingdom. At other times, they played hide-and-seek.',
        '“Catch me if you can,” shouted Arun, and he ran ahead.',
        '“I’ll catch you in a minute,” replied Seema, as she followed.',
        'Arun was soon out of sight as he went round the corner. Seema knew his favourite hiding place and smiled to herself thinking, ‘He won’t escape me.’ She ran down the hill towards the old temple where she knew Arun would be. But he wasn’t there!',
        '‘He must have gone to the cave,’ she thought. This was another of their favourite places – a cave hidden behind some creepers.',
        '“Arun . . . I’m here,” Seema called out as she reached the cave.',
        'There was no reply. Seema could not see anyone. She was about to enter the cave when she caught sight of a piece of torn, crumpled paper on the ground. She picked it up and smoothened it out. How odd! It had CLP written on it!',
        'Just then she heard Arun call out, “Seema, where are you?”',
      ],
      inlineNotes: [
        { term: 'ancient ruins', meaning: 'very old damaged buildings' },
        { term: 'creepers', meaning: 'plants with long stems that grow up trees or walls' },
        { term: 'crumpled', meaning: 'wrinkled and crushed' },
      ],
      inlineNotesAfterIndex: 2,
    },
    extraPages: [
      {
        imageUrl: '/images/ch2-page17.jpg',
        imageAlt: 'Seema and Arun finding a tied-up man behind crumbling ancient walls',
        paragraphs: [
          '“Here,” said Seema to Arun, who was standing at the entrance of the cave.',
          '“I was looking for you.”',
          '“What have you got in your hand?” asked Arun.',
          '“It’s nothing – just a piece of paper with CLP written on it,” said Seema.',
          '“Don’t throw it. Let me see it,” said Arun, as he took the paper from her.',
          'He looked at it carefully and said, “See, if you look at the torn edge of the letter, that could be an E and not a C.”',
          '“Do you think it could be HELP?” asked Seema.',
          '“HELP . . . My goodness! Someone is in trouble. We must find him,” said Arun.',
          '“Or her,” added Seema. “But where do we go? There was no one in the temple and there is no one in the cave.”',
          '“Let’s try the Meena Bazaar. There is a secret passage . . .” said Arun excitedly.',
          'Meena Bazaar was once a popular market for royal ladies, but all that remained now were just a few crumbling walls. A secret passage connected it to the river which was now dry. They ran towards it. There they found a man with his hands and feet tied up. He had a gag on his mouth and was struggling to free himself. The children removed the gag',
        ],
        inlineNotes: [
          { term: 'crumbling', meaning: 'falling to pieces' },
          { term: 'gag', meaning: 'here, a piece of cloth tied over someone’s mouth to stop them from speaking' },
        ],
        inlineNotesAfterIndex: 8,
      },
      {
        imageUrl: '/images/ch2-page18.jpg',
        imageAlt: 'Police officer speaking with Seema, Arun, and their grandparents at home',
        paragraphs: [
          'and helped him free his hands and feet.',
          '“Hurry!” the man said. “The smugglers will be back soon.”',
          'They ran all the way through the secret passage. They were soon out of breath.',
          '“Don’t . . . stop . . . yet,” panted the man. “They’ll be back any moment.”',
          'Soon they reached home. Arun and Seema’s grandparents were surprised to see them with a stranger.',
          '“Now tell us who you are,” Seema asked the man.',
          '“And who tied you up,” added Arun.',
          '“And why,” continued Seema.',
          '“I’ll tell you the whole story . . . but first call the police,” said the man.',
          'The police arrived in no time. The man they had freed was a police officer in plain clothes! He was following a gang of smugglers who had caught him and tied him up. Before that he had managed to write HELP on a piece of paper and had thrown it, hoping that someone would find it.',
          '“They were going to kill me, but thanks to you, I’m safe. We will now go and catch the smugglers,” said the man.',
          '“What an adventure! Wait till I tell my friends about it,” said Seema.',
          '“They’ll never believe us!” said Arun.',
          '“That’s enough, children. Time for lunch!” said Granny.',
        ],
        inlineNotes: [
          { term: 'smugglers', meaning: 'people who take goods into or out of a country unlawfully' },
          { term: 'in no time', meaning: 'immediately' },
        ],
        inlineNotesAfterIndex: 6,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-granny-laptop',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 2.5,
    kind: 'poem',
    title: 'Granny’s Little Laptop',
    subtitle: 'Poem',
    durationMin: 4,
    xpReward: 25,
    illustrationEmoji: '💻',
    storyIntro: 'Granny has a laptop, it’s sleek and shiny new…',
    narrationText: 'Granny’s Little Laptop by Roann Mendriq.',
    poemContent: {
      stanzas: [
        [
          'Granny has a laptop,',
          'it’s sleek and shiny new;',
          'She gazes at it fondly,',
          'and wonders, what to do?',
        ],
        [
          'She keeps it gently on her lap,',
          'she really thinks it’s nice,',
          'She doesn’t like the mouse at all,',
          'she’s very scared of mice!',
        ],
        [
          'Now, soon she’ll start blogging',
          'and take the world by storm,',
          'Hand in hand with Mother Nature,',
          'on why our globe is warm!',
        ],
        [
          'She’ll be in touch on email,',
          'with family, friends on the net;',
          'And keep us all laughing,',
          'with her global tête-à-tête!',
        ],
        [
          'She’ll start a world-class kitchen,',
          'and have a host of fans,',
          'Begging for her recipes,',
          'of fish curries and flans!',
        ],
        [
          'So, get set, darling Granny,',
          'We’re so happy you’re online,',
          'You’re a Granny in a million,',
          'I’m so glad that you’re mine!',
        ],
      ],
      inlineNotes: [
        { term: 'take the world by storm', meaning: 'suddenly become very successful' },
        { term: 'tête-à-tête', meaning: 'French phrase for a private conversation between two people' },
        { term: 'flans', meaning: 'baked dishes with sweet or savoury fillings' },
      ],
      author: 'Roann Mendriq',
      imageUrl: '/images/poem-granny-top.jpg',
      imageAlt: 'Granny smiling and gently cleaning her shiny new red laptop',
      secondaryImageUrl: '/images/poem-granny-bottom.jpg',
      secondaryImageAlt: 'Granny happily typing on her laptop at her desk',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'eng-c4-lake-moon',
    subjectId: 'english',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 3,
    title: 'The Lake of the Moon',
    subtitle: 'Story reading · The clever rabbit & the Elephant King',
    durationMin: 10,
    xpReward: 60,
    illustrationEmoji: '🌕',
    storyIntro: 'A herd of elephants lived in a thick jungle.',
    narrationText: 'English Chapter 3: The Lake of the Moon.',
    getSetGo: {
      prompt:
        'Have you ever been to a zoo? Name three animals you have seen there. Describe what they look like and how they behave.',
      paragraphs: [],
      imageUrl: '/images/ch3-zoo.jpg',
      imageAlt: 'Family visiting a zoo with monkeys, elephants, giraffes, a bear, and Mr Tiger',
      questions: [],
    },
    storyContent: {
      imageUrl: '/images/ch3-rabbit-rock.jpg',
      imageAlt: 'Little rabbit standing on a high rock speaking to the Elephant King',
      paragraphs: [
        'A herd of elephants lived in a thick jungle. Their king was a kind and wise elephant.',
        'One summer, it did not rain at all. There was no water in the jungle. All the animals were very thirsty.',
        '“I cannot let my herd die of thirst,” thought the King.',
        'He sent his soldiers to look for water. They found a large lake far away from the jungle.',
        'As soon as the elephants heard about the lake, they rushed towards it. On the way, there was a colony of rabbits. In their haste, the elephants did not see the rabbits. Many rabbits got injured.',
        'The Rabbit King called a meeting. “A herd of elephants has injured many of our brothers and sisters. We must stop them from hurting more,” he said.',
        'One small rabbit stood up. “Your Majesty,” he said, “I have a plan. Please let me go and talk to the Elephant King.”',
        '“You may go,” the King said. “I wish you luck.”',
        'The rabbit ran fast. The elephants were returning from the lake. Their king was in the middle of the herd.',
        '“I cannot get near him,” thought the rabbit. “I’ll be crushed to death. I would best climb on to a rock.” He chose a high rock and climbed to the top.',
        '“O king of elephants,” he said in his loudest voice. “Please listen to me.”',
        '“Who are you?” asked the Elephant King.',
        '“I am a messenger. I come with a message from the mighty Moon,” replied the rabbit.',
        '“What message do you bring for me?” the Elephant King asked.',
        'The little rabbit replied, “The Moon',
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/ch3-moon-lake.jpg',
        imageAlt: 'Elephant King dipping his trunk into the moonlit lake beside the little rabbit',
        paragraphs: [
          'has said, ‘My lake is holy. No one may drink water from it. The king of elephants is very cruel. He has injured many rabbits. The rabbits are under my care and their king lives with me. The elephants must not hurt any more rabbits. If they do, I’ll punish them.’”',
          'The Elephant King was very sorry. “I want to ask the Moon’s forgiveness. Where can I meet him?”',
          'The rabbit jumped off the rock. “I will take you to the Moon. Please follow me.”',
          'The Elephant King followed the rabbit to the lake. They looked into the water and saw the Moon.',
          '“Here is the Moon,” said the rabbit.',
          '“Let me ask forgiveness of the great Moon,” said the Elephant King and dipped his trunk into the water.',
          'The reflection of the Moon moved to and fro.',
          '“The Moon is very angry,” whispered the little rabbit.',
          '“What have I done?” asked the worried Elephant King.',
          '“You have disturbed the holy waters of the lake,” replied the rabbit.',
          'The king stepped back. “I’ll never drink water from this lake again. My herd will also be careful and will not hurt any more rabbits,” he promised.',
          'That very night the herd of elephants went in search of another lake. The next day they came upon a big lake full of water. On their journey they had been very careful not to hurt any small animals. They did not want to anger the Moon, you see!',
        ],
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch1-vinti',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 1,
    kind: 'poem',
    title: 'विनती (Vinti)',
    subtitle: 'चाँदनी · पाठ 1 · प्रार्थना कविता',
    durationMin: 5,
    xpReward: 40,
    illustrationEmoji: '🪔',
    storyIntro: 'हम सबका है एक सहारा, सारे जग का पालन हारा…',
    narrationText: 'पाठ 1: विनती।',
    poemContent: {
      subtitle: 'चाँदनी · पाठ 1',
      stanzas: [
        [
          'हम सबका है एक सहारा',
          'सारे जग का पालन हारा।',
          'सुख-दुख का वह है दाता',
          'वही हमारा भाग्य विधाता।',
        ],
        [
          'तारे, सूरज, चाँद बनाए',
          'वन-उपवन में फूल खिलाए।',
          'अन्न-जल का वह दाता',
          'हर जन उसका गुण गाता।',
        ],
        [
          'हाथ जोड़ हम करते विनती',
          'राह सत्य की हमें दिखाओ।',
          'हम बच्चे तुम्हारी शरण में',
          'हम में भक्ति भाव जगाओ।',
        ],
      ],
      inlineNotes: [
        { term: 'सहारा', meaning: '– आलंबन (support)' },
        { term: 'जग', meaning: '– संसार (world)' },
        { term: 'दाता', meaning: '– देनेवाला (god)' },
        { term: 'विधाता', meaning: '– ईश्वर (god)' },
        { term: 'उपवन', meaning: '– बगीचा (garden)' },
        { term: 'अन्न', meaning: '– अनाज (grain)' },
        { term: 'गुण गाना', meaning: '– प्रशंसा करना (to praise)' },
        { term: 'विनती', meaning: '– प्रार्थना (prayer)' },
        { term: 'राह', meaning: '– रास्ता (way)' },
      ],
      imageUrl: '/images/hi-ch1-vinti.jpg',
      imageAlt: 'सुबह के सूरज और नदी के किनारे हाथ जोड़कर प्रार्थना करता बच्चा',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch2-crow-rabbit',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 2,
    title: 'कौआ और खरगोश',
    subtitle: 'चाँदनी · पाठ 2 · कहानी',
    durationMin: 6,
    xpReward: 45,
    illustrationEmoji: '🐇',
    storyIntro: 'किसी गाँव के बाहर एक पीपल का घना पेड़ था…',
    narrationText: 'पाठ 2: कौआ और खरगोश।',
    storyContent: {
      paragraphs: [
        'किसी गाँव के बाहर एक पीपल का घना पेड़ था। उस पेड़ पर एक कौआ रहता था। पेड़ के नीचे बिल में एक खरगोश रहता था। कौआ और खरगोश दोनों पक्के मित्र थे। दोनों साथ-साथ घूमते-फिरते रहते थे। कौआ हमेशा खरगोश को हिंसक जानवरों से बचने के उपाय सुझाता था।',
        'गाँव के पास ही एक जंगल था। उसमें एक सियार रहता था। वह खरगोश को खाना चाहता था। वह सही मौके की तलाश में था।',
        'एक दिन कौआ पेड़ पर बैठा था। अचानक उसकी नज़र सियार पर पड़ी। वह पेड़ के आसपास घूम रहा था। कौआ उड़कर तुरंत खरगोश के पास गया और बोला-',
        '“तुम्हारे बिल के बाहर सियार घूम रहा है। तुम अपने बिल में छिपे रहना। बाहर मत आना।” खरगोश अपने बिल में छिपा रहा। कौआ सियार की चाल को समझ गया। वह अपने मित्र को इस खतरे से बचाना चाहता था। उसने मन-ही-मन सियार को सबक सिखाने का निश्चय किया। उसने तुरंत ही काँव-काँव का शोर मचाना शुरू कर दिया।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch2-p1.jpg',
          imageAlt: 'पेड़ के नीचे कौआ और खरगोश बात करते हुए और झाड़ी के पीछे छिपा सियार',
          paragraphs: [],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'उसकी ‘काँव-काँव’ को सुनकर आसपास के अनेक कौए वहाँ आकर एकत्र हो गए। वे सब मिलकर काँव-काँव करने लगे।',
          'कौए ने अपने सभी साथियों से निवेदन किया कि वे पेड़ के नीचे घूम रहे सियार को वहाँ से मार भगाएँ। वह यहाँ मेरे मित्र खरगोश को शिकार बनाने आया है। उसके कहते ही सारे कौए सियार पर टूट पड़े। उन्होंने चोंच मार-मारकर सियार को घायल कर दिया। सियार ने किसी तरह भागकर अपनी जान बचाई। फिर वह दोबारा कभी उस पेड़ की तरफ़ नहीं आया।',
          'कौआ और उसका मित्र खरगोश खुशी-खुशी एक-दूसरे के साथ रहने लगे।',
        ],
        panels: [
          {
            imageUrl: '/images/hi-ch2-p2.jpg',
            imageAlt: 'सभी कौए मिलकर सियार को चोंच मारकर भगाते हुए',
            paragraphs: [],
          },
        ],
        inlineNotes: [
          { term: 'घना', meaning: '– गहरा (thick)' },
          { term: 'बिल', meaning: '– सुराख (hole)' },
          { term: 'मित्र', meaning: '– दोस्त (friend)' },
          { term: 'हिंसक', meaning: '– खतरनाक (dangerous)' },
          { term: 'जानवर', meaning: '– पशु (animal)' },
          { term: 'उपाय', meaning: '– तरकीब (way)' },
          { term: 'सियार', meaning: '– गीदड़ (jackal)' },
          { term: 'मौका', meaning: '– अवसर (chance)' },
          { term: 'तलाश', meaning: '– खोज (search)' },
          { term: 'चाल', meaning: '– षड्यंत्र (conspiracy)' },
          { term: 'सबक', meaning: '– सीख (lesson)' },
          { term: 'निवेदन', meaning: '– प्रार्थना (request)' },
          { term: 'घायल', meaning: '– जख्मी (wounded)' },
          { term: 'खुशी', meaning: '– प्रसन्नता (happiness)' },
        ],
        inlineNotesAfterIndex: 2,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch3-greedy-woman',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 3,
    title: 'लालची औरत',
    subtitle: 'चाँदनी · पाठ 3 · कहानी',
    durationMin: 6,
    xpReward: 45,
    illustrationEmoji: '🦢',
    storyIntro: 'किसी गाँव में एक ब्राह्मण रहता था…',
    narrationText: 'पाठ 3: लालची औरत।',
    storyContent: {
      paragraphs: [
        'किसी गाँव में एक ब्राह्मण रहता था। एक बार वह बीमार पड़ गया और उसकी मौत हो गई। उसके मरने के बाद उसकी पत्नी अकेली रह गई। घर चलाने के लिए कमाई का कोई साधन न बचा। ब्राह्मण की पत्नी मज़दूरी करके अपना पेट पालने लगी।',
        'मरने के बाद ब्राह्मण ने एक सुनहरे हंस के रूप में जन्म ले लिया। एक दिन उसके मन में अपनी पत्नी से मिलने का विचार आया। इसलिए वह अपने पुराने गाँव में चला आया। वहाँ आकर उसने देखा कि उसकी पत्नी बहुत निर्धनता में जीवन बिता रही है। हंस को बहुत दुख हुआ। वह अपनी पत्नी के पास आया और बोला- “मैं तुम्हारा पति हूँ। मुझसे तुम्हारी निर्धनता देखी नहीं जाती। मैं हर दिन तुम्हें एक सोने का पंख दूँगा। तुम उसे बेच दिया करो और बदले में मिलने वाले धन से अपनी जरूरतें पूरी कर लिया करो।”',
        'इस बात से उसकी पत्नी बहुत खुश हुई। अब हंस अपनी पत्नी को हर दिन एक सोने का पंख देने लगा। पत्नी जल्द ही धनी हो गई।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch3-p1.jpg',
          imageAlt: 'सुनहरा हंस झोपड़ी की छत पर और फिर औरत को सोने का पंख देते हुए',
          paragraphs: [],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'एक दिन ब्राह्मण की पत्नी ने सोचा कि क्यों न मैं इस हंस के सोने के सब पंख एक साथ निकाल लूँ। इस प्रकार मैं एक ही दिन में गाँव की सबसे अमीर औरत बन सकती हूँ। यही सोचकर उसने हंस को पकड़ा और सारे पंख नोच-नोचकर निकालने लगी।',
          'हंस ने जी-जान लगाकर अपने को किसी तरह छुड़ाया और हमेशा के लिए उड़ गया। लालची औरत अकेली रह गई और उसके पास फिर से आमदनी का कोई साधन न रहा।',
        ],
        inlineNotes: [
          { term: 'बीमार', meaning: '– रोगी (sick)' },
          { term: 'कमाई', meaning: '– आमदनी (income)' },
          { term: 'साधन', meaning: '– संसाधन (resource)' },
          { term: 'दुःख', meaning: '– कष्ट (sorrow)' },
          { term: 'निर्धनता', meaning: '– गरीबी (poverty)' },
          { term: 'खुश', meaning: '– प्रसन्न (happy)' },
          { term: 'धनी', meaning: '– अमीर (rich)' },
          { term: 'औरत', meaning: '– स्त्री (woman)' },
          { term: 'लालची', meaning: '– लोभी (greedy)' },
        ],
        inlineNotesAfterIndex: 1,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch4-diwali',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 4,
    title: 'दीपावली',
    subtitle: 'चाँदनी · पाठ 4 · निबंध',
    durationMin: 5,
    xpReward: 40,
    illustrationEmoji: '🪔',
    storyIntro: 'दीपावली भारत का प्रसिद्ध त्योहार है…',
    narrationText: 'पाठ 4: दीपावली।',
    storyContent: {
      paragraphs: [
        'दीपावली भारत का प्रसिद्ध त्योहार है। यह दशहरे के बीस दिन बाद आता है। इस त्योहार को मनाने के पीछे एक कथा है।',
        'इस दिन भगवान श्रीराम चौदह साल के वनवास के बाद जब अयोध्या वापस लौटे तो लोगों ने खुशियाँ मनाई थीं। नगर में घी के दीए जलाए गए थे। तभी से प्रतिवर्ष यह त्योहार बड़ी धूमधाम से मनाया जाता है।',
        'दीपावली के दिन घरों में लक्ष्मीजी की और गणेशजी की पूजा की जाती है। कुछ दिन पहले से ही घरों और दुकानों की सफाई प्रारंभ हो जाती है। इस दिन बाज़ार में मिठाइयों की दुकानें सजी होती हैं। लोग अपने घरों में दिए जलाकर रोशनी करते हैं। जलते हुए दीपकों से सारा वातावरण जगमगा उठता है।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch4-diwali.jpg',
          imageAlt: 'परिवार के साथ दीए जलाकर और मिठाइयाँ बाँटकर दीपावली मनाते बच्चे',
          paragraphs: [
            'दीपावली के दिन घर-घर में स्वादिष्ट पकवान बनते हैं। इस दिन बच्चे बहुत खुश होते हैं। वे नए-नए कपड़े पहनते हैं। मिठाइयाँ और पकवान खाते हैं। वे पटाखे जलाकर खुशियाँ मनाते हैं।',
            'यह त्योहार आपस में खुशियाँ बाँटने का संदेश देता है।',
          ],
        },
      ],
      inlineNotes: [
        { term: 'त्योहार', meaning: '– पर्व (festival)' },
        { term: 'कथा', meaning: '– कहानी (story)' },
        { term: 'प्रतिवर्ष', meaning: '– हर साल (every year)' },
        { term: 'प्रारंभ', meaning: '– शुरू (begin)' },
        { term: 'सफाई', meaning: '– स्वच्छता (cleanliness)' },
        { term: 'स्वादिष्ट', meaning: '– अच्छे स्वाद वाली (tasty)' },
        { term: 'पकवान', meaning: '– खाने की स्वादिष्ट चीजें (tasty dishes)' },
        { term: 'संदेश', meaning: '– सूचना (information)' },
      ],
      inlineNotesAfterIndex: 2,
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch5-sitare',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 5,
    kind: 'poem',
    title: 'सितारे',
    subtitle: 'चाँदनी · पाठ 5 · कविता',
    durationMin: 4,
    xpReward: 40,
    illustrationEmoji: '⭐',
    storyIntro: 'नील-गगन के चाँद-सितारे, सुंदर-सुंदर, प्यारे-प्यारे…',
    narrationText: 'पाठ 5: सितारे।',
    poemContent: {
      subtitle: 'चाँदनी · पाठ 5',
      stanzas: [
        [
          'नील-गगन के चाँद-सितारे,',
          'सुंदर-सुंदर, प्यारे-प्यारे।',
          'आसमान के फूल हैं ये,',
          'रंग-बिरंगे न्यारे-न्यारे।',
        ],
        [
          'सूरज ढलता झट आ जाते,',
          'अपने पथ पर शोभा पाते।',
          'दूर गगन में रहने वाले,',
          'हिलमिल कर रहना सिखलाते।',
        ],
        [
          'समता का है भाव बढ़ाते,',
          'ऊँचा उड़ना है बतलाते।',
          'जीवन-पथ पर आगे बढ़ना,',
          'सदा यही संदेश सुनाते।',
        ],
      ],
      inlineNotes: [
        { term: 'नील', meaning: '– नीला (blue)' },
        { term: 'गगन', meaning: '– आकाश (sky)' },
        { term: 'चाँद', meaning: '– चंद्रमा (moon)' },
        { term: 'सितारा', meaning: '– तारा (stars)' },
        { term: 'न्यारे', meaning: '– अनोखे (wonderful)' },
        { term: 'सूरज', meaning: '– सूर्य (sun)' },
        { term: 'ढलता', meaning: '– छिपना (to set)' },
        { term: 'पथ', meaning: '– रास्ता (way)' },
        { term: 'शोभा', meaning: '– सुंदरता (beauty)' },
        { term: 'हिलमिल', meaning: '– मेलजोल (harmony)' },
        { term: 'सिखलाना', meaning: '– पढ़ाना (to teach)' },
        { term: 'समता', meaning: '– समानता (equality)' },
      ],
      imageUrl: '/images/hi-ch5-sitare.jpg',
      imageAlt: 'रात के तारों भरे आसमान की ओर मुस्कुराते हुए देखता बच्चा',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch6-chacha-nehru',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 6,
    title: 'चाचा नेहरू',
    subtitle: 'चाँदनी · पाठ 6 · जीवनी',
    durationMin: 6,
    xpReward: 45,
    illustrationEmoji: '🌹',
    storyIntro: 'बच्चों, पंडित जवाहरलाल नेहरू का नाम कौन नहीं जानता…',
    narrationText: 'पाठ 6: चाचा नेहरू।',
    storyContent: {
      imageUrl: '/images/hi-ch6-nehru.jpg',
      imageAlt: 'पंडित जवाहरलाल नेहरू (चाचा नेहरू) लाल गुलाब के साथ',
      paragraphs: [
        'बच्चों, पंडित जवाहरलाल नेहरू का नाम कौन नहीं जानता। सब लोग उन्हें चाचा नेहरू के नाम से जानते हैं। उन्हें बच्चों से बहुत प्यार था। बच्चे प्यार से उन्हें चाचा नेहरू कहकर पुकारते थे।',
        'उनका जन्म 14 नवंबर, 1889 ई० को इलाहाबाद में हुआ। उनके पिता का नाम मोतीलाल नेहरू था। वे प्रसिद्ध वकील थे। जवाहरलाल की माता जी का नाम श्रीमती स्वरूप रानी था।',
        'पंडित जवाहरलाल नेहरू बचपन से ही तेज़ बुद्धि के थे। उन्हें जो शिक्षा दी जाती थी, वे उसे तुरंत समझ जाते थे। उन्हें इंग्लैंड के हैरो स्कूल में भर्ती करवाया गया। वे इंग्लैंड से वकालत की परीक्षा पास करके लौटे।',
        'उन दिनों भारत में अंग्रेज़ों का शासन था। महात्मा गाँधी अंग्रेज़ों का शासन समाप्त करने के लिए आंदोलन चला रहे थे। नेहरू जी पर उनका गहरा प्रभाव पड़ा। गाँधी जी उनको अपना शिष्य मानते थे।',
        'नेहरू जी ने मज़बूत भारत की नींव रखी। वे काम करने की शिक्षा देते थे। उनका कहना था- “आराम हराम है।” 15 अगस्त 1947 को भारत स्वतंत्र हो गया। पंडित जवाहरलाल नेहरू को भारत का प्रथम प्रधानमंत्री बनाया गया।',
        'नेहरू जी को जब भी समय मिलता, वे बच्चों के बीच चले जाते थे। वे बच्चों को गोद में उठाकर खूब प्यार करते थे। बच्चे भी उन्हें बहुत प्यार करते थे। दिन-रात देश की सेवा करना वे अपना परम कर्तव्य मानते थे। नेहरू जी हमारे देश के महापुरुषों में से एक थे। उन्होंने भारत को एक महान देश बनाया। ऐसे थे बच्चों के प्यारे चाचा नेहरू।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch6-children.jpg',
          imageAlt: 'बच्चों के साथ मुस्कुराते हुए चाचा नेहरू',
          paragraphs: [],
        },
      ],
      inlineNotes: [
        { term: 'प्रसिद्ध', meaning: '– विख्यात (famous)' },
        { term: 'वकील', meaning: '– कानून का ज्ञाता (lawyer)' },
        { term: 'बुद्धि', meaning: '– ज्ञान (intelligence)' },
        { term: 'समझ', meaning: '– ज्ञान (knowledge)' },
        { term: 'शासन', meaning: '– राज (rule)' },
        { term: 'प्रभाव', meaning: '– असर (effect)' },
        { term: 'नींव', meaning: '– आधार (base)' },
        { term: 'प्रथम', meaning: '– पहला (first)' },
        { term: 'प्यार', meaning: '– प्रेम (love)' },
        { term: 'कर्तव्य', meaning: '– जिम्मेदारी (duty)' },
        { term: 'सेवा', meaning: '– शुश्रूषा (service)' },
      ],
      inlineNotesAfterIndex: 5,
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch7-deepak-tale-andhera',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 7,
    title: 'दीपक तले अँधेरा',
    subtitle: 'चाँदनी · पाठ 7 · अकबर-बीरबल कहानी',
    durationMin: 6,
    xpReward: 45,
    illustrationEmoji: '🪔',
    storyIntro: 'एक बार की बात है। अकबर और बीरबल दोनों महल के झरोखे में बैठे थे…',
    narrationText: 'पाठ 7: दीपक तले अँधेरा।',
    storyContent: {
      paragraphs: [
        'एक बार की बात है। अकबर और बीरबल दोनों महल के झरोखे में बैठे उगते हुए सूरज को देख रहे थे। सुबह के सूरज की किरणें यमुना नदी के पानी पर पड़कर उसे सुनहरी रंग में रंग रही थीं।',
        'अचानक चीखने-चिल्लाने की तेज़ आवाजें सुनकर दोनों का ध्यान भंग हो गया।',
        'उन्होंने देखा तो पाया कि कुछ लुटेरे राहगीरों को लूटकर भाग रहे हैं। असहाय राहगीर सहायता के लिए चिल्ला रहे थे। बादशाह और बीरबल दोनों हैरान थे कि महल के ठीक सामने लुटेरे दिन-दहाड़े ऐसा करने का साहस कैसे जुटा सके।',
        'बादशाह ने जब तक अपने सैनिकों को आदेश दिया कि चोरों को पकड़ें, तब तक चोर नौ-दो ग्यारह हो चुके थे। सैनिक खाली हाथ वापस लौट आए।',
        'सैनिकों को खाली हाथ लौटा देखकर बादशाह को गुस्सा आ गया। उनके लिए इससे बड़े अपमान की बात और क्या हो सकती थी कि राहगीरों की सारी आमदनी लूटने वाले लुटेरे उनके सैनिकों को चकमा देकर भाग निकले थे। वह भी उनके महल के ठीक सामने से।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch7-p1.jpg',
          imageAlt: 'महल के झरोखे में उगते सूरज के सामने बातचीत करते अकबर और बीरबल',
          paragraphs: [],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'बादशाह अकबर इस घटना से बेहद नाराज़ थे। वे बीरबल से बोले- “यह सब हमारे प्रशासन की नाकामी की वजह से हुआ है। क्या यह शर्म की बात नहीं है? एक आम आदमी राजमहल के सामने बादशाह की मौजूदगी में लुट जाता है और बादशाह कुछ नहीं कर पाता। ऐसा क्यों?”',
          'बीरबल बोला- “हुज़ूर! दीपक अपने चारों ओर प्रकाश फैलाता है, मगर उसके तले यानी नीचे अँधेरा रहता है। आपको निराश होने की ज़रूरत नहीं।”',
          'बीरबल का उत्तर सुनकर बादशाह का मन खिल उठा। उन्होंने लूटे गए राहगीरों के नुकसान की भरपाई कर दी और उनकी सुरक्षा के लिए सैनिकों को भी सावधान रहने का आदेश दिया।',
        ],
        inlineNotes: [
          { term: 'झरोखा', meaning: '– खिड़की (window)' },
          { term: 'अचानक', meaning: '– एकाएक (suddenly)' },
          { term: 'राहगीर', meaning: '– राह पर जाने वाला (traveller)' },
          { term: 'असहाय', meaning: '– बेसहारा (helpless)' },
          { term: 'बादशाह', meaning: '– राजा (king)' },
          { term: 'साहस', meaning: '– हिम्मत (courage)' },
          { term: 'हैरान', meaning: '– आश्चर्यचकित (surprised)' },
          { term: 'आदेश', meaning: '– आज्ञा (order)' },
          { term: 'गुस्सा', meaning: '– क्रोध (anger)' },
          { term: 'नाराज़', meaning: '– नाखुश (unhappy)' },
          { term: 'चकमा देना', meaning: '– धोखा देना (to deceive)' },
          { term: 'शर्म', meaning: '– बेइज्ज़ती (insult)' },
          { term: 'नाकामी', meaning: '– असफलता (unsuccessful)' },
          { term: 'नुकसान', meaning: '– हानि (loss)' },
        ],
        inlineNotesAfterIndex: 2,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch8-chatur-siyar',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 8,
    title: 'चतुर सियार',
    subtitle: 'चाँदनी · पाठ 8 · कहानी और संज्ञा',
    durationMin: 7,
    xpReward: 50,
    illustrationEmoji: '🦊',
    storyIntro: 'एक नदी किनारे हरे-भरे जंगल में एक सियार रहता था…',
    narrationText: 'पाठ 8: चतुर सियार।',
    storyContent: {
      paragraphs: [
        'एक नदी किनारे हरे-भरे जंगल में एक सियार रहता था। सियार अक्सर नदी पर पानी पीने जाता था। नदी में एक मगरमच्छ रहता था।',
        'एक दिन सियार नदी में पानी पीने आया तो मगर ने सियार की टाँग अपने मुँह में पकड़ ली। सियार डर गया। किंतु उसने धीरज नहीं खोया। वह सोचने लगा कि अब क्या किया जाए।',
        'वह हँसने लगा और बोला- “मेरे बड़े भैया! आपने मेरी टाँग की जगह इस पेड़ की लकड़ी पकड़ रखी है। मेरी टाँग तो यह है।” यह कहकर सियार ने अपनी दूसरी टाँग मगर को दिखा दी।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch8-p1.jpg',
          imageAlt: 'नदी किनारे पेड़ के पास चतुर सियार और पानी में मगरमच्छ',
          paragraphs: [
            'सियार की चतुराई काम कर गई। मगर ने सियार की टाँग छोड़ दी और दौड़कर पेड़ की जड़ पकड़ ली।',
            'सियार उछलकर पानी से बाहर आ गया। बोला- “धन्यवाद बड़े भैया! आपकी मूर्खता से मेरे प्राण बच गए।”',
            'यह कहकर चतुर सियार जंगल में चला गया। मगर उसे देखता ही रह गया।',
          ],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'जब कई दिन तक सियार नदी पर पानी पीने नहीं आया तो मगर ने सोचा शायद सियार डर गया है। वह सियार को मारने के उपाय सोचने लगा। एक दिन वह सियार की गुफा में जाकर छिप गया।',
          'शाम को सियार वापस आया तो उसे अपनी गुफा की ओर जाते हुए किसी खतरनाक जानवर के पंजों के निशान दिखाई दिए। वह तुरंत समझ गया कि गुफा में कोई जानवर छिपा है जो उसे मारना चाहता है।',
          'सियार गुफा के पास जाकर ज़ोर से चिल्लाया- “गुफा! गुफा, मैं आ गया हूँ। मुझे बेटा कहकर बुलाओ। प्रतिदिन की तरह आज भी बेटा कहकर बुलाओ तभी मैं आऊँगा।”',
          'सियार की चतुराई काम कर गई।',
          'मगर ने प्यार भरी आवाज़ में कहा- “आजा, बेटा, जल्दी आ जा।”',
          'सियार तुरंत समझ गया कि गुफा के अंदर मगर छिपा बैठा है। वह बोला- “आहा भैया जी! आप छिपे हैं। ठीक है, आज की रात इस गुफा में आप ही आराम कीजिए। मैं कहीं और जाकर सो जाऊँगा।” इतना कहकर सियार जंगल में चला गया। मगर अपना माथा पीटकर रह गया।',
        ],
        inlineNotes: [
          { term: 'जंगल', meaning: '– वन (Forest)' },
          { term: 'सियार', meaning: '– गीदड़ (Jackal)' },
          { term: 'मगरमच्छ', meaning: '– मगर (Crocodile)' },
          { term: 'धीरज', meaning: '– धैर्य (Courage)' },
          { term: 'चतुराई', meaning: '– होशियारी (Cleverness)' },
          { term: 'मूर्खता', meaning: '– बेवकूफी (Foolishness)' },
          { term: 'प्राण', meaning: '– जीवन (Life)' },
          { term: 'खतरनाक', meaning: '– आपत्तिजनक (Dangerous)' },
          { term: 'निशान', meaning: '– चिह्न (Marks)' },
          { term: 'गुफा', meaning: '– माँद (Cave)' },
          { term: 'प्रतिदिन', meaning: '– रोज (Daily)' },
          { term: 'आराम', meaning: '– विश्राम (Rest)' },
          { term: 'माथा पीटना', meaning: '– पछताना (To repent)' },
        ],
        inlineNotesAfterIndex: 5,
      },
      {
        intro: 'व्याकरण · संज्ञा (Noun)',
        paragraphs: [
          'किसी व्यक्ति, वस्तु, स्थान या भाव आदि को सूचित करने वाले शब्द संज्ञा हैं।',
          'संज्ञा के भेद:',
          '1. व्यक्ति वाचक संज्ञा: किसी विशेष व्यक्ति, वस्तु, स्थान आदि को सूचित करते हैं। जैसे– गंगा, यमुना, राजू, आलवा।',
          '2. जातिवाचक संज्ञा: किसी भी वस्तु की संपूर्ण जाति का बोध होता है। जैसे– नदी, शहर, औरत आदि।',
          '3. भाव वाचक संज्ञा: किसी वस्तु के गुण-दोष, अवस्था आदि का बोध होता है। जैसे– दया, मिठास, एकता आदि।',
          'अभ्यास शब्द: सूरज, तारा, चाँद, भक्ति, वन, लड़का, नदी, नर्मदा, जानवर, रवि, खरगोश, मिठास, तोता, बुढ़ापा, कानपुर, कुत्ता, देश, गीता।',
        ],
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch9-mahan-vaigyanik-raman',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 9,
    title: 'महान वैज्ञानिक रमन',
    subtitle: 'चाँदनी · पाठ 9 · जीवनी और विशेष्य-विशेषण',
    durationMin: 7,
    xpReward: 50,
    illustrationEmoji: '🔬',
    storyIntro: 'विश्व का सबसे बड़ा पुरस्कार है- नोबेल पुरस्कार…',
    narrationText: 'पाठ 9: महान वैज्ञानिक रमन।',
    storyContent: {
      imageUrl: '/images/hi-ch9-raman.jpg',
      imageAlt: 'महान भारतीय वैज्ञानिक सर चंद्रशेखर वेंकट रमन',
      paragraphs: [
        'विश्व का सबसे बड़ा पुरस्कार है- नोबेल पुरस्कार। रमन पहले भारतीय वैज्ञानिक थे जिन्हें नोबेल पुरस्कार मिला। यह पुरस्कार इन्हें सन् 1930 ई. में दिया गया था।',
        'रमन का पूरा नाम चंद्रशेखर वेंकट रमन था। इनका जन्म सन् 1888 ई. में तिरूचिरापल्ली में हुआ था। रमन के पिता श्री चंद्रशेखर अय्यर को गणित और विज्ञान से विशेष प्रेम था। उनकी माता पार्वती एक पढ़ी-लिखी महिला थीं।',
        'रमन की शिक्षा विशाखापट्टणम में शुरू हुई। उनके पिता यहाँ गणित और विज्ञान के शिक्षक थे। बालक रमन पर अपने पिता का बहुत अच्छा प्रभाव पड़ा। उनकी रुचि विज्ञान में हो गई।',
        'रमन ने बारह वर्ष की आयु में मैट्रिक की परीक्षा पास की। इन्हीं दिनों उन्हें श्रीमती एनी बेसेंट के भाषण सुनने और रामायण तथा महाभारत पढ़ने का अवसर मिला। इससे उनके जीवन पर भारतीयता की अमिट छाप पड़ी।',
        'पंद्रह वर्ष की अवस्था में रमन मद्रास (चेन्नई) के प्रेसीडेंसी कॉलेज में उच्च शिक्षा के लिए भर्ती हुए। बी.ए. की परीक्षा प्रथम श्रेणी में पास करने वाले वे अकेले व्यक्ति थे। उन्हें विज्ञान में स्वर्ण पदक दिया गया। उन्हें एम.ए. की परीक्षा में भी प्रथम स्थान मिला। इस परीक्षा में उन्होंने जितने अंक प्राप्त किए उतने अंक पहले किसी को नहीं मिले थे।',
        'उन दिनों भारत अंग्रेज़ों के अधीन था। रमन को वैज्ञानिक बनने की उचित सुविधाएँ नहीं मिल सकीं। वे विज्ञान के अध्ययन को छोड़ एक प्रतियोगी परीक्षा में बैठे। इस परीक्षा में भी वे प्रथम आए। उन्हें असिस्टेंट एकाउंटेंट जनरल बना दिया गया।',
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'रमन की रुचि लगातार विज्ञान में बनी रही। इसलिए जब उन्हें कलकत्ता (कोलकाता) विश्वविद्यालय में विज्ञान का प्रोफेसर बनाया गया तो उन्होंने नौकरी छोड़ दी। यहाँ उनकी प्रतिभा को फलने-फूलने का उचित अवसर मिला।',
          'कलकत्ता (कोलकाता) विश्वविद्यालय में आकर रमन अपनी साधना में जुट गए। यहाँ उन्होंने विज्ञान में नई खोज की। उनकी खोज को विश्व के बड़े-बड़े वैज्ञानिकों ने सराहा। इस खोज का नाम ‘रमन प्रभाव’ पड़ा। ‘रमन प्रभाव’ पर ही उन्हें नोबेल पुरस्कार मिला।',
          'रमन अपने जीवन के अंतिम क्षणों तक वैज्ञानिक अनुसंधानों में लगे रहे। सन् 1970 ई. में उनकी मृत्यु हो गई।',
          'उनका जीवन हम सभी को सदैव प्रेरणा देता रहेगा।',
        ],
        inlineNotes: [
          { term: 'विश्व', meaning: '– संसार (world)' },
          { term: 'पुरस्कार', meaning: '– इनाम (prize)' },
          { term: 'शिक्षक', meaning: '– अध्यापक (teacher)' },
          { term: 'रुचि', meaning: '– शौक (taste)' },
          { term: 'परीक्षा', meaning: '– इम्तहान (examination)' },
          { term: 'प्रथम', meaning: '– पहला (first)' },
          { term: 'स्वर्ण', meaning: '– सोना (gold)' },
          { term: 'पदक', meaning: '– मेडल (a medal)' },
          { term: 'उचित', meaning: '– सही (suitable)' },
          { term: 'प्रतिभा', meaning: '– गुण (talent)' },
          { term: 'विश्वविद्यालय', meaning: '– (university)' },
          { term: 'खोज', meaning: '– अनुसंधान (research)' },
          { term: 'मृत्यु', meaning: '– मौत (Death)' },
          { term: 'सदैव', meaning: '– हमेशा (Always)' },
        ],
        inlineNotesAfterIndex: 3,
      },
      {
        intro: 'व्याकरण · विशेष्य-विशेषण',
        paragraphs: [
          'संज्ञा या सर्वनाम की विशेषता बतानेवाले शब्दों को विशेषण कहते हैं। उदा – नीला आकाश।',
          'विशेषण जिन संज्ञा या सर्वनाम शब्दों की विशेषता बताते हैं, उन्हें विशेष्य कहते हैं। यहाँ नीला विशेषण है, आकाश विशेष्य है।',
          'अभ्यास शब्द: नीला आसमान, घना जंगल, बूढ़े आदमी, चमकती आँखें, ठंडा पानी, सुनहरे सितारे।',
        ],
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch10-kisan',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 10,
    kind: 'poem',
    title: 'किसान',
    subtitle: 'चाँदनी · पाठ 10 · कविता',
    durationMin: 4,
    xpReward: 40,
    illustrationEmoji: '🌾',
    storyIntro: 'चाहे सरदी हो या गरमी, किसान सवेरे उठ जाता…',
    narrationText: 'पाठ 10: किसान।',
    poemContent: {
      subtitle: 'चाँदनी · पाठ 10',
      stanzas: [
        [
          'चाहे सरदी हो या गरमी,',
          'किसान सवेरे उठ जाता।',
          'हल-बैलों को लेकर वह,',
          'नित अपने खेतों पर जाता।',
        ],
        [
          'खुद अभाव में वह रहता,',
          'वर्षा, हिम, आतप सहता।',
          'मेहनत से जी नहीं चुराता,',
          'वह दिन-रात लगा रहता।',
        ],
        [
          'सच्चा सेवक है वह तो,',
          'सच्चा मानव है महान।',
          'खेतों से यह सोना लाकर,',
          'करता हम सबका कल्याण।',
        ],
      ],
      inlineNotes: [
        { term: 'सरदी', meaning: '– ठंड (cold)' },
        { term: 'गरमी', meaning: '– धूप (heat)' },
        { term: 'सवेरे', meaning: '– सुबह (morning)' },
        { term: 'नित', meaning: '– रोज़ (everyday)' },
        { term: 'खुद', meaning: '– स्वयं (oneself)' },
        { term: 'अभाव', meaning: '– कमी (poverty)' },
        { term: 'आतप', meaning: '– गरमी (heat)' },
        { term: 'सच्चा', meaning: '– ईमानदार (honest)' },
        { term: 'सेवक', meaning: '– सेवा करने वाला (servant)' },
        { term: 'सोना', meaning: '– स्वर्ण (gold)' },
        { term: 'कल्याण', meaning: '– भला (welfare)' },
      ],
      imageUrl: '/images/hi-ch10-kisan.jpg',
      imageAlt: 'दो बैलों के साथ खेत जोतता हुआ मेहनती किसान',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch11-dayalu-gulam',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 11,
    title: 'दयालु गुलाम',
    subtitle: 'चाँदनी · पाठ 11 · कहानी (एंड्रोक्लेज़ और शेर)',
    durationMin: 8,
    xpReward: 55,
    illustrationEmoji: '🦁',
    storyIntro: 'बहुत समय पहले की बात है। दूर पश्चिम में एक विशाल साम्राज्य था…',
    narrationText: 'पाठ 11: दयालु गुलाम।',
    storyContent: {
      paragraphs: [
        'बहुत समय पहले की बात है। दूर पश्चिम में एक विशाल साम्राज्य था। उसमें एक गुलाम रहता था। उसका नाम एंड्रोक्लेज़ था। उसका स्वामी बहुत अधिक निर्दय तथा कठोर आदमी था। वह प्रायः एंड्रोक्लेज़ पर अत्याचार करता रहता था। एंड्रोक्लेज़ उसके अत्याचार सह-सहकर थक चुका था। अब और अधिक अत्याचार सह पाना उसके वश में न था। इसलिए उसने घर से भाग जाने का फैसला किया। एक रात मौका पाकर वह घर से भाग निकला और जंगल में जाकर छिप गया। वह काफी समय तक भोजन तथा आश्रय की तलाश में जंगल में इधर-उधर भटकता रहा।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch11-p1.jpg',
          imageAlt: 'जंगल में घायल शेर के पंजे से काँटा निकालता दयालु एंड्रोक्लेज़',
          paragraphs: [
            'अचानक उसके सामने एक शेर आ गया। शेर को देखकर एंड्रोक्लेज़ घबरा गया। किंतु शेर न तो उसके निकट ही आया और न ही उससे दूर भागा, बस वह दर्द से दहाड़ रहा था। एंड्रोक्लेज़ को शेर की इस दशा पर आश्चर्य हुआ तथा वह शेर के निकट जा पहुँचा। उसने देखा कि शेर के एक पाँव के पंजे से खून बह रहा है तथा उसमें लंबा काँटा घुसा हुआ है। एंड्रोक्लेज़ को शेर पर दया आ गई। उसने शेर का पाँव पकड़ा और उसके पंजे में घुसे काँटे को खींचकर बाहर निकाल दिया। फिर अपने वस्त्रों से कपड़े का एक टुकड़ा फाड़कर उसे जख्म पर बाँध दिया। शेर को चैन मिला। उसका दहाड़ना बंद हो गया। शेर एंड्रोक्लेज़ के हाथ को चाटने लगा, मानो उसका आभार प्रकट कर रहा हो।',
          ],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'उसके उपरांत शेर एंड्रोक्लेज़ को अपनी गुफा में ले गया। अब एंड्रोक्लेज़ शेर के साथ उसकी गुफा में रहने लगा। शेर उसके खाने के लिए रोज मांस ले आता था। वह शेर की गुफा में खुशी से रह रहा था।',
          'परंतु उसे ढूँढ़ते हुए उसके स्वामी के कुछ आदमी एक दिन वहाँ तक आ पहुँचे। उन्होंने एंड्रोक्लेज़ को पकड़ लिया और उसको राजा के पास ले आए।',
          'राजा ने एंड्रोक्लेज़ को सख्त सज़ा सुनाई। उन्होंने आदेश दिया कि एंड्रोक्लेज़ को भूखे शेर के सामने फेंक दिया जाए। सजा का दिन भी निश्चित कर दिया गया।',
        ],
        panels: [
          {
            imageUrl: '/images/hi-ch11-p2.jpg',
            imageAlt: 'मैदान में एंड्रोक्लेज़ के पैरों के पास शांत बैठा शेर और आश्चर्यचकित राजा',
            paragraphs: [
              'जिस दिन एंड्रोक्लेज़ को सजा दी जानी थी, उस दिन राजा, उसके दरबारी और अन्य लोग एक मैदान में इकट्ठे हुए। उनका उद्देश्य एंड्रोक्लेज़ की मौत का तमाशा देखना था। पिंजरे में एक भूखे शेर को लाया गया और पिंजरे का दरवाजा खोलकर एंड्रोक्लेज़ को उसके सामने फेंक दिया गया। शेर दहाड़ता हुआ पिंजरे से बाहर आया। पर यह क्या? शेर ने तो दहाड़ना ही बंद कर दिया। वह एंड्रोक्लेज़ पर आक्रमण करने के बजाय उसके पैरों को चाटने लगा। यह देखकर राजा सहित सभी लोग आश्चर्य में पड़ गए।',
              'यह वही शेर था जिसका जीवन एंड्रोक्लेज़ ने बचाया था। राजा ने एंड्रोक्लेज़ से पूछा कि- “शेर ने तुम्हें मारा क्यों नहीं?” तब उसने सारी घटना राजा को बता दी। राजा उसकी दयालुता पर बहुत प्रसन्न हुआ। उसने तुरंत एंड्रोक्लेज़ की सज़ा माफ़ कर दी।',
            ],
          },
        ],
        inlineNotes: [
          { term: 'विशाल', meaning: '– बड़ा (big)' },
          { term: 'साम्राज्य', meaning: '– राज्य (state)' },
          { term: 'गुलाम', meaning: '– दास (slave)' },
          { term: 'स्वामी', meaning: '– मालिक (master)' },
          { term: 'निर्दय', meaning: '– दयाहीन (cruel)' },
          { term: 'अत्याचार', meaning: '– जुल्म (tyranny)' },
          { term: 'फैसला', meaning: '– निर्णय (decision)' },
          { term: 'आश्रय', meaning: '– सहारा (shelter)' },
          { term: 'तलाश', meaning: '– खोज (to search)' },
          { term: 'दर्द', meaning: '– पीड़ा (pain)' },
          { term: 'दशा', meaning: '– स्थिति (condition)' },
          { term: 'पाँव', meaning: '– पैर (foot)' },
          { term: 'पंजा', meaning: '– पैर का नाखून (paw)' },
          { term: 'जख्म', meaning: '– घाव (wound)' },
          { term: 'उपरांत', meaning: '– बाद में (after)' },
          { term: 'सख्त', meaning: '– कठोर (hard)' },
          { term: 'मौत', meaning: '– मृत्यु (death)' },
          { term: 'आक्रमण', meaning: '– हमला (attack)' },
          { term: 'चाटना', meaning: '– जीभ से चाटना (to lick)' },
          { term: 'दयालुता', meaning: '– दया का भाव (kindness)' },
          { term: 'सज़ा', meaning: '– दंड (punishment)' },
        ],
        inlineNotesAfterIndex: 2,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch12-swasth-sharir',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 12,
    title: 'स्वस्थ शरीर',
    subtitle: 'चाँदनी · पाठ 12 · निबंध',
    durationMin: 5,
    xpReward: 45,
    illustrationEmoji: '💪',
    storyIntro: 'बच्चों! हमारा शरीर एक मशीन की तरह है…',
    narrationText: 'पाठ 12: स्वस्थ शरीर।',
    storyContent: {
      paragraphs: [
        'बच्चों! हमारा शरीर एक मशीन की तरह है। जिस प्रकार एक मशीन के अनेक पुर्जे होते हैं, उसी प्रकार हमारे शरीर के भी बहुत से अंग हैं। जिस प्रकार मशीन का हर पुर्जा अलग-अलग काम करता है, उसी प्रकार शरीर के हर अंग का अपना अलग काम होता है।',
        'हम अपने पैरों से चलते हैं। यदि हमारे पैर न हों तो हम चल नहीं सकते, खड़े नहीं हो सकते और खेल भी नहीं सकते।',
        'हम अपने हाथों से चीज़ों को पकड़ते हैं और उठाते हैं। हाथ न हों तो हम कोई काम नहीं कर सकते।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch12-p1.jpg',
          imageAlt: 'बच्चा और आँख, कान व नाक के काम दिखाते चित्र',
          paragraphs: [
            'हम अपनी आँखों से देखते हैं। यदि आँखें न हों तो कोई चीज़ नहीं देख सकते। हम अपने कानों से सुनते हैं। कान न हों तो मधुर गाने नहीं सुन सकते। हम नाक से सूँघते हैं। यदि नाक न हो तो हम भोजन और फूलों की महक नहीं पहचान सकते।',
            'जीभ से चीज़ों का स्वाद लेते हैं तथा त्वचा से ठंडी या गरम चीज़ का अनुभव करते हैं। ये सभी हमारे महत्वपूर्ण अंग हैं। कुछ अन्य महत्वपूर्ण अंग हैं- मस्तिष्क, हृदय, फेफड़े, यकृत आदि।',
          ],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'इन सब अंगों को स्वस्थ बनाए रखने के लिए हमें निम्नलिखित बातों पर ध्यान देना चाहिए-',
        ],
        panels: [
          {
            imageUrl: '/images/hi-ch12-p2.jpg',
            imageAlt: 'स्वच्छ भोजन करते और व्यायाम करते हुए स्वस्थ बच्चे',
            paragraphs: [
              '❖ सदा स्वच्छ रहना चाहिए।',
              '❖ स्वच्छ तथा संतुलित भोजन खाना चाहिए।',
              '❖ स्वच्छ पानी पीना चाहिए।',
              '❖ प्रतिदिन भ्रमण या व्यायाम करना चाहिए।',
              '“स्वास्थ्य ही धन है।”',
            ],
          },
        ],
        inlineNotes: [
          { term: 'शरीर', meaning: '– तन (body)' },
          { term: 'अंग', meaning: '– शरीर के भाग (organs)' },
          { term: 'मधुर', meaning: '– मीठा (sweet)' },
          { term: 'महक', meaning: '– खुशबू (good smell)' },
          { term: 'त्वचा', meaning: '– खाल (skin)' },
          { term: 'अनुभव', meaning: '– महसूस (to feel)' },
          { term: 'मस्तिष्क', meaning: '– दिमाग (brain)' },
          { term: 'हृदय', meaning: '– दिल (heart)' },
          { term: 'यकृत', meaning: '– जिगर (liver)' },
          { term: 'स्वस्थ', meaning: '– सेहतमंद (healthy)' },
          { term: 'सदा', meaning: '– हमेशा (always)' },
          { term: 'स्वच्छ', meaning: '– साफ़ (clean)' },
        ],
        inlineNotesAfterIndex: 0,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch13-krishnadevaraya',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 13,
    title: 'राजा कृष्णदेव राय',
    subtitle: 'चाँदनी · पाठ 13 · जीवनी और इमारतें',
    durationMin: 6,
    xpReward: 45,
    illustrationEmoji: '👑',
    storyIntro: 'विजय नगर के राजाओं में श्री कृष्णदेव राय का नाम प्रसिद्ध था…',
    narrationText: 'पाठ 13: राजा कृष्णदेव राय।',
    storyContent: {
      paragraphs: [
        'विजय नगर के राजाओं में श्री कृष्णदेव राय का नाम प्रसिद्ध था। उनका जन्म सन् 1465 में हुआ था। विजय नगर कर्नाटक राज्य में तुंगभद्रा नदी के किनारे बसा हुआ है। कृष्णदेव राय का सौतेला भाई नरसिंह देव राय था। वह कृष्णदेव राय को मार कर अपने बेटे को गद्दी पर बिठाना चाहता था। मंत्री तिम्मरुसु ने कृष्णदेव राय को गुप्त स्थान पर छिपा कर उसकी रक्षा की।',
        'कृष्णदेव राय बचपन से ही वीर और चतुर था। सन् 1509 में नरसिंह देव राय की मृत्यु के बाद कृष्णदेव राय गद्दी पर बैठा। तिम्मरुसु की सहायता से उसने राज्य का विस्तार किया।',
        'कृष्णदेव राय अनेक भाषाओं का विद्वान था। तेलुगु तथा संस्कृत का वह अच्छा कवि था। उसने तेलुगु में ‘आमुक्तमाल्यदा’ नामक काव्य की रचना की। उसने अनेक मंदिर बनवाए। वह विद्वानों का आदर करता था। सन् 1530 में उनका देहांत हो गया।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch13-p1.jpg',
          imageAlt: 'राजसिंहासन पर बैठे राजा कृष्णदेव राय, सैनिक और दरबारी',
          paragraphs: [],
        },
      ],
      inlineNotes: [
        { term: 'राजा', meaning: '– नरेश (king)' },
        { term: 'प्रसिद्ध', meaning: '– विख्यात (famous)' },
        { term: 'जन्म', meaning: '– पैदा होना (to birth)' },
        { term: 'किनारा', meaning: '– तट (shore)' },
        { term: 'बेटा', meaning: '– पुत्र (son)' },
        { term: 'गद्दी', meaning: '– सिंहासन (throne)' },
        { term: 'गुप्त', meaning: '– रहस्यमय (secret)' },
        { term: 'रक्षा', meaning: '– बचाव (protection)' },
        { term: 'बचपन', meaning: '– बालकपन (childhood)' },
        { term: 'चतुर', meaning: '– चालाक (clever)' },
        { term: 'मृत्यु', meaning: '– मौत (death)' },
        { term: 'सहायता', meaning: '– मदद (help)' },
        { term: 'विद्वान', meaning: '– ज्ञानी (scholar)' },
        { term: 'आदर', meaning: '– सम्मान (respect)' },
        { term: 'देहांत', meaning: '– मृत्यु (death)' },
      ],
      inlineNotesAfterIndex: 2,
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch14-buri-sangati',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 14,
    title: 'बुरी संगति',
    subtitle: 'चाँदनी · पाठ 14 · कहानी',
    durationMin: 6,
    xpReward: 45,
    illustrationEmoji: '🥭',
    storyIntro: 'किसी गाँव में एक व्यापारी रहता था…',
    narrationText: 'पाठ 14: बुरी संगति।',
    storyContent: {
      paragraphs: [
        'किसी गाँव में एक व्यापारी रहता था। उसका एक ही पुत्र था। वह पढ़ने-लिखने में बहुत तेज़ था। वह माता-पिता और अपने शिक्षकों का आदर करता था। उसके माता-पिता और शिक्षक उससे प्रसन्न रहते थे।',
        'कुछ दिनों के बाद लड़का बुरी संगति में पड़ गया। वह घर से विद्यालय पढ़ने के लिए जाता लेकिन रास्ते में रुक जाता। वह अपने दोस्तों के साथ शरारतें करता और घूमता-फिरता रहता। कभी-कभी वह जुआ भी खेलता। वार्षिक परीक्षा हुई तो वह फेल हो गया।',
        'लड़के के माता-पिता बहुत दुःखी हुए। उन्होंने पुत्र से फेल होने का कारण पूछा। पुत्र ने झूठ बोलकर उनकी बात को टाल दिया।',
        'एक दिन उसके पिता जब बाज़ार से लौट रहे थे तो उन्होंने उसे कुछ बुरे लड़कों के साथ जुआ खेलते देख लिया। थोड़ी देर बाद जब लड़का घर आया तो पिता ने उसे समझाया। लड़के ने कहा अब वह बुरे लड़कों के साथ नहीं रहेगा। दो-तीन दिन लड़का ठीक समय पर विद्यालय गया। किंतु बाद में वह फिर उन्हीं बुरे लड़कों के साथ खेलने लगा।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch14-p1.jpg',
          imageAlt: 'विद्यालय जाते लड़के को रोककर बात करते दो शरारती लड़के',
          paragraphs: [],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'यह देखकर पिता को बड़ा दुःख हुआ। उन्हें एक विचार सूझा। वे बाज़ार से कुछ आम खरीदकर लाए। सारे आम अच्छे थे। केवल एक आम सड़ा हुआ था।',
          'पिता ने लड़के को बुलाकर कहा- “बेटा, देखो ये सब आम बहुत अच्छे हैं। अब इस सड़े हुए आम को अच्छे आमों में मिला कर रख दो।”',
          'दूसरे दिन पिता ने कहा- “बेटा! जाओ सब आमों को उठाकर ले आओ।” लड़का सारे आम उठाकर ले आया।',
          'पिता ने एक आम उठाया। वह आम सड़ा हुआ था। उन्होंने दूसरा आम उठाया। वह भी सड़ा हुआ था। उन्होंने बारी-बारी से सारे आम उठाए। सारे आम सड़े हुए थे।',
        ],
        panels: [
          {
            imageUrl: '/images/hi-ch14-p2.jpg',
            imageAlt: 'पिता टोकरी से सड़ा हुआ आम निकालकर अपने बेटे को समझाते हुए',
            paragraphs: [
              'अंत में पिता ने कहा- “देखा बेटा, एक सड़े आम ने किस प्रकार अपनी गंध से सारे आमों को सड़ा दिया। यही हाल बुरे लड़कों की संगति करने से होता है। यदि तुम्हारे मित्रों में एक भी बुरा लड़का है तो वह सारे लड़कों को खराब कर देगा। अतः बुरे लड़कों की संगति से दूर रहना ही भला है।”',
              'पिता की बात का लड़के पर अच्छा असर हुआ। उस दिन से उसने बुरे लड़कों की संगति छोड़ दी। अब वह समय पर विद्यालय जाता और समय पर घर आता। माता-पिता और शिक्षक उससे फिर प्रसन्न रहने लगे।',
            ],
          },
        ],
        inlineNotes: [
          { term: 'आदर', meaning: '– इज्ज़त (respect)' },
          { term: 'संगति', meaning: '– दोस्ती (company)' },
          { term: 'दोस्त', meaning: '– मित्र (friend)' },
          { term: 'वार्षिक', meaning: '– सालाना (annual)' },
          { term: 'झूठ', meaning: '– असत्य (a lie)' },
          { term: 'बुरा', meaning: '– जिसमें बुराई हो (bad)' },
          { term: 'सड़ा', meaning: '– गला हुआ (rotten)' },
          { term: 'गंध', meaning: '– महक (smell)' },
          { term: 'भला', meaning: '– कल्याण (goodness)' },
          { term: 'असर', meaning: '– प्रभाव (influence)' },
          { term: 'छोड़ना', meaning: '– त्याग देना (to give up)' },
          { term: 'प्रसन्न', meaning: '– खुश (happy)' },
        ],
        inlineNotesAfterIndex: 3,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch15-tiranga-hamara',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 15,
    kind: 'poem',
    title: 'तिरंगा हमारा',
    subtitle: 'चाँदनी · पाठ 15 · कविता',
    durationMin: 4,
    xpReward: 40,
    illustrationEmoji: '🇮🇳',
    storyIntro: 'जितना प्यारा हमें हिमालय, जितनी प्यारी यमुना-गंगा…',
    narrationText: 'पाठ 15: तिरंगा हमारा।',
    poemContent: {
      subtitle: 'चाँदनी · पाठ 15',
      author: 'शेरजंग गर्ग',
      stanzas: [
        [
          'जितना प्यारा हमें हिमालय',
          'जितनी प्यारी यमुना-गंगा,',
          'उतना ही प्यारा हमको है',
          'फर-फर उड़ता हुआ तिरंगा।',
        ],
        [
          'रंग सदा केसरिया हमको',
          'नए-नए बलिदान सिखाता',
          'और हरा हरियाली लाकर',
          'भारत को संपन्न बनाता।',
        ],
        [
          'श्वेत रंग में शांति भरी है',
          'रहे विश्व जिससे खुशहाल,',
          'फिर अशोक का चक्र',
          'अहिंसा का ऊँचा रखता है भाल।',
        ],
      ],
      inlineNotes: [
        { term: 'प्यारा', meaning: '– प्रिय (dear)' },
        { term: 'तिरंगा', meaning: '– हमारा राष्ट्रीय ध्वज (national Flag)' },
        { term: 'सदा', meaning: '– हमेशा (always)' },
        { term: 'केसरिया', meaning: '– जोगिया (tan)' },
        { term: 'बलिदान', meaning: '– न्योछावर (sacrifice)' },
        { term: 'संपन्न', meaning: '– समृद्ध (rich)' },
        { term: 'श्वेत', meaning: '– सफेद (white)' },
        { term: 'शांति', meaning: '– चैन (peace)' },
        { term: 'चक्र', meaning: '– पहिया (wheel)' },
        { term: 'अहिंसा', meaning: '– हिंसा न करना (non-violence)' },
        { term: 'ऊँचा', meaning: '– उच्च (high)' },
        { term: 'भाल', meaning: '– माथा (forehead)' },
      ],
      imageUrl: '/images/hi-ch15-tiranga.jpg',
      imageAlt: 'लहराते भारतीय राष्ट्रीय ध्वज तिरंगे के पास खुश बच्चे',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'hi-c4-ch16-pongal',
    subjectId: 'hindi',
    classLevel: 4,
    chapterNumber: 16,
    title: 'पोंगल',
    subtitle: 'चाँदनी · पाठ 16 · निबंध',
    durationMin: 5,
    xpReward: 40,
    illustrationEmoji: '🍲',
    storyIntro: 'पोंगल का त्योहार तमिलनाडु का प्रसिद्ध त्योहार है…',
    narrationText: 'पाठ 16: पोंगल।',
    storyContent: {
      paragraphs: [
        'पोंगल का त्योहार तमिलनाडु का प्रसिद्ध त्योहार है। पोंगल किसानों का त्योहार है। यह त्योहार चार दिनों तक मनाया जाता है। ये चार दिन चार देवताओं की पूजा के लिए होते हैं। ये सभी देवता खेतीबाड़ी से संबंधित हैं। यह जनवरी महीने में आता है। वास्तव में यह एक फसल उत्सव होता है। यह चावल की नई फसल आने की खुशी में मनाया जाता है। इस त्योहार का पहला दिन ‘भोगी पोंगल’ कहलाता है। इसका दूसरा दिन ‘सूर्य पोंगल’ कहलाता है। तीसरा दिन माट्टू पोंगल तथा चौथा दिन ‘काणम पोंगल’ होता है।',
      ],
      panels: [
        {
          imageUrl: '/images/hi-ch16-p1.jpg',
          imageAlt: 'पोंगल के त्योहार पर मिट्टी के बरतनों में एक साथ पोंगल बनाती महिलाएँ',
          paragraphs: [
            'भोगी पोंगल पर भगवान इंद्र की पूजा की जाती है। दूसरे दिन सूर्य देवता के लिए पोंगल बनता है। पोंगल को मिट्टी के बरतन में चावल और पानी डालकर बनाया जाता है। इस दिन लोग पारंपरिक परिधान पहनते हैं। तीसरा दिन माट्टू पोंगल कहलाता है।',
            'इस दिन गाय की पूजा-अर्चना की जाती है। इस दिन गाय को सजाया जाता है तथा गाय के गले में घंटियाँ बाँधी जाती हैं। उनको फूल-मालाएँ पहनाई जाती हैं। इस दिन घरों में स्वादिष्ट मिठाइयाँ बनाई जाती हैं।',
          ],
        },
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'इसका चौथा दिन काणम पोंगल होता है। इस दिन परिवार के सब लोग साथ बैठकर खाना खाते हैं। छोटे अपने बड़ों से आशीर्वाद लेते हैं। बड़े छोटों को प्यार एवं उपहार देते हैं।',
        ],
        panels: [
          {
            imageUrl: '/images/hi-ch16-p2.jpg',
            imageAlt: 'रंगीन कोलम (रंगोली) के चारों ओर बैठी पारंपरिक परिधान पहने महिलाएँ',
            paragraphs: [],
          },
        ],
        inlineNotes: [
          { term: 'त्योहार', meaning: '– पर्व (festival)' },
          { term: 'प्रसिद्ध', meaning: '– विख्यात (famous)' },
          { term: 'महीना', meaning: '– मास (month)' },
          { term: 'खुशी', meaning: '– प्रसन्नता (happiness)' },
          { term: 'सूर्य', meaning: '– सूरज (sun)' },
          { term: 'परिधान', meaning: '– वस्त्र (dress)' },
          { term: 'गाय', meaning: '– गौ (cow)' },
          { term: 'स्वादिष्ट', meaning: '– अच्छे स्वाद वाली (tasty)' },
          { term: 'आशीर्वाद', meaning: '– मंगल वचन (blessing)' },
          { term: 'उपहार', meaning: '– भेंट (gift)' },
        ],
        inlineNotesAfterIndex: 0,
      },
    ],
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'ml-c4-ch1-poonthottam',
    subjectId: 'malayalam',
    classLevel: 1,
    chapterNumber: 1,
    kind: 'poem',
    title: 'അറിവിന്റെ പൂന്തോട്ടം',
    subtitle: 'മലയാളം · പാഠം 1',
    durationMin: 4,
    xpReward: 30,
    illustrationEmoji: '🌺',
    storyIntro: 'അരുമകൾ ഞങ്ങടെ പൂന്തോട്ടം, അറിവു തരുന്നൊരു പൂന്തോട്ടം…',
    narrationText: 'പാഠം 1: അറിവിന്റെ പൂന്തോട്ടം.',
    poemContent: {
      subtitle: 'പാഠം 1',
      stanzas: [
        [
          'അരുമകൾ ഞങ്ങടെ പൂന്തോട്ടം',
          'അറിവു തരുന്നൊരു പൂന്തോട്ടം',
          'അതിമോഹനമാം പൂന്തോട്ടം',
          'വിദ്യാലയമാം പൂന്തോട്ടം!',
        ],
        [
          'വിനയം വിളയും പൂന്തോട്ടം',
          'വിജയം വിതറും പൂന്തോട്ടം',
          'സ്നേഹം പകരും പൂന്തോട്ടം',
          'വിദ്യാലയമാം പൂന്തോട്ടം!',
        ],
      ],
      imageUrl: '/images/ml-ch1-poonthottam.jpg',
      imageAlt: 'ബാഗുകളുമായി സന്തോഷത്തോടെ വിദ്യാലയത്തിലേക്ക് നടക്കുന്ന കുട്ടികൾ',
    },
    keyPoints: [],
    examples: [],
    funFact: '',
  },
  {
    id: 'ml-c4-ch1-omanathinkal',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 1,
    kind: 'poem',
    title: 'ഓമനത്തിങ്കൾക്കിടാവോ?',
    subtitle: 'മലയാളം · പാഠം 1 · താരാട്ടുപാട്ട്',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🌙',
    storyIntro: 'ഇരയിമ്മൻ തമ്പി രചിച്ച പ്രശസ്തമായ മലയാള താരാട്ടുപാട്ട്.',
    narrationText: 'പാഠം 1: ഓമനത്തിങ്കൾക്കിടാവോ?',
    poemContent: {
      subtitle: 'പാഠം 1',
      author: 'ഇരയിമ്മൻ തമ്പി',
      stanzas: [
        ['ഓമനത്തിങ്കൾക്കിടാവോ- നല്ല', 'കോമളത്താമരപ്പൂവോ?'],
        ['പൂവിൽനിറഞ്ഞ മധുവോ- പരി-', 'പൂർണ്ണേന്ദു തന്റെ നിലാവോ?'],
        ['പുത്തൻപവിഴക്കൊടിയോ- ചെറു-', 'തത്തകൾ കൊഞ്ചും മൊഴിയോ?'],
        ['ചാഞ്ചാടിയാടും മയിലോ- മൃദു-', 'പഞ്ചമംപാടും കുയിലോ?'],
        ['തുള്ളുമിളമാൻകിടാവോ- ശോഭ-', 'കൊള്ളുന്നൊരന്നക്കൊടിയോ?'],
        ['ഈശ്വരൻ തന്ന നിധിയോ- പര-', 'മേശ്വരിയേന്തും കിളിയോ?'],
        ['പാരിജാതത്തിൻ തളിരോ- എന്റെ', 'ഭാഗ്യദ്രുമത്തിൻ ഫലമോ?'],
        ['വാത്സല്യരത്നത്തെവയ്പാൻ- മമ', 'വാച്ചൊരു കാഞ്ചനച്ചെപ്പോ?'],
        ['ദൃഷ്ടിക്കു വച്ചൊരമൃതോ- കൂരി-', 'രുട്ടത്തു വച്ച വിളക്കോ?'],
        ['കീർത്തി ലതയ്ക്കുള്ള വിത്തോ- എന്നും', 'കേടുവരാതുള്ള മുത്തോ?'],
      ],
      imageUrl: '/images/ml-ch1-omanathinkal.jpg',
      imageAlt: 'തൊട്ടിലിൽ കിടക്കുന്ന കുഞ്ഞിനെ താരാട്ടി ഉറക്കുന്ന അമ്മ',
      secondaryImageUrl: '/images/ml-ch1-irayimman-thampi.jpg',
      secondaryImageAlt: 'കവി ഇരയിമ്മൻ തമ്പി',
      inlineNotes: [
        { term: 'തിങ്കൾ', meaning: 'ചന്ദ്രൻ' },
        { term: 'കോമളം', meaning: 'മനോഹരം' },
        { term: 'പൂർണ്ണേന്ദു', meaning: 'പൂർണ്ണചന്ദ്രൻ' },
        { term: 'അന്നക്കൊടി', meaning: 'അരയന്നപ്പിട' },
        { term: 'ചാഞ്ചാടുക', meaning: 'അങ്ങോട്ടുമിങ്ങോട്ടും ആടുക' },
        { term: 'പഞ്ചമം', meaning: 'ഏഴുസ്വരങ്ങളിൽ അഞ്ചാമത്തേത്' },
      ],
    },
    wordMeanings: [
      { term: 'തിങ്കൾക്കിടാവ്', meaning: 'ചന്ദ്രക്കല' },
      { term: 'മധു', meaning: 'തേൻ' },
      { term: 'ഇന്ദു', meaning: 'ചന്ദ്രൻ' },
      { term: 'പാരിജാതം', meaning: 'ഒരു ദേവവൃക്ഷം' },
      { term: 'ദ്രുമം', meaning: 'വൃക്ഷം' },
      { term: 'ദൃഷ്ടി', meaning: 'നോട്ടം, കാഴ്ച' },
      { term: 'തിങ്കൾ', meaning: 'ചന്ദ്രൻ' },
      { term: 'കോമളം', meaning: 'മനോഹരം' },
      { term: 'പൂർണ്ണേന്ദു', meaning: 'പൂർണ്ണചന്ദ്രൻ' },
      { term: 'അന്നക്കൊടി', meaning: 'അരയന്നപ്പിട' },
      { term: 'ചാഞ്ചാടുക', meaning: 'അങ്ങോട്ടുമിങ്ങോട്ടും ആടുക' },
      { term: 'പഞ്ചമം', meaning: 'ഏഴുസ്വരങ്ങളിൽ അഞ്ചാമത്തേത്' },
    ],
    keyPoints: [
      'നാനാർത്ഥം — തിങ്കൾ : ചന്ദ്രൻ, ആഴ്ചയിലെ രണ്ടാമത്തെ ദിവസം',
      'പര്യായപദങ്ങൾ — താമര : അംബുജം, നളിനം, ജലജം',
      'പര്യായപദങ്ങൾ — തേൻ : മധു, മരന്ദം, മകരന്ദം',
      'പര്യായപദങ്ങൾ — ചന്ദ്രൻ : തിങ്കൾ, ഇന്ദു, ശശാങ്കൻ',
      'പര്യായപദങ്ങൾ — വൃക്ഷം : ദ്രുമം, തരു, മരം',
      'ചേരുമ്പടി: പഞ്ചമം പാടുന്നത് ↔ കുയിൽ · ചാഞ്ചാടിയാടുന്നത് ↔ മയിൽ · പൂവിൽ നിറയുന്നത് ↔ മധു · കൂരിരുട്ടത്തു വച്ചത് ↔ വിളക്ക് · കേടുവരാതുള്ളത് ↔ മുത്ത്',
    ],
    examples: [
      {
        title: 'ചേർത്തെഴുതാം',
        detail:
          'ഓമന + തിങ്കൾ — ഓമനത്തിങ്കൾ · ചാഞ്ചാടി + ആടും — ചാഞ്ചാടിയാടും · തുള്ളും + ഇളമാൻ — തുള്ളുമിളമാൻ',
        visualEmoji: '🧩',
      },
      {
        title: 'പാടാം രസിക്കാം (അയേദേവ്)',
        detail:
          'പാട്ടുപാടിയുറക്കാം ഞാൻ · താമരപ്പൂമ്പൈതലേ · കേട്ടുകേട്ടു നീയുറങ്ങെൻ · കരളിന്റെ കാതലേ',
        visualEmoji: '🎵',
      },
      {
        title: 'കവിയെക്കുറിച്ച് — ഇരയിമ്മൻ തമ്പി (1782–1856)',
        detail:
          'സ്വാതിതിരുനാൾ മഹാരാജാവിന്റെ ഗുരുവും തിരുവിതാംകൂറിലെ രാജസദസ്സിലെ അംഗവുമായിരുന്നു. ആട്ടക്കഥാകൃത്ത്, കീർത്തനരചയിതാവ്, സംഗീതജ്ഞൻ എന്നീ നിലകളിലും വിഖ്യാതനായിരുന്നു. സ്വാതിതിരുനാൾ കുഞ്ഞായിരിക്കുമ്പോൾ അമ്മ മഹാറാണി ആവശ്യപ്പെട്ടതനുസരിച്ചാണ് “ഓമനത്തിങ്കൾക്കിടാവോ?” രചിച്ചത്.',
        visualEmoji: '✍️',
      },
    ],
    funFact:
      'ഇരയിമ്മൻ തമ്പി രചിച്ച “ഓമനത്തിങ്കൾക്കിടാവോ?” മലയാളത്തിലെ ഏറ്റവും പ്രശസ്തമായ താരാട്ടുപാട്ടുകളിൽ ഒന്നാണ്.',
  },
  {
    id: 'ml-c4-ch2-jhansi-rani',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 2,
    kind: 'chapter',
    title: 'ധീരയായ ഝാൻസി റാണി',
    subtitle: 'മലയാളം · പാഠം 2',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '⚔️',
    storyIntro:
      'തന്റെ നാടിനും നാട്ടാർക്കുംവേണ്ടി ബ്രിട്ടീഷുകാരോട് മരണംവരെ ധീരമായി പോരാടിയ മണികർണ്ണിക എന്ന ഝാൻസിറാണി ലക്ഷ്മീബായിയുടെ വീരകഥ.',
    narrationText: 'പാഠം 2: ധീരയായ ഝാൻസി റാണി.',
    storyContent: {
      imageUrl: '/images/ml-ch2-jhansi-rani.jpg',
      imageAlt: 'കുതിരപ്പുറത്ത് വാളേന്തി പോരാടുന്ന ഝാൻസി റാണി ലക്ഷ്മീബായി',
      paragraphs: [
        'പണ്ട് വിദേശത്തു നിന്ന് പലരും കച്ചവടത്തിനായി നമ്മുടെ നാട്ടിൽ വന്നു. അക്കൂട്ടത്തിൽ ബ്രിട്ടീഷുകാരും ഉണ്ടായിരുന്നു.',
        'ബ്രിട്ടീഷുകാർ പിന്നീട് ഇവിടെ താമസം തുടങ്ങി. അവർ നാടിന്റെ പല ഭാഗത്തും വലിയ കോട്ടകളും മറ്റും നിർമ്മിച്ചു. താമസിയാതെ അവർ കുറേ പട്ടാളക്കാരേയും ഇവിടേയ്ക്ക് കൊണ്ടുവന്നു. തോക്കുകളും പീരങ്കികളുമൊക്കെയായിട്ടാണ് അവർ വന്നത്.',
        'അന്ന് നമ്മുടെ ഭാരതം അനേകം നാട്ടുരാജ്യങ്ങളായിട്ടാണ് കിടന്നിരുന്നത്. ഓരോ നാട്ടുരാജ്യവും ഓരോ രാജാക്കന്മാരുടെ കീഴിലായിരുന്നു. അവരാകട്ടെ തമ്മിൽ തമ്മിൽ ശത്രുതയിലും ആയിരുന്നു.',
        'ഈ തക്കം നോക്കി ബ്രിട്ടീഷുകാർ രാജാക്കന്മാരെ തോൽപ്പിച്ച് ഓരോ രാജ്യവും കീഴടക്കാൻ തുടങ്ങി. വിദേശികളുടെ ശല്യം സഹിക്കാനാവാതെ നാട്ടുരാജാക്കന്മാരും ജനങ്ങളും കഷ്ടതയിലായി.',
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'അക്കാലത്ത് മഹാരാഷ്ട്ര എന്ന രാജ്യം ഭരിച്ചിരുന്നത് ബാജിറാവു എന്ന രാജാവായിരുന്നു. ബ്രിട്ടീഷുകാരുടെ ഉപദ്രവം സഹിക്കാനാവാതെ ബാജിറാവുവും അദ്ദേഹത്തിന്റെ സഹായിയായ താംബേയും നാട് വിട്ടുപോയി. താംബേയ്ക്ക് മിടുമിടുക്കിയായ ഒരു മകളുണ്ടായിരുന്നു. ‘മണികർണ്ണിക’ എന്നായിരുന്നു ആ കുമാരിയുടെ പേര്.',
          'ബ്രിട്ടീഷുകാരുടെ അതിക്രമങ്ങൾ കണ്ടും കേട്ടുമാണ് മണികർണ്ണിക വളർന്നത്. അവൾ വലിയ ധൈര്യശാലിയായിരുന്നു. പഠനത്തിലും വാൾപ്പയറ്റിലും കുതിരസവാരിയിലുമൊക്കെ അവൾ മുന്നിൽ തന്നെയായിരുന്നു. കൂട്ടുകാരികളേയും അവൾ ആയുധങ്ങൾ പരിശീലിപ്പിച്ചു.',
          'വിവാഹപ്രായമായപ്പോൾ മണികർണ്ണികയെ ഝാൻസിയിലെ രാജാവായ ഗംഗാധർറാവു വിവാഹം കഴിച്ചു. അതോടെ പേര് ലക്ഷ്മീബായി എന്നായി. അധികം വൈകാതെ ഗംഗാധർറാവു മരിച്ചു. അതോടെ ലക്ഷ്മീബായി ഝാൻസിയിലെ റാണിയായി സ്ഥാനമേറ്റു.',
          'ലക്ഷ്മീബായിയെ എളുപ്പത്തിൽ തോൽപ്പിക്കാമെന്ന് ബ്രിട്ടീഷുകാർ കണക്കുകൂട്ടി. വലിയ സൈന്യവുമായി വന്ന് അവർ ഝാൻസിയെ ആക്രമിച്ചു!',
          '“എന്റെ നാട് ഞാൻ ആർക്കും വിട്ടുകൊടുക്കില്ല. എന്റെ ജനങ്ങളെ ഞാൻ ഒരാൾക്കും അടിയറ വയ്ക്കില്ല,” എന്ന് റാണി പ്രഖ്യാപിച്ചു.',
          'ഝാൻസിയിലെ ജനങ്ങളെ കൂട്ടിയിണക്കി ലക്ഷ്മീബായി ധീരധീരം പോരാടി. ഝാൻസിറാണിയുടെ വീറുറ്റ പോരാട്ടം ബ്രിട്ടീഷുകാരെ ഞെട്ടിച്ചു. എന്നാൽ ആ കൊച്ചുരാജ്യത്തിന് ബ്രിട്ടീഷുകാരുടെ വലിയ പട്ടാളശക്തിക്കു മുന്നിൽ അധികനാൾ പിടിച്ചുനിൽക്കാൻ കഴിഞ്ഞില്ല.',
          'ജയിക്കാനായില്ലെങ്കിലും തന്റെ നാടിനും നാട്ടാർക്കുംവേണ്ടി ആ ധീരവനിത മരണംവരെ പോരാടി. അവസാനം പടക്കളത്തിൽ വീണ് വീരമൃത്യു പ്രാപിച്ചു. കാലമേറെക്കഴിഞ്ഞെങ്കിലും ഭാരതീയർ അഭിമാനപൂർവ്വം ഇന്നും ഝാൻസിറാണിയെ ഓർമ്മിക്കുന്നു.',
        ],
        inlineNotes: [
          { term: 'അതിക്രമം', meaning: 'കയ്യേറ്റം' },
          { term: 'വീറുറ്റ', meaning: 'ധൈര്യം നിറഞ്ഞ' },
          { term: 'വീരമൃത്യു', meaning: 'ശ്രേഷ്ഠമായ മരണം' },
          { term: 'പ്രാപിച്ചു', meaning: 'അനുഭവിച്ചു' },
        ],
        inlineNotesAfterIndex: 6,
      },
    ],
    wordMeanings: [
      { term: 'സവാരി', meaning: 'യാത്ര' },
      { term: 'മൃത്യു', meaning: 'മരണം' },
      { term: 'പോരാട്ടം', meaning: 'യുദ്ധം' },
      { term: 'അതിക്രമം', meaning: 'കയ്യേറ്റം' },
      { term: 'വീറുറ്റ', meaning: 'ധൈര്യം നിറഞ്ഞ' },
      { term: 'വീരമൃത്യു', meaning: 'ശ്രേഷ്ഠമായ മരണം' },
      { term: 'പ്രാപിച്ചു', meaning: 'അനുഭവിച്ചു' },
    ],
    keyPoints: [
      'പര്യായപദങ്ങൾ — മരണം : മൃത്യു, നിര്യാണം, ചരമം',
      'പര്യായപദങ്ങൾ — കുതിര : അശ്വം, വാജി, വാഹം',
      'ചേരുമ്പടി: വിദേശികൾ ↔ ബ്രിട്ടീഷുകാർ · മഹാരാഷ്ട്ര ↔ ബാജിറാവു · മണികർണ്ണിക ↔ ധൈര്യശാലി · ഝാൻസിറാണി ↔ ലക്ഷ്മീബായി',
    ],
    examples: [
      {
        title: 'പിരിച്ചെഴുതാം',
        detail:
          'കൂട്ടിയിണക്കി — കൂട്ടി + ഇണക്കി · സ്ഥാനമേറ്റു — സ്ഥാനം + ഏറ്റു · വാൾപ്പയറ്റ് — വാൾ + പയറ്റ് · അവരാകട്ടെ — അവർ + ആകട്ടെ · പടക്കളം — പട + കളം',
        visualEmoji: '✂️',
      },
      {
        title: 'വിഗ്രഹിച്ചെഴുതാം',
        detail:
          'ധീരവനിത — ധീരയായ വനിത · വിവാഹപ്രായം — വിവാഹത്തിനുള്ള പ്രായം · പട്ടാളശക്തി — പട്ടാളത്തിന്റെ ശക്തി',
        visualEmoji: '🧩',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം — തക്കംനോക്കുക',
        detail: 'ഗോളിയുടെ ശ്രദ്ധ മാറിയ തക്കംനോക്കി രാജു ഗോളടിച്ചു.',
        visualEmoji: '⚽',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം — കണക്കുകൂട്ടുക',
        detail: 'പരീക്ഷയ്ക്ക് നല്ല മാർക്ക് നേടണമെന്ന് കണക്കുകൂട്ടിയാണ് അപ്പു പഠിച്ചത്.',
        visualEmoji: '📚',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം — അടിയറവയ്ക്കുക',
        detail: 'ആത്മാഭിമാനം ആരുടെയും മുമ്പിലും അടിയറവയ്ക്കരുത്.',
        visualEmoji: '✊',
      },
    ],
    funFact:
      'മണികർണ്ണിക കുട്ടിക്കാലത്ത് തന്നെ പഠനത്തിലും വാൾപ്പയറ്റിലും കുതിരസവാരിയിലും മുന്നിലായിരുന്നു; കൂട്ടുകാരികൾക്കും ആയുധ പരിശീലനം നൽകി.',
  },
  {
    id: 'ml-c4-ch3-ratnakaran-munimarum',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 3,
    kind: 'chapter',
    title: 'രത്നാകരനും മുനിമാരും',
    subtitle: 'മലയാളം · പാഠം 3',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🪔',
    storyIntro:
      'രത്നാകരൻ എന്ന കൊള്ളക്കാരൻ മുനിമാരുടെ ഉപദേശത്തിലൂടെയും രാമനാമ ജപത്തിലൂടെയും വാല്മീകി മഹർഷിയായി മാറിയ കഥ.',
    narrationText: 'പാഠം 3: രത്നാകരനും മുനിമാരും.',
    storyContent: {
      imageUrl: '/images/ml-ch3-ratnakaran-sages.jpg',
      imageAlt: 'കാട്ടുവഴിയിലൂടെ വരുന്ന മുനിമാരെ തടയുന്ന രത്നാകരൻ',
      paragraphs: [
        'ഒരിടത്ത് രത്നാകരൻ എന്നു പേരുള്ള ഒരു കൊള്ളക്കാരൻ പാർത്തിരുന്നു. കാട്ടുവഴിയിലൂടെ വരുന്ന സഞ്ചാരികളെ കൊള്ളയടിച്ചാണ് അയാൾ തന്റെ കുടുംബം പോറ്റിയിരുന്നത്.',
        'ഒരു ദിവസം കുറേ മുനിമാർ അതുവഴി കടന്നുപോവുകയായിരുന്നു. അപ്പോൾ പാത്തും പതുങ്ങിയും വന്ന രത്നാകരൻ അവരുടെ നേർക്ക് ചാടിവീണു:',
      ],
      inlineNotes: [
        { term: 'സഞ്ചാരികൾ', meaning: 'യാത്രക്കാർ' },
        { term: 'പോറ്റുക', meaning: 'വളർത്തുക' },
      ],
      inlineNotesAfterIndex: 1,
    },
    extraPages: [
      {
        paragraphs: [
          '“നിൽക്കവിടെ. കൈയിലുള്ള പൊന്നും പണവും തീറ്റസാധനങ്ങളുമൊക്കെ വേഗം തന്നോളൂ. എന്നിട്ട് മുന്നോട്ടു നീങ്ങിയാൽ മതി.” രത്നാകരൻ മുനിമാരുടെ കൈയിലുള്ള ഭാണ്ഡങ്ങൾ തട്ടിപ്പറിച്ചെടുത്തു. അപ്പോൾ മുനിമാർ ചോദിച്ചു:',
          '“ഏയ് കാട്ടാളാ, നീയെന്തിനാ ഞങ്ങളുടെ കൈമുതലൊക്കെ തട്ടിയെടുത്തത്?”',
          '“എന്റെ കുഞ്ഞുങ്ങൾക്കും ഭാര്യയ്ക്കും തീറ്റകൊടുക്കാൻ ഇതല്ലാതെ വേറെ വഴിയൊന്നുമില്ല,” -രത്നാകരൻ മറുപടി പറഞ്ഞു.',
          '“അപ്പോൾ നീ ചെയ്യുന്ന ഈ തെറ്റിന്റെ ഫലം അവർകൂടി അനുഭവിക്കുമോ?” -മുനിമാർ ആരാഞ്ഞു.',
          '“അതെനിക്കറിഞ്ഞുകൂടാ. ഞാൻ വേഗംപോയി ചോദിച്ചിട്ടുവരാം.”',
          'രത്നാകരൻ തന്റെ വീട്ടിലേക്കോടി. അവൻ അവരോട് വിവരം ചോദിച്ചു. അപ്പോൾ ഭാര്യയും മക്കളും പറഞ്ഞു:',
          '“അവനവൻ ചെയ്യുന്ന പാപകർമ്മത്തിന്റെ ഫലം അവനവൻ മാത്രമേ അനുഭവിക്കൂ. അതിൽ ഞങ്ങൾക്ക് ഒരു പങ്കുമില്ല.” അതുകേട്ട് രത്നാകരന്റെ മനസ്സ് വല്ലാതെ വേദനിച്ചു. അയാൾ ഓടി മുനിമാരുടെ സമീപമെത്തി.',
          '“ഞാൻ ചെയ്യുന്ന തെറ്റുകളുടെ ഫലം ഞാൻ ഒറ്റയ്ക്കുതന്നെ അനുഭവിക്കണം എന്നാണ് അവർ അറിയിച്ചത്. അതിനാൽ ഇനിമേൽ ഞാൻ ഒരാളുടെ മുതലും കൊള്ളയടിക്കില്ല,” -രത്നാകരൻ നിറഞ്ഞ കണ്ണുകളോടെ അറിയിച്ചു.',
          'അതുകേട്ടപ്പോൾ മുനിമാർക്ക് വലിയ സന്തോഷമായി. അവർ പറഞ്ഞു: “ഞങ്ങൾ തൽക്കാലം പോവുകയാണ്. തിരികെ വരുമ്പോൾ കണ്ടുകൊള്ളാം. നീ ഇവിടെയിരുന്ന് ‘രാമ രാമ’ എന്ന നാമം ജപിച്ചോളൂ.”',
          'മുനിമാർ നിർദേശിച്ചതുപോലെ രത്നാകരൻ അവിടെയുള്ള ഒരു മരച്ചുവട്ടിലിരുന്ന് രാമനാമം ജപിക്കാൻ തുടങ്ങി.',
          'കാലം കുറേ കടന്നുപോയി. മുനിമാർ വീണ്ടും അതുവഴി വന്നു.',
        ],
        inlineNotes: [
          { term: 'ആരാഞ്ഞു', meaning: 'അന്വേഷിച്ചു' },
          { term: 'പാപകർമ്മം', meaning: 'തെറ്റായ പ്രവൃത്തി' },
        ],
        inlineNotesAfterIndex: 10,
      },
      {
        imageUrl: '/images/ml-ch3-valmiki.jpg',
        imageAlt: 'മയിൽപ്പീലിത്തൂലിക ഉപയോഗിച്ച് രാമായണം എഴുതുന്ന വാല്മീകി മഹർഷി',
        paragraphs: [
          'അപ്പോഴും രത്നാകരൻ അവിടെയിരുന്ന് രാമനാമം ജപിക്കുന്നുണ്ടായിരുന്നു. അപ്പോഴേക്കും രത്നാകരന്റെ ശരീരം മുഴുവൻ ചിതൽപ്പുറ്റ് വന്ന് മൂടിക്കഴിഞ്ഞിരുന്നു. മുനിമാർ ചിതൽപ്പുറ്റുകൾ തട്ടിമാറ്റി അയാളെ പുറത്തെടുത്തു. അവർ ഒന്നടങ്കം അയാളെ അനുഗ്രഹിച്ചു.',
          'അന്നുമുതൽ രത്നാകരൻ ‘വാല്മീകി മഹർഷി’ എന്ന പേരിൽ അറിയപ്പെടാൻ തുടങ്ങി.',
          'വല്മീകത്തിന് ചിതൽപ്പുറ്റ് എന്നാണ് അർത്ഥം.',
          'ഈ വാല്മീകി മഹർഷിയാണ് പിൽക്കാലത്ത് ‘രാമായണകഥ’ രചിച്ചതെന്ന് വിശ്വസിക്കപ്പെട്ടു വരുന്നു.',
        ],
        inlineNotes: [{ term: 'വല്മീകം', meaning: 'ചിതൽപ്പുറ്റ്' }],
        inlineNotesAfterIndex: 3,
      },
    ],
    wordMeanings: [
      { term: 'മുനിമാർ', meaning: 'സന്യാസിമാർ' },
      { term: 'സമീപം', meaning: 'അരികിൽ' },
      { term: 'മഹർഷി', meaning: 'വലിയ സന്യാസി' },
      { term: 'സഞ്ചാരികൾ', meaning: 'യാത്രക്കാർ' },
      { term: 'പോറ്റുക', meaning: 'വളർത്തുക' },
      { term: 'ആരാഞ്ഞു', meaning: 'അന്വേഷിച്ചു' },
      { term: 'പാപകർമ്മം', meaning: 'തെറ്റായ പ്രവൃത്തി' },
      { term: 'വല്മീകം', meaning: 'ചിതൽപ്പുറ്റ്' },
    ],
    keyPoints: [
      'പര്യായപദങ്ങൾ — മുനി : സന്യാസി, ഋഷി, യോഗി',
      'പര്യായപദങ്ങൾ — കാട്ടാളൻ : നിഷാദൻ, വനചരൻ, കിരാതൻ',
      'ചേരുമ്പടി: രാമായണം ↔ വാല്മീകി · മഹാഭാരതം ↔ വ്യാസൻ · കൃഷ്ണഗാഥ ↔ ചെറുശ്ശേരി · അഭിജ്ഞാനശാകുന്തളം ↔ കാളിദാസൻ',
    ],
    examples: [
      {
        title: 'പിരിച്ചെഴുതാം',
        detail:
          'ചിതൽപ്പുറ്റ് — ചിതൽ + പുറ്റ് · പുറത്തെടുത്തു — പുറത്ത് + എടുത്തു · സമീപമെത്തി — സമീപം + എത്തി · തട്ടിപ്പറിച്ചെടുത്തു — തട്ടി + പറിച്ച് + എടുത്തു',
        visualEmoji: '✂️',
      },
      {
        title: 'വിഗ്രഹിച്ചെഴുതാം',
        detail:
          'രാമനാമം — രാമന്റെ നാമം · കാട്ടുവഴി — കാട്ടിലൂടെയുള്ള വഴി · മരച്ചുവട്ടിൽ — മരത്തിന്റെ ചുവട്ടിൽ',
        visualEmoji: '🧩',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം — നിർദേശിച്ചതുപോലെ',
        detail: 'അധ്യാപകൻ നിർദേശിച്ചതുപോലെ കുട്ടികൾ പെരുമാറി.',
        visualEmoji: '👩‍🏫',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം — ഒന്നടങ്കം',
        detail: 'കുട്ടികൾ ഒന്നടങ്കം വിനോദയാത്രയിൽ പങ്കെടുത്തു.',
        visualEmoji: '🚌',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം — അനുഗ്രഹിച്ചു',
        detail: 'അമ്മ മകനെ അനുഗ്രഹിച്ചു യാത്രയാക്കി.',
        visualEmoji: '🙏',
      },
    ],
    funFact:
      'വല്മീകം എന്നാൽ ചിതൽപ്പുറ്റ് എന്നാണ് അർത്ഥം. ചിതൽപ്പുറ്റിനുള്ളിൽ തപസ്സു ചെയ്തതുകൊണ്ടാണ് രത്നാകരന് ‘വാല്മീകി’ എന്ന പേര് ലഭിച്ചത്.',
  },
  {
    id: 'ml-c4-ch4-vayal-kudil',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 4,
    kind: 'poem',
    title: 'വയൽ വരമ്പത്തെ കുടിൽ',
    subtitle: 'മലയാളം · പാഠം 4 · ദുരവസ്ഥ',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🛖',
    storyIntro: 'മഹാകവി കുമാരനാശാന്റെ ‘ദുരവസ്ഥ’ എന്ന കൃതിയിൽ നിന്നുള്ള കവിതാഭാഗം.',
    narrationText: 'പാഠം 4: വയൽ വരമ്പത്തെ കുടിൽ.',
    poemContent: {
      subtitle: 'പാഠം 4',
      author: 'കുമാരനാശാൻ (ദുരവസ്ഥ)',
      stanzas: [
        [
          'ചെറ്റു ദൂരത്തച്ചരിവിലൊരു ജലം-',
          'വറ്റിയ തോടാണതിന്റെ വക്കിൽ',
          'ഒട്ടു കിഴക്കായൊരില്ലിക്കൂട്ടം തെന്നൽ',
          'തട്ടി വടക്കോട്ടു ചാഞ്ഞു നിൽപ്പൂ!',
        ],
        [
          'അങ്ങടുത്തായ് മേഞ്ഞു നാളേറെയായ് നിറം',
          'മങ്ങിപ്പതിഞ്ഞു പാഴ്പ്പുല്ലുമാടം',
          'കാണാം ചെറുതായകലെ നിന്നാലൊരു',
          'കൂനെന്ന പോലെ വയൽ വരമ്പിൽ.',
        ],
        [
          'വണ്ണം കുറഞ്ഞൊരു രണ്ടുചാൺ പൊക്കത്തിൽ',
          'മണ്ണു ചുവരുണ്ടകത്തു ചുറ്റും',
          'കോണും മുഴകളും തീർത്തിട്ടില്ലായതിൽ-',
          'ക്കാണുന്നു കൈവിരൽപ്പാടു പോലും',
        ],
        [
          'മുറ്റം കിഴക്കായി വീതി കുറഞ്ഞൊരു',
          'മുറ്റമതിനുണ്ടതിൽ മുഴുവൻ',
          'പറ്റിക്കറുകയും പർപ്പടകപ്പുല്ലും',
          'മറ്റു തൃണങ്ങളും മങ്ങിനിൽപ്പൂ.',
        ],
        [
          'പൊട്ടക്കലമൊന്നിൽ നീരുമൊരു കരി-',
          'ച്ചട്ടിയും കാണാം വടക്കരികിൽ',
          'കന്നു കടിച്ചിലപോയിത്തല ചാഞ്ഞു',
          'നിന്നിടും തൈവാഴതൻ ചുവട്ടിൽ.',
        ],
      ],
      imageUrl: '/images/ml-ch4-vayal-kudil.jpg',
      imageAlt: 'ഇല്ലിക്കൂട്ടത്തിന് സമീപം വയൽ വരമ്പത്തെ കുടിൽ',
      secondaryImageUrl: '/images/ml-ch4-kumaranasan.jpg',
      secondaryImageAlt: 'മഹാകവി കുമാരനാശാൻ',
      inlineNotes: [
        { term: 'ചെറ്റ്', meaning: 'കുറച്ച്' },
        { term: 'ചാൺ', meaning: 'ഒരു അളവ്' },
        { term: 'പാഴ്', meaning: 'ഒന്നുമില്ലാത്തത്' },
        { term: 'കന്ന്', meaning: 'കന്നുകാലി' },
      ],
    },
    wordMeanings: [
      { term: 'തെന്നൽ', meaning: 'ഇളംകാറ്റ്' },
      { term: 'കറുക', meaning: 'ഒരു തരം ചെറിയ പുല്ല്' },
      { term: 'മാടം', meaning: 'കുടിൽ' },
      { term: 'തൃണം', meaning: 'പുല്ല്' },
      { term: 'ചെറ്റ്', meaning: 'കുറച്ച്' },
      { term: 'ചാൺ', meaning: 'ഒരു അളവ്' },
      { term: 'പാഴ്', meaning: 'ഒന്നുമില്ലാത്തത്' },
      { term: 'കന്ന്', meaning: 'കന്നുകാലി' },
    ],
    keyPoints: [
      'പര്യായപദങ്ങൾ — പുല്ല് : തൃണം, യവസം, കചപം',
      'പര്യായപദങ്ങൾ — മുറ്റം : അങ്കണം, ചത്വരം, അജിരം',
      'പര്യായപദങ്ങൾ — വെള്ളം : നീര്, ജലം, പയസ്സ്',
      'പര്യായപദങ്ങൾ — കാറ്റ് : തെന്നൽ, മാരുതൻ, അനിലൻ',
      'ചേരുമ്പടി: ജലം വറ്റിയ ↔ തോട് · വടക്കോട്ടു ചാഞ്ഞുനിൽക്കുന്ന ↔ ഇല്ലിക്കൂട്ടം · മങ്ങിനിൽക്കുന്ന ↔ തൃണങ്ങൾ · വാഴച്ചുവട്ടിലെ ↔ കരിച്ചട്ടി · വീതികുറഞ്ഞ ↔ മുറ്റം · കൈവിരൽപ്പാടുള്ള ↔ മൺചുവർ',
    ],
    examples: [
      {
        title: 'ചേർത്തെഴുതാം',
        detail:
          'ഇല്ലി + കൂട്ടം — ഇല്ലിക്കൂട്ടം · മങ്ങി + പതിഞ്ഞു — മങ്ങിപ്പതിഞ്ഞു · കരി + ചട്ടി — കരിച്ചട്ടി · പൊട്ട + കലം — പൊട്ടക്കലം',
        visualEmoji: '🧩',
      },
      {
        title: 'കവിയെക്കുറിച്ച് — കുമാരനാശാൻ (1874–1924)',
        detail:
          'ആധുനിക കവിത്രയത്തിലെ പ്രമുഖനായ മഹാകവിയാണ് കുമാരനാശാൻ. ശ്രീനാരായണഗുരുവിന്റെ ശിഷ്യനും ശ്രീനാരായണ ധർമ്മ പരിപാലനയോഗത്തിന്റെ സെക്രട്ടറിയുമായിരുന്നു. ദുരവസ്ഥ, വീണപൂവ്, നളിനി, ലീല, ചണ്ഡാല ഭിക്ഷുകി, പുഷ്പവാടി, ബാലരാമായണം തുടങ്ങി ഒട്ടേറെ കൃതികൾ രചിച്ചിട്ടുണ്ട്. 1874-ൽ തിരുവനന്തപുരത്തെ കായിക്കരയിൽ ജനിച്ച അദ്ദേഹം 1924-ൽ ഒരു ബോട്ടപകടത്തിൽപ്പെട്ടാണ് അന്തരിച്ചത്.',
        visualEmoji: '✍️',
      },
    ],
    funFact:
      'കുമാരനാശാൻ രചിച്ച ‘ദുരവസ്ഥ’ എന്ന പ്രശസ്ത കൃതിയിൽ നിന്നുള്ള കവിതാഭാഗമാണ് ‘വയൽ വരമ്പത്തെ കുടിൽ’. ',
  },
  {
    id: 'ml-c4-ch5-hajabba',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 5,
    kind: 'chapter',
    title: 'ഒരു ഓറഞ്ചുവില്പനക്കാരന്റെ ജൈത്രയാത്ര',
    subtitle: 'മലയാളം · പാഠം 5 · സിപ്പി പള്ളിപ്പുറം',
    durationMin: 9,
    xpReward: 55,
    illustrationEmoji: '🍊',
    storyIntro:
      'വെറുമൊരു ഓറഞ്ചു വില്പനക്കാരനിൽ നിന്ന് തന്റെ ഗ്രാമത്തിൽ ഹൈസ്കൂൾ സ്ഥാപിച്ച് പദ്മശ്രീ നേടിയ ഹജബ്ബയുടെ പ്രചോദനകരമായ ജീവിതകഥ.',
    narrationText: 'പാഠം 5: ഒരു ഓറഞ്ചുവില്പനക്കാരന്റെ ജൈത്രയാത്ര.',
    storyContent: {
      imageUrl: '/images/ml-ch5-hajabba-oranges.jpg',
      imageAlt: 'ചൂരൽക്കുട്ട നിറയെ ഓറഞ്ചുമായി നിൽക്കുന്ന ഹജബ്ബ',
      paragraphs: [
        '‘ഓറഞ്ചുവേണോ ഓറഞ്ച്! നല്ല തുടുതുടുത്ത മധുര ഓറഞ്ച്! എല്ലാവരും വേഗം വേഗം വാങ്ങിക്കോ!’ -മംഗലൂരു നഗരത്തിലെ ബസ് സ്റ്റാന്റിൽ നിന്ന് ഇടയ്ക്കിടെ ഉയർന്നു കേട്ടിരുന്ന ഒരു സ്വരമാണിത്.',
        'നഗരത്തിലെ ഓറഞ്ചു വില്പനക്കാരനായ ഹജബ്ബ എന്ന പാവം മനുഷ്യന്റെ ശബ്ദമായിരുന്നു അത്. ഒരു ചൂരൽക്കുട്ട നിറയെ ഓറഞ്ചും ചുമന്ന് കൊടും വെയിലത്ത് വിയർത്തൊലിച്ചുനീങ്ങുന്ന ഹജബ്ബയെ കണ്ടാൽ ആർക്കും അലിവു തോന്നുമായിരുന്നു.',
        'ഒരു ദിവസം ഓറഞ്ചുകൂട്ടയുമായി ബസ് സ്റ്റാന്റിൽ നിൽക്കുമ്പോൾ കോട്ടും സൂട്ടുമിട്ട ഒരു സായിപ്പ് ബസ്സിൽ നിന്നിറങ്ങി ഹജബ്ബയുടെ അടുത്തേക്കുവന്നു. സായിപ്പുചോദിച്ചു: “ഹൗ മച്ച്?”',
        'ചോദ്യംകേട്ട് ഹജബ്ബ ഒന്നമ്പരന്നു! ഒരു കിലോ ഓറഞ്ചിന്റെ വില എത്രയെന്ന് ഇംഗ്ലീഷിൽ മറുപടി പറയാൻ കഴിയാതെ ആ സാധുമനുഷ്യൻ വിഷമിച്ചു.',
        'തന്റെ കുട്ടിക്കാലത്ത് എഴുത്തും വായനയും പഠിക്കാൻ നാട്ടിൽ ഒരു വിദ്യാലയം ഇല്ലാതെ വന്നതിന്റെ കുറവാണ് താൻ ഇപ്പോൾ അനുഭവിക്കുന്നതെന്ന് ഹജബ്ബ തിരിച്ചറിഞ്ഞു. അയാളുടെ മനസ്സ് വല്ലാതെ നൊമ്പരപ്പെട്ടു.',
        'മംഗലൂരുവിൽ നിന്ന് ഇരുപത്തിയഞ്ച് കിലോമീറ്റർ ദൂരെയുള്ള ഹരേക്കള എന്ന ഗ്രാമത്തിലെ ‘ന്യൂപ്പടപ്പ്’ എന്ന സ്ഥലത്താണ് ഹജബ്ബ ജനിച്ചതും വളർന്നതും. പക്ഷേ അയാൾ പിറന്ന മണ്ണിൽ ഒരു ചെറുവിദ്യാലയംപോലും ഇല്ലായിരുന്നു. ദൂരെപോയി പഠിക്കാനുള്ള യാതൊരു സാഹചര്യവും ചെറ്റക്കുടിലിൽ പിറന്ന ആ കുട്ടിക്ക് ഉണ്ടായിരുന്നില്ല. അൽപ്പം മുതിർന്നപ്പോൾ ജീവിക്കാനുള്ള വഴിതേടി ആ പയ്യൻ മംഗലൂരുവിലേക്ക് വണ്ടി കയറി. അവിടത്തെ ബസ് സ്റ്റാന്റിലും പരിസരങ്ങളിലും ഓറഞ്ച് കൂട്ടയും ചുമന്ന് അവൻ അലഞ്ഞുതിരിഞ്ഞു.',
      ],
    },
    extraPages: [
      {
        paragraphs: [
          '‘ഹൗ മച്ച്?’ - എന്ന സായിപ്പിന്റെ ചോദ്യം ഹജബ്ബയെ ഉണർത്തി. ‘ഇനിയും ഈ നില തുടരാൻ പാടില്ല. തന്നെപ്പോലെ തന്റെ മക്കളും നാട്ടുകാരും നിരക്ഷരരായി കഴിഞ്ഞുകൂടാൻ ഇടയാകരുത്.’ അതിനുള്ള പോംവഴി എന്താണെന്ന് അയാൾ ആഴത്തിൽ ചിന്തിച്ചു.',
          '‘ഹരേക്കളയിൽ ഒരു വിദ്യാലയം വേണം. അതുണ്ടാക്കാനുള്ള പണവും വേണം. അതെവിടന്നു സമ്പാദിക്കും? എങ്ങനെ സാധിക്കും?’ ഹജബ്ബ ഊണും ഉറക്കവുമില്ലാതെ ആലോചനയായി. ദരിദ്രനായ അയാൾ ഓറഞ്ചു വിറ്റു കിട്ടുന്ന തുകയിൽ നിന്നു നിത്യവും ഒരു പങ്കെടുത്ത് ഒരു തകരപ്പെട്ടിയിൽ കൂട്ടിവച്ചു. അതോടൊപ്പം ഈ വിവരം പറഞ്ഞ് എല്ലാവരുടെ മുന്നിലും കൈ നീട്ടുകയും ചെയ്തു. ചെറുതും വലുതുമായ നല്ല മനുഷ്യർ അയാളെ അകമഴിഞ്ഞ് സഹായിച്ചു.',
          'വർഷങ്ങൾ പാടുപെട്ട് ഹജബ്ബ തന്റെ ജന്മനാട്ടിലെ മദ്രസയിൽ ഒരു ഒറ്റ മുറി വിദ്യാലയം തുടങ്ങി. അപ്പോൾ അധികാരികൾ പറഞ്ഞു: ‘വിദ്യാലയത്തിന് അംഗീകാരം കിട്ടണമെങ്കിൽ സ്വന്തമായ സ്ഥലം കൂടിയേ തീരൂ.’',
          'അതുകേട്ട് ഹജബ്ബ നടുങ്ങിയില്ല. അയാൾ വീണ്ടും സന്മനസ്സുള്ള മനുഷ്യരുടെ മുന്നിൽ കൈക്കുമ്പിൾ നീട്ടി. ആ കുമ്പിൾ നിറയാൻ അധികസമയം വേണ്ടിവന്നില്ല. കിട്ടിയ പണംകൊണ്ട് അയാൾ ഹരേക്കളയിലെ ഒരു കുന്നിൻ പ്രദേശത്ത് നാൽപ്പതു സെന്റ് സ്ഥലം വാങ്ങി. അവിടേയ്ക്ക് നല്ലൊരു റോഡുമുണ്ടാക്കി.',
          '“ഹായ്!.. നമ്മുടെ ഹജബ്ബ നിസ്സാരനായ ഒരാളല്ല; ഹൃദയത്തിൽ ദൈവത്തിന്റെ കയ്യൊപ്പു പതിഞ്ഞ ഒരത്ഭുത മനുഷ്യനാണ്!” നാട്ടുകാർ ഒന്നടങ്കം അയാളെ പുകഴ്ത്തി.',
        ],
        inlineNotes: [
          { term: 'മദ്രസ', meaning: 'മുസ്ലീം മതപാഠശാല' },
          { term: 'സന്മനസ്സ്', meaning: 'നല്ല മനസ്സ്' },
        ],
        inlineNotesAfterIndex: 4,
      },
      {
        imageUrl: '/images/ml-ch5-hajabba-padmashri.jpg',
        imageAlt: 'രാഷ്ട്രപതിയിൽ നിന്ന് പദ്മശ്രീ അവാർഡ് സ്വീകരിക്കുന്ന ഹജബ്ബ',
        paragraphs: [
          'വെറുമൊരു ഓറഞ്ചു വിൽപ്പനക്കാരനിൽനിന്ന് നാട്ടിലെ ഹൈസ്കൂൾ സ്ഥാപകനായി ഹജബ്ബ അറിയപ്പെട്ടു. ഇപ്പോൾ കർണ്ണാടകയിലെ സർവ്വകലാശാലകളിൽ ഹജബ്ബ ഒരു പഠനവിഷയമായി മാറിയിരിക്കുകയാണ്. അയാളുടെ ജീവചരിത്രം ഇപ്പോൾ കലാലയ വിദ്യാർത്ഥികൾ പഠിച്ചു കൊണ്ടിരിക്കുന്നു.',
          'ഇതിനിടയിലും വെറുമൊരു ചെറ്റക്കുടിലിൽത്തന്നെയാണ് ഹജബ്ബയും കുടുംബവും കഴിഞ്ഞിരുന്നത്. ഈ യാഥാർത്ഥ്യം മനസ്സിലാക്കിയ സന്മനസ്സുള്ള നാട്ടുകാർ ഒരു വീടുണ്ടാക്കി ഹജബ്ബയ്ക്ക് സമ്മാനിച്ചു.',
          'ഇപ്പോൾ ഓറഞ്ചുവില്ക്കാൻ പോകുന്നില്ലെങ്കിലും ഹജബ്ബ എന്നും രാവിലെ തന്റെ വിദ്യാലയത്തിലെത്തും. തൂത്തും തുടച്ചും അടിച്ചും കഴുകിയും അയാൾ വിദ്യാലയവും പരിസരവും ശുചീകരിക്കും. ഇരുന്നൂറോളം കുട്ടികളാണ് ഇപ്പോൾ അവിടെ പഠിച്ചുവരുന്നത്.',
          '2008-ൽ ‘ദി റിയൽ ഹീറോ’ അവാർഡ് നൽകി ഇൻഡ്യയിലെ പ്രമുഖ പത്രമാധ്യമങ്ങൾ ഹജബ്ബയെ ആദരിക്കുകയുണ്ടായി. അദ്ദേഹം തന്റെ ഗ്രാമത്തിന് നൽകിയ വിശിഷ്ട സേവനത്തെ പരിഗണിച്ച് 2020 ൽ നമ്മുടെ രാജ്യം ഹജബ്ബക്ക് പദ്മശ്രീ അവാർഡ് നൽകി ആദരിച്ചു.',
        ],
        author: 'സിപ്പി പള്ളിപ്പുറം',
        inlineNotes: [
          { term: 'ശുചീകരിക്കുക', meaning: 'വൃത്തിയാക്കുക' },
          { term: 'പ്രമുഖം', meaning: 'പ്രധാനം' },
          { term: 'ആദരിക്കുക', meaning: 'ബഹുമാനിക്കുക' },
        ],
        inlineNotesAfterIndex: 3,
      },
    ],
    wordMeanings: [
      { term: 'ജൈത്രയാത്ര', meaning: 'വിജയയാത്ര' },
      { term: 'അലിവ്', meaning: 'ദയ' },
      { term: 'സാധു', meaning: 'പാവം' },
      { term: 'നൊമ്പരം', meaning: 'വേദന' },
      { term: 'നിരക്ഷരർ', meaning: 'അക്ഷരം അറിയാത്തവർ' },
      { term: 'നിത്യവും', meaning: 'എല്ലാദിവസവും' },
      { term: 'അകമഴിഞ്ഞ്', meaning: 'മനസ്സുതുറന്ന്' },
      { term: 'ഒന്നടങ്കം', meaning: 'ഒരുമിച്ച്' },
      { term: 'മദ്രസ', meaning: 'മുസ്ലീം മതപാഠശാല' },
      { term: 'സന്മനസ്സ്', meaning: 'നല്ല മനസ്സ്' },
      { term: 'ശുചീകരിക്കുക', meaning: 'വൃത്തിയാക്കുക' },
      { term: 'പ്രമുഖം', meaning: 'പ്രധാനം' },
      { term: 'ആദരിക്കുക', meaning: 'ബഹുമാനിക്കുക' },
    ],
    keyPoints: [
      'പര്യായപദങ്ങൾ — മനുഷ്യൻ : മാനവൻ, നരൻ, മർത്യൻ',
      'പര്യായപദങ്ങൾ — മനസ്സ് : ചിത്തം, മാനസം, ഉള്ളം',
      'പര്യായപദങ്ങൾ — വീട് : ഭവനം, വസതി, ഗൃഹം',
    ],
    examples: [
      {
        title: 'പിരിച്ചെഴുതാം',
        detail:
          'വിയർത്തൊലിച്ച് — വിയർത്ത് + ഒലിച്ച് · തിരിച്ചറിഞ്ഞു — തിരിച്ച് + അറിഞ്ഞു · എന്താണെന്ന് — എന്ത് + ആണ് + എന്ന് · അകമഴിഞ്ഞ് — അകം + അഴിഞ്ഞ് · കൈക്കുമ്പിൾ — കൈ + കുമ്പിൾ · കിട്ടണമെങ്കിൽ — കിട്ടണം + എങ്കിൽ',
        visualEmoji: '✂️',
      },
      {
        title: 'വിഗ്രഹിച്ചെഴുതാം',
        detail:
          'പഠനവിഷയം — പഠനത്തിനുള്ള വിഷയം · വള്ളിക്കൂട്ട — വള്ളികൊണ്ടുള്ള കുട്ട',
        visualEmoji: '🧩',
      },
      {
        title: 'വാക്യത്തിൽ എഴുതുക — നൊമ്പരപ്പെട്ടു',
        detail: 'അമ്മയെ കാണാതെ കുഞ്ഞിന്റെ മനസ്സ് നൊമ്പരപ്പെട്ടു.',
        visualEmoji: '😢',
      },
      {
        title: 'വാക്യത്തിൽ എഴുതുക — പോംവഴി',
        detail: 'കള്ളനെ കണ്ടെത്താനുള്ള പോംവഴി എന്താണെന്ന് എല്ലാവരും ചിന്തിച്ചു.',
        visualEmoji: '💡',
      },
      {
        title: 'വാക്യത്തിൽ എഴുതുക — യാഥാർത്ഥ്യം',
        detail:
          'സത്യം തന്നെയാണ് എന്നും വിജയിക്കുക എന്ന യാഥാർത്ഥ്യം പലപ്പോഴും ആളുകൾ മറക്കുന്നു.',
        visualEmoji: '✨',
      },
      {
        title: 'വാക്യത്തിൽ എഴുതുക — ആദരിക്കുക',
        detail: 'ദേശീയപതാകയെ എല്ലാവരും ആദരിക്കുക.',
        visualEmoji: '🇮🇳',
      },
    ],
    funFact:
      'ഹജബ്ബയ്ക്ക് 2008-ൽ ‘ദി റിയൽ ഹീറോ’ അവാർഡും 2020-ൽ രാജ്യം ‘പദ്മശ്രീ’ അവാർഡും നൽകി ആദരിച്ചു.',
  },
  {
    id: 'ml-c4-ch6-karunyam',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 6,
    kind: 'chapter',
    title: 'നബിതിരുമേനിയുടെ കാരുണ്യം',
    subtitle: 'മലയാളം · പാഠം 6 · ഷാജി മാലിപ്പാറ',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🕌',
    storyIntro:
      'പെരുന്നാൾ സുദിനത്തിൽ കരയുന്ന ഒരു ദരിദ്രബാലനെ ചേർത്തുപിടിച്ച് സ്നേഹവും സന്തോഷവും നൽകിയ നബിതിരുമേനിയുടെ കാരുണ്യകഥ.',
    narrationText: 'പാഠം 6: നബിതിരുമേനിയുടെ കാരുണ്യം.',
    storyContent: {
      imageUrl: '/images/ml-ch6-medina-street.jpg',
      imageAlt: 'പെരുന്നാൾ പ്രഭാതത്തിൽ പ്രഭാത നമസ്കാരത്തിന് പോകുന്ന മദീന നഗരവാസികൾ',
      paragraphs: [
        'നേരം പുലർന്നതേയുള്ളൂ. മദീന നഗരത്തിൽ ആളുകൾ കൂട്ടംകൂട്ടമായി നീങ്ങുന്നു. പ്രഭാത നമസ്കാരത്തിൽ പങ്കെടുക്കാനാണ് അവർ പോകുന്നത്. കാരണം, അന്ന് പെരുന്നാളാണ്. സന്തോഷത്തിന്റെ സുദിനം!',
        'അക്കൂട്ടത്തിൽ പൊക്കമുള്ള ഒരാൾ ധൃതിയിൽ നടക്കുന്നുണ്ട്. ഇരുചുമലിലുമായി രണ്ടു കുഞ്ഞുങ്ങൾ! ആരാണ് ആ മനുഷ്യൻ? നബിതിരുമേനിയാണ് അത്. തോളിലിരുന്ന് രസിച്ച് യാത്രചെയ്യുന്നതോ? അദ്ദേഹത്തിന്റെ മകൾ ഫാത്തിമയുടെ പുത്രന്മാർ. ഹസ്സൻ, ഹുസൈൻ എന്നിങ്ങനെയാണ് അവരുടെ പേരുകൾ.',
        'അങ്ങനെ മുന്നോട്ടുപോകുമ്പോൾ പെട്ടെന്ന് ഒരു നിലവിളി നബിതിരുമേനിയുടെ കാതിൽ പതിച്ചു. ആരോ കരയുന്നതാണല്ലോ! ഈ പെരുന്നാൾ ദിവസം ആരാണ് സങ്കടപ്പെട്ട് കരയുന്നത്? അദ്ദേഹം ചുറ്റും നോക്കി. അപ്പോഴാണ് ആ കാഴ്ച കണ്ടത്. കീറിയ ഉടുപ്പും ഒട്ടിയ വയറുമായി ഒരു കുട്ടി! അവന്റെ കാലിൽ ചെരിപ്പോ തലയിൽ തൊപ്പിയോ ഇല്ല.',
      ],
      inlineNotes: [
        { term: 'ധൃതിയിൽ', meaning: 'വേഗത്തിൽ' },
        { term: 'സുദിനം', meaning: 'നല്ലദിവസം' },
        { term: 'നിലവിളി', meaning: 'കരച്ചിൽ' },
      ],
      inlineNotesAfterIndex: 2,
    },
    extraPages: [
      {
        paragraphs: [
          'അദ്ദേഹം ആ ബാലന്റെ അടുത്തേക്കു ചെന്നു. അവനെ സൂക്ഷിച്ചു നോക്കി. ആ കണ്ണുകൾ കരഞ്ഞുകലങ്ങിയിരുന്നു.',
          '“എന്താ കുഞ്ഞേ, എന്തുപറ്റി? എന്തിനാ നീ കരയുന്നത്?” അദ്ദേഹം അന്വേഷിച്ചു.',
          '“എനിക്ക് നല്ല ഉടുപ്പും ചെരിപ്പും ഒന്നുമില്ല. പെരുന്നാളായിട്ട് അതൊന്നും വാങ്ങിത്തരാൻ എനിക്ക് ആരുമില്ല.”',
          '“നിനക്ക് ആരുമില്ലെന്നോ?” അദ്ദേഹം അവന്റെ കണ്ണുനീർ തുടച്ചുകൊണ്ട് ചോദിച്ചു. “ബാപ്പ നേരത്തെ മരിച്ചുപോയി. ഉമ്മയുടെ കൈയിൽ ഒന്നുമില്ല. ഞങ്ങൾ മിക്കവാറും പട്ടിണിയിലാണ്. ഞങ്ങൾക്ക് ആരുമില്ല.”',
          'അവൻ പൊട്ടിക്കരഞ്ഞു.',
          'നബിതിരുമേനി അലിവോടെ അവനെ ചേർത്തുപിടിച്ചു. അവന്റെ ക്ഷീണിച്ച ശരീരത്തിൽ സ്നേഹത്തോടെ തഴുകി. “നീ കരയേണ്ട, എന്റെ കൂടെ വരൂ.”',
          'അദ്ദേഹം അവനേയും കൂട്ടി മകളുടെ വീട്ടിലെത്തി. അവരെ കണ്ട് ഫാത്തിമ അമ്പരന്നു. അപ്പോൾ നബിതിരുമേനി പറഞ്ഞു: “ഫാത്തിമ, ഞാനിതാ നിനക്കായി ഒരു പെരുന്നാൾ സമ്മാനം കൊണ്ടുവന്നിരിക്കുന്നു. മിടുമിടുക്കനായ ഒരു കുട്ടി! ഹസ്സനെയും ഹുസൈനെയും പോലെ ഇവനെയും നീ കരുതണം. ലാളിച്ചു വളർത്തണം.”',
          'ഫാത്തിമ സന്തോഷത്തോടെ ആ ബാലനെ സ്വീകരിച്ചു. അവനെ കുളിപ്പിച്ചു. പുത്തനുടുപ്പുകൾ അണിയിച്ചു. വയറുനിറയെ ആഹാരം നൽകി. “ഇന്നു മുതൽ നീ ഈ വീട്ടിലെ ഒരു അംഗമാണ്. ഇവരൊക്കെ നിന്റെ സ്വന്തം ആളുകളാണ്.” പുഞ്ചിരിയോടെ നബി പറഞ്ഞു.',
          'അപ്പോൾ ആ ദരിദ്രബാലന്റെ മനസ്സിൽ ഒരു നിലാവ് ഉദിച്ചുവന്നു. മുഖത്ത് ഒരു ചെറുചിരി വിടർന്നുവന്നു. അത് നന്ദിയുടെ ഒരു കുഞ്ഞുപൂവായിരുന്നു.',
        ],
        author: 'ഷാജി മാലിപ്പാറ',
        inlineNotes: [
          { term: 'അലിവോടെ', meaning: 'ദയയോടെ' },
          { term: 'തഴുകി', meaning: 'തലോടി' },
          { term: 'അമ്പരന്നു', meaning: 'അദ്ഭുതപ്പെട്ടു, വിസ്മയിച്ചു' },
        ],
        inlineNotesAfterIndex: 8,
      },
    ],
    wordMeanings: [
      { term: 'ധൃതിയിൽ', meaning: 'വേഗത്തിൽ' },
      { term: 'സുദിനം', meaning: 'നല്ലദിവസം' },
      { term: 'നിലവിളി', meaning: 'കരച്ചിൽ' },
      { term: 'അലിവോടെ', meaning: 'ദയയോടെ' },
      { term: 'തഴുകി', meaning: 'തലോടി' },
      { term: 'അമ്പരന്നു', meaning: 'അദ്ഭുതപ്പെട്ടു, വിസ്മയിച്ചു' },
    ],
    keyPoints: [
      'പര്യായപദങ്ങൾ — നിലവിളി : കരച്ചിൽ, രോദനം, വിലാപം',
      'പര്യായപദങ്ങൾ — പ്രഭാതം : ഉഷസ്സ്, വിഭാതം, കാല്യം',
      'പര്യായപദങ്ങൾ — മുഖം : ആനനം, ആസ്യം, വദനം',
      'വിപരീതപദങ്ങൾ — പ്രഭാതം × പ്രദോഷം · സുദിനം × ദുർദിനം · ദരിദ്രൻ × ധനികൻ · സ്വന്തം × അന്യൻ',
    ],
    examples: [
      {
        title: 'വിഗ്രഹിച്ചെഴുതാം',
        detail:
          'ദരിദ്രബാലൻ — ദരിദ്രനായ ബാലൻ · പ്രഭാതനമസ്കാരം — പ്രഭാതത്തിലെ നമസ്കാരം',
        visualEmoji: '🧩',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം',
        detail:
          'സുദിനം: ആഗസ്റ്റ് പതിനഞ്ച് ഭാരതം സ്വതന്ത്രമായ സുദിനമാണ്. · സൂക്ഷിച്ചുനോക്കി: അയാൾ മുന്നിൽ നിൽക്കുന്ന കുട്ടിയെ സൂക്ഷിച്ചുനോക്കി. · ചേർത്തുപിടിച്ചു: അമ്മ കുഞ്ഞിനെ ചേർത്തുപിടിച്ചു.',
        visualEmoji: '📝',
      },
      {
        title: 'മാതൃകപോലെ എഴുതാം',
        detail:
          'മിടുമിടുക്കനായ ഒരു കുട്ടി · കറുകറുത്ത ഒരു കാക്ക · തുടുതുടുത്ത ഒരു മാമ്പഴം · വെളുവെളുത്ത ഒരു മേഘം',
        visualEmoji: '🎨',
      },
      {
        title: 'വാക്യം ചേർത്തെഴുതാം',
        detail:
          'അവനെ കുളിപ്പിക്കുകയും പുത്തനുടുപ്പുകൾ അണിയിക്കുകയും ചെയ്തു · അലിവോടെ അവനെ ചേർത്തുപിടിക്കുകയും സ്നേഹത്തോടെ തഴുകുകയും ചെയ്തു · അവന്റെ കാലിൽ ചെരിപ്പും തലയിൽ തൊപ്പിയും ഇല്ല.',
        visualEmoji: '🔗',
      },
    ],
    funFact:
      'നബിതിരുമേനിയുടെ മകൾ ഫാത്തിമയുടെ പുത്രന്മാരായ ഹസ്സനെയും ഹുസൈനെയും പോലെ തന്നെ ആ ദരിദ്രബാലനെയും അവർ സ്നേഹത്തോടെ വളർത്തി.',
  },
  {
    id: 'ml-c4-ch7-chingappoovili',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 7,
    kind: 'poem',
    title: 'ചിങ്ങപ്പൂവിളി',
    subtitle: 'മലയാളം · പാഠം 7 · സിപ്പി പള്ളിപ്പുറം',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🌺',
    storyIntro: 'പൊൻചിങ്ങത്തിന്റെയും പൊന്നോണത്തിന്റെയും സന്തോഷം പകരുന്ന സിപ്പി പള്ളിപ്പുറത്തിന്റെ കവിത.',
    narrationText: 'പാഠം 7: ചിങ്ങപ്പൂവിളി.',
    poemContent: {
      subtitle: 'പാഠം 7',
      author: 'സിപ്പി പള്ളിപ്പുറം',
      stanzas: [
        [
          'അല്ലിയുമില്ലിയും പൂമുല്ലവല്ലിയും',
          'നെല്ലിയും മല്ലിയും പൂവണിഞ്ഞേ.',
          'അത്തിയുമിത്തിയും ചെത്തിച്ചെടികളും',
          'പുത്തനിലഞ്ഞിയും പൂവണിഞ്ഞേ!',
        ],
        [
          'പൊൻചിങ്ങമെത്തുന്നു പൊൻവെയിലെത്തുന്നു',
          'പൊന്നോണമോടിയണഞ്ഞിടുന്നു.',
          'പൂമഴ പെയ്യുന്നു; പൂമണം വീശുന്നു',
          'പൂക്കാലം പീലി നിവർത്തിടുന്നു.',
        ],
        [
          'പൂത്തുമ്പി മൂളുന്നു; പൂവിളി പൊങ്ങുന്നു;',
          'പൂക്കളമെങ്ങും നിരന്നിടുന്നു.',
          'മിന്നുന്ന പൊന്നിൻ വിളക്കുമായന്തിക്കു',
          'മിന്നാമിനുങ്ങുകൾ പാറിടുന്നു.',
        ],
        [
          'മാമലനാടിനെ പാലിച്ചുപോറ്റിയ',
          'മാവേലിയെത്തുവാൻ നേരമായി.',
          '‘പൂവേ, പൊലി പൊലി’ പാടിയൊരുങ്ങുവിൻ',
          'പൂവട ചുട്ടു നിരത്തീടുവിൻ.',
        ],
        [
          'പൊൻചിങ്ങമെത്തുന്നു; പൊൻവെയിലെത്തുന്നു',
          'പൊന്നോണമോടിയണഞ്ഞിടുന്നു.',
          '‘തിത്തകം തിത്തക’-മൊത്തുകളിക്കുവിൻ',
          'പുത്തരിവച്ചു വിളമ്പീടുവിൻ!',
        ],
      ],
      imageUrl: '/images/ml-ch7-oonjal.jpg',
      imageAlt: 'പൂക്കൾക്ക് നടുവിൽ ഊഞ്ഞാലാടുന്ന സന്തോഷമുള്ള കുട്ടി',
      secondaryImageUrl: '/images/ml-ch7-sippy.jpg',
      secondaryImageAlt: 'കവി സിപ്പി പള്ളിപ്പുറം',
    },
    wordMeanings: [
      { term: 'ചിങ്ങം', meaning: 'ആദ്യത്തെ മലയാളമാസം' },
      { term: 'പൊന്ന്', meaning: 'സ്വർണ്ണം' },
      { term: 'പാറുക', meaning: 'പറക്കുക' },
      { term: 'അന്തി', meaning: 'സന്ധ്യ' },
      { term: 'പാലിച്ചു', meaning: 'സംരക്ഷിച്ചു' },
    ],
    keyPoints: [
      'ചേരുമ്പടി: പൂവണിഞ്ഞത് ↔ ചെത്തിച്ചെടികൾ · പീലി നിവർത്തിയത് ↔ പൂക്കാലം · എങ്ങും നിരന്നത് ↔ പൂക്കളം · അന്തിക്ക് പാറുന്നത് ↔ മിന്നാമിനുങ്ങുകൾ',
      'അത്തം പത്തോണം (10 നാളുകൾ): അത്തം, ചിത്തിര, ചോതി, വിശാഖം, അനിഴം, തൃക്കേട്ട, മൂലം, പൂരാടം, ഉത്രാടം, തിരുവോണം.',
      'മലയാളമാസങ്ങൾ (12): ചിങ്ങം, കന്നി, തുലാം, വൃശ്ചികം, ധനു, മകരം, കുംഭം, മീനം, മേടം, ഇടവം, മിഥുനം, കർക്കടകം.',
      '‘പൂ’ ചേർത്ത വാക്കുകൾ: പൂമുല്ലവല്ലി, പൂമഴ, പൂമണം, പൂക്കാലം, പൂത്തുമ്പി, പൂവിളി, പൂക്കളം, പൂവട.',
    ],
    examples: [
      {
        title: 'ചേർത്തെഴുതാം',
        detail:
          'ചെത്തി + ചെടി — ചെത്തിച്ചെടി · പൂ + കാലം — പൂക്കാലം · പൂ + അട — പൂവട · പൂ + തുമ്പി — പൂത്തുമ്പി · പൊൻ + ഓണം — പൊന്നോണം',
        visualEmoji: '🧩',
      },
      {
        title: 'പൂക്കളും നിറവും',
        detail: 'തുമ്പ — വെള്ള · മുക്കുറ്റി — മഞ്ഞ · ചെത്തി — ചുവപ്പ്',
        visualEmoji: '🌼',
      },
      {
        title: 'പാടിരസിക്കാം — ചെമ്മനം ചാക്കോ',
        detail:
          'പായസമുണ്ടേ, പല കറിയുണ്ടേ · നാക്കില വച്ചു വിളമ്പീടാം · ഓണത്തപ്പാ, കുടവയരാ നല്ലോണംകൂടാൻ നീ വരുമോ?',
        visualEmoji: '🎵',
      },
      {
        title: 'കവിയെക്കുറിച്ച് — സിപ്പി പള്ളിപ്പുറം (ജനനം: 1943)',
        detail:
          'മലയാള ബാലസാഹിത്യത്തിൽ കുട്ടികൾക്കായി ഇരുന്നൂറോളം കൃതികൾ രചിച്ചു. ചെണ്ട, പൂരം, അപ്പൂപ്പൻതാടിയുടെ സ്വർഗ്ഗയാത്ര, ഒരിടത്ത് ഒരിടത്ത് ഒരു കുഞ്ഞുണ്ണി, ഉണ്ണികൾക്ക് ഗുരുദേവന്റെ നൂറ്റെട്ട് കഥകൾ, തത്തകളുടെ ഗ്രാമം എന്നിവ പ്രസിദ്ധങ്ങളാണ്. കേന്ദ്രസാഹിത്യ അക്കാദമി, കേരള സാഹിത്യ അക്കാദമി അവാർഡുകൾ നേടിയിട്ടുണ്ട്.',
        visualEmoji: '✍️',
      },
    ],
    funFact:
      'അത്തം മുതൽ തിരുവോണം വരെയുള്ള പത്ത് നാളുകളാണ് ഓണക്കാലം; ഇത് ‘അത്തം പത്തോണം’ എന്നറിയപ്പെടുന്നു.',
  },
  {
    id: 'ml-c4-ch8-venpiravu',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 8,
    kind: 'chapter',
    title: 'സഹനത്തിന്റെ വെൺപിറാവ്',
    subtitle: 'മലയാളം · പാഠം 8 · മദർ തെരേസ',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🕊️',
    storyIntro:
      'എല്ലാം സഹിക്കാനും പൊറുക്കാനുമുള്ള നല്ല മനസ്സുകൊണ്ട് ലോകമെങ്ങും സ്നേഹം പകർന്ന മദർ തെരേസയുടെ ജീവിതത്തിലെ കരുണയുടെ കഥ.',
    narrationText: 'പാഠം 8: സഹനത്തിന്റെ വെൺപിറാവ്.',
    storyContent: {
      imageUrl: '/images/ml-ch8-mother-teresa.jpg',
      imageAlt: 'ചോരക്കുഞ്ഞിനെ നെഞ്ചോടു ചേർത്ത് ചായക്കടയ്ക്ക് മുന്നിൽ നിൽക്കുന്ന മദർ തെരേസ',
      paragraphs: [
        'മദർ തെരേസ കൊൽക്കത്തയിൽ തന്റെ സേവനപ്രവർത്തനങ്ങൾ തുടങ്ങുന്നകാലം. ഒരു ചോരക്കുഞ്ഞിന്റെ കരച്ചിൽകേട്ട് ഒരു ദിവസം മദർ ഉറക്കത്തിൽ നിന്ന് ഞെട്ടിയുണർന്നു. മഠത്തിലെ ജനലിലൂടെ അവർ പുറത്തേക്കു നോക്കി. നേരം ഇനിയും പുലർന്നിട്ടില്ല.',
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'എങ്കിലും കുഞ്ഞിന്റെ കരച്ചിൽ മദറിനെ വല്ലാതെ വേദനിപ്പിച്ചു.',
          'അവർ വാതിൽ തുറന്ന് പുറത്തിറങ്ങി. അതാ, ഉമ്മറത്തിണ്ണയിൽ ഒരു കുഞ്ഞു കിടന്ന് കരയുന്നു! പഴന്തുണിയിൽ പൊതിഞ്ഞ നിലയിലാണ് കുഞ്ഞ് കിടന്നിരുന്നത്. തൊട്ടടുത്തെങ്ങും ആരെയും കാണുന്നില്ല. ആരോ മനഃപൂർവം കുഞ്ഞിനെ അവിടെ ഉപേക്ഷിച്ചു പോയതാണെന്ന് അവർക്ക് ബോധ്യമായി.',
          'കൂടുതലൊന്നും ചിന്തിക്കാതെ മദർ തെരേസ ആ പിഞ്ചോമനയെ വാരിയെടുത്ത് നെഞ്ചോടു ചേർത്തു. കുഞ്ഞിന് നന്നായി വിശക്കുന്നുണ്ടെന്ന് മദറിനു തോന്നി. ‘അല്പം ചൂടുപാലോ ചൂടുവെള്ളമോ എന്തെങ്കിലും കൊടുക്കണം. മഠത്തിലാണെങ്കിൽ ഒന്നും ഇരിപ്പില്ല. എന്തുചെയ്യും?’',
          'മദർ കുഞ്ഞിനേയും കൊണ്ട് കൊൽക്കത്തയിലെ തെരുവീഥിയിലൂടെ മുന്നോട്ടുനടന്നു. അവിടത്തെ ചായക്കടകളൊന്നും തുറന്നിട്ടില്ല. കുറച്ചുദൂരം നടന്നപ്പോഴാണ് ഒരു കട തുറന്ന് കടക്കാരൻ അടുപ്പിൽ തീ പൂട്ടുന്നത് കണ്ടത്. അതു കണ്ടപ്പോൾ മദറിന് സന്തോഷമായി.',
          '“കടക്കാരാ, ഈ ചോരക്കുഞ്ഞിന് വല്ലാത്ത വിശപ്പും ദാഹവുമുണ്ട്. അല്പം ചായയോ പാൽവെള്ളമോ എന്തെങ്കിലും കിട്ടിയാൽ നന്നായിരുന്നു” -മദർ അപേക്ഷിച്ചു.',
          '“എന്ത്!... കടയിൽ കച്ചവടംപോലും തുടങ്ങിയിട്ടില്ല. അതിനുമുമ്പ് ഭിക്ഷാടനത്തിന് വന്നിരിക്കുന്നോ? ഇറങ്ങിപ്പോടീ ഇവിടന്ന്!” -പാത്രത്തിൽ നിന്ന് ചൂടുവെള്ളം കോരി അയാൾ മദറിന്റെയും കുഞ്ഞിന്റേയും നേർക്ക് ഒഴിച്ചു! മദറിന്റെ മുഖത്തും ശരീരത്തിലും ചൂടുവെള്ളം വീണ് പൊള്ളി! കുഞ്ഞ് ഉറക്കെ കരയാൻ തുടങ്ങി.',
          'അപ്പോൾ മദർ പറഞ്ഞു: “സഹോദരാ, എനിക്ക് തരാനുള്ളത് നിങ്ങൾ കൃത്യമായി തന്നുകഴിഞ്ഞല്ലോ. ഇനി ആ കുഞ്ഞിനുള്ളതുകൂടി നൽകൂ; അല്പം ചൂടുപാൽ! അതുംകൂടി കിട്ടിയാൽ ഞാൻ പൊയ്ക്കൊള്ളാം.”',
        ],
      },
      {
        paragraphs: [
          'പക്ഷേ അയാളുടെ മനസ്സ് ആ കുഞ്ഞിന്റെ നേർക്ക് തീരെ അലിഞ്ഞില്ല. കരയുന്ന കുഞ്ഞിന്റെ മുഖം തന്റെ മുഖത്തോടു ചേർത്തുപിടിച്ചുകൊണ്ട് മദർ അടുത്ത ചായക്കട ലക്ഷ്യമാക്കി നടന്നുനീങ്ങി.',
          'മദർ തെരേസയുടെ ജീവിതത്തിലെ ഒരു ചെറിയ അനുഭവം മാത്രമാണിത്. ഇതുപോലെ എത്രയെത്ര വേദനിപ്പിക്കുന്ന സംഭവങ്ങൾ മദറിന്റെ ജീവിതത്തിൽ ഉണ്ടായിട്ടുണ്ട്!',
          'ഈ വിധത്തിൽ എല്ലാം സഹിക്കാനും പൊറുക്കാനുമുള്ള നല്ല മനസ്സാണ് അവരെ ഉയരങ്ങളിലേക്ക് നയിച്ചത്. സഹനത്തിന്റെ വെൺപിറാവുതന്നെയായിരുന്നു ആ അമ്മ.',
        ],
      },
    ],
    wordMeanings: [
      { term: 'ചോരക്കുഞ്ഞ്', meaning: 'ജനിച്ചുവീണ ശിശു' },
      { term: 'ബോധ്യമായി', meaning: 'മനസ്സിലായി' },
      { term: 'മഠം', meaning: 'താമസസ്ഥലം' },
      { term: 'മനഃപൂർവം', meaning: 'കരുതിക്കൂട്ടി' },
      { term: 'ഉമ്മറം', meaning: 'വീടിന്റെ മുൻഭാഗം' },
      { term: 'തെരുവീഥി', meaning: 'രണ്ടുവശത്തും കെട്ടിടങ്ങളുള്ള റോഡ്' },
      { term: 'ഭിക്ഷാടനം', meaning: 'പിച്ചതെണ്ടൽ' },
    ],
    keyPoints: [
      'സഹനത്തിന്റെയും കാരുണ്യത്തിന്റെയും പ്രതീകമായാണ് മദർ തെരേസയെ ‘സഹനത്തിന്റെ വെൺപിറാവ്’ എന്ന് വിളിക്കുന്നത്.',
      'പദക്കൂട്ടം: വിശപ്പ് — ആഹാരം — അമ്മ — സ്നേഹം — സന്തോഷം — ചിരി.',
    ],
    examples: [
      {
        title: 'പിരിച്ചെഴുതാം',
        detail:
          'വാരിയെടുത്ത് — വാരി + എടുത്ത് · ഞെട്ടിയുണർന്നു — ഞെട്ടി + ഉണർന്നു · പിഞ്ചോമന — പിഞ്ച് + ഓമന',
        visualEmoji: '✂️',
      },
      {
        title: 'വിഗ്രഹിച്ചെഴുതാം',
        detail:
          'പഴന്തുണി — പഴയ തുണി · ചായക്കട — ചായ വിൽക്കുന്ന കട · ഉമ്മറത്തിണ്ണ — ഉമ്മറത്തെ തിണ്ണ',
        visualEmoji: '🧩',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം',
        detail:
          'ലക്ഷ്യമാക്കി: മദർ അടുത്ത ചായക്കട ലക്ഷ്യമാക്കി നടന്നുനീങ്ങി. · വേദനിപ്പിച്ചു: കുഞ്ഞിന്റെ കരച്ചിൽ മദറിന്റെ മനസ്സിനെ വല്ലാതെ വേദനിപ്പിച്ചു.',
        visualEmoji: '📝',
      },
      {
        title: 'മാതൃകനോക്കി പദമെഴുതാം',
        detail:
          'മുന്നോട്ടുനടന്നു — മുന്നോട്ടു നോക്കിനടന്നു · വലത്തോട്ട് പോയി — വലത്തോട്ട് ഓടിപ്പോയി · മുകളിലേക്ക് കയറി — മുകളിലേക്ക് ചാടിക്കയറി',
        visualEmoji: '✨',
      },
      {
        title: 'വാക്യം മാറ്റിയെഴുതാം',
        detail:
          'അപ്പോഴാണ് മദറിന് സന്തോഷമായത് · അന്നേരമാണ് വലിയൊരു മഴ പെയ്തത് · അന്നാണ് ഇന്ത്യയ്ക്ക് സ്വാതന്ത്ര്യം ലഭിച്ചത് · ഇപ്പോഴാണ് ഒരു ബസ്സ് വന്നത്',
        visualEmoji: '🔄',
      },
      {
        title: 'ചൊല്ലി രസിക്കാം — ചെറിയാൻ കുനിയന്തോടത്ത്',
        detail:
          'തളിരിട്ടു, മലരിട്ടു കനിവിന്റെ കനിചൂടി / തണൽ വൃക്ഷമായ് നിന്നൊരമ്മ! / തെരുവിലുമോടകൾക്കരികിലും നിന്നുള്ള / നിഖിലർക്കും പ്രിയമാർന്നൊരമ്മ!',
        visualEmoji: '🎵',
      },
    ],
    funFact:
      'എല്ലാം സഹിക്കാനും പൊറുക്കാനുമുള്ള നല്ല മനസ്സാണ് മദർ തെരേസയെ ഉയരങ്ങളിലേക്ക് നയിച്ചത്.',
  },
  {
    id: 'ml-c4-ch9-icarus',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 9,
    kind: 'chapter',
    title: 'സൂര്യനിലേക്കു പറന്ന ഇക്കാരസ്',
    subtitle: 'മലയാളം · പാഠം 9 · ഡെയ്‌ഡാലസും ഇക്കാരസും',
    durationMin: 9,
    xpReward: 55,
    illustrationEmoji: '🪽',
    storyIntro:
      'തൂവലുകളും മെഴുകും ചേർത്ത ചിറകുകളുമായി ആകാശത്ത് പറന്നുയർന്ന ശില്പി ഡെയ്‌ഡാലസിന്റെയും മകൻ ഇക്കാരസിന്റെയും കഥ.',
    narrationText: 'പാഠം 9: സൂര്യനിലേക്കു പറന്ന ഇക്കാരസ്.',
    storyContent: {
      imageUrl: '/images/ml-ch9-daedalus-sculpting.jpg',
      imageAlt: 'മകൻ ഇക്കാരസിന്റെ സഹായത്തോടെ ശില്പം കൊത്തുന്ന ഡെയ്‌ഡാലസ്',
      paragraphs: [
        'ഗ്രീസിൽ പണ്ട് വളരെ പേരുകേട്ട ഒരു ശില്പി ഉണ്ടായിരുന്നു. ഡെയ്‌ഡാലസ് എന്നായിരുന്നു അയാളുടെ പേര്. ആരുടേയും കണ്ണും കരളും കവരുന്ന ശില്പങ്ങളാണ് ഡെയ്‌ഡാലസ് ഉണ്ടാക്കിയിരുന്നത്.',
        'ഒരിക്കൽ ക്രീറ്റ് ദ്വീപിലെ രാജാവായ മിനോസ് ഡെയ്‌ഡാലസിനെ തന്റെ കൊട്ടാരത്തിലേക്കു ക്ഷണിച്ചു. അവിടത്തെ ചില ശില്പവേലകൾ ചെയ്യിക്കാൻ വേണ്ടിയായിരുന്നു തിരുമേനി അയാളെ ക്ഷണിച്ചത്.',
        'ഡെയ്‌ഡാലസ് തന്റെ ഓമന മകനായ ഇക്കാരസിനേയും കൂട്ടികൊണ്ടാണ് രാജകൊട്ടാരത്തിലേക്കു ചെന്നത്.',
        'ഡെയ്‌ഡാലസ് പിറ്റേന്നുതന്നെ മകന്റെ സഹായത്തോടെ കൊട്ടാരത്തിലെ പണികൾ തുടങ്ങി. അയാളുടെ കരവിരുത് മിനോസ് രാജാവിനെ അത്ഭുതപ്പെടുത്തി.',
        '“ഡെയ്‌ഡാലസ് വളരെ പ്രതിഭാശാലിയായ ഒരു കലാകാരൻ തന്നെ. അയാൾ മെനഞ്ഞെടുക്കുന്ന ഓരോ ശില്പത്തിനും ജീവനുണ്ടെന്നേ നമുക്കു തോന്നൂ!” -രാജാവ് രാജ്ഞിയോടും അന്തേവാസികളോടും പറഞ്ഞു.',
      ],
    },
    extraPages: [
      {
        paragraphs: [
          'കൊട്ടാരത്തിലെ ശില്പവേലകൾ പൂർത്തിയാക്കി അയാൾ രാജാവിനോട് നാട്ടിലേക്കു തിരിച്ചുപോകാനുള്ള അനുവാദം ചോദിച്ചു. അപ്പോൾ രാജാവ് പറഞ്ഞു: ‘താങ്കളുടെ സാന്നിധ്യം ഈ നാടിനും കൊട്ടാരത്തിനും ഒരലങ്കാരമാണ്. അതുകൊണ്ട് കുറച്ചുനാൾകൂടി ഇവിടെ കഴിയാം.’',
          'രാജാവിന്റെ അഭ്യർത്ഥനയെ മാനിച്ച് കുറച്ചുനാൾകൂടി ക്രീറ്റിൽ കഴിഞ്ഞുകൂടാൻ ഡെയ്‌ഡാലസ് തീരുമാനിച്ചു.',
          'എന്നാൽ നിർഭാഗ്യമെന്നു പറയട്ടെ. എന്തോ നിസ്സാരകാര്യത്തിന്റെ പേരിൽ രാജാവ് ഡെയ്‌ഡാലസുമായി പിണങ്ങി.',
          '“നമുക്ക് അനിഷ്ടമുണ്ടാക്കിയ ഡെയ്‌ഡാലസിനേയും മകനേയും ഉടനെ തടവറയിൽ അടക്കു” -രാജാവ് കല്പിച്ചു.',
          'കല്പനകേട്ട രാജഭടന്മാർ അപ്പോൾത്തന്നെ അവരെ തടവറയിൽ അടച്ചുപൂട്ടി. എങ്കിലും ഡെയ്‌ഡാലസിന്റെ കലാഹൃദയം കണ്ടറിഞ്ഞ ക്രീറ്റിലെ രാജ്ഞി ഒരു ദിവസം ആരുമറിയാതെ തടവറ തുറന്ന് അയാളേയും മകനേയും മോചിപ്പിച്ചു.',
          'പക്ഷേ എന്തുകാര്യം? ക്രീറ്റ് ദ്വീപിനു പുറത്തേക്കു പോകാൻ ഡെയ്‌ഡാലസിനും മകനും കഴിഞ്ഞില്ല. ‘ഇവിടുന്നു രക്ഷപ്പെടാൻ എന്താണൊരുവഴി?’ ഡെയ്‌ഡാലസ് തലപുകഞ്ഞു ചിന്തിച്ചു.',
          'അപ്പോഴാണ് ആകാശത്തിലൂടെ ചിറകടിച്ചു പറന്നുനീങ്ങുന്ന പക്ഷികളെ ഡെയ്‌ഡാലസ് കണ്ടത്. ‘പക്ഷികളുടെ പറക്കൽ അയാളെ ആകർഷിച്ചു. പക്ഷികൾക്കുള്ളതുപോലെ രണ്ടു ചിറകുകളുണ്ടെങ്കിൽ ഇവിടെനിന്ന് പറന്നു രക്ഷപ്പെടാം.’ -അയാൾ മനസ്സിലുറപ്പിച്ചു.',
          'വൈകാതെ ഡെയ്‌ഡാലസും മകനും ചേർന്ന് ദ്വീപിൽ നിന്നും കിട്ടാവുന്നത്ര തൂവലുകളും മെഴുകും ശേഖരിച്ചു. ഡെയ്‌ഡാലസ് മെഴുകുകൊണ്ട് രണ്ടു ചിറകുകൾ ഉണ്ടാക്കി. ഇരുവരും ആ ചിറകുകൾ തങ്ങളുടെ ദേഹത്തോടു ചേർത്തുകെട്ടി. ‘ഭേഷ്!... മകനേ ഇനി നമുക്ക് പറക്കാം.’ ഡെയ്‌ഡാലസ് സന്തോഷത്തോടെ അറിയിച്ചു.',
        ],
      },
      {
        imageUrl: '/images/ml-ch9-icarus-flying.jpg',
        imageAlt: 'മെഴുകുചിറകുകളുമായി ആകാശത്തേക്കു പറക്കുന്ന ഡെയ്‌ഡാലസും ഇക്കാരസും',
        paragraphs: [
          'അച്ഛനും മകനും വലിയ ഉത്സാഹത്തോടെ പറക്കാനൊരുങ്ങി; “മകനേ ഇക്കാരസ്, നീ ഒരിക്കലും കൂടുതൽ ഉയരത്തിൽ പറക്കരുത്. അങ്ങനെ പറന്നാൽ സൂര്യന്റെ ചൂടേറ്റ് മെഴുകുരുകി ചിറകിന്റെ തൂവലുകൾ കൊഴിഞ്ഞുപോകും. അതുപോലെ തീരെ താഴ്ന്നും പറക്കരുത്. കടലിലെ തിരമാലകളടിച്ചാൽ ചിറകുകൾ നനഞ്ഞ് ഒട്ടിച്ചേരും. പിന്നെ നമുക്ക് പറക്കാൻ കഴിയാതെ വരും.”',
          'ഒട്ടും വൈകിയില്ല; ഡെയ്‌ഡാലസും ഇക്കാരസും അഴകുള്ള ചിറകുകൾ വീശി നീലാകാശത്തിലേക്ക് പറന്നുയർന്നു.',
          'കടലിനുമീതേ പറന്നപ്പോൾ ഇക്കാരസിന് നല്ല രസം തോന്നി. ഇനിയും കൂടുതൽ ഉയരത്തിൽ പറക്കണമെന്ന അതിമോഹം അവനെ പിടികൂടി. വെൺമേഘക്കൂട്ടങ്ങളേയും വാനമ്പാടികളേയും തോൽപ്പിച്ചുകൊണ്ട് അവൻ വീണ്ടും മേലോട്ടു കുതിച്ചു.',
          '“അരുത് മകനേ അരുത്, ഇനിയും ഉയർന്നാൽ വലിയ ആപത്താണ്” -പിതാവ് മകന് മുന്നറിയിപ്പു നൽകി. പക്ഷേ ആവേശഭരിതനായ മകൻ പിന്നേയും ഉയർന്നുപൊങ്ങി.',
          'കഷ്ടമേ കഷ്ടം! സൂര്യന്റെ കത്തിക്കാളുന്ന ചൂടേറ്റ് ഇക്കാരസിന്റെ മെഴുകുചിറകുകൾ ഉരുകിത്തീർന്നു. അവൻ കരിക്കടലിലേക്കു തലകുത്തിവീണു ‘ബ്ലൂം!’ താമസിയാതെ കടലിന്റെ അഗാധതയിലേക്ക് അവൻ താണുപോവുകയും ചെയ്തു.',
          '“ഹോ! ഞാൻ പറഞ്ഞത് ഇക്കാരസ് അനുസരിച്ചില്ല. അനുസരണയില്ലാത്തവന് നാശമല്ലാതെ എന്ത്?” -മകനെ നഷ്ടപ്പെട്ട വേദനയോടെ ഡെയ്‌ഡാലസ് തന്റെ ജന്മനാടിനെ ലക്ഷ്യമാക്കി പറന്നു.',
        ],
      },
    ],
    wordMeanings: [
      { term: 'ശില്പി', meaning: 'ശില്പം ഉണ്ടാക്കുന്നയാൾ' },
      { term: 'കവരുന്ന', meaning: 'സ്വന്തമാക്കുന്ന' },
      { term: 'കരവിരുത്', meaning: 'കൈപ്പണിയിലെ കഴിവ്' },
      { term: 'പ്രതിഭാശാലി', meaning: 'പ്രത്യേക ബുദ്ധിശക്തിയുള്ളയാൾ' },
      { term: 'അന്തേവാസികൾ', meaning: 'അകത്ത് താമസിക്കുന്നവർ' },
      { term: 'സാന്നിധ്യം', meaning: 'സാമീപ്യം' },
      { term: 'ദേഹം', meaning: 'ശരീരം' },
      { term: 'അഴക്', meaning: 'ഭംഗി' },
      { term: 'ആപത്ത്', meaning: 'അപകടം' },
      { term: 'അഗാധത', meaning: 'ആഴം' },
    ],
    keyPoints: [
      'വിപരീതപദം — ഭാഗ്യം × നിർഭാഗ്യം · ഇഷ്ടം × അനിഷ്ടം · പിണങ്ങി × ഇണങ്ങി',
      'എതിർലിംഗം — രാജാവ് ↔ രാജ്ഞി · കലാകാരൻ ↔ കലാകാരി · മകൻ ↔ മകൾ · അച്ഛൻ ↔ അമ്മ',
      'പര്യായം — കണ്ണ് : നേത്രം, നയനം, മിഴി · രാജാവ് : അരചൻ, നൃപൻ, ഭൂപൻ · മകൻ : സുതൻ, പുത്രൻ, തനയൻ · ആകാശം : മാനം, വാനം, വിണ്ണ് · സൂര്യൻ : ആദിത്യൻ, പകലോൻ, ദിവാകരൻ · കടൽ : ആഴി, സാഗരം, സമുദ്രം',
    ],
    examples: [
      {
        title: 'ബഹുവചനം',
        detail: 'പക്ഷി — പക്ഷികൾ · ശില്പം — ശില്പങ്ങൾ · ചിറക് — ചിറകുകൾ',
        visualEmoji: '🪶',
      },
      {
        title: 'ചേർത്തെഴുതാം',
        detail:
          'ആരും + അറിയാതെ — ആരുമറിയാതെ · എന്താണ് + ഒരു — എന്താണൊരു · മനസ്സിൽ + ഉറപ്പിച്ചു — മനസ്സിലുറപ്പിച്ചു · പറക്കാൻ + ഒരുങ്ങി — പറക്കാനൊരുങ്ങി',
        visualEmoji: '🧩',
      },
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം',
        detail:
          'അത്ഭുതപ്പെടുത്തി: സർക്കസ് കൂടാരത്തിലെ കാഴ്ചകൾ രാജാവിനെ അത്ഭുതപ്പെടുത്തി. · ആകർഷിച്ചു: പാർക്കിലെ കാഴ്ചകൾ കുട്ടികളെ ആകർഷിച്ചു. · ഉത്സാഹത്തോടെ: കുട്ടികൾ ഉത്സാഹത്തോടെ കലാമത്സരത്തിൽ പങ്കെടുത്തു.',
        visualEmoji: '📝',
      },
      {
        title: 'പദം മാറ്റിയെഴുതാം',
        detail:
          'മാർഗ്ഗം → വഴി · കിളികളുടെ → പക്ഷികളുടെ · അപകടമാണ് → ആപത്താണ്',
        visualEmoji: '✏️',
      },
    ],
    funFact:
      'ഗുണപാഠം: മുതിർന്നവരുടെ ഉപദേശം അനുസരിക്കണം; അതിമോഹവും അനുസരണക്കേടും ആപത്തിലേക്ക് നയിക്കും.',
  },
  {
    id: 'ml-c4-ch10-pularkalam',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 10,
    kind: 'poem',
    title: 'പുലർകാലം',
    subtitle: 'മലയാളം · പാഠം 10 · വെണ്ണിക്കുളം ഗോപാലക്കുറുപ്പ്',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🌅',
    storyIntro: 'പുലർകാലത്തിന്റെ സൗന്ദര്യവും അധ്വാനത്തിന്റെ മഹത്വവും വർണ്ണിക്കുന്ന വെണ്ണിക്കുളം ഗോപാലക്കുറുപ്പിന്റെ കവിത.',
    narrationText: 'പാഠം 10: പുലർകാലം.',
    poemContent: {
      subtitle: 'പാഠം 10',
      author: 'വെണ്ണിക്കുളം ഗോപാലക്കുറുപ്പ്',
      stanzas: [
        [
          'വെട്ടം വീണ കിഴക്കൻ ദിക്കിൽ',
          'കുട്ടിക്കതിരവനുയരുന്നു;',
          'ഇല്ലിപ്പോളിരുളൂഴിയിലെങ്ങും',
          'നല്ലൊരു വെള്ളി വെളിച്ചം ഹാ!',
        ],
        [
          'നിറയുകയായി നമ്മുടെ ചെവിയിൽ',
          'പറവകളുടെ കളസംഗീതം',
          'വാലുമിളക്കിപ്പൂവാലിപ്പശു-',
          'വാലയിൽ നിന്നു വിളിക്കുമ്പോൾ,',
        ],
        [
          'ചേലെഴുമൊരു ചെറുമൊന്തയിലങ്ങനെ',
          'പാലുകറക്കുകയാണമ്മ.',
          'കൊതിയൊടു മതിമതിയെന്നുവിലക്കി-',
          'ക്കൊച്ചുകിടാവിതാ തുള്ളുന്നു.',
        ],
        [
          'വലിയ തണുപ്പാണെങ്കിലുമച്ഛൻ',
          'വയലിൽപ്പണിയുണ്ടതു നോക്കാൻ',
          'വടിയുമെടുത്തു വടക്കുവശത്തെ-',
          'പ്പടികളിറങ്ങി നടക്കുന്നു.',
        ],
        [
          'വായിക്കാനുണ്ടേറെയെനിക്കും',
          'ഞാനും സഞ്ചിയഴിക്കട്ടെ',
          'നേരേ ജോലികൾ ചെയ്യാതാരും',
          'നേരം വെറുതെ കളയരുതേ',
        ],
      ],
      imageUrl: '/images/ml-ch10-pularkalam.jpg',
      imageAlt: 'പുലർകാലത്ത് പാല് കറക്കുന്ന അമ്മയും വയലിലേക്ക് പോകുന്ന അച്ഛനും വായിക്കാൻ തയ്യാറെടുക്കുന്ന കുട്ടിയും',
      secondaryImageUrl: '/images/ml-ch10-vennikkulam.jpg',
      secondaryImageAlt: 'കവി വെണ്ണിക്കുളം ഗോപാലക്കുറുപ്പ്',
      inlineNotes: [
        { term: 'കതിരവൻ', meaning: 'സൂര്യൻ' },
        { term: 'പറവ', meaning: 'പക്ഷി' },
        { term: 'ചേലെഴും', meaning: 'ഭംഗിയുള്ള' },
      ],
    },
    wordMeanings: [
      { term: 'കുട്ടിക്കതിരവൻ', meaning: 'ബാലസൂര്യൻ, പ്രഭാതസൂര്യൻ' },
      { term: 'ഊഴി', meaning: 'ഭൂമി' },
      { term: 'മൊന്ത', meaning: 'ഒരു പ്രത്യേക ആകൃതിയിലുള്ള പാത്രം' },
      { term: 'കതിരവൻ', meaning: 'സൂര്യൻ' },
      { term: 'പറവ', meaning: 'പക്ഷി' },
      { term: 'ചേലെഴും', meaning: 'ഭംഗിയുള്ള' },
    ],
    keyPoints: [
      'വിപരീതപദം — തണുപ്പ് × ചൂട് · കിഴക്ക് × പടിഞ്ഞാറ് · വടക്ക് × തെക്ക് · വലിയ × ചെറിയ',
      'പര്യായപദങ്ങൾ — സൂര്യൻ : കതിരോൻ, ആദിത്യൻ, പകലോൻ · ഭൂമി : ഊഴി, ധര, ധരിത്രി · അച്ഛൻ : താതൻ, ജനകൻ, പിതാവ് · അമ്മ : തായ, ജനനി, മാതാവ്',
    ],
    examples: [
      {
        title: 'പിരിച്ചെഴുതാം',
        detail:
          'പൂവാലിപ്പശു — പൂവാലി + പശു · കുട്ടിക്കതിരവൻ — കുട്ടി + കതിരവൻ · ചേലെഴും — ചേല് + എഴും · ഊഴിയിലെങ്ങും — ഊഴിയിൽ + എങ്ങും · മൊന്തയിലങ്ങനെ — മൊന്തയിൽ + അങ്ങനെ · ചെയ്യാതാരും — ചെയ്യാതെ + ആരും',
        visualEmoji: '✂️',
      },
      {
        title: 'പകരം പദം',
        detail: 'ഭംഗി → ചേല് · ഭൂമി → ഊഴി · വനം → കാട്',
        visualEmoji: '✏️',
      },
      {
        title: 'ചൊല്ലി രസിക്കാം',
        detail:
          'ഉള്ളൂർ: ഉറക്കം മതി; ചങ്ങാതീയുത്ഥാനം ചെയ്തിടാമിനി / എഴുന്നേറ്റിട്ടു വേണ്ടേ നാമെങ്ങോട്ടും സഞ്ചരിക്കുവാൻ? · മുതുകുളം ഗംഗാധരൻപിള്ള: മഴയും മഞ്ഞുമെന്നൊക്കെ മടിയൻമാരു ചൊല്ലുമ്പോൾ / മധുവും കൊണ്ടു ഞാനെന്നും മരത്തിൻ പോട്ടിലെത്തുന്നു.',
        visualEmoji: '🎵',
      },
      {
        title: 'കവിയെക്കുറിച്ച് — വെണ്ണിക്കുളം ഗോപാലക്കുറുപ്പ് (1902–1980)',
        detail:
          'കുളിർമ്മയും മാർദ്ദവവും മാധുര്യവുമുള്ള കവിതകൾ കൈരളിക്കു സമ്മാനിച്ചു. മാണിക്യവീണ, വെള്ളിത്താലം, മാനസപുത്രി, സരോവരം, കദളീവനം, കാമസുരഭി, കൈരളീകോശം എന്നിവ കൃതികളാണ്. കേരളസാഹിത്യ അക്കാദമി, കേന്ദ്രസാഹിത്യ അക്കാദമി അവാർഡുകൾ, സാഹിത്യകലാനിധി തുടങ്ങി നിരവധി ബഹുമതികൾ നേടി.',
        visualEmoji: '✍️',
      },
    ],
    funFact:
      '‘നേരേ ജോലികൾ ചെയ്യാതാരും നേരം വെറുതെ കളയരുതേ’ — സമയത്തിന്റെ വില പഠിപ്പിക്കുന്ന മനോഹരമായ പ്രഭാതകവിതയാണിത്.',
  },
  {
    id: 'ml-c4-ch11-daivathinte-kuppayam',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 11,
    kind: 'chapter',
    title: 'ദൈവത്തിന്റെ കുപ്പായം',
    subtitle: 'മലയാളം · പാഠം 11 · കാരൂർ നീലകണ്ഠപ്പിള്ള',
    durationMin: 9,
    xpReward: 55,
    illustrationEmoji: '👕',
    storyIntro:
      'സത്യസന്ധതയുടെ വില പഠിപ്പിക്കുന്ന കുട്ടപ്പന്റെയും അവന്റെ അമ്മയുടെയും ഹൃദയസ്പർശിയായ കഥ.',
    narrationText: 'പാഠം 11: ദൈവത്തിന്റെ കുപ്പായം.',
    storyContent: {
      paragraphs: [
        'എട്ടുവയസ്സുള്ള കുട്ടപ്പന് ആകെയുള്ളത് അമ്മയാണ്. ദീനക്കാരിയായ അമ്മയ്ക്ക് നന്നായി എഴുന്നേറ്റ് നടക്കാൻപോലും ആവില്ല. അതിനാൽ ആ കൊച്ചു കുടുംബത്തിന്റെ ചുമതല കുട്ടപ്പനാണ്.',
        'കുട്ടപ്പൻ തഴയോല കൊണ്ടുവന്നു കൊടുത്താൽ അമ്മ പായ മെടഞ്ഞുണ്ടാക്കും. കുട്ടപ്പൻതന്നെ അതു വിൽക്കാൻ പോകണം. കുറച്ചുദിവസമായി അമ്മയ്ക്ക് തീരെ എഴുന്നേൽക്കാൻ തന്നെ വയ്യ.',
        'അടുത്തുള്ള പുഴക്കടവിൽ വള്ളം തുഴയുന്ന പണിയാണ് കുട്ടപ്പന്. അതിരാവിലെ പോകും. ഇടയ്ക്ക് വീട്ടിലെത്തിയിട്ടുവേണം അമ്മയുടെ കാര്യങ്ങൾ അന്വേഷിക്കാൻ. വൈകുന്നേരം വരെ കടവിലെ വള്ളത്തിലിരുന്നാലേ യാത്രക്കാരെ കിട്ടുകയുള്ളൂ. കാര്യമായ വരുമാനമില്ലെങ്കിലും അവൻ ആ തൊഴിൽ ചെയ്യാതെ പറ്റില്ല. വലിയ വള്ളങ്ങളും മുതിർന്ന തുഴച്ചിൽക്കാരും ഉള്ളപ്പോൾ അവന് യാത്രക്കാരെ കിട്ടാൻ വിഷമമാണ്. അതുകൊണ്ടാണ് അതിരാവിലെ കടവിലേക്ക് പോകാമെന്നു വയ്ക്കുന്നത്.',
        'മഞ്ഞുപെയ്യുന്ന പ്രഭാതത്തിൽ കുട്ടപ്പൻ തണുത്തുവിറയ്ക്കും. ഒരു ബനിയൻ ഉണ്ടായിരുന്നെങ്കിലെന്ന് അവൻ മോഹിച്ചുപോകും. ‘അമ്മയുടെ ദീനത്തിനു മരുന്നു വാങ്ങാൻ തന്നെ എത്ര കാശാ ചെലവാകുന്നത്? രണ്ടണ വീതം സൂക്ഷിച്ചുവച്ച്, ഒരു ബനിയൻ മേടിച്ചിട്ടു തന്നെ കാര്യം’ എന്ന് വിചാരിച്ച് കുട്ടപ്പൻ തുഴയുമെടുത്ത് വള്ളത്തിൽ കയറി.',
        'അന്ന് തിരികെ വന്നപ്പോൾ കുട്ടപ്പന്റെ മുണ്ടും കീറി. കീറിയ മുണ്ട് സങ്കടത്തോടെ അമ്മയെ കാണിച്ചപ്പോൾ കേട്ടത് സാന്ത്വനവാക്കുകളാണ്. “ദൈവം എല്ലാം തരും മക്കളേ. നീ സങ്കടപ്പെടേണ്ട.”',
      ],
      inlineNotes: [
        { term: 'കടവ്', meaning: 'വള്ളം അടുക്കുന്ന സ്ഥലം' },
        { term: 'പ്രഭാതം', meaning: 'രാവിലെ' },
        { term: 'അണ', meaning: 'ഒരു പഴയ നാണയം (16 അണ - ഒരു രൂപ)' },
      ],
      inlineNotesAfterIndex: 4,
    },
    extraPages: [
      {
        imageUrl: '/images/ml-ch11-kuttappan.jpg',
        imageAlt: 'അമ്മയുടെ മുന്നിൽ വച്ച് കുട്ടപ്പന് പൊതി സമ്മാനമായി നൽകുന്ന യാത്രികൻ',
        paragraphs: [
          'പിറ്റേന്ന് അതിരാവിലെ വള്ളത്തിൽ വന്നു കയറിയ കുട്ടപ്പൻ കണ്ടത് ഒരു കടലാസു പൊതിയാണ്. അതഴിച്ചുനോക്കി. ‘ഒരു ഉടുപ്പും നിക്കറും.’ അവൻ അത് കൊണ്ടുപോയി അമ്മയെ കാണിച്ചു. “അമ്മേ, അമ്മ പറഞ്ഞതു നേരാ, ദൈവം എനിക്ക് ഉടുപ്പും നിക്കറും തന്നു.” കാര്യം മനസ്സിലാക്കിയ അമ്മ പറഞ്ഞു. “ഇത് നീയിടണ്ട, ഇതു ദൈവം തന്നതല്ല; പിശാച് തന്നതാ. നീയിത് വള്ളത്തിൽത്തന്നെ കൊണ്ടുവയ്ക്ക്. മറന്നുവച്ചവർ വന്ന് എടുത്തോണ്ടു പൊയ്ക്കൊള്ളും.”',
          'മനസ്സില്ലാമനസ്സോടെ അവൻ അതനുസരിച്ചു. ഒരു കൂട്ടുകാരൻ ഈ പൊതി കണ്ട് കാര്യം തിരക്കി. അവൻ കുട്ടപ്പനെ കളിയാക്കി. “നിനക്കു വേണ്ടേൽ എനിക്കു തന്നേരെ, ഞാൻ നാലണ തരാം.” ആ വാഗ്ദാനവും കുട്ടപ്പൻ നിരസിച്ചു.',
          'രണ്ടു ദിവസം കഴിഞ്ഞ് ഒരാൾ വള്ളത്തിൽവന്നു കയറി. അയാൾ പൊതിയെക്കുറിച്ച് അന്വേഷിച്ചു. കുട്ടപ്പന്റെ ജീവിത സാഹചര്യങ്ങളും സത്യസന്ധതയും മനസ്സിലാക്കിയ അയാൾ അവനോടൊപ്പം വീട്ടിലെത്തി. അമ്മയെ കണ്ടു. അമ്മയുടെ മുമ്പിൽ വച്ച് ആ പൊതി അവനു കൊടുത്തുകൊണ്ട് അയാൾ പറഞ്ഞു. “ഇതു നീയെടുത്തോ. നിന്റെ നേരിനുള്ള സമ്മാനമാണിത്.”',
          'അതുകേട്ട അമ്മ പറഞ്ഞു. “മോനേ, ഇപ്പോഴിതു ദൈവത്തിന്റെ കുപ്പായമായി. മോൻ മടിക്കാതെ മേടിച്ചോളൂ.” കുട്ടപ്പൻ സന്തോഷപൂർവം ആ പൊതി സ്വീകരിച്ചു.',
        ],
        author: 'കാരൂർ നീലകണ്ഠപ്പിള്ള',
        inlineNotes: [
          { term: 'വാഗ്ദാനം', meaning: 'വാക്കുകൊടുക്കൽ' },
          { term: 'നിരസിച്ചു', meaning: 'തള്ളിക്കളഞ്ഞു' },
        ],
        inlineNotesAfterIndex: 3,
      },
    ],
    wordMeanings: [
      { term: 'ദീനം', meaning: 'രോഗം' },
      { term: 'ചുമതല', meaning: 'ഉത്തരവാദിത്വം' },
      { term: 'തഴയോല', meaning: 'കൈതയുടെ ഇല, പായ നെയ്യുന്ന ഓല' },
      { term: 'സാന്ത്വനം', meaning: 'ആശ്വസിപ്പിക്കൽ' },
      { term: 'കടവ്', meaning: 'വള്ളം അടുക്കുന്ന സ്ഥലം' },
      { term: 'പ്രഭാതം', meaning: 'രാവിലെ' },
      { term: 'അണ', meaning: 'ഒരു പഴയ നാണയം (16 അണ - ഒരു രൂപ)' },
      { term: 'വാഗ്ദാനം', meaning: 'വാക്കുകൊടുക്കൽ' },
      { term: 'നിരസിച്ചു', meaning: 'തള്ളിക്കളഞ്ഞു' },
    ],
    keyPoints: [
      'വിപരീതപദം — നേര് × നുണ · നിരസിക്കുക × സ്വീകരിക്കുക · പ്രഭാതം × പ്രദോഷം',
      'പര്യായപദങ്ങൾ — വള്ളം : വഞ്ചി, തോണി, നൗക · പ്രഭാതം : ഉഷസ്സ്, വിഭാതം, കാല്യം',
    ],
    examples: [
      {
        title: 'ചേർത്തെഴുതാം',
        detail:
          'തഴ + ഓല — തഴയോല · തുഴയും + എടുത്ത് — തുഴയുമെടുത്ത് · ചെലവ് + ആകുന്നത് — ചെലവാകുന്നത്',
        visualEmoji: '🧩',
      },
      {
        title: 'വാക്യത്തിൽ എഴുതാം',
        detail:
          'ചുമതല: ദുരിതാശ്വാസപ്രവർത്തനങ്ങളുടെ ചുമതല വഹിക്കുന്നത് ജില്ലാ കളക്ടറാണ്. · മനസ്സില്ലാമനസ്സോടെ: മനസ്സില്ലാമനസ്സോടെയാണെങ്കിലും അവൻ അമ്മയുടെ വാക്ക് അനുസരിച്ചു. · നിരസിച്ചു: കൂട്ടുകാരന്റെ വാഗ്ദാനം കുട്ടപ്പൻ നിരസിച്ചു.',
        visualEmoji: '📝',
      },
      {
        title: 'മാതൃകപോലെ എഴുതാം (കാലങ്ങൾ)',
        detail:
          'നടന്നു — നടക്കുന്നു, നടക്കും · കയറി — കയറുന്നു, കയറും · ഇളകി — ഇളകുന്നു, ഇളകും · പറഞ്ഞു — പറയുന്നു, പറയും · പോയി — പോകുന്നു, പോകും · നിന്നു — നിൽക്കുന്നു, നിൽക്കും',
        visualEmoji: '⏱️',
      },
    ],
    funFact:
      'സത്യസന്ധതയാണ് ഏറ്റവും വലിയ സമ്പത്ത് — മാതൃകയായ ഓട്ടോഡ്രൈവർ രാജനും മറന്നുവച്ച പേഴ്സ് പോലീസ് സ്റ്റേഷനിൽ ഏല്പിച്ചു.',
  },
  {
    id: 'ml-c4-ch12-neramilla',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 12,
    kind: 'poem',
    title: 'നേരമില്ലുണ്ണിക്കു നേരമില്ല',
    subtitle: 'മലയാളം · പാഠം 12 · എടപ്പാൾ സി. സുബ്രഹ്മണ്യൻ',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🥭',
    storyIntro:
      'പ്രകൃതിയോടൊത്ത് കളിക്കാനും രസിക്കാനും സമയമില്ലാത്ത ഇന്നത്തെ കുട്ടികളുടെ ലോകം വരച്ചുകാട്ടുന്ന എടപ്പാൾ സി. സുബ്രഹ്മണ്യന്റെ കവിത.',
    narrationText: 'പാഠം 12: നേരമില്ലുണ്ണിക്കു നേരമില്ല.',
    poemContent: {
      subtitle: 'പാഠം 12',
      author: 'എടപ്പാൾ സി. സുബ്രഹ്മണ്യൻ',
      stanzas: [
        [
          'നേരമില്ലുണ്ണിക്കു നേരമില്ല',
          'നേരമ്പോക്കോതുവാൻ നേരമില്ല',
          'മുറ്റത്തെ മാവിന്റെ തോളിലൊന്നേറുവാൻ',
          'മാവിലൊന്നാടുവാൻ നേരമില്ല',
        ],
        [
          'തുമ്പിയെക്കൊണ്ടൊരു കല്ലെടുപ്പിക്കുവാൻ',
          'തുമ്പപ്പൂവൊന്നു പറിച്ചിടുവാൻ',
          'നാലുകാൽ നാട്ടിയൊരോലപ്പുരകെട്ടി',
          'കഞ്ഞിവെച്ചീടുവാൻ നേരമില്ല',
        ],
        [
          'നെല്ലിമരത്തിലേക്കാഞ്ഞൊന്നെറിയുവാൻ',
          'കല്ലെടുത്താലമ്മ കണ്ണുരുട്ടും',
          'ഊഞ്ഞാലുകെട്ടാൻ തുടങ്ങിയാലമ്മയെൻ',
          'തുടയിലടിക്കുവാനോടിയെത്തും',
        ],
        [
          'ഒരുതുളളിപ്പുതുമഴയെങ്ങാനും കൊള്ളുകിൽ',
          'ഒരുപാടു ചീത്തപറയുമച്ഛൻ',
          'അപ്പൂപ്പൻതാടിയോടൊപ്പം നടക്കുകിൽ',
          'അപ്പൂപ്പൻപോലും വഴക്കിടുന്നു',
        ],
        [
          'മണ്ണപ്പം ചുട്ടുകളിക്കുവാൻ പാടില്ല',
          'മണ്ണിരയെയൊന്നു തൊട്ടുകൂടാ',
          'പൂമ്പാറ്റയോടൊന്നു പുന്നാരംചൊല്ലുവാൻ',
          'പൂവാടിയൊന്നിലും ചെന്നുകൂടാ',
        ],
        [
          'നേരമില്ലുണ്ണിക്കു നേരമില്ല;',
          'നേരമ്പോക്കോതുവാൻ നേരമില്ല.',
        ],
      ],
      imageUrl: '/images/ml-ch12-neramilla.jpg',
      imageAlt: 'മാവിന്റെ ചുവട്ടിലെ ഊഞ്ഞാലിന് അരികിൽ പുസ്തകം വായിക്കുന്ന കുട്ടി',
      secondaryImageUrl: '/images/ml-ch12-edappal.jpg',
      secondaryImageAlt: 'കവി എടപ്പാൾ സി. സുബ്രഹ്മണ്യൻ',
      inlineNotes: [
        { term: 'നേരമ്പോക്ക്', meaning: 'തമാശ' },
        { term: 'ഒരുപാട്', meaning: 'ഒത്തിരി' },
        { term: 'ഓലപ്പുര', meaning: 'ഓല കൊണ്ടുള്ള വീട്' },
        { term: 'പൂവാടി', meaning: 'പൂന്തോട്ടം' },
      ],
    },
    wordMeanings: [
      { term: 'ഓതുക', meaning: 'പറയുക' },
      { term: 'പുന്നാരം ചൊല്ലുക', meaning: 'കൊഞ്ചിപ്പറയുക' },
      { term: 'വാടി', meaning: 'തോട്ടം' },
      { term: 'നേരമ്പോക്ക്', meaning: 'തമാശ' },
      { term: 'ഒരുപാട്', meaning: 'ഒത്തിരി' },
      { term: 'ഓലപ്പുര', meaning: 'ഓല കൊണ്ടുള്ള വീട്' },
      { term: 'പൂവാടി', meaning: 'പൂന്തോട്ടം' },
    ],
    keyPoints: [
      'പര്യായപദങ്ങൾ — മുറ്റം : അങ്കണം, ചത്വരം, അജിരം · പൂന്തോട്ടം : പൂവാടി, ആരാമം, ഉദ്യാനം',
      'ചേരുന്നത് ചേർത്തു വായിക്കാം — തോളിലേറാൻ ↔ മാവ് · നാലുകാൽ നാട്ടിയത് ↔ ഓലപ്പുര · പുന്നാരം ചൊല്ലുവാൻ ↔ പൂമ്പാറ്റ · കല്ലെടുപ്പിക്കാൻ ↔ തുമ്പി',
    ],
    examples: [
      {
        title: 'ചേർത്തെഴുതാം',
        detail:
          'നേരം + ഇല്ല = നേരമില്ല · തുമ്പ + പൂവ് = തുമ്പപ്പൂവ് · ഓല + പുര = ഓലപ്പുര · മണ്ണ് + ഇര = മണ്ണിര · മണ്ണ് + അപ്പം = മണ്ണപ്പം',
        visualEmoji: '🧩',
      },
      {
        title: 'വിഗ്രഹിച്ചെഴുതാം',
        detail:
          'തുമ്പപ്പൂവ് — തുമ്പയുടെ പൂവ് · മണ്ണിര — മണ്ണിലെ ഇര · മണ്ണപ്പം — മണ്ണുകൊണ്ടുള്ള അപ്പം',
        visualEmoji: '🔍',
      },
      {
        title: 'കവിയെക്കുറിച്ച് — എടപ്പാൾ സി. സുബ്രഹ്മണ്യൻ',
        detail:
          'ലാസ്കോ കവിതാപുരസ്കാരം, പി.ടി.ബി പുരസ്കാരം, അക്ഷയപുസ്തകനിധി പുരസ്കാരം തുടങ്ങി നിരവധി പുരസ്കാരങ്ങൾ നേടി. ഉണ്ണിമോഹങ്ങൾ, അരം ഹരം അക്ഷരം, മാനത്തെ പൂക്കൾ, നേരമില്ലുണ്ണിക്ക്, കുഞ്ഞാമൃതം എന്നിവ കൃതികളാണ്.',
        visualEmoji: '✍️',
      },
    ],
    funFact:
      'പ്രകൃതിയിലെ ചെറിയ സന്തോഷങ്ങളായ മാവിൽ കയറുന്നതും പൂമ്പാറ്റയെ കാണുന്നതും മഴ നനയുന്നതും കുട്ടിക്കാലത്തിന്റെ വിലപ്പെട്ട ഓർമ്മകളാണ്.',
  },
  {
    id: 'ml-c4-ch13-chachaji-pashu',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 13,
    kind: 'chapter',
    title: 'ചാച്ചാജിയും പൂവാലിപ്പശുവും',
    subtitle: 'മലയാളം · പാഠം 13',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🐄',
    storyIntro:
      'മിണ്ടാപ്രാണികളോട് ചാച്ചാജിക്ക് (ജവഹർലാൽ നെഹ്റു) ഉണ്ടായിരുന്ന അളവില്ലാത്ത കാരുണ്യം വിവരിക്കുന്ന മനോഹരമായ സംഭവം.',
    narrationText: 'പാഠം 13: ചാച്ചാജിയും പൂവാലിപ്പശുവും.',
    storyContent: {
      imageUrl: '/images/ml-ch13-chachaji-cow.jpg',
      imageAlt: 'പരിക്കേറ്റ പശുവിനെ ഗ്രാമവാസികൾക്കൊപ്പം ചാച്ചാജി ശുശ്രൂഷിക്കുന്നത്',
      paragraphs: [
        'ഒരിക്കൽ ചാച്ചാജി ഒരു തിരഞ്ഞെടുപ്പുസമ്മേളനത്തിൽ പ്രസംഗിക്കുന്നതിനായി കാറിൽ യാത്രചെയ്യുകയായിരുന്നു. കൃത്യസമയത്ത് എത്താനുള്ള താല്പര്യംകൊണ്ട് വളരെ തിടുക്കത്തിലായിരുന്നു യാത്ര. അന്നത്തെ ദിവസം അദ്ദേഹം തന്നെയാണ് കാറോടിച്ചിരുന്നത്.',
        'സമ്മേളനത്തിൽ പ്രസംഗിക്കേണ്ട മറ്റു ചില നേതാക്കന്മാരും കാറിലുണ്ടായിരുന്നു. വൈകുന്നേരമായപ്പോൾ ചാച്ചാജിയും ചങ്ങാതിമാരും ഗോതമ്പുവയലുകൾ നിറഞ്ഞ ഒരു ഗ്രാമപ്രദേശത്തെത്തി. എന്തുപറയാൻ! ഒട്ടും പ്രതീക്ഷിക്കാതെ ഒരു പുള്ളിപ്പശു ചാടിയോടിവന്ന് കാറിലിടിച്ചു. അത് തെറിച്ച് തൊട്ടടുത്തു വയലിലേക്ക് വീണു!',
        'ചാച്ചാജി പെട്ടെന്ന് വണ്ടി നിറുത്തി ചാടിയിറങ്ങി. അദ്ദേഹം പശുവിന്റെ അരികിലേക്ക് ഓടിച്ചെന്നു. അപ്പോഴേക്കും ഗ്രാമവാസികളും അവിടെ തിങ്ങിക്കൂടി. പശുവിന്റെ പേടിച്ചരണ്ട കരച്ചിൽ കേട്ട് ചാച്ചാജി കാറിലിരുന്നവരോട് പറഞ്ഞു. “ഇതിന് വല്ലാതെ വേദനിക്കുന്നുണ്ടെന്ന് തോന്നുന്നു. എല്ലാവരും താഴെയിറങ്ങ്. നമുക്ക് വേണ്ട ശുശ്രൂഷകൾ ചെയ്യാം.”',
      ],
      inlineNotes: [
        { term: 'തിടുക്കത്തിൽ', meaning: 'വേഗത്തിൽ' },
        { term: 'ചങ്ങാതിമാർ', meaning: 'കൂട്ടുകാർ' },
      ],
      inlineNotesAfterIndex: 2,
    },
    extraPages: [
      {
        paragraphs: [
          'അദ്ദേഹം പറഞ്ഞതനുസരിച്ച് കാറിലുണ്ടായിരുന്ന നേതാക്കന്മാരെല്ലാം പുറത്തിറങ്ങി. എല്ലാവരും ചേർന്ന് പശുവിനെ ശുശ്രൂഷിക്കാൻ തുടങ്ങി. കുറേ കഴിഞ്ഞപ്പോൾ പശു ചാടിയെഴുന്നേറ്റ് ഉഷാറായി നിന്നു.',
          'അപ്പോഴേക്കും പശുവിന്റെ ഉടമസ്ഥനും അവിടെയെത്തി. ഇന്ത്യയുടെ പ്രധാനമന്ത്രിയാണ് തങ്ങളുടെ മുന്നിൽ നിൽക്കുന്നതെന്ന് ഇതിനകം അവിടെ കൂടിയിരുന്നവർ മനസ്സിലാക്കി കഴിഞ്ഞിരുന്നു.',
          'ഉടമസ്ഥൻ പശുവിനെ നന്നായി പരിശോധിച്ചിട്ടു പറഞ്ഞു. “ഇവൾക്ക് കാര്യമായ പരുക്കൊന്നും ഉള്ളതായി തോന്നുന്നില്ല. ഇനിവേണ്ട ചികിത്സ ഞാൻ ചെയ്തോളാം. അങ്ങ് സമ്മേളനസ്ഥലത്തേക്കു പൊയ്ക്കോളൂ.”',
          'അതുകേട്ടതോടെ എല്ലാവർക്കും സമാധാനമായി. ചാച്ചാജിയുടെ കൂടെയുണ്ടായിരുന്ന നേതാക്കന്മാരെല്ലാം വണ്ടിയിൽ കയറി. എങ്കിലും ചാച്ചാജിക്ക് അപ്പോഴും പശുവിനെക്കുറിച്ചുള്ള വേവലാതി മാറിയിരുന്നില്ല. അതിന്റെ ഉടമസ്ഥന്റെ പേരും വിലാസവുമൊക്കെ എഴുതിവാങ്ങിച്ച ശേഷമാണ് അദ്ദേഹം വണ്ടിയിൽ കയറിയത്.',
          'കാറോടിച്ചു പോകുമ്പോഴും ആ മിണ്ടാപ്രാണിയെക്കുറിച്ചുള്ള നൊമ്പരം അദ്ദേഹത്തിന്റെ മനസ്സിനെ വല്ലാതെ അലട്ടിക്കൊണ്ടിരുന്നു. പിറ്റേന്ന് രാവിലെ ചാച്ചാജി തന്റെ സെക്രട്ടറിയായ ഹരിയെ വിളിച്ചിട്ടു പറഞ്ഞു.',
          '“ഹരീ, ഇതാ, ഒരു മേൽവിലാസം! ഇതിലുള്ള മേൽവിലാസക്കാരനെ കണ്ടുപിടിച്ച് ഈ മുപ്പതുരൂപ ഇന്നുതന്നെ അയാളെ ഏല്പിക്കണം. ഇന്നലെ പരിക്കുപറ്റിയ പശുവിന്റെ ചികിത്സക്കായി ഞാൻ തന്നയച്ചതാണെന്നും പറയണം. ചാച്ചാജിയുടെ അളവില്ലാത്ത ഈ കാരുണ്യം എല്ലാവരേയും അതിശയിപ്പിച്ചു.”',
        ],
        inlineNotes: [
          { term: 'ശുശ്രൂഷിക്കാൻ', meaning: 'പരിചരിക്കാൻ' },
          { term: 'അതിശയിപ്പിച്ചു', meaning: 'വിസ്മയിപ്പിച്ചു, അദ്ഭുതപ്പെടുത്തി' },
        ],
        inlineNotesAfterIndex: 5,
      },
    ],
    wordMeanings: [
      { term: 'ശുശ്രൂഷ', meaning: 'പരിചരണം' },
      { term: 'ഉഷാർ', meaning: 'ഉണർവ്വ്' },
      { term: 'വേവലാതി', meaning: 'പരിഭ്രമം' },
      { term: 'തിടുക്കത്തിൽ', meaning: 'വേഗത്തിൽ' },
      { term: 'ചങ്ങാതിമാർ', meaning: 'കൂട്ടുകാർ' },
      { term: 'അതിശയിപ്പിച്ചു', meaning: 'വിസ്മയിപ്പിച്ചു, അദ്ഭുതപ്പെടുത്തി' },
    ],
    keyPoints: [
      'പര്യായപദങ്ങൾ — പശു : ഗോവ്, പയ്യ്, ധേനു · വയൽ : പാടം, കണ്ടം, വിളനിലം · കരച്ചിൽ : രോദനം, നിലവിളി, വിലാപം',
      'അപരനാമങ്ങൾ — ചാച്ചാജി : ജവഹർലാൽ നെഹ്റു · ബാപ്പുജി : മഹാത്മാഗാന്ധി · നേതാജി : സുഭാഷ് ചന്ദ്ര ബോസ്',
    ],
    examples: [
      {
        title: 'മാതൃകനോക്കി ചേർത്തെഴുതാം',
        detail:
          'പുള്ളി + പശു = പുള്ളിപ്പശു · പേടിച്ച് + അരണ്ട = പേടിച്ചരണ്ട · അളവ് + ഇല്ലാത്ത = അളവില്ലാത്ത',
        visualEmoji: '🧩',
      },
      {
        title: 'വാക്യത്തിൽ എഴുതാം',
        detail:
          'തിടുക്കത്തിൽ: സ്കൂളിൽ ബെല്ലടിക്കാൻ നേരമായതിനാൽ റാണി തിടുക്കത്തിൽ നടന്നു. · പേടിച്ചരണ്ട: പുലിയെ കണ്ടു പേടിച്ചരണ്ട മനുഷ്യൻ ബോധം കെട്ടു വീണു. · അളവില്ലാത്ത: അമ്മയുടെ സ്നേഹം അളവില്ലാത്തതാണ്.',
        visualEmoji: '📝',
      },
      {
        title: 'വാക്യം മാറ്റിയെഴുതാം',
        detail:
          'പേരും വിലാസവുമൊക്കെ എഴുതിവാങ്ങിയശേഷം അദ്ദേഹം വണ്ടിയിൽ കയറി. · ഗൃഹപാഠങ്ങളെല്ലാം നന്നായി ചെയ്തശേഷം അവൻ കുളിക്കാൻ പോയി. · കൈയും മുഖവും നന്നായി കഴുകിയശേഷം അവൾ ആഹാരം കഴിക്കാൻ തുടങ്ങി.',
        visualEmoji: '🔄',
      },
    ],
    funFact:
      'കൃത്യനിഷ്ഠ നല്ല ഗുണമാണ് — എന്നാൽ അതിനോടൊപ്പം കരുണയും ശ്രദ്ധയും കൂടി ഉണ്ടാകണമെന്നാണ് ഈ കഥ നമ്മെ പഠിപ്പിക്കുന്നത്.',
  },
  {
    id: 'ml-c4-ch14-metro-yatra',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 14,
    kind: 'chapter',
    title: 'മാളുട്ടിയുടെ മെട്രോയാത്ര',
    subtitle: 'മലയാളം · പാഠം 14 · കത്ത്',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🚇',
    storyIntro:
      'കൊച്ചി മെട്രോയിലൂടെയുള്ള ആഹ്ലാദകരമായ യാത്രയുടെ വിശേഷങ്ങൾ കൂട്ടുകാരി ശോഭികയ്ക്ക് കത്തായി എഴുതുന്ന മാളുട്ടി.',
    narrationText: 'പാഠം 14: മാളുട്ടിയുടെ മെട്രോയാത്ര.',
    storyContent: {
      imageUrl: '/images/ml-ch14-metro-station.jpg',
      imageAlt: 'കൊച്ചി മെട്രോ ട്രെയിനിന് അരികിൽ കൈവീശി നിൽക്കുന്ന മാളുട്ടി',
      paragraphs: [
        '01/01/2021 · ആലുവ',
        'പ്രിയപ്പെട്ട ശോഭികേ,',
        'എന്തൊക്കെയുണ്ട് വിശേഷങ്ങൾ? കുറേനാളായി നിന്റെ കത്തുകളൊന്നും കിട്ടുന്നില്ല. എപ്പോഴും ഫോൺ വിളിക്കുന്ന സ്വഭാവം എനിക്കില്ലെന്ന് നിനക്കറിയാമല്ലോ. ഇടയ്ക്കിടെ കത്തെഴുതണം. കത്തെഴുത്ത്, സ്നേഹത്തെ ഊട്ടിയുറപ്പിക്കുന്ന വലിയൊരു കണ്ണിയാണ്. അത് നീ ഉപേക്ഷിച്ചുകളയരുത്.',
        'ഞങ്ങൾ ഇന്നലെ മെട്രോ ട്രെയിനിൽ യാത്ര നടത്തി. അതിന്റെ വിശേഷങ്ങൾ നിന്നെ അറിയിക്കാനാണ് ഈ കത്തെഴുതുന്നത്.',
        'നീ കേരളത്തിന്റെ തലസ്ഥാന നഗരിയിലാണെന്നു പറഞ്ഞിട്ടെന്തുകാര്യം? വലിയ ട്രെയിനുകളൊക്കെ ഉണ്ടെങ്കിലും നിങ്ങൾക്ക് ഞങ്ങളുടേതു പോലെ മെട്രോ ട്രെയിനുകൾ ഇല്ലല്ലോ. ഡൽഹിയിൽ നിന്നു വന്ന മനുഅങ്കിളാണ് വളരെ നിർബന്ധമായി ഞങ്ങളെ മെട്രോ ട്രെയിനിൽ ഊരുചുറ്റാൻ കൊണ്ടുപോയത്. അങ്കിൾ ഡൽഹിയിൽ നിത്യേന ജോലിക്കുപോകുന്നത് മെട്രോയിലാണ്. അങ്കിളിന് മെട്രോ ട്രെയിനുകളെക്കുറിച്ച് നന്നായറിയാം.',
        'എന്നോടൊപ്പം മെട്രോ ട്രെയിനിൽ യാത്ര ചെയ്യാൻ മനു അങ്കിളും എന്റെ അച്ഛനമ്മമാരും വിനുചേട്ടനും ഉണ്ടായിരുന്നു. വളരെ ആഹ്ലാദകരമായിരുന്നു ഞങ്ങളുടെ യാത്ര.',
      ],
      inlineNotes: [
        { term: 'ഊട്ടിയുറപ്പിക്കുക', meaning: 'നന്നായി ബലപ്പെടുത്തുക' },
        { term: 'ഊരുചുറ്റാൻ', meaning: 'നാട്ടിൽ കറങ്ങാൻ' },
        { term: 'നിത്യേന', meaning: 'എന്നും, പതിവായി' },
      ],
      inlineNotesAfterIndex: 5,
    },
    extraPages: [
      {
        imageUrl: '/images/ml-ch14-metro-track.jpg',
        imageAlt: 'ഉയർന്ന പാളത്തിലൂടെ ഓടുന്ന കൊച്ചി മെട്രോ ട്രെയിൻ',
        paragraphs: [
          'കൊച്ചി മെട്രോയെക്കുറിച്ച് അങ്കിൾ ഒത്തിരി കാര്യങ്ങൾ എനിക്കു പറഞ്ഞുതന്നു. കൊച്ചിമെട്രോ ആരംഭിക്കുന്ന ആലുവ സ്റ്റേഷനിൽ നിന്നാണ് ഞങ്ങൾ യാത്ര തുടങ്ങിയത്. ആലുവ മുതൽ തൃപ്പൂണിത്തുറയിലെ പേട്ട വരെ നീണ്ടു നിൽക്കുന്ന ഒന്നാം ഘട്ട മെട്രോയിൽ ഇരുപത്തിരണ്ട് സ്റ്റേഷനുകളുണ്ട്. 1300 തൂണുകളാണ് കൊച്ചി മെട്രോയെ താങ്ങി നിറുത്തുന്നത്.',
          'പരിസ്ഥിതി സൗഹൃദമായാണ് ഓരോ സ്റ്റേഷനും ക്രമീകരിച്ചിട്ടുള്ളത്. ഓരോ സ്റ്റേഷനിൽ ഇറങ്ങുമ്പോഴും ഒരു ശീതളച്ഛായയിൽ എത്തുന്നതോന്നലാണ് ഞങ്ങൾക്കുണ്ടായത്. വൈദ്യുതിയിലാണ് മെട്രോ ഓടുന്നത്. സാധാരണ ട്രെയിനുകളുടേതുപോലെ ഒച്ചയോ ബഹളമോ ചൂളം വിളിയോ ഒന്നും മെട്രോ ട്രെയിനിനില്ല. പാളത്തിലൂടെ ഒഴുകി നീങ്ങുന്ന ഒരു സുന്ദരനാണ് ഈ മെട്രോ കുട്ടൻ!',
          'ഒരു ട്രെയിന് മൂന്നുകോച്ചുകളാണുള്ളത്. ഓരോ സ്റ്റേഷനിലും എത്തുമ്പോൾ വാദ്യ മേളങ്ങളുടെ അകമ്പടിയോടെയാണ് ട്രെയിനിന്റെ വാതിൽ തുറക്കുന്നത്. ഈ അനുഭവങ്ങൾ ഞങ്ങളെ കോരിത്തരിപ്പിച്ചു. ഓരോ സ്റ്റേഷനും ഹൃദയഹാരിയായ ചിത്രങ്ങൾകൊണ്ട് മോടിയിൽ അലങ്കരിച്ചിട്ടുണ്ട്.',
          'കൊച്ചി മെട്രോയുടെ വിശേഷങ്ങൾ നിരത്തിയാൽ വായിച്ചുവായിച്ച് നീ വല്ലാതെ വിഷമിച്ചുപോകും. അതുകൊണ്ട് തൽക്കാലം നിറുത്തട്ടെ. മെട്രോയുടെ കൂടുതൽ വിശേഷങ്ങൾ പിന്നീടൊരിക്കൽ എഴുതാം. നിനക്കും വീട്ടുകാർക്കും സുഖമെന്നു കരുതട്ടെ. മറുപടി എഴുതാൻ ഒട്ടും മടികാണിക്കരുത്.',
          'എന്ന്, സ്വന്തം മാളുട്ടി · സ്വീകർത്താവ്: ശോഭിക പി. എസ്., കാരുണ്യനിവാസ്, പാളയം, തിരുവനന്തപുരം -34',
        ],
        inlineNotes: [
          { term: 'ഹൃദയഹാരി', meaning: 'ഹൃദയത്തെ ആകർഷിക്കുന്ന' },
          { term: 'കോരിത്തരിപ്പിക്കുക', meaning: 'രോമാഞ്ചമണിയിക്കുക' },
        ],
        inlineNotesAfterIndex: 4,
      },
    ],
    wordMeanings: [
      { term: 'ശീതളം', meaning: 'തണുത്തത്' },
      { term: 'ഛായ', meaning: 'തണൽ' },
      { term: 'അകമ്പടി', meaning: 'കൂടെപ്പോകൽ, സാന്നിധ്യം' },
      { term: 'മോടി', meaning: 'ഭംഗി' },
      { term: 'ഊട്ടിയുറപ്പിക്കുക', meaning: 'നന്നായി ബലപ്പെടുത്തുക' },
      { term: 'ഊരുചുറ്റാൻ', meaning: 'നാട്ടിൽ കറങ്ങാൻ' },
      { term: 'നിത്യേന', meaning: 'എന്നും, പതിവായി' },
      { term: 'ഹൃദയഹാരി', meaning: 'ഹൃദയത്തെ ആകർഷിക്കുന്ന' },
      { term: 'കോരിത്തരിപ്പിക്കുക', meaning: 'രോമാഞ്ചമണിയിക്കുക' },
    ],
    keyPoints: [
      'വിപരീതപദം — ഉപേക്ഷ × ശ്രദ്ധ · ശീതളം × ഉഷ്ണം · ആരംഭം × അവസാനം · മടി × ഉത്സാഹം',
      'മാതൃകനോക്കി പിരിച്ചെഴുതാം — ഊട്ടിയുറപ്പിക്കുന്ന : ഊട്ടി + ഉറപ്പിക്കുന്ന · എന്നോടൊപ്പം : എന്നോട് + ഒപ്പം · പിന്നീടൊരിക്കൽ : പിന്നീട് + ഒരിക്കൽ',
    ],
    examples: [
      {
        title: 'വാക്യത്തിൽ പ്രയോഗിക്കാം',
        detail:
          'ഊട്ടിയുറപ്പിക്കുന്ന: ദേശസ്നേഹം ഊട്ടിയുറപ്പിക്കുന്നതിൽ ദേശീയ പതാകയ്ക്ക് പങ്കുണ്ട്. · ഊരുചുറ്റാൻ, ആഹ്ലാദകരം, കോരിത്തരിപ്പിച്ചു എന്നീ വാക്കുകൾ ഉപയോഗിച്ച് വാക്യങ്ങൾ ഉണ്ടാക്കാം.',
        visualEmoji: '📝',
      },
      {
        title: 'കവിതകൾ ചൊല്ലി രസിക്കാം',
        detail:
          'മഴയും കാറ്റും വെയിലും മഞ്ഞും / കുളിരും കൂസാതെ / വഴിതെറ്റാതൊരു പിഴപറ്റാതിതു / പായും പാളത്തിൽ — എൻ. കെ. ദേശം · ചാടിലുരുണ്ടു താഴത്ത് / ഓടിക്കേറി മാനത്ത് / വേഗം പോവതു നിന്നെപ്പോൽ / വേറെ വാഹനമേതുണ്ട്? — ഏവൂർ പരമേശ്വരൻ',
        visualEmoji: '🎵',
      },
    ],
    funFact:
      'വൈദ്യുതിയിൽ ഓടുന്ന കൊച്ചി മെട്രോ പരിസ്ഥിതി സൗഹൃദമാണ് — ഓരോ സ്റ്റേഷനും മനോഹരമായ ചിത്രങ്ങളാൽ അലങ്കരിച്ചിരിക്കുന്നു!',
  },
  {
    id: 'ml-c4-ch15-mazha-kanda-kutti',
    subjectId: 'malayalam',
    classLevel: 4,
    chapterNumber: 15,
    kind: 'poem',
    title: 'മഴ കണ്ട കുട്ടി',
    subtitle: 'മലയാളം · പാഠം 15 · ബാലാമണിയമ്മ (സോപാനം)',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🌧️',
    storyIntro:
      'മഴത്തുള്ളികളിലും ചെമ്മൺമുറ്റത്തെ വെള്ളത്തിലും തത്തിച്ചാടാൻ കൊതിക്കുന്ന ഉണ്ണിയുടെ നിഷ്കളങ്കമായ സന്തോഷം വരച്ചുകാട്ടുന്ന ബാലാമണിയമ്മയുടെ കവിത.',
    narrationText: 'പാഠം 15: മഴ കണ്ട കുട്ടി.',
    poemContent: {
      subtitle: 'പാഠം 15 · സോപാനം',
      author: 'ബാലാമണിയമ്മ',
      stanzas: [
        [
          '“അമ്മേ വരൂ വരൂ വെക്കം വെളിയിലേ-',
          'യ്ക്കല്ലെങ്കിലിമ്മഴ തോർന്നുപോമേ,',
          'എന്തൊരാഹ്ലാദമാ മുറ്റത്തടിക്കടി',
          'പൊന്തുന്ന വെള്ളത്തിൽ തത്തിച്ചാടാൻ.”',
        ],
        [
          'എൻമകൻ ചിക്കെന്നടുക്കളയുൾപ്പൂകി-',
          'യിമ്മട്ടുഘോഷിച്ചാൻ വീണ്ടും വീണ്ടും.',
          'പിന്തിരി, ഞ്ഞുണ്ണിയെക്കണ്ടപ്പോളെൻ മന-',
          'സ്സെന്തിനോ തെല്ലു നടുങ്ങിപ്പോയി!',
        ],
        [
          'ചിന്നിക്കിടക്കും തൽക്കൂന്തൽച്ചുരുളുകളിൽ',
          'മിന്നിനിൽക്കുന്നു മഴത്തുള്ളികൾ.',
          'ആർദ്രമാം മുറ്റത്തെച്ചെമ്മണ്ണുക്കാൽകളി-',
          'ലാകവെപറ്റിപ്പിടിച്ചിരിപ്പൂ.',
        ],
        [
          'ഭാവം പകർന്നു ഞാൻ വെമ്പിയെഴുന്നേറ്റു-',
          'തൂവെള്ളച്ചേല പിടയ്ക്കുംവണ്ണം.',
          '“ഈ മഴയത്തിനിപോയെങ്കിൽ” -നിർത്തി ഞാൻ',
          'ഓമനയോടി മറഞ്ഞാനെങ്ങോ!',
        ],
      ],
      imageUrl: '/images/ml-ch15-mazha-kutti.jpg',
      imageAlt: 'മഴ നഞ്ഞ് മുറ്റത്തെ വെള്ളത്തിൽ തത്തിച്ചാടി കളിക്കുന്ന സന്തോഷവാനായ കുട്ടി',
      secondaryImageUrl: '/images/ml-ch15-balamaniamma.jpg',
      secondaryImageAlt: 'കവിയമ്മ ബാലാമണിയമ്മ',
      inlineNotes: [
        { term: 'വെക്കം', meaning: 'വേഗം' },
        { term: 'പൊന്തുന്ന', meaning: 'ഉയരുന്ന' },
        { term: 'ചിക്കെന്ന്', meaning: 'പെട്ടെന്ന്' },
        { term: 'ഉൾപ്പൂകി', meaning: 'ഉള്ളിലെത്തി' },
        { term: 'തൂവെള്ളച്ചേല', meaning: 'നല്ല വെളുത്ത വസ്ത്രം' },
      ],
    },
    wordMeanings: [
      { term: 'അടിക്കടി', meaning: 'മേൽക്കുമേൽ' },
      { term: 'കൂന്തൽ', meaning: 'തലമുടി' },
      { term: 'ആർദ്രം', meaning: 'നനവുള്ളത്' },
      { term: 'വെമ്പുക', meaning: 'തിടുക്കപ്പെടുക' },
      { term: 'വെക്കം', meaning: 'വേഗം' },
      { term: 'പൊന്തുന്ന', meaning: 'ഉയരുന്ന' },
      { term: 'ചിക്കെന്ന്', meaning: 'പെട്ടെന്ന്' },
      { term: 'ഉൾപ്പൂകി', meaning: 'ഉള്ളിലെത്തി' },
      { term: 'തൂവെള്ളച്ചേല', meaning: 'നല്ല വെളുത്ത വസ്ത്രം' },
    ],
    keyPoints: [
      'പര്യായപദങ്ങൾ — മഴ : മാരി, വൃഷ്ടി, വർഷം · വെള്ളം : തോയം, വാരി, ജലം · തലമുടി : കൂന്തൽ, കേശം, വേണി',
      'ചേരുന്നത് ചേർത്തു വായിക്കാം — എന്തൊരാഹ്ലാദം ↔ വെള്ളത്തിൽ തത്തിച്ചാടാൻ · ഉണ്ണിയെക്കണ്ടപ്പോൾ ↔ തെല്ല് നടുങ്ങിപ്പോയി · കൂന്തൽച്ചുരുളുകളിൽ ↔ മഴത്തുള്ളികൾ · ചെമ്മണ്ണക്കാൽകളിൽ ↔ പറ്റിപ്പിടിച്ചിരിപ്പൂ · ഭാവം പകർന്നു ഞാൻ ↔ വെമ്പിയെഴുന്നേറ്റു',
    ],
    examples: [
      {
        title: 'മാതൃകനോക്കി ചേർത്തെഴുതാം',
        detail:
          'നടുങ്ങി + പോയി = നടുങ്ങിപ്പോയി · മഴ + തുള്ളികൾ = മഴത്തുള്ളികൾ · പറ്റി + പിടിച്ച് + ഇരിപ്പൂ = പറ്റിപ്പിടിച്ചിരിപ്പൂ · തൂ + വെള്ള + ചേല = തൂവെള്ളച്ചേല',
        visualEmoji: '🧩',
      },
      {
        title: 'കവിയമ്മയെക്കുറിച്ച് — ബാലാമണിയമ്മ (1909–2004)',
        detail:
          'മലയാള കവിതയിൽ അമ്മമഹത്വം ഉയർത്തിപ്പിടിച്ച കവിയമ്മയാണ് ബാലാമണിയമ്മ. നാലപ്പാട്ട് കുടുംബാംഗമായ അവരുടെ സ്വദേശം പുന്നയൂർക്കുളമാണ്. അമ്മ, കുടുംബിനി, പ്രഭാങ്കുരം, ഊഞ്ഞാലിന്മേൽ, കളിക്കൊട്ട, സോപാനം, നൈവേദ്യം എന്നിവ പ്രധാന കൃതികളാണ്. കേരളസാഹിത്യ അക്കാദമി അവാർഡ്, കേന്ദ്രസാഹിത്യ അക്കാദമി അവാർഡ്, ആശാൻ പ്രൈസ്, വള്ളത്തോൾ അവാർഡ്, സരസ്വതി സമ്മാൻ, എഴുത്തച്ഛൻ പുരസ്കാരം, പത്മഭൂഷൺ തുടങ്ങിയ അംഗീകാരങ്ങൾ നേടിയിട്ടുണ്ട്.',
        visualEmoji: '✍️',
      },
    ],
    funFact:
      'മലയാള കവിതയിൽ ‘അമ്മമഹത്വത്തിന്റെ കവയിത്രി’ എന്നറിയപ്പെടുന്ന ബാലാമണിയമ്മയുടെ ‘സോപാനം’ എന്ന കൃതിയിലെ മനോഹര കവിതയാണിത്.',
  },

  {
    id: 'eng-c1-t3-clever-fred',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 3',
    chapterNumber: 1,
    title: 'Clever Fred',
    subtitle: 'Story reading, opposites, rhyming words & a / an',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🐸',
    storyIntro:
      'Tony the tiger is very hungry and catches Fred, a fat frog. Read the story to find out how clever Fred gets away!',
    narrationText:
      'English Chapter 1: Clever Fred. Tony, the tiger, is feeling hungry. He is looking for food and meets Fred the clever frog.',
    getSetGo: {
      prompt: 'Find these things in the puzzle: sugarcane, banana, honey, carrot, nuts, grass.',
      paragraphs: [
        'Look at the friendly animals below — rabbit, bear, squirrel, cow, and elephant!',
      ],
      imageUrl: '/images/c1-clever-fred-animals.jpg',
      imageAlt: 'Rabbit, bear, squirrel, cow, and elephant smiling on the grass',
      questions: [
        'Talk to your partner. What do these animals like to eat?',
        'Rabbit → carrot · Bear → honey · Squirrel → nuts · Cow → grass · Elephant → sugarcane · Monkey → banana',
      ],
    },
    storyContent: {
      intro: 'Read how hungry Tony the tiger meets Fred, the clever frog.',
      imageUrl: '/images/c1-clever-fred-pond.jpg',
      imageAlt: 'Tony the tiger holding Fred the frog near a pond with two frogs splashing',
      paragraphs: [
        'Tony, the tiger, is feeling hungry. He is looking for food. He roars loudly.',
        'TONY: I am very hungry. I want to eat something.',
        'Tony roams around the forest. He reaches a pond. He sees many frogs.',
        'TONY: Oh, what a lot of frogs! I will catch the fat one. He cannot run away from me!',
        'Tony pounces on Fred, a fat frog, and catches him.',
        'FRED: Please wait, Mr Tiger. I am not clean. I have dirt on me. Let me wash myself. Then you can eat me.',
        'TONY: Go and wash yourself. Come back soon. I am very hungry.',
        'Tony is happy. He would like to eat a clean, fat frog.',
      ],
      panels: [
        {
          imageUrl: '/images/c1-clever-fred-catch.jpg',
          imageAlt: 'Tony the tiger licking his lips while holding Fred the frog',
          paragraphs: [
            '“Please wait, Mr Tiger. I am not clean. I have dirt on me. Let me wash myself. Then you can eat me.”',
          ],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-clever-fred-splash.jpg',
        imageAlt: 'Fred the frog jumping into the pond with a big splash',
        paragraphs: [
          'Fred jumps into the pond and swims away.',
          'FRED: Bye, Mr Tiger. Thank you for letting me go!',
          'Tony is still waiting for Fred to come back. Don’t you think Fred was clever?',
        ],
      },
      {
        imageUrl: '/images/c1-clever-fred-room.jpg',
        imageAlt: 'Family living room scene showing an apple, cup, umbrella, orange, ball, ice cream, mango, and elephant picture',
        paragraphs: [
          'Word Wise — Say these “oo” words aloud: boon, moon, noon, spoon, cool, fool, pool, school.',
          'Opposites: hot ↔ cold · open ↔ shut · big ↔ small · down ↔ up.',
          'Rhyming Words: catch–match · place–race · eat–seat · clean–green · bat–mat.',
          'Grammar Fun — Articles (a / an): Use “an” before vowel sounds (a, e, i, o, u): an apple, an umbrella, an orange, an ice cream, an elephant, an egg, an ant, an ostrich.',
          'Use “a” before consonant sounds: a cup, a ball, a mango, a tiger, a rainbow, a horse, a cat, a pencil, a kite.',
        ],
      },
      {
        imageUrl: '/images/c1-clever-fred-peacock.jpg',
        imageAlt: 'Colourful peacock with sentences about the peacock',
        paragraphs: [
          'Write Well — Read about the peacock:',
          'The peacock is a beautiful bird. It has long, colourful feathers. It eats seeds and worms. It loves the rain. It spreads its feathers and dances in the rain. I love the peacock.',
          'Speak Well — Ask your partner: “Do you like to read stories?” “Yes, I do. Do you play football?” “No, I don’t.” Words to use: read books, go for a walk, dance, write a letter, sing, have an ice cream.',
        ],
      },
      {
        imageUrl: '/images/c1-clever-fred-tiger.jpg',
        imageAlt: 'Roaring tiger standing on a rock in the jungle',
        paragraphs: [
          'Write about the tiger (Word box: big · wild · roar · stripes · jungle):',
          '1. The tiger is a wild animal.',
          '2. It has black stripes.',
          '3. It is big.',
          '4. It lives in a jungle.',
          '5. It roars loudly.',
        ],
      },
    ],
    keyPoints: [
      'Fred used his clever thinking to stay safe and escape into the pond.',
      'Use “an” before vowel sounds (a, e, i, o, u) and “a” before consonant sounds.',
      'Opposites: hot/cold, open/shut, big/small, down/up.',
      'Always be polite when a guest visits home — welcome them and serve water and snacks.',
    ],
    examples: [
      { title: 'Tony', detail: 'A hungry tiger roaming the forest', visualEmoji: '🐯' },
      { title: 'Fred', detail: 'A clever fat frog who jumps away', visualEmoji: '🐸' },
      { title: 'a / an', detail: 'an apple, an egg · a cup, a ball', visualEmoji: '🔤' },
    ],
    funFact:
      'Words with “oo” like moon, spoon, cool, and pool all share the same long “oo” sound!',
  },
  {
    id: 'eng-c1-t3-free-happy',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 3',
    chapterNumber: 2,
    title: 'Free and Happy',
    subtitle: 'Story reading, caring for animals, helpers & verbs (-ing / -ed)',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🕊️',
    storyIntro:
      'Alex and Anna visit a pet shop and see sad birds trapped in cages. Read how Grandfather helps set the birds free!',
    narrationText:
      'English Chapter 2: Free and Happy. Alex and Anna walked to the pet shop and helped free the caged birds.',
    getSetGo: {
      prompt: 'Circle the animals that you would like to keep as pets.',
      paragraphs: [
        'Look at the animals below: lion, fish, dog, pigeon, mouse, rabbit, cat, duck, whale, and elephant.',
      ],
      imageUrl: '/images/c1-free-happy-pets.jpg',
      imageAlt: 'Lion, fish, dog, pigeon, mouse, rabbit, cat, duck, whale, and elephant',
      questions: [
        'Talk to your partner. What do these animals like to eat?',
        'Friendly pets: dog, cat, rabbit, fish · Wild animals belong in nature: lion, whale, elephant.',
      ],
    },
    storyContent: {
      intro: 'Read what Alex and Anna saw at the pet shop.',
      imageUrl: '/images/c1-free-happy-shop.jpg',
      imageAlt: 'Alex and Anna smiling at dogs, cats, and rabbits at the pet shop',
      paragraphs: [
        'Alex and Anna wanted a pet. Alex wanted a dog. Anna wanted a white kitten.',
        'Alex and Anna walked to the pet shop. There they saw dogs, cats and rabbits. Alex and Anna liked them.',
        'They also saw some cages. There were parakeets in small cages. There were white and grey pigeons in a big cage. They could not fly. They looked sad.',
        'Alex and Anna did not like to see the birds in cages. Alex was angry. Anna began to cry.',
        'Alex and Anna walked home. They told their grandfather what they had seen. Grandfather said, “Let us go to the shop.”',
      ],
      panels: [
        {
          imageUrl: '/images/c1-free-happy-cages.jpg',
          imageAlt: 'Sad pigeons and parakeets in cages with Anna crying and Alex looking angry',
          paragraphs: [
            '“They could not fly. They looked sad. Alex was angry. Anna began to cry.”',
          ],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-free-happy-release.jpg',
        imageAlt: 'Alex, Anna, and Grandfather opening the cages as white, yellow, and green birds fly away happily',
        paragraphs: [
          'Alex, Anna and Grandfather went to the pet shop.',
          'Grandfather said to the shopkeeper, “I want to buy these birds.” The shopkeeper gave him the birds with the cages. Grandfather paid him.',
          'Grandfather told the shopkeeper, “You should not keep birds in cages.”',
          '“I am sorry, Sir! I will never sell birds now!” said the shopkeeper.',
          'Alex, Anna and Grandfather came out of the shop. They opened the doors of all the cages. The birds hopped out one by one. They flew away happily. How did Alex and Anna feel?',
        ],
      },
      {
        imageUrl: '/images/c1-free-happy-zoo.jpg',
        imageAlt: 'Zoo entrance with a monkey in a tree, bear, elephant, and giraffe',
        paragraphs: [
          'Word Wise — Say these “a” words aloud: bark, car, far, last, bath, fast, park, path.',
          'Who works where? Farmer → field · Doctor → hospital · Teacher → school · Policeman → police station · Postman → post office.',
          'Unscramble Animals: PHANTELE → elephant · NAKES → snake · COCKPEA → peacock · RROWSPA → sparrow.',
          'Pronouns & Sentences: My father’s name is Vinod. He is a doctor. I love him. Sona has been to a fair. She has not been to a zoo. We will take her to the zoo.',
        ],
      },
      {
        imageUrl: '/images/c1-free-happy-kitchen.jpg',
        imageAlt: 'Family in the kitchen: girl eating, boy drinking, father cooking, cat sleeping under table',
        paragraphs: [
          'Grammar Fun — Verbs (-ing words): The girl is eating. The boy is drinking. Father is cooking. The cat is sleeping. (More -ing words: reading, singing.)',
          'Yesterday Words (-ed): We can change most today words into yesterday words by adding -ed: clean → cleaned, help → helped, climb → climbed, brush → brushed, wash → washed, walk → walked, talk → talked, pack → packed.',
        ],
      },
      {
        imageUrl: '/images/c1-free-happy-park.jpg',
        imageAlt: 'Children playing in a sunny park with three trees, red kites, bicycle, and Grandma feeding squirrels',
        paragraphs: [
          'Speak Well — “What did you do yesterday evening?” “I read a book. And what did you do?” “Oh! I sang and danced with my friends.” Words to use: rode my bicycle, played in the park, listened to a story, played hide-and-seek.',
          'Write Well — Park Picture: There are three trees in the park. The kites are red. The children are flying a kite, riding a bicycle, and playing. Grandma is feeding the squirrels.',
        ],
      },
      {
        imageUrl: '/images/c1-free-happy-values.jpg',
        imageAlt: 'Boy opening a birdcage to let colourful birds fly free',
        paragraphs: [
          'Do and Learn — Three Trees: Mango, Pine, Coconut · Three Animals: Lion, Tiger, Zebra.',
          'Values — Caring for Animals: Animals are living things. They too feel pain, happy, and sad. Never keep animals in cages, never throw stones at them, never pull a dog’s tail — and always be kind and feed birds!',
        ],
      },
    ],
    keyPoints: [
      'Birds and animals feel pain, happiness, and sadness just like us.',
      'We can add -ed to many today words to make yesterday words (climb → climbed, wash → washed).',
      'Action words ending in -ing tell what someone is doing right now (eating, drinking, cooking, sleeping).',
      'Helpers work in special places: farmer in a field, doctor in a hospital, teacher in a school, policeman at a police station, postman at a post office.',
    ],
    examples: [
      { title: 'Alex & Anna', detail: 'Felt sad for the caged birds', visualEmoji: '👧' },
      { title: 'Grandfather', detail: 'Bought the birds and set them free', visualEmoji: '👴' },
      { title: 'Action Words', detail: 'eating, drinking · climbed, washed', visualEmoji: '✍️' },
    ],
    funFact:
      'Adding just two letters “-ed” turns today words like walk, talk, and pack into yesterday words: walked, talked, and packed!',
  },
  {
    id: 'eng-c1-t3-little-bird-song',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 3',
    chapterNumber: 0,
    kind: 'poem',
    title: "A Little Bird's Song",
    subtitle: 'Poem by Margaret Rose',
    durationMin: 4,
    xpReward: 35,
    illustrationEmoji: '🐦',
    storyIntro:
      'Listen to the sweet song of a little brown bird sitting high up in a tree!',
    narrationText:
      "English Poem: A Little Bird's Song by Margaret Rose.",
    poemContent: {
      subtitle: 'Ribbon Term 3 · Poem',
      stanzas: [
        [
          'Sometimes I’ve seen,',
          'Sometimes I’ve heard,',
          'Up in the tree',
          'A little bird.',
          'Singing a song,',
          'A song to me,',
          'A little brown bird',
          'Up in the tree.',
        ],
        [
          'Sometimes he stays,',
          'Sometimes he sings,',
          'Then to the wind',
          'He spreads his wings,',
          'Flying away,',
          'Away from me,',
          'A little brown bird',
          'Up in the tree.',
        ],
      ],
      author: 'Margaret Rose',
      imageUrl: '/images/c1-bird-song-bird.jpg',
      imageAlt: 'A happy little brown bird singing on a leafy branch with a smiling caterpillar',
      secondaryImageUrl: '/images/c1-bird-song-boy.jpg',
      secondaryImageAlt: 'A smiling boy wearing a cap looking up at the singing bird',
    },
    keyPoints: [
      'A little brown bird sits up in the tree and sings a song to the poet.',
      'When he spreads his wings, he flies away into the wind.',
      'Fun names you can give the little bird: Jumbo, Tinu, Snowy, Browny, Chitku, Paul.',
    ],
    examples: [
      { title: 'Swan', detail: 'White — likes to swim in the pond', visualEmoji: '🦢' },
      { title: 'Sparrow', detail: 'Brown — likes to fly in the sky', visualEmoji: '🐦' },
      { title: 'Peacock', detail: 'Blue — likes to dance in the rain', visualEmoji: '🦚' },
    ],
    funFact:
      'Margaret Rose wrote this gentle poem about watching and listening to a little bird right outside in a tree!',
  },
  {
    id: 'eng-c1-t3-dear-animal-day',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 3',
    chapterNumber: 3,
    title: 'Dear Animal Day',
    subtitle: 'Fancy Dress Day, plurals (-es), compound words & describing words',
    durationMin: 10,
    xpReward: 60,
    illustrationEmoji: '🦁',
    storyIntro:
      'It is Fancy Dress Day in school — Dear Animal Day! Read how Ben, Kirti, and Fatima dress up as a lion, a rabbit, and a zebra.',
    narrationText:
      'English Chapter 3: Dear Animal Day. Today was Fancy Dress Day in school. Ms Iyer asked everyone to dress up as animals.',
    getSetGo: {
      prompt: 'Which of these do you do in school? Put a tick (✓) or a cross (✗).',
      paragraphs: [
        'In school: eat lunch with friends, celebrate Fancy Dress Day, play in the playground, and colour together.',
      ],
      imageUrl: '/images/c1-animal-day-school.jpg',
      imageAlt: 'Six scenes comparing school activities and home activities',
      questions: [
        'At home: chat with grandparents on the sofa and hang wet clothes to dry.',
      ],
    },
    storyContent: {
      intro: 'Read how Ben gets ready for Dear Animal Day!',
      imageUrl: '/images/c1-animal-day-ben.jpg',
      imageAlt: 'Mummy painting lion whiskers on Ben wearing a brown lion costume with a thick mane',
      paragraphs: [
        'Today, Mummy did not have to wake up Ben. He got up on his own! He got up early too. He woke up his parents. Ben was very happy. It was Fancy Dress Day in school.',
        'Ms Iyer was Ben’s teacher. She had asked the children to dress up as animals. The show was named Dear Animal Day.',
        'Ben brushed his teeth. He had a bath. Papa took out Ben’s brown pyjamas and jacket. Ben wanted to dress up as a lion. He loved lions.',
        'Mummy cut chart paper into a round shape. She cut out a circle in the middle. She pasted brown wool over it. The lion had a thick mane now! Then, she painted whiskers on Ben’s face. Ben was a lion! Roar!',
      ],
      panels: [
        {
          imageUrl: '/images/c1-animal-day-kirti.jpg',
          imageAlt: 'Papa putting white rabbit ears made from chart paper onto Kirti',
          paragraphs: [
            'Ben took out his books from his school bag. It was a “no books” day today. Papa packed Ben’s lunch box. Mummy filled up his water bottle. Ben ran out happily. Honk! Honk! There was Ben’s bus!',
            'Kirti wanted to dress up as a rabbit. She loved rabbits. They are soft and cute, she told her friends. Papa got a white T-shirt and white leggings for her. He cut out two long ears from chart paper. Granny painted pink marks on them.',
          ],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-animal-day-fatima.jpg',
        imageAlt: 'Amma helping Fatima put on a zebra mask and newspaper dress painted with black stripes',
        paragraphs: [
          'Kirti was a little bunny! Hop, Hop! Hoppity, Hop! She hopped all around the house. What a lovely rabbit she was!',
          'Fatima wanted to dress up as a zebra. She helped Amma paint black zebra stripes on old newspaper. Amma made a long dress from it. Fatima painted a white paper bag for the face. Abba made holes for her eyes, nose and mouth. Amma helped Fatima dress up.',
          'Fatima, Ben and Kirti reached school. They held hands and ran to their classroom. Their friends had dressed up as peacocks, elephants and cows. Some had dressed up as tigers, giraffes, horses, monkeys and parakeets. They were happy to see one another. You could hear roars, moos and neighs! They danced, hopped, jumped and ran around.',
        ],
      },
      {
        imageUrl: '/images/c1-animal-day-class.jpg',
        imageAlt: 'Ms Iyer smiling at Ben, Kirti, and Fatima dressed as a lion, rabbit, and zebra in the classroom',
        paragraphs: [
          'Ms Iyer said, “I am so proud of my class!” She gave storybooks to all those who took part. Everyone was happy!',
        ],
      },
      {
        imageUrl: '/images/c1-animal-day-compounds.jpg',
        imageAlt: 'Compound words grid with ladybird, seahorse, watermelon, sunflower, football, butterfly, blackboard, and rainbow',
        paragraphs: [
          'Word Wise — Say these “ea” words aloud: cream, dream, scream, team, eat, leaf, read, seal.',
          'One and Many (-es): bus → buses · class → classes · bench → benches · brush → brushes · watch → watches · box → boxes · glass → glasses · dish → dishes.',
          'Compound Words: lady + bird = ladybird · sea + horse = seahorse · water + melon = watermelon · sun + flower = sunflower · foot + ball = football · butter + fly = butterfly · black + board = blackboard · rain + bow = rainbow.',
        ],
      },
      {
        imageUrl: '/images/c1-animal-day-spot-kirti.jpg',
        imageAlt: 'Three children standing — Kirti is the tall girl in the middle wearing a green dress and red hairband',
        paragraphs: [
          'People Who Help Us: pilot (flies an aeroplane) · tailor (stitches clothes) · carpenter (makes tables & chairs) · farmer (grows food) · potter (makes clay pots).',
          'Capital Letters: Special names always start with a capital letter — Maya, Hyderabad, Bhutan, Ajay.',
          'Describing Words (Adjectives): Words that tell us more about a naming word — red/beautiful rose, small/pink house, soft/white rabbit, red/sharp pencil, happy children, pretty flowers, brown dog, tiny mouse.',
          'Speak Well: “May I come in, please?” “Yes, you may.” “Thank you.” (drink water, wash my hands, pack my bag, borrow a book).',
          'Spot Kirti: Kirti is the tall girl with black hair, a green dress, a red hairband, and a sweet smile!',
        ],
      },
      {
        imageUrl: '/images/c1-animal-day-lifeskills.jpg',
        imageAlt: 'Teacher smiling with happy students sitting in a circle around her',
        paragraphs: [
          'Life Skills — Taking part in school activities helps you have fun with your friends, learn new things, feel happy, and love going to school!',
        ],
      },
    ],
    keyPoints: [
      'Add -es to form plurals of words ending in -s, -ss, -ch, -sh, or -x (bus → buses, box → boxes).',
      'Two small words can join together to make a compound word (rain + bow = rainbow).',
      'Special names of people, cities, and countries start with a capital letter (Maya, Hyderabad, Bhutan, Ajay).',
      'Describing words (adjectives) tell us more about a naming word (happy children, soft white rabbit).',
    ],
    examples: [
      { title: 'Ben', detail: 'Dressed up as a lion (chart paper & wool mane)', visualEmoji: '🦁' },
      { title: 'Kirti', detail: 'Dressed up as a soft white rabbit', visualEmoji: '🐰' },
      { title: 'Fatima', detail: 'Dressed up as a zebra (painted newspaper)', visualEmoji: '🦓' },
    ],
    funFact:
      'Joining “butter” + “fly” makes “butterfly” and “rain” + “bow” makes “rainbow” — those are called compound words!',
  },
  {
    id: 'eng-c1-t1-mango-tree',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 1',
    chapterNumber: 1,
    title: 'The Mango Tree',
    subtitle: 'Comic story, planting trees, sentences & punctuation',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🥭',
    storyIntro:
      'Vasu, Amir, Payal, and Lila play under a big mango tree, hear baby birds chirping, enjoy sweet mangoes, and plant a mango tree of their own!',
    narrationText:
      'English Chapter 1: The Mango Tree. Vasu, Amir, Payal and Lila are playing under a mango tree.',
    getSetGo: {
      prompt: 'Look, what Grandmother has made for her Mango Party! Match each number 1–7:',
      paragraphs: [
        '1 — kulfi · 2 — chutney · 3 — mango shake · 4 — jam · 5 — pickle · 6 — cake · 7 — kheer.',
      ],
      imageUrl: '/images/c1-mango-tree-party.jpg',
      imageAlt: 'Grandmother welcoming children to a Mango Party table with numbered treats 1 to 7',
      questions: [
        'Tell your partner, which of these you would like to have!',
      ],
    },
    storyContent: {
      intro: 'Vasu, Amir, Payal and Lila are playing under a mango tree.',
      imageUrl: '/images/c1-mango-tree-play.jpg',
      imageAlt: 'Vasu, Payal, Amir, and Lila playing happily under a big mango tree',
      paragraphs: [
        'AMIR: What fun it is to play here!',
        'LILA: Yes, it is very cool here.',
      ],
      panels: [
        {
          imageUrl: '/images/c1-mango-tree-nest.jpg',
          imageAlt: 'The children spotting a nest with baby birds in the mango tree',
          paragraphs: [
            '“Do you see a nest? I think there are baby birds in it.”',
            'VASU: Yes. I can hear chirp, chirp!',
            'PAYAL: Hey, that mango is about to fall. Catch it!',
          ],
        },
        {
          imageUrl: '/images/c1-mango-tree-rain.jpg',
          imageAlt: 'Children smiling dry under the mango tree while it rains around them',
          paragraphs: [
            'Suddenly, it begins to rain.',
            '“It is raining, but we are not wet! We have a big green umbrella.”',
          ],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-mango-tree-family.jpg',
        imageAlt: 'Payal, Lila, parents, and grandparents enjoying sweet juicy mangoes together',
        paragraphs: [
          'Payal and Lila enjoy the juicy mangoes.',
          '“Oh, such sweet mangoes!” · “Yes!”',
          'GRANDMOTHER: Your grandfather planted that tree!',
          'DADDY: I remember, I helped him.',
        ],
      },
      {
        imageUrl: '/images/c1-mango-tree-plant.jpg',
        imageAlt: 'Payal and Lila planting a mango seed with Daddy',
        paragraphs: [
          'The children want to plant a tree.',
          '“Daddy, we too want to plant a tree. It will give us fruits. It will give us shade. It will be a home for birds and squirrels.”',
          'DADDY: OK! Here we go. Dig a hole. Plant a mango seed in it. Water the plant and take care of it.',
        ],
      },
      {
        imageUrl: '/images/c1-mango-tree-cows.jpg',
        imageAlt: 'Two cows grazing in a green village field',
        paragraphs: [
          'Word Wise — Say these “a” words aloud: at, bat, cat, mat, rat, can, fan, man, pan, van.',
          'Words from the story: mango · bird · nest · tree.',
          'Action Pairs: sing songs · clap hands · water plants · climb stairs · smell flowers.',
          'Capital Letters & Full Stop: A sentence starts with a capital letter and ends with a full stop (.). Example: I like mangoes. · Grandfather likes to plant trees. · The butterflies are very pretty. · Payal has a beautiful garden.',
        ],
      },
      {
        imageUrl: '/images/c1-mango-tree-cup-garden.jpg',
        imageAlt: 'Two ice-cream cups showing pea seeds — Cup 1 dry, Cup 2 watered and sprouting',
        paragraphs: [
          'Do and Learn — Join the dots and colour the hen and two little chicks.',
          'Life Skills — Grow a garden in a cup! Take two empty ice-cream cups with a thin layer of cotton wool. Place three pea seeds in each cup. Do not water Cup 1. Keep the cotton wool moist in Cup 2 by watering it. After a few days, only Cup 2 sprouts!',
        ],
      },
    ],
    keyPoints: [
      'Trees give us sweet fruits, cool shade, and homes for birds and squirrels.',
      'A sentence makes complete sense, begins with a capital letter, and ends with a full stop (.).',
      'Plants need water to grow — dry seeds do not sprout.',
    ],
    examples: [
      { title: 'Mango Party', detail: 'kulfi, chutney, shake, jam, pickle, cake, kheer', visualEmoji: '🥭' },
      { title: 'Complete Sentence', detail: 'This is a flower. · Rita is a girl.', visualEmoji: '✏️' },
      { title: 'Cup Garden', detail: 'Watered seeds sprout after a few days', visualEmoji: '🌱' },
    ],
    funFact:
      'Just one big mango tree can give shade like a giant green umbrella and be home to birds and squirrels!',
  },
  {
    id: 'eng-c1-t1-little-rabbit',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 1',
    chapterNumber: 0,
    kind: 'poem',
    title: 'The Little Rabbit',
    subtitle: 'Reading for Fun · Ribbon Term 1',
    durationMin: 3,
    xpReward: 25,
    illustrationEmoji: '🐰',
    storyIntro: 'Read this cheerful poem about a little white rabbit hopping in the garden!',
    narrationText:
      'Reading for Fun: The Little Rabbit. I saw a little rabbit go hop, hop, hop.',
    poemContent: {
      subtitle: 'READING FOR FUN',
      stanzas: [
        [
          'I saw a little rabbit go hop, hop, hop.',
          'I saw his ears go flop, flop, flop.',
          'I saw his nose go wink, wink, wink.',
          'I saw his eyes go blink, blink, blink.',
          'I said, “Little rabbit, won’t you stay?”',
          'He looked at me and he hopped away.',
        ],
      ],
      imageUrl: '/images/c1-little-rabbit.jpg',
      imageAlt: 'A smiling girl in a red dress watching a cute white rabbit hop among garden flowers and birds',
    },
    keyPoints: [
      'The rabbit hops, his ears flop, his nose winks, and his eyes blink.',
      'Rhyming pairs in the poem: stay / away.',
    ],
    examples: [
      { title: 'Rabbit', detail: 'hop, hop, hop', visualEmoji: '🐰' },
      { title: 'Ears', detail: 'flop, flop, flop', visualEmoji: '👂' },
      { title: 'Nose & Eyes', detail: 'wink, wink · blink, blink', visualEmoji: '👀' },
    ],
    funFact: 'Try acting out each line — hop like a rabbit, flop your ears, wink your nose, and blink your eyes!',
  },
  {
    id: 'eng-c1-t1-hop-splash',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 1',
    chapterNumber: 2,
    title: 'Hoppity, Hop! Splash, Splash!',
    subtitle: 'Dippy Duck & Rosy Rabbit, double letters, naming words & friendship',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🦆',
    storyIntro:
      'Dippy Duck can swim and Rosy Rabbit can hop. Read what happens when they try to swap places!',
    narrationText:
      'English Chapter 2: Hoppity, Hop! Splash, Splash! Dippy Duck and Rosy Rabbit are friends. They play near the pond.',
    getSetGo: {
      prompt: 'Who can do what? Circle the correct words.',
      paragraphs: [
        'Monkey: swing · Bird: fly · Horse: trot · Dog: bark · Mouse: squeak · Tortoise: crawl.',
      ],
      imageUrl: '/images/c1-hop-splash-animals.jpg',
      imageAlt: 'Monkey swinging, bird flying, horse trotting, dog barking, mouse squeaking, and tortoise crawling',
      questions: [
        'Which animal can you act out best?',
      ],
    },
    storyContent: {
      intro: 'Dippy Duck and Rosy Rabbit are friends. They play near the pond.',
      imageUrl: '/images/c1-hop-splash-pond.jpg',
      imageAlt: 'Dippy Duck swimming in a blue pond talking with Rosy Rabbit on the green bank',
      paragraphs: [
        'DIPPY: I can swim. Can you swim, Rosy?',
        'ROSY: No, I cannot. I can hop.',
      ],
      panels: [
        {
          imageUrl: '/images/c1-hop-splash-swap-1.jpg',
          imageAlt: 'Rosy Rabbit asking Dippy Duck if he can hop',
          paragraphs: [
            'Dippy likes to swim. Rosy likes to hop. They have fun.',
            'ROSY: Can you hop?',
            'DIPPY: No, I cannot hop. I can swim.',
          ],
        },
        {
          imageUrl: '/images/c1-hop-splash-swap-2.jpg',
          imageAlt: 'Dippy wishing to hop like Rosy and Rosy wishing to swim like Dippy',
          paragraphs: [
            'DIPPY: I want to hop like you, Rosy.',
            'ROSY: I want to swim like you, Dippy.',
          ],
        },
        {
          imageUrl: '/images/c1-hop-splash-swap-3.jpg',
          imageAlt: 'Rosy splashing helplessly in the pond and Dippy struggling to hop on the bank',
          paragraphs: [
            'What happens next?',
            'ROSY: Help! I cannot swim.',
            'DIPPY: Help! I cannot hop.',
          ],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-hop-splash-mamas.jpg',
        imageAlt: 'Mama Duck and Mama Rabbit helping Dippy and Rosy back to where they belong',
        paragraphs: [
          'Mama Duck and Mama Rabbit help them.',
          'MAMA DUCK: Dippy, come and swim with me. You are not a rabbit. You cannot hop.',
          'MAMA RABBIT: Rosy, you cannot swim. You are not a duck. Come and hop with me.',
        ],
      },
      {
        imageUrl: '/images/c1-hop-splash-play.jpg',
        imageAlt: 'Children singing, swimming, flying a kite, riding a bicycle, and catching a ball',
        paragraphs: [
          'Word Wise — Say these “e” words aloud: get, net, pet, wet, red, bed, led, hen, ten, peg.',
          'Double Letters: rabbit · tunnel · butter · puppet.',
          'Odd Word Out: duck (not -ack) · said (not -eed) · low (not -ow like cow) · done (not -one).',
          'Sentences: My name is Dippy. I am a duck. I like to swim. Look at Rosy. What do you like to eat? I want a carrot.',
        ],
      },
      {
        imageUrl: '/images/c1-hop-splash-house.jpg',
        imageAlt: 'Purple house with numbered items 1 car, 2 cat, 3 table, 4 boy, 5 house, 6 tree, 7 bicycle, 8 pool',
        paragraphs: [
          'Grammar Fun — Naming Words (Nouns): 1. car · 2. cat · 3. table · 4. boy · 5. house · 6. tree · 7. bicycle · 8. pool.',
          'Every naming word names a Person, Place, Animal, or Thing!',
          'Speak Well: “Can you sing?” “Yes, I can. Can you dance?” “No, I cannot.” (comb your hair, peel an orange, climb a tree, catch a ball).',
        ],
      },
      {
        imageUrl: '/images/c1-hop-splash-values.jpg',
        imageAlt: 'Happy boy holding a ball walking with his friendly puppy',
        paragraphs: [
          'Values — Friendship: Dippy can swim, Rosy can hop. Everyone is different and everyone is special. Let us be friends with all.',
        ],
      },
    ],
    keyPoints: [
      'Dippy Duck can swim and Rosy Rabbit can hop — every friend is special in their own way!',
      'Double letters appear in words like rabbit, tunnel, butter, and puppet.',
      'Naming words (nouns) name a person, place, animal, or thing.',
    ],
    examples: [
      { title: 'Dippy Duck', detail: 'Loves to swim in the pond', visualEmoji: '🦆' },
      { title: 'Rosy Rabbit', detail: 'Loves to hop on the grass', visualEmoji: '🐰' },
      { title: 'Double Letters', detail: 'rabbit, tunnel, butter, puppet', visualEmoji: '🔤' },
    ],
    funFact: 'Just like Dippy and Rosy, everyone has different superpowers — that makes friendship fun!',
  },
  {
    id: 'eng-c1-t1-happy-birthday',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 1',
    chapterNumber: 3,
    title: 'Happy Birthday!',
    subtitle: 'Making a birthday card, This/That, These/Those, is/am/are & animal babies',
    durationMin: 9,
    xpReward: 55,
    illustrationEmoji: '🎂',
    storyIntro:
      'Farah, Daljit, Peter, and Rita team up to make a surprise birthday card for their teacher!',
    narrationText:
      'English Chapter 3: Happy Birthday! Meet Farah, Daljit, Peter and Rita making a birthday card for their teacher.',
    storyContent: {
      intro: 'Meet Farah, Daljit, Peter and Rita.',
      imageUrl: '/images/c1-bday-friends.jpg',
      imageAlt: 'Farah, Daljit, Peter, and Rita showing crayons, pencils, eraser, colours, brushes, and pink paper',
      paragraphs: [
        'FARAH: Hello! I am Farah. I have a new box of crayons.',
        'DALJIT: Hi! I am Daljit. I have two pencils and an eraser.',
        'PETER: Hi! I am Peter. I have colours and brushes.',
        'RITA: Hello! I am Rita. I have a sheet of pink paper.',
      ],
      panels: [
        {
          imageUrl: '/images/c1-bday-making.jpg',
          imageAlt: 'Four friends making a birthday card together: Rita folds, Peter draws, Farah colours, Daljit writes',
          paragraphs: [
            'The children want to make a birthday card for their teacher. They have everything they need to make it.',
            'Rita folds the pink paper. · Peter draws with crayons. · Farah colours with a brush. · Daljit writes with a pencil.',
            'They all write on the card — HAPPY BIRTHDAY, DEAR TEACHER!',
          ],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-bday-card.jpg',
        imageAlt: 'Farah, Daljit, Rita, and Peter proudly holding the pink Happy Birthday card',
        paragraphs: [
          'The card is very pretty. Farah, Daljit, Rita and Peter are happy.',
          'They will give the card to their teacher. They will sing, “Happy birthday to you! . . .”',
        ],
      },
      {
        imageUrl: '/images/c1-bday-this-that.jpg',
        imageAlt: 'Children pointing at flowers near them (These) and trees far away (Those)',
        paragraphs: [
          'Word Wise — “i” sound words: bit, fit, sit, in, tin, bin, fin, lip, sip, dip.',
          'Opposites: give ↔ take · happy ↔ sad · new ↔ old · hot ↔ cold · small ↔ big.',
          'Family Pairs: mother ↔ father · sister ↔ brother · aunt ↔ uncle · girl ↔ boy · grandmother ↔ grandfather.',
          'This / That (one): This is a plate (near). That is a cake (far).',
          'These / Those (many): These are flowers (near). Those are trees (far).',
        ],
      },
      {
        imageUrl: '/images/c1-bday-hide-seek.jpg',
        imageAlt: 'Children playing hide-and-seek in a sunny garden',
        paragraphs: [
          'Verbs (is / am / are): I am Mona. He is Varun. We are friends.',
          'Hide-and-Seek: I am Rita. This is Daljit. We are playing hide-and-seek. Farah, where is Peter? He is looking for us.',
          'Speak Well: “Do you have a balloon?” “Yes, I have a balloon.” / “No, I don’t have a balloon.” (pencil, pet, toy, car, doll).',
        ],
      },
      {
        imageUrl: '/images/c1-bday-babies.jpg',
        imageAlt: 'Jungle scene with hen and chick, cow and calf, tiger and cubs, dog and puppies, duck and ducklings',
        paragraphs: [
          'Write Well — Animal Babies:',
          '1. I am a hen. My baby is called a chick.',
          '2. I am a cow. My baby is called a calf.',
          '3. I am a tiger. My baby is called a cub.',
          '4. I am a dog. My baby is called a puppy.',
          '5. I am a duck. My baby is called a duckling.',
        ],
      },
      {
        imageUrl: '/images/c1-bday-stars.jpg',
        imageAlt: 'Girl kindly sharing snacks with her smiling classmate',
        paragraphs: [
          'Life Skills — Good habits that earn stars in school:',
          '1. I reach school on time. · 2. I share my things. · 3. I help clean up my classroom. · 4. I listen to my teacher.',
        ],
      },
    ],
    keyPoints: [
      'Use “This/These” for things that are NEAR, and “That/Those” for things that are FAR.',
      'Use “am” with I, “is” with he/she/it/one, and “are” with we/you/they/many.',
      'Animal babies: hen–chick, cow–calf, tiger–cub, dog–puppy, duck–duckling.',
    ],
    examples: [
      { title: 'This / That', detail: 'This is a bird · That is a nest', visualEmoji: '🐦' },
      { title: 'is / am / are', detail: 'I am · He is · We are', visualEmoji: '✏️' },
      { title: 'Animal Babies', detail: 'chick, calf, cub, puppy, duckling', visualEmoji: '🐣' },
    ],
    funFact: 'When four friends share their crayons, pencils, brushes, and paper, everyone makes something wonderful together!',
  },
  {
    id: 'eng-c1-t1-on-the-bus',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 1',
    chapterNumber: 0,
    kind: 'poem',
    title: 'On the Bus',
    subtitle: 'Action Song · Ribbon Term 1',
    durationMin: 4,
    xpReward: 30,
    illustrationEmoji: '🚌',
    storyIntro: 'Sing along with the cheerful red bus rolling all through the town!',
    narrationText:
      'English Song: On the Bus. The wheels on the bus go round and round, all through the town.',
    poemContent: {
      subtitle: 'Ribbon Term 1 · Song',
      isSong: true,
      stanzas: [
        [
          'The wheels on the bus',
          'Go round and round,',
          'Round and round, round and round.',
          'The wheels on the bus',
          'Go round and round,',
          'All through the town.',
        ],
        [
          'The horn on the bus',
          'Goes pom! pom! pom!',
          'Pom! pom! pom! pom! pom! pom!',
          'The horn on the bus',
          'Goes pom! pom! pom!',
          'All through the town.',
        ],
      ],
      imageUrl: '/images/c1-on-the-bus-main.jpg',
      imageAlt: 'Happy smiling red bus full of children riding through the town',
      secondaryImageUrl: '/images/c1-on-the-bus-front.jpg',
      secondaryImageAlt: 'Front view of the cheerful red school bus',
    },
    keyPoints: [
      'The wheels go round and round, and the horn goes pom, pom, pom!',
      'More verses: wipers go swish, babies go waa, children go chatter, door goes open and shut.',
    ],
    examples: [
      { title: 'Wheels', detail: 'round and round', visualEmoji: '🛞' },
      { title: 'Horn', detail: 'pom! pom! pom!', visualEmoji: '📣' },
      { title: 'Wipers', detail: 'swish, swish, swish', visualEmoji: '🌧️' },
    ],
    funFact: 'Try doing the actions while singing — roll your arms for wheels, beep the horn, and swish like wipers!',
  },
  {
    id: 'eng-c1-t2-arun-tara',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 2',
    chapterNumber: 1,
    title: 'Arun and Tara',
    subtitle: 'Walk to school, prepositions (in/on/under/over) & safety habits',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🏫',
    storyIntro:
      'Arun and Tara live in a village and walk together every morning — under the bridge, over the fence, and up the hill — to reach school on time!',
    narrationText:
      'English Chapter 1: Arun and Tara. Arun and Tara live in a village. They go to a village school.',
    storyContent: {
      intro:
        'Arun and Tara live in a village. They go to a village school. The school does not have buses. Arun and Tara walk to school.',
      imageUrl: '/images/c1-arun-tara-village.jpg',
      imageAlt: 'Sunny village scene with a well, bridge, bullock cart, and village school',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/c1-arun-tara-p6-top.jpg',
          imageAlt: 'Arun and Tara walking out of their house and under a bridge',
          paragraphs: ['They come out of the house.', 'They go under the bridge.'],
        },
        {
          imageUrl: '/images/c1-arun-tara-p6-bot.jpg',
          imageAlt: 'Arun and Tara climbing over a fence and walking up a hill',
          paragraphs: ['They climb over the fence.', 'They go up the hill.'],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-arun-tara-p7-r1.jpg',
        imageAlt: 'Arun and Tara running down the hill and reaching school on time',
        paragraphs: ['They run down the hill.', 'They reach school on time.'],
        panels: [
          {
            imageUrl: '/images/c1-arun-tara-p7-r2.jpg',
            imageAlt: 'Devi Ram ringing the school bell and children entering classrooms',
            paragraphs: ['Devi Ram rings the school bell (DING! DONG!).', 'The children go into their classrooms.'],
          },
          {
            imageUrl: '/images/c1-arun-tara-p7-r3.jpg',
            imageAlt: 'Children painting pictures and reading storybooks in class',
            paragraphs: ['These children are painting.', 'These children are reading.'],
          },
        ],
      },
      {
        imageUrl: '/images/c1-arun-tara-p8-end.jpg',
        imageAlt: 'Children playing with a ball and answering questions in class',
        paragraphs: [
          'These children are playing with a ball.',
          'These children are answering questions.',
          'All the children are happy. They love their school.',
        ],
      },
      {
        imageUrl: '/images/c1-arun-tara-prep.jpg',
        imageAlt: 'Pictures teaching in, on, and under prepositions',
        paragraphs: [
          'Word Wise — “ee” words: bee, see, tree, fee, deep, jeep, heel, peep.',
          'Grammar Fun (in, on, under): There is milk in the jug. The jug is on the table. The dog is under the table. The bird is on a branch. The cows are in the field. The pup is in the cot.',
        ],
      },
      {
        imageUrl: '/images/c1-arun-tara-kitten.jpg',
        imageAlt: 'Playful kitten under a tree, over a fence, up a tree, down stairs, and on a mat',
        paragraphs: [
          'Playful Kitten Prepositions: under the tree · jumping over the fence · climbing up the tree · running down the stairs · sleeping on the mat.',
          'Speak Well — What do you see on your way to school? fields, bus stop, park, shops, cows, bicycles, trees, buildings, letter box, milkman.',
        ],
      },
      {
        imageUrl: '/images/c1-arun-tara-habits.jpg',
        imageAlt: 'Four safety scenes contrasting bad and good road and bus habits',
        paragraphs: [
          'Life Skills — Road & Bus Safety:',
          '• Playing football on the road → Bad habit.',
          '• Leaning out of a moving bus → Bad habit.',
          '• Waiting in line for the school bus → Good habit.',
          '• Crossing at the zebra crossing → Good habit.',
        ],
      },
    ],
    keyPoints: [
      'Arun and Tara walk to their village school and reach on time.',
      'Position words (prepositions): in, on, under, over, up, down.',
      'Always follow safe habits on the road and on the school bus.',
    ],
    examples: [
      { title: 'Prepositions', detail: 'in the tub · on the leaf · under the table', visualEmoji: '📍' },
      { title: 'Safety', detail: 'Queue for bus · use zebra crossing', visualEmoji: '🚦' },
      { title: 'ee Words', detail: 'bee, see, tree, jeep, peep', visualEmoji: '🔤' },
    ],
    funFact: 'You can play the Do and Learn classroom game — hide a pencil box and ask: “Is it under the table? Is it in the cupboard?”',
  },
  {
    id: 'eng-c1-t2-bobby-robby',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 2',
    chapterNumber: 2,
    title: 'Bobby and Robby',
    subtitle: 'Robot helper, likes & dislikes, has/have & cleanliness',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🤖',
    storyIntro:
      'Bobby is tired after finishing her project and asks Robby the robot to help clean her room — but first, Robby wants tasty food he likes!',
    narrationText:
      'English Chapter 2: Bobby and Robby. Bobby calls Robby the robot to help clean her room.',
    getSetGo: {
      prompt: 'Which fruits do you and your family like to eat?',
      paragraphs: ['Look at the fruit basket — pineapple, watermelon, apples, grapes, banana, pear, and peaches!'],
      imageUrl: '/images/c1-bobby-fruits.jpg',
      imageAlt: 'A basket full of pineapple, watermelon, apples, grapes, bananas, pear, and peaches',
      questions: ['Which fruit in the basket is your favourite?'],
    },
    storyContent: {
      intro:
        'Bobby has finished her project. She is tired. She has to clean her table. She has to put away her books and toys. She calls Robby. He is a robot.',
      imageUrl: '/images/c1-bobby-room.jpg',
      imageAlt: 'Tired Bobby calling Robby the robot into her room',
      paragraphs: [
        'BOBBY: Robby, I am very tired. Please help me clean my room. Help me put away my books. Help me put away my toys.',
        'ROBBY: Of course, Bobby. Please get me some food first. I am hungry.',
        'BOBBY: I will get some jam and bread for you.',
        'ROBBY: I don’t like jam and bread. I want to eat something tasty. Please get me some food I like.',
      ],
      panels: [
        {
          imageUrl: '/images/c1-bobby-likes1.jpg',
          imageAlt: 'Robby holding a mango and happily sitting by a cake',
          paragraphs: ['“I like mangoes.” · “I like cakes.”'],
        },
        {
          imageUrl: '/images/c1-bobby-likes2.jpg',
          imageAlt: 'Robby wearing a red cap and holding colourful crayons',
          paragraphs: ['“I like caps.” · “I like crayons.”'],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-bobby-dislikes1.jpg',
        imageAlt: 'Robby saying he does not like bananas or apples',
        paragraphs: [
          'Bobby brings a big bag for Robby.',
          'BOBBY: Here, Robby. This bag is full of yummy food for you.',
          'ROBBY: Thank you, Bobby. I am very hungry.',
          'Robby opens the bag. “I don’t like bananas.” · “I don’t like apples.”',
        ],
        panels: [
          {
            imageUrl: '/images/c1-bobby-dislikes2.jpg',
            imageAlt: 'Robby holding pencils (dislike), oranges and grapes (like), and shoes (dislike)',
            paragraphs: [
              '“I don’t like pencils.” · “I like oranges and grapes.” · “I don’t like shoes.”',
              'ROBBY: Thank you, Bobby. Now, I will help you put away your toys and books.',
            ],
          },
        ],
      },
      {
        imageUrl: '/images/c1-bobby-monuments.jpg',
        imageAlt: 'Six famous landmarks: Red Fort, Charminar, Lotus Temple, Taj Mahal, Mount Everest, and India Gate',
        paragraphs: [
          'Word Wise — “o” words: dot, hot, pot, hop, shop, log, fog, dog, top, stop.',
          'Word Pairs: paper and pencil · lock and key · cup and saucer · bread and jam · table and chair.',
          'Word Clouds: -ace (lace, race, face) · -ake (cake, bake, make) · -ate (gate, late, date) · -ail (tail, pail, sail).',
          'Capital Letters — Special names: Red Fort, Taj Mahal, Charminar, Mount Everest, Lotus Temple, India Gate.',
          'Grammar Fun — has / have: I / We / You / They + have · He / She / one person + has.',
        ],
      },
      {
        imageUrl: '/images/c1-bobby-clean.jpg',
        imageAlt: 'Girl neatly putting her books away on a shelf',
        paragraphs: [
          'Body Parts: I hear with my ears · smell with my nose · taste with my tongue · stand on my feet · see with my eyes · chew with my teeth · clap with my hands.',
          'Values — Cleanliness: Put toys in the toy basket · keep books on the shelf · keep pencils in the pencil box · keep shoes in the shoe rack.',
        ],
      },
    ],
    keyPoints: [
      'Robby likes mangoes, cakes, caps, crayons, oranges, and grapes.',
      'Use “have” with I, we, you, they, and plural nouns; use “has” with he, she, it, and singular nouns.',
      'Special landmark names begin with capital letters (Red Fort, Taj Mahal, Charminar, Mount Everest, Lotus Temple, India Gate).',
    ],
    examples: [
      { title: 'has / have', detail: 'Mary has · These girls have · I have', visualEmoji: '✏️' },
      { title: 'Word Pairs', detail: 'lock & key · cup & saucer', visualEmoji: '☕' },
      { title: 'Clean Room', detail: 'Toys, books, pencils & shoes in place', visualEmoji: '🧹' },
    ],
    funFact: 'Riddle from the book: “I grow on trees. I am a red fruit. I am an apple!”',
  },
  {
    id: 'eng-c1-t2-prince-want',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 2',
    chapterNumber: 3,
    title: 'What Does the Prince Want?',
    subtitle: 'The moon in a dish, plurals (-s), action words & healthy food',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🌕',
    storyIntro:
      'The little prince is sad and will not eat dinner because he wants to play with the moon! Read the clever way the queen brings the moon to him.',
    narrationText:
      'English Chapter 3: What Does the Prince Want? The king and the queen are having dinner, but the prince is sad and asks for the moon.',
    getSetGo: {
      prompt: 'Tick (✓) the things you see in the sky.',
      paragraphs: ['Look closely at the sunny beach picture: rainbow, kite, bottle, boat, aeroplane, and clouds.'],
      imageUrl: '/images/c1-prince-sky.jpg',
      imageAlt: 'Beach scene showing rainbow, kites, aeroplane, clouds in the sky, and a boat and bottle on the sand',
      questions: ['Which things belong in the sky?'],
    },
    storyContent: {
      intro: 'The king and the queen are at the dining table. They are having dinner.',
      imageUrl: '/images/c1-prince-dinner.jpg',
      imageAlt: 'King and queen smiling at the dining table filled with puris, fruits, and sweets',
      paragraphs: [
        'QUEEN: I love to eat hot puris with vegetables. This pickle is also very good!',
        'KING: I start with fresh fruits. Then I eat sweets. I eat puris last.',
        'QUEEN: Where is the prince?',
        'The prince has turned his chair to the other side. He is looking at the sky. He is not smiling. He is sad.',
      ],
      panels: [
        {
          imageUrl: '/images/c1-prince-sad.jpg',
          imageAlt: 'The little prince sitting sadly with his arms crossed looking away from dinner',
          paragraphs: [
            'KING: My son, come and have dinner.',
            'QUEEN: Come and have puris, fruits and sweets.',
            'PRINCE: No, no! I don’t want to eat anything.',
            'QUEEN: You don’t want food? Then tell me what you want, my prince.',
          ],
        },
        {
          imageUrl: '/images/c1-prince-moon.jpg',
          imageAlt: 'The little prince pointing out the window at the bright full moon',
          paragraphs: [
            'The prince walks to the window and points to the moon.',
            'PRINCE: I want the moon to play with!',
            'QUEEN: I will bring the moon near you, my son.',
          ],
        },
      ],
    },
    extraPages: [
      {
        imageUrl: '/images/c1-prince-dish.jpg',
        imageAlt: 'Happy prince seeing the moon reflected in a dish of water while the queen smiles',
        paragraphs: [
          'The queen gets water in a dish. She puts it on a table near the window. The prince can see the moon in the dish.',
          'PRINCE: Ha-ha! I can touch the moon! I can play with it.',
          'QUEEN: What about dinner now?',
        ],
      },
      {
        imageUrl: '/images/c1-prince-happy.jpg',
        imageAlt: 'The king, queen, and happy prince enjoying dinner together',
        paragraphs: [
          'PRINCE: Yes, I want dinner. I am so hungry.',
          'The prince has got the moon. He has his dinner. The king, the queen and the prince are all happy.',
        ],
      },
      {
        imageUrl: '/images/c1-prince-actions.jpg',
        imageAlt: 'Children playing in the park: 1 skip, 2 jump, 3 walk, 4 wash, 5 read, 6 kick, 7 climb',
        paragraphs: [
          'Word Wise — “u” sound words: up, cup, tub, bud, bun, fun, sun, cut.',
          'One and Many (+s): nut–nuts · fruit–fruits · balloon–balloons · pen–pens · car–cars · girl–girls · frog–frogs · bag–bags · toy–toys.',
          'Rhyming Words: bat–hat–cat · boat–coat–goat · brown–frown–crown.',
          'Action Words: 1 skip · 2 jump · 3 walk · 4 wash · 5 read · 6 kick · 7 climb.',
        ],
      },
      {
        imageUrl: '/images/c1-prince-fruits.jpg',
        imageAlt: 'Fruit crossword showing mango, orange, sugarcane, apple, papaya, and banana',
        paragraphs: [
          'Life Skills — Healthy Eating:',
          '• Every day (E): milk, fruit, dal, rice, curd, vegetables.',
          '• Sometimes (S): toffees, ice cream, chocolates.',
        ],
      },
    ],
    keyPoints: [
      'The clever queen brought the moon’s reflection in a dish of water.',
      'Add -s to make many words (one chick → many chicks, one balloon → many balloons).',
      'Action words (verbs) tell what someone does: skip, jump, walk, wash, read, kick, climb.',
      'Eat milk, fruit, dal, rice, curd, and vegetables every day — save sweets for sometimes!',
    ],
    examples: [
      { title: 'Plurals (-s)', detail: 'balloon → balloons · bag → bags', visualEmoji: '🎈' },
      { title: 'Actions', detail: 'skip, jump, walk, wash, read, kick, climb', visualEmoji: '🤸' },
      { title: 'Healthy Food', detail: 'milk, fruit, dal, rice, curd, veg', visualEmoji: '🥦' },
    ],
    funFact: 'Still water works just like a mirror — it can reflect the bright moon right into a dish!',
  },
  {
    id: 'eng-c1-t2-mice-nice',
    subjectId: 'english',
    classLevel: 1,
    term: 'Ribbon Term 2',
    chapterNumber: 0,
    kind: 'poem',
    title: 'Mice are Nice',
    subtitle: 'Poem by Rose Fyleman',
    durationMin: 4,
    xpReward: 30,
    illustrationEmoji: '🐭',
    storyIntro: 'Read Rose Fyleman’s playful poem about little mice with pink ears, white teeth, and long tails!',
    narrationText: 'English Poem: Mice are Nice by Rose Fyleman. I think mice are rather nice.',
    poemContent: {
      subtitle: 'Ribbon Term 2 · Poem',
      stanzas: [
        [
          'I think mice',
          'are rather nice.',
          'Their tails are long,',
          'their faces small.',
          'They haven’t any',
          'chins at all.',
          'Their ears are pink,',
          'their teeth are white.',
        ],
        [
          'They run about',
          'the house at night.',
          'They nibble things',
          'they shouldn’t touch.',
          'And no one seems',
          'to like them much.',
          'But I think mice',
          'are nice.',
        ],
      ],
      author: 'Rose Fyleman',
      imageUrl: '/images/c1-mice-cheese.jpg',
      imageAlt: 'A cute little mouse sitting on a red shelf nibbling a slice of yellow cheese',
      secondaryImageUrl: '/images/c1-mice-girl.jpg',
      secondaryImageAlt: 'A smiling girl holding a friendly little mouse offering it cheese',
    },
    keyPoints: [
      'Mice have long tails, small faces, pink ears, white teeth, and no chins at all.',
      'Rhyming pairs: mice / nice · small / all · white / night · touch / much.',
      'Fun rhyming names for Mother Mouse’s six babies: Tolu, Molu, Solu, Polu, Bolu, Yolu.',
    ],
    examples: [
      { title: 'Ears & Teeth', detail: 'Pink ears and white teeth', visualEmoji: '🐭' },
      { title: 'At Night', detail: 'Run about the house', visualEmoji: '🌙' },
      { title: 'Rhymes', detail: 'nice, all, night, much', visualEmoji: '🧀' },
    ],
    funFact: 'Rose Fyleman is famous for writing fun, musical poems for children about animals and fairies!',
  },
  {
    id: 'comp-c4-ch1-memory-storage',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 1,
    kind: 'chapter',
    title: 'Memory and Storage Devices',
    subtitle: 'Computer · Ch 1 · Data, RAM/ROM, storage units, devices & timeline',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '💻',
    storyIntro:
      'Hi kids! Sometimes it is difficult to remember things that you did a few days ago. Just like you use your memory to remember things, a computer also has its own memory. It remembers the input that is given to it. It also knows where the operating system and other software are located. In this chapter you will learn more about it.',
    narrationText: 'Computer, Chapter 1: Memory and Storage Devices.',
    storyContent: {
      visualBlock: 'data-info-memory-tree',
      paragraphs: [
        'DATA AND INFORMATION: The collected facts and figures is known as data. When the data is presented in an organized form, it answers certain questions. Similarly, the answers you get from the collected data is known as information.',
        'A computer processes data, which is a collection of facts, concepts or instructions given by the user. Data is the input you give to a computer. The computer works on the input data and gives output. The output we get from the computer is known as information.',
        'Some examples of data and information: (1) A departmental store worker keeps the data of all its products including its quantity and price. If the data is organized in a proper manner, he can directly search for the price and the number of available quantity of a particular product. (2) At the time of your admission in school, your parents must have filled a form. The form had data as your name, mother\'s name, father\'s name and so on. When that data was used to print your identity card, then it becomes an information. (3) Your marksheet has data of marks obtained in various subjects. When this data is used to calculate your final grade then it becomes an information.',
      ],
    },
    extraPages: [
      {
        visualBlock: 'computer-memory-tree',
        paragraphs: [
          'MEMORY: Computer memory is the hardware of a computer that stores data and information. There are two types of memory—primary memory and secondary memory.',
          'Computer Memory has two types: Primary Memory — Read-Only Memory (ROM) and Random Access Memory (RAM). Secondary Memory — Hard Disk, Compact Disc, Digital Versatile Disc, Blu-ray Disc, USB Flash Drive, Memory Card, and Cloud Storage.',
        ],
      },
      {
        visualBlock: 'primary-rom',
        paragraphs: [
          'Primary Memory: Primary memory stores programs and instructions that can be directly read by the CPU. Primary memory is also called the main or internal memory. It is the built-in memory. Primary memory is of two types — Read-Only Memory (ROM) and Random Access Memory (RAM).',
          'Read-Only Memory (ROM): The ROM is located on a circuit board known as the motherboard of the computer. ROM contains programs and instructions that a computer needs to operate. As its name indicates, the data stored in ROM can only be read. It cannot be changed. ROM retains its contents even after the computer is turned off. That is why ROM is called permanent or non-volatile memory.',
          'There are several types of ROM that are used in computers. Some of these types are:',
          'Programmable Read-Only Memory (PROM): In this type of ROM, the contents of the memory can be modified by a programmer only once.',
          'Erasable Programmable Read-Only Memory (EPROM): This is programmable read-only memory. Data on this can be erased by exposing a part of the chip to strong ultraviolet light. Data can then be rewritten on it.',
          'Electrically Erasable Programmable Read-Only Memory (EEPROM): A programmable read-only memory on which data can be erased or rewritten using an electrical charge is known as EEPROM.',
        ],
      },
      {
        visualBlock: 'ram-vs-rom',
        paragraphs: [
          'Random Access Memory (RAM): RAM is a type of computer memory where the programs and data currently in use are kept. It allows the CPU to access data randomly and quickly. Data is stored temporarily in RAM. It requires power to keep the data on RAM accessible. If the computer is switched off, all the data contained in RAM is lost. So, before switching off a computer, the data has to be saved onto a permanent storage device. That is why RAM is called temporary or volatile memory.',
          'Table 1.1 Differences between RAM and ROM: Storage — ROM stores data permanently and does not lose it even when the computer is turned off; RAM stores data temporarily and loses it when the computer is turned off. Nature — ROM is known as non-volatile memory; RAM is known as volatile memory. Use — ROM is used by the CPU only to read data; RAM is used by the CPU either to read data from it or to write data onto it.',
          'Secondary Memory: Secondary memory stores data permanently until it is deleted or overwritten. The data stored in this memory can be saved for later use. Secondary memory does not get erased when the computer is shut down. Secondary memory is also called auxiliary memory or external memory. Internal memory has a limited storage capacity therefore, secondary memory is required.',
          'Info Box — Cache memory: There is a third type of memory known as cache memory. Cache memory is a temporary memory used to store data that is likely to be used again. It is located between the CPU and the main memory. It can be accessed very quickly due to its high speed.',
        ],
      },
      {
        visualBlock: 'storage-units-ladder',
        paragraphs: [
          'DATA STORAGE UNITS: Different units of measurements are used to measure distance, weight, and so on. Similarly, computer memory is measured in binary digits or bits. A computer can only understand two digits, 0 and 1. These are called binary digits. All instructions given to a computer are converted into binary digits before being processed.',
          'The memory of a computer is represented in bytes, where 1 byte = 8 bits. A byte is the memory needed to store a single letter or a number. There are other larger units of computer memory. The relationship between the different units of computer memory is given below.',
          'Table 1.2 Relationship between different units of computer memory: Byte — 1 byte = 8 bits. Kilobyte (KB) — 1 KB = 1024 bytes. Megabyte (MB) — 1 MB = 1024 KB. Gigabyte (GB) — 1 GB = 1024 MB. Terabyte (TB) — 1 TB = 1024 GB.',
          'Megabyte and Gigabyte are the most commonly used units of memory. The RAM of new computers nowadays is usually between 4 GB and 8 GB. Earlier computers had much lesser RAM.',
          'Info Box — Binary system: The binary system (digits 0 and 1) is the basis of the modern technology of electronic computers. A computer\'s memory is made up of small elements that may be in two states—off or on, which are associated with digits 0 and 1. Such an element is said to represent one bit, that is, binary digit.',
        ],
      },
      {
        visualBlock: 'storage-devices-part1',
        paragraphs: [
          'STORAGE DEVICES: Various storage devices connected to a computer help us to save data permanently. They are called secondary storage devices. Some examples of secondary storage devices are hard disks, CDs, DVDs, Pen drives and memory cards (also known as flash cards).',
          'Hard disk: A hard disk, also known as hard disk drive, is the most important secondary storage device of a computer. In a computer, the hard disk stores the operating system, software applications and all the files and folders. It is usually fixed inside the CPU box. But, it can also be attached externally to a computer to store additional data or to take a backup of the data. Such a hard disk is called an external hard disk. A hard disk has a large data storage capacity. The storage capacity of a hard disk ranges from 250 GB to 3 TB.',
          'Compact disc: A compact disc (CD) is a commonly used storage device. It can store up to 700 MB of data. It can store pictures, sounds and video clips. A CD is mainly of two types: CD-R and CD-RW. CD-R (Compact Disc – Recordable) is a recordable CD. Data can be written to this CD only once. This CD cannot be used for rewriting. CD-RW (Compact Disc – Rewritable) is a rewritable CD. Data can be rewritten to this CD after erasing the stored data.',
          'Digital Versatile Disc: A digital versatile disc (DVD) looks like a CD, but can hold much more data than it. A DVD can store up to 4.7 GB of data. Today, DVDs are widely used for watching movies and storing data.',
          'BrightPath Cool Tip: There is also a double-sided DVD available in the market. It can store up to 9.4 GB of data.',
        ],
      },
      {
        visualBlock: 'storage-devices-part2',
        paragraphs: [
          'Blu-ray disc: A Blu-ray disc has a higher data storage capacity than a DVD. It can hold up to 25 GB of data. It stores high quality video and audio. A blu-ray disc uses a blue-violet laser to read and write data.',
          'Pen drive: A pen drive or USB is a small and compact storage device. It can store a large amount of data. Its storage capacity ranges from 4 GB to 512 GB. It is also known as USB flash drive. A USB flash drive is simply inserted into the USB port of a computer. It is a durable device. It keeps the data safe and secure. You can rewrite data onto it any number of times.',
          'Info Box: Kingston Technology Corporation, a leading manufacturer of pen drives, launched a USB flash drive with a capacity of 1 TB in 2013.',
          'Memory card: Memory card (also known as flash card) is a storage device used to store photos, videos or other data. Memory cards are commonly used in digital cameras, MP3 players, cell phones, video game consoles and so on. The storage capacity of a memory card ranges from 2 GB to 512 GB. Data can re-written onto a memory card any number of times.',
          'Cloud storage: The internal and external storage devices of your computer have a specific amount of space. Once the storage space of a device is filled up, you cannot add any more data on it. This is where you can use cloud storage. Cloud is an online storage space for data. You can upload your data on the cloud without using the computer memory. Cloud saves your data on the Internet and you can access it anytime.',
        ],
      },
      {
        paragraphs: [
          'Table 1.3 A timeline of storage devices:',
          '1920s — Magnetic tape: Invented by Fritz Pfleumer in 1928. Made up of thin narrow plastic film with a magnetic coating.',
          '1930s — Magnetic drum: Invented by Gustav Taushek in Austria. Consisted of a metal cylinder that was used to store data and programs.',
          '1950s — Hard disk drive: Introduced by IBM in 1956. Made up of flat round plates known as platters coated with magnetic material.',
          '1960s — Cassette: Invented by Philips in 1963. Consisted of a plastic film with a magnetic coating.',
          '1970s — Floppy disk: Invented by IBM engineers led by Alan Shugart. Had a capacity of 1.44MB.',
          '1980s — Compact disc: Invented in the late 1960s by James Russell. First models developed by Sony and Philips independently in late 1970s. Has a capacity of 700 MB to store digital data.',
          '1990s — Digital versatile disc: Invented and developed by Panasonic, Philips, Sony and Toshiba in 1995. Has a capacity of 4.7 GB to store high definition digital data.',
          '2001–10 — Pen drive: Used flash memory, which was invented in the early 1980s by Masuoka Fujio. Used for devices such as tablet, computers, smartphones and so on.',
          '2001–10 — Blu-ray disc: Invented by the Blu-ray disc association in 2002. Used to store high definition and ultra-high definition digital data.',
          'Today — Cloud storage: Invented by Joseph Licklinder in the 1960s. It is an online space for storing and working on digital data. Google drive and Dropbox are well-known examples.',
        ],
        timeline: [
          {
            year: '1920s',
            device: 'Magnetic tape',
            inventor: 'Invented by Fritz Pfleumer in 1928',
            detail: 'Made up of thin narrow plastic film with a magnetic coating',
            imageUrl: '/images/comp1-vec-magtape.svg',
            bgColor: '#EDE8FF',
            accentColor: '#6D5CE7',
          },
          {
            year: '1930s',
            device: 'Magnetic drum',
            inventor: 'Invented by Gustav Taushek in Austria',
            detail: 'Consisted of a metal cylinder that was used to store data and programs',
            imageUrl: '/images/comp1-vec-magdrum.svg',
            bgColor: '#E3F4FF',
            accentColor: '#2B7FFF',
          },
          {
            year: '1950s',
            device: 'Hard disk drive',
            inventor: 'Introduced by IBM in 1956',
            capacity: '250 GB – 3 TB',
            detail: 'Made up of flat round plates known as platters coated with magnetic material',
            imageUrl: '/images/comp1-vec-harddisk.svg',
            bgColor: '#E4F8EC',
            accentColor: '#249456',
          },
          {
            year: '1960s',
            device: 'Cassette',
            inventor: 'Invented by Philips in 1963',
            detail: 'Consisted of a plastic film with a magnetic coating',
            imageUrl: '/images/comp1-vec-cassette.svg',
            bgColor: '#FFF5D6',
            accentColor: '#C58A00',
          },
          {
            year: '1970s',
            device: 'Floppy disk',
            inventor: 'Invented by IBM engineers led by Alan Shugart',
            capacity: '1.44MB',
            detail: 'Had a capacity of 1.44MB',
            imageUrl: '/images/comp1-vec-floppy.jpg',
            bgColor: '#FFE8F2',
            accentColor: '#C43174',
          },
          {
            year: '1980s',
            device: 'Compact disc',
            inventor: 'Invented in the late 1960s by James Russell',
            capacity: '700 MB',
            detail: 'First models developed by Sony and Philips independently in late 1970s. Has a capacity of 700 MB to store digital data',
            imageUrl: '/images/comp1-vec-cd.svg',
            bgColor: '#E9F5F4',
            accentColor: '#247A74',
          },
          {
            year: '1990s',
            device: 'Digital versatile disc',
            inventor: 'Invented and developed by Panasonic, Philips, Sony and Toshiba in 1995',
            capacity: '4.7 GB',
            detail: 'Has a capacity of 4.7 GB to store high definition digital data',
            imageUrl: '/images/comp1-vec-dvd.svg',
            bgColor: '#FFF0E4',
            accentColor: '#D45F1A',
          },
          {
            year: '2001–10',
            device: 'Pen drive',
            inventor: 'Used flash memory, which was invented in the early 1980s by Masuoka Fujio',
            capacity: '4 GB – 512 GB',
            detail: 'Used for devices such as tablet, computers, smartphones and so on',
            imageUrl: '/images/comp1-vec-pendrive.jpg',
            bgColor: '#FFE6E6',
            accentColor: '#C9413D',
          },
          {
            year: '2001–10',
            device: 'Blu-ray disc',
            inventor: 'Invented by the Blu-ray disc association in 2002',
            capacity: '25 GB',
            detail: 'Used to store high definition and ultra-high definition digital data',
            imageUrl: '/images/comp1-vec-bluray.svg',
            bgColor: '#E3F0FF',
            accentColor: '#2463B8',
          },
          {
            year: 'Today',
            device: 'Cloud storage',
            inventor: 'Invented by Joseph Licklinder in the 1960s',
            capacity: 'Online',
            detail: 'It is an online space for storing and working on digital data. Google drive and Dropbox are well-known examples',
            imageUrl: '/images/comp1-vec-cloud.svg',
            bgColor: '#F3EEFF',
            accentColor: '#6F52F5',
          },
        ],
      },
      {
        visualBlock: 'flashback-lab',
        paragraphs: [
          'Flashback: The input given to a computer is called data. The output obtained from a computer is called information. Computer memory is of two types: primary memory and secondary memory. Primary memory stores programs and instructions that can be directly read by the CPU. Secondary memory stores data permanently until it is deleted or overwritten. The digits 0 and 1 are known as binary digits or bits. Cloud is an online storage for data and can be accessed anytime.',
          'Lab Activity — A. Using a pen drive — Inserting a pen drive: (1) Ask your teacher to help you in identifying the USB port present on the CPU. (2) Insert the pen drive into the USB port with the help of the teacher. (3) After it is inserted, a pen drive icon appears on the notification area as shown in the image. (4) The Autoplay dialog box appears after the pen drive is inserted. Click on the Open folder to view files option to open the files/folders stored in the pen drive.',
          'Removing a pen drive: (1) We should not directly pull out the pen drive from the USB port. (2) To remove the pen drive, right-click on the pen drive icon on the notification bar. A rectangular pop-up appears as shown in the image below. (3) Click on the Eject Cruzer Blade* option to safely remove the pen drive. (4) After doing so, a notification stating Safe to Remove Hardware pops-up. Now, it is safe to pull out the pen drive. Here, a Cruzer blade pen drive is used. Different pen drive will show a different brand name.',
          'Identify the following storage devices and state their maximum storage capacity in the space provided: Floppy disk — 1.44 MB. Blu-ray disc — 25 GB. Pen drive — 512 GB.',
        ],
      },
    ],
    wordMeanings: [
      { term: 'Data', meaning: 'The collected facts and figures is known as data.' },
      { term: 'Information', meaning: 'The answers you get from the collected data is known as information.' },
      { term: 'Non-volatile memory (ROM)', meaning: 'ROM retains its contents even after the computer is turned off.' },
      { term: 'Volatile memory (RAM)', meaning: 'If the computer is switched off, all the data contained in RAM is lost.' },
      { term: 'Cache memory', meaning: 'A temporary memory used to store data that is likely to be used again, located between the CPU and the main memory.' },
      { term: 'Binary digits or bits', meaning: 'A computer can only understand two digits, 0 and 1. These are called binary digits.' },
      { term: 'Byte', meaning: '1 byte = 8 bits. A byte is the memory needed to store a single letter or a number.' },
      { term: 'Cloud', meaning: 'Cloud is an online storage space for data. Cloud saves your data on the Internet and you can access it anytime.' },
    ],
    keyPoints: [
      '1 byte = 8 bits · 1 KB = 1024 bytes · 1 MB = 1024 KB · 1 GB = 1024 MB · 1 TB = 1024 GB',
      'CD = 700 MB · DVD = 4.7 GB (double-sided 9.4 GB) · Blu-ray = 25 GB · Floppy = 1.44 MB',
      'Hard disk = 250 GB–3 TB · Pen drive = 4 GB–512 GB · Memory card = 2 GB–512 GB',
    ],
    examples: [
      { title: 'CD-R vs CD-RW', detail: 'CD-R writes data only once. CD-RW lets you erase and rewrite data.', visualEmoji: '💿' },
      { title: 'Safe USB Eject', detail: 'Always right-click the notification icon and click Eject before pulling out a pen drive.', visualEmoji: '🔌' },
      { title: 'Cloud Examples', detail: 'Google Drive and Dropbox store files online on the Internet.', visualEmoji: '☁️' },
    ],
    funFact:
      'Kingston Technology Corporation launched a tiny USB flash drive with a huge 1 TB storage capacity back in 2013!',
  },
  {
    id: 'comp-c4-ch2-customizing-windows',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 2,
    kind: 'chapter',
    title: 'Customizing Windows',
    subtitle: 'Computer · Ch 2 · CUI/GUI, Desktop, Taskbar, Control Panel & Shortcuts',
    durationMin: 11,
    xpReward: 60,
    illustrationEmoji: '🪟',
    storyIntro:
      'Friends, yesterday while I was switching on my computer, the background music was so loud that I got scared. I had to turn down the volume. This can be done by customizing volume. In this chapter, you will learn more about it in detail.',
    narrationText: 'Computer, Chapter 2: Customizing Windows.',
    storyContent: {
      visualBlock: 'ch2-os-cui-gui',
      paragraphs: [
        'You have already learnt that an operating system is the interface between a user and a computer. It manages and controls the working of different parts of a computer. The two types of operating systems are Character User Interface (CUI) and Graphical User Interface (GUI).',
        'DOS (for Windows) and the Bash shell (for Linux and iOS) are examples of CUI. Here, the instructions are given to the computer by typing text commands. You cannot do anything on a CUI if you do not know the commands.',
        'Microsoft Windows and Mac OS are examples of GUI. Unlike CUI, you do not need to remember all the commands in GUI. Here, the instructions are given to the computer with a keyboard and a mouse. Icons, buttons, windows and menus are used in place of text commands.',
        'You will learn how to use the various icons, buttons and menus of a Windows desktop. You will also learn how to customize the Windows operating system and its various components.',
      ],
    },
    extraPages: [
      {
        visualBlock: 'ch2-desktop-icons',
        paragraphs: [
          'WINDOWS DESKTOP AND ITS COMPONENTS: The desktop is the first window that appears when a Windows-based computer is switched on. The desktop displays a background image. There are also some icons and a taskbar at the bottom.',
          'Icons: The small pictures on the desktop are called icons. An icon represents a file, folder or software. For example, Computer and Recycle Bin are two desktop icons.',
          'Taskbar: The long bar displayed at the bottom of the desktop is called the taskbar. The taskbar shows the icons of the programs that are open. It also contains Start button, Quick Launch Bar, Notification Area, Clock and Show desktop button.',
        ],
      },
      {
        visualBlock: 'ch2-taskbar-parts',
        paragraphs: [
          'Start button: The Start button is located at the bottom-left corner of the taskbar. On clicking the Start button, the Start Menu will appear. The Start Menu shows the various software and programs installed on the computer.',
          'Quick launch bar: Just next to the Start button on the taskbar, there is a Quick Launch bar. It contains the icons of programs that are frequently used. Click on any program icon to quickly open it. If you hold the mouse over one of the icons, a small window pop-up shows the preview of any open windows.',
          'Notification Area: The Notification Area shows the icons of the applications or devices that are running in the background. Click on the show hidden icons option to see more icons in a pop-up rectangular area.',
        ],
      },
      {
        visualBlock: 'ch2-volume-clock',
        paragraphs: [
          'Setting the speaker volume: A speaker icon, present in the notification area, is used for setting the volume of the computer speakers. Click the speaker icon in the notification area. A slider appears. Click and hold the mouse on the slider and move it up to increase the volume. Moving the slider down will decrease the volume. If a red cross appears over the icon and the slider appears grey, it means the speaker is muted and you cannot hear any sound. You can click on the speaker icon to mute or unmute the sound.',
          'Clock: A computer displays the date and time using the Clock. It appears on the bottom-right corner of the desktop on the taskbar. This clock keeps track of the date and time even when the computer is switched off. The Windows operating system uses this date and time to identify when a file is created and saved.',
          'Setting the Date and Time: You can set the date or time or both by using the following steps. (1) Click on the clock present on the taskbar. (2) A new expanded window appears that shows a calendar and a clock. (3) Click on the Change date and time settings... option at the bottom. The Date and Time dialog box appears. (4) In the Date and Time tab, click on the Change date and time... button. The Date and Time Settings dialog box appears. (5) Use the arrows under Date, to get the required month. Then, click on the required date. (6) Use up and down arrows below the clock, to change the time. (7) Click on OK. The corrected date and time will be displayed in the clock.',
        ],
      },
      {
        visualBlock: 'ch2-show-jump-practice',
        paragraphs: [
          'Show Desktop button: This button is located on the extreme right of the notification area. When you click on this button, all the open windows will minimize and you can view the desktop screen.',
          'Jump Lists: Jump List is a pop-up list of tasks or recently opened documents that appear when you right-click on any of the program icons present on the taskbar. This feature was first introduced in Windows 7.',
          'BrightPath Practice Time: Shriya is happy as her parents have bought her a new laptop. But, she doesn\'t know how to set the date and time. Help her out. Steps: (1) Click on the clock in the bottom-right corner where you see the date and time on the taskbar. (2) Now, click on the “Change date and time settings . . .” at the bottom of the window that opens. (3) Select the Change date and time button and then click on Set the Date and Time. (4) Select the month and day from the calendar. Then, set the time using the up and down arrows below the clock. (5) Click on OK.',
        ],
      },
      {
        visualBlock: 'ch2-control-panel',
        paragraphs: [
          'CUSTOMIZING WINDOWS AND TASKBARS: Customizing Windows means to change its existing appearance and behaviour. This can be done using the Control Panel. The Control Panel is an important part of Windows. It helps to make changes to various settings of the computer system. You can add or remove hardware or software, change the desktop wallpaper and screen saver, set the date and time and so on.',
          'To customize Windows using the Control Panel, follow these steps: (1) Click on the Start button. (2) Click on Control Panel to open the Control Panel dialog box. The Control Panel dialog box opens. By default, the Control Panel is displayed in Category view. It has eight categories, as shown in Table 2.1. (3) Click on the category\'s name to open its sub-categories and change the settings.',
          'Table 2.1 Categories of the Control Panel:',
          'System and Security: It is used to set the overall operations and security of Windows 7.',
          'Network and Internet: It is used to set the interaction between the various computers connected to your computer.',
          'Hardware and Sound: It is used to adjust the settings of all hardware devices attached to your computer such as keyboard, printer and mouse. It is also used to control the sound settings of the computer.',
          'Programs: It is used to install or uninstall programs on the computer.',
          'User Accounts: It is used to manage various users and store their preferred settings.',
          'Appearance: It is used to adjust the visual effects of your computer such as how the Start menu or desktop should look like.',
          'Clock, Language, and Region: It is used to change the date, time and language settings of your computer, and also to change the region where the computer is being used.',
          'Ease of Access: It is used by differently-abled users. Some of the inbuilt features are text-to-speech and user input options.',
        ],
      },
      {
        visualBlock: 'ch2-shortcut-shortcuts',
        paragraphs: [
          'SHORTCUT MENU: The shortcut menu is a list of options that appears when you right-click on the desktop or file or on a folder. It is also known as context menu or pop-up menu. The shortcut menu provides basic commands such as Cut, Copy, Paste, Open and so on.',
          'Keyboard Shortcuts: You can open, close and navigate the Start Menu, desktop menus, dialog boxes and web pages using keyboard shortcuts. A keyboard shortcut is a combination of keys pressed from the keyboard to perform a task. Keyboard shortcuts make it easier for you to interact with the computer without using the mouse.',
          'Some popular keyboard shortcuts are:',
          'Shift + F10: Use it to display the shortcut menu for the selected item.',
          'Ctrl + Esc: Use it to open the Start menu.',
          'Ctrl + Mouse scroll wheel: Use it to change the size of icons on the desktop.',
          'Alt + Windows logo key + number: Use it to open the jump list for the program pinned to the taskbar in the position indicated by the number.',
          'Windows logo key + Plus Sign (+) or Minus Sign (−): Use it to zoom in or out.',
          'Alt + Spacebar: Use it to open the shortcut menu for the active window.',
        ],
      },
      {
        visualBlock: 'ch2-flashback-lab',
        paragraphs: [
          'Flashback: The two types of operating systems are Character User Interface (CUI) and Graphical User Interface (GUI). In a GUI operating system, instructions are given to the computer using a keyboard and a mouse. The Start Menu displays the different software and programs installed on the computer. Jump List is a pop-up list of tasks or recently opened documents which appears when you right-click on any of the program icon present on the taskbar. The Control Panel is used to make changes to various settings of the computer system. There are eight categories in the Control Panel. The shortcut menu appears on right-clicking the desktop or a file or a folder in Windows.',
          'Lab Activity — Use the Control Panel to find out the following information about your system: Windows edition, Processor and Installed memory (RAM): (1) Open the Control Panel of your system. (2) Click on System and Security option and then click on the System option from the list. (3) Note down the required details.',
          'Changing the time zone: Follow these steps to change the time zone of your computer. (1) Click on the clock on the bottom-right corner of your desktop. (2) Click on the “Change date and time settings...” option. The Date and Time dialog box appears. (3) In the Date and Time tab, click on the Change time zone... button. (4) In the Time Zone Settings dialog box, select the time zone from the drop-down list. (5) Click on OK.',
        ],
      },
    ],
    wordMeanings: [
      { term: 'Operating system', meaning: 'The interface between a user and a computer. It manages and controls the working of different parts of a computer.' },
      { term: 'CUI', meaning: 'Character User Interface — instructions are given to the computer by typing text commands.' },
      { term: 'GUI', meaning: 'Graphical User Interface — icons, buttons, windows and menus are used in place of text commands.' },
      { term: 'Desktop', meaning: 'The first window that appears when a Windows-based computer is switched on.' },
      { term: 'Icons', meaning: 'The small pictures on the desktop are called icons. An icon represents a file, folder or software.' },
      { term: 'Taskbar', meaning: 'The long bar displayed at the bottom of the desktop.' },
      { term: 'Jump List', meaning: 'A pop-up list of tasks or recently opened documents that appear when you right-click on any of the program icons present on the taskbar.' },
      { term: 'Shortcut menu', meaning: 'A list of options that appears when you right-click on the desktop or file or on a folder.' },
    ],
    keyPoints: [
      'CUI examples: DOS, Bash shell · GUI examples: Microsoft Windows, Mac OS',
      'Taskbar parts: Start button, Quick Launch Bar, Notification Area, Clock, Show Desktop button',
      'Control Panel has 8 categories (default view: Category view)',
    ],
    examples: [
      { title: 'Start Menu', detail: 'Press Ctrl + Esc or click the bottom-left Start button.', visualEmoji: '🪟' },
      { title: 'Resize Icons', detail: 'Hold Ctrl + roll the mouse scroll wheel.', visualEmoji: '🖱️' },
      { title: 'Mute Speaker', detail: 'A red cross and grey slider mean the speaker is muted.', visualEmoji: '🔇' },
    ],
    funFact:
      'Jump Lists were first introduced in Windows 7 — right-click any pinned taskbar icon to jump straight to recent files!',
  },
  {
    id: 'comp-c4-extra-win10-basics',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 0,
    kind: 'extra',
    title: 'A Glimpse of Windows 10',
    subtitle: 'Bonus · Desktop, File Explorer, Volume, Date/Time, Jump List & Microsoft Edge',
    durationMin: 8,
    xpReward: 40,
    illustrationEmoji: '🪟',
    storyIntro:
      'Kids, as you know there are various versions of Windows Operating System. Windows 10 is the most advanced OS presently. You will get to learn more about how Windows 10 is different from Windows 7.',
    narrationText: 'Computer Bonus: A Glimpse of Windows 10.',
    storyContent: {
      visualBlock: 'extra-win10-basics',
      paragraphs: [
        'WINDOWS 10 DESKTOP AND ITS COMPONENTS: Desktop icons include This PC, Network, Recycle Bin and so on. All work is stored in files inside folders.',
        'FILE EXPLORER: Windows Explorer from Windows 7 is called File Explorer in Windows 10. Left pane = Navigation Pane; right pane = Frequent folders and Recent files.',
        'Setting Speaker Volume, Date & Time, Show Desktop button, Jump List, Control Panel, and Info Box: Microsoft Edge replaces venerable Internet Explorer in the new Windows.',
      ],
    },
    wordMeanings: [],
    keyPoints: [
      'Windows Explorer → File Explorer in Windows 10',
      'Right pane shows Frequent folders & Recent files',
      'Microsoft Edge replaces Internet Explorer in Windows 10',
    ],
    examples: [],
    funFact:
      'Microsoft Edge replaces venerable Internet Explorer in the new Windows with a brand-new rendering engine!',
  },
  {
    id: 'comp-c4-ch3-editing-ms-word',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 3,
    kind: 'chapter',
    title: 'Editing Tools in MS Word',
    subtitle: 'Computer · Ch 3 · Selecting, Inserting, Deleting, Undo/Redo, Copy/Move, Spelling & Thesaurus',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '📝',
    storyIntro:
      'Kids, quite often while typing in MS Word, there are red wavy lines under certain words. These show misspelt words. MS Word 2013 has several features to correct such mistakes. In this chapter you will learn to make changes in the text that you type.',
    narrationText: 'Computer, Chapter 3: Editing Tools in MS Word.',
    storyContent: {
      visualBlock: 'ch3-intro-selecting',
      paragraphs: [
        'A word processor is a software you can use to create a text document on a computer. Microsoft Word is an example of a word processor. You can open a Word document and type text in it. What if you need to make changes to your document? Word allows you to do this easily. Making changes to the text in a document is called editing. In a Word document, the mouse pointer is in the shape of an I-beam. This shows the place where text can be inserted or deleted. You need to select the text before making changes in it.',
        'SELECTING TEXT: Before performing any action such as copying, moving and so on, you need to select the text. You can select text with a mouse or a keyboard. The selected text is highlighted in grey color.',
        'BrightPath Cool Tip: The mouse pointer changes from an I-beam to an arrow when you move it to the space to the left of the text. This space is known as the selection bar. You can use it to quickly select lines, paragraphs or the entire document.',
      ],
    },
    extraPages: [
      {
        visualBlock: 'ch3-select-tables',
        paragraphs: [
          'Selecting text with a mouse: You can select a word, sentence or paragraph by dragging the mouse pointer over it. You can also select text by just clicking on it as given in Table 3.1. A word: Double-click anywhere on the word. A line of text: Click on the selection bar to the left of the line. A paragraph: Triple-click anywhere on the paragraph. Or, double-click on the selection bar to the left of the paragraph. The entire document: Triple-click anywhere on the selection bar.',
          'BrightPath Cool Tip: A character is a letter, number or symbol.',
          'Selecting text with a keyboard: Place the cursor within the text. Use the keyboard to make different selections (Table 3.2). One character to the right of the cursor: Shift + Right Arrow. One character to the left of the cursor: Shift + Left Arrow. Text till one line up: Shift + Up Arrow. Text till one line down: Shift + Down Arrow. Text till the beginning of the line: Shift + Home. Text till the end of the line: Shift + End. Text till the beginning of the document: Shift + Ctrl + Home. Text till the end of the document: Shift + Ctrl + End. The entire document: Ctrl + A.',
        ],
      },
      {
        visualBlock: 'ch3-insert-delete-undo',
        paragraphs: [
          'INSERTING TEXT: You can insert new text in your document. Place the cursor to the right of the character where you want to insert the text. Start typing the new text. The existing text will shift to the right.',
          'Info Box: Microsoft Word was originally named \'Multi-Tool Word\'. Its first developers were Charles Simonyi, Bill Gates, Paul Allen and Richard Brodie.',
          'DELETING TEXT: You can delete or remove a character, word or paragraph in a document. To delete a character, place the cursor to its right and press the Backspace key once. Or, place the cursor to its left and press the Delete key once. You can also select the character and press the Delete key or the Backspace key. To delete a word, place the cursor to the right of the word and press Ctrl + Backspace keys together. You can also place the cursor to the left of the word and press Ctrl + Delete keys together. To delete a paragraph, select it and press either the Delete key or the Backspace key.',
          'USING THE UNDO AND REDO OPTIONS: The Undo and Redo options are present on the Quick Access toolbar. The Undo option is used to cancel the last action done in the document. The Redo option is used to cancel the action of the Undo option.',
        ],
      },
      {
        visualBlock: 'ch3-copy-move',
        paragraphs: [
          'COPYING AND MOVING TEXT: Word allows you to copy the text that is already there in your document and paste it to the other areas of the document. The Copy and Paste options are used for copying text to another location, follow these steps. (1) Select the text that you wish to copy. (2) Click on the Copy option in the Clipboard group of the HOME tab. (3) Click in the document area where you wish to paste the text. (4) Click on the Paste option in the Clipboard group. The copied text will be placed at the new location. It will also be displayed at the earlier location.',
          'To move the selected text to another location, follow these steps. (1) Click on the Cut option in the Clipboard group of the HOME tab. (2) Click in the document area where you wish to paste the text. (3) Click on the Paste option in the Clipboard group. The text will now be placed at the new location. It will be removed from its earlier location.',
          'You can also use the following keyboard shortcuts to Cut, Copy and Paste: For copying, press Ctrl + C. For cutting, press Ctrl + X. For pasting, press Ctrl + V.',
        ],
      },
      {
        visualBlock: 'ch3-practice-clipboard',
        paragraphs: [
          'BrightPath Practice Time: The teacher has asked Ravi to create a Word document listing the names of the students in the Musical Group of his class. Insert the word Musical before Group. Move the first three names in the list to the end. Delete the name of the sixth student. Delete the word Group. Undo the last action to bring back the word Group.',
          'Info Box: The clipboard is a special location in the computer\'s memory. It temporarily stores data that has been cut or copied from a document. This data can then be pasted at a new location.',
          'BrightPath Cool Tip: For copying text, you can also right-click on the selected text and select Copy from the menu that appears. For pasting text, you can move the cursor to the location where the text is to be copied, right-click and select Paste from the menu that appears. Similarly, you can Cut and Paste the selected text.',
        ],
      },
      {
        visualBlock: 'ch3-spelling-grammar',
        paragraphs: [
          'CHECKING SPELLING AND GRAMMAR: When you create a Word document for others to read, it should not have any mistakes. You can find and correct spelling errors using the Spelling & Grammar feature of Word. By default, in a Word document, a spelling mistake is highlighted with a red wavy line. A grammatical mistake is highlighted with a blue wavy line.',
          'To correct a spelling mistake, follow these steps. (1) Right-click on the underlined word. A pop-up menu appears. (2) Choose the appropriate word from the menu that opens. Click on Ignore All if you want to keep the word as it is.',
          'To run a spelling and grammar check in a Word document, follow these steps. (1) Click on the Spelling & Grammar option in the Proofing group of the REVIEW tab. The Spelling pane appears on the right. (2) Select the correct word from the Spelling pane and click on the Change button to replace the word. Click on Change All button to replace the word throughout the document. Click on Ignore or Ignore All to keep the word as it is. Click on Add so that it will never come up as an error. Make sure the word is spelled correctly before choosing this option. (3) When Microsoft Word finishes checking the entire document, it displays a dialog box. Click on Yes to complete the spell check.',
          'BrightPath Cool Tip: The AutoCorrect option automatically corrects a spelling as you type.',
        ],
      },
      {
        visualBlock: 'ch3-thesaurus',
        paragraphs: [
          'USING THESAURUS: Thesaurus helps you to improve your vocabulary. It is a dictionary of words with the same meanings (synonyms) and their opposites (antonyms). The Thesaurus option in Microsoft Word 2013 provides a list of synonyms and antonyms. To use the Thesaurus option, follow these steps. (1) Select the word. (2) Click on the Thesaurus option in the Proofing group of the Review tab. The Thesaurus pane appears on the right side of the document window. The pane displays a list of synonyms for the selected word. To use a synonym for the selected word, click on the options provided.',
        ],
      },
      {
        visualBlock: 'ch3-flashback-lab',
        paragraphs: [
          'Flashback: Making changes to the text in a document is called editing. The selected text in a document is highlighted in grey color. The Undo option is used to cancel the last action done in a document. The Redo option is used to cancel the action of the Undo option. Use the Copy and Paste options to copy text. Use the Cut and Paste options to move text. A spelling mistake is highlighted with a red wavy line. A grammatical mistake is highlighted with a blue wavy line. The Thesaurus option provides a list of synonyms and antonyms for a selected word.',
          'Lab Activity: One day, a jakal called Gomaya was very hungry, and was wandering about in search of food. After some time, he wandered out of the jungle he lived in, and reached a deserted battlefield. In this deserted battlefield, a battle was. The fighting armies had left behind a drum, which was lying near a tree.',
        ],
      },
    ],
    wordMeanings: [
      { term: 'Word processor', meaning: 'A software you can use to create a text document on a computer.' },
      { term: 'Editing', meaning: 'Making changes to the text in a document is called editing.' },
      { term: 'Selection bar', meaning: 'The space to the left of the text where the mouse pointer changes from an I-beam to an arrow.' },
      { term: 'Undo', meaning: 'The Undo option is used to cancel the last action done in the document.' },
      { term: 'Redo', meaning: 'The Redo option is used to cancel the action of the Undo option.' },
      { term: 'Clipboard', meaning: 'A special location in the computer\'s memory that temporarily stores data that has been cut or copied from a document.' },
      { term: 'Thesaurus', meaning: 'A dictionary of words with the same meanings (synonyms) and their opposites (antonyms).' },
      { term: 'AutoCorrect', meaning: 'The AutoCorrect option automatically corrects a spelling as you type.' },
    ],
    keyPoints: [
      'Selected text is highlighted in grey · Spelling mistake = red wavy line · Grammatical mistake = blue wavy line',
      'Copy = Ctrl + C · Cut = Ctrl + X · Paste = Ctrl + V · Select all = Ctrl + A · Undo = Ctrl + Z',
      'Cut/Copy/Paste are in Clipboard group (Home tab) · Spelling & Grammar and Thesaurus are in Proofing group (Review tab)',
    ],
    examples: [
      { title: 'Select a Word', detail: 'Double-click anywhere on the word.', visualEmoji: '🖱️' },
      { title: 'Select Entire Document', detail: 'Press Ctrl + A or triple-click the selection bar.', visualEmoji: '📄' },
      { title: 'Undo & Redo', detail: 'Located on the Quick Access toolbar.', visualEmoji: '↩️' },
    ],
    funFact:
      'Microsoft Word was originally named ‘Multi-Tool Word’ — its first developers were Charles Simonyi, Bill Gates, Paul Allen and Richard Brodie!',
  },
  {
    id: 'comp-c4-ch4-formatting-ms-word',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 4,
    kind: 'chapter',
    title: 'Formatting Tools in MS Word',
    subtitle: 'Computer · Ch 4 · Font, Size, Color, B/I/U, Alignment, Lists, Spacing, Shortcuts & Printing',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '🎨',
    storyIntro:
      'Children, you all have read story books, they are so colorful. Do you want your word documents to look as colorful and interesting as those storybooks. You can do so by formatting the text in Word. In this chapter you will learn to change the appearance of text.',
    narrationText: 'Computer, Chapter 4: Formatting Tools in MS Word.',
    storyContent: {
      visualBlock: 'ch4-intro-fonts',
      paragraphs: [
        'Children, you all have read story books, they are so colorful. Do you want your word documents to look as colorful and interesting as those storybooks. You can do so by formatting the text in Word. In this chapter you will learn to change the appearance of text.',
        'You can change the font, size and color of the text in a Word document. Changing the appearance of text is called formatting. You can also make other changes to the text such as changing the alignment, making the text bold, italic or underline and so on. All such changes can make a document look attractive. The Font group of the HOME tab has various options that you can use to format the text. (Fig. 4.1)',
        'CHANGING THE FONT AND FONT SIZE: Each letter, number or symbol used in a text document is called a character. A character designed in a particular way is called a font. Font size is the overall size of a font shown on a screen or when printed on a page. There are many fonts that you can use. Each font has a different appearance from other fonts (Fig. 4.2).',
        'To change the font and font size of the typed text, follow these steps (Fig. 4.3). 1. Select the text. The selected text will be highlighted in grey. 2. Click on the drop-down arrow of the Font box in the Font group of the HOME tab. Choose a font from the list. 3. Then, click on the drop-down arrow of the Font Size box in the Font group of the HOME tab. Choose a font size from the list.',
        'BrightPath Cool Tip: You can use the Increase Font Size option or the Decrease Font Size option to change the font size. These two options are found in the Font group.',
      ],
    },
    extraPages: [
      {
        visualBlock: 'ch4-color-biu',
        paragraphs: [
          'CHANGING THE FONT COLOR: To change the color of text, follow these steps (Fig. 4.4). 1. Select the text. 2. Click on the Font Color drop-down arrow in the Font group of the Home tab. Choose a color from the drop-down menu. The color of the text changes.',
          'BrightPath Cool Tip: To remove any formatting applied to the text, click on the Clear All Formatting option in the Font group of the Home tab.',
          'MAKING TEXT BOLD, ITALIC OR UNDERLINED: Text can be made to draw attention by making it bold, italic or underlined (Fig. 4.5). Bold text appears darker than normal text. Italicized text appears slanted. Underlined text has a line below it. To make text bold, italic or underlined, follow these steps (Fig. 4.6). 1. Select the text. 2. In the Font group of the HOME tab, Click on the Bold B option to make the text bold. Click on the Italic I option to make the text italic. Click on the Underline U option to make the text underlined.',
          'Info Box: You can click on the Text Effects and Typography drop-down arrow in the Font group of the Home tab to apply various text effects in the document.',
        ],
      },
      {
        visualBlock: 'ch4-alignment',
        paragraphs: [
          'CHANGING TEXT ALIGNMENT: Alignment of text implies its arrangement on a page. By default, Word aligns text to the left margin in a new document.',
          'There are four options you can use to align text (Fig. 4.7). Align Text Left: Aligns the selected text to the left margin of the page. Center: Aligns the selected text to the centre of the page. Align Text Right: Aligns the selected text to the right margin of the page. Justify: Distributes the text evenly between the margins.',
          'To align a paragraph, select the text and click on one of the alignment options in the Paragraph group of the HOME tab.',
          'Figure 4.8 shows a paragraph aligned in four different ways: Left-aligned, Right-aligned, Center-aligned, Justified.',
        ],
      },
      {
        visualBlock: 'ch4-lists',
        paragraphs: [
          'USING BULLETS AND NUMBERING: When you make a list of items, you number the items or put a dot (bullet) at the beginning of each item for easy reading. You can also create a list of items with numbers and bullets in a Word document.',
          'Creating a numbered list: 1. Select the list. 2. Click on the drop-down arrow of the Numbering option in the Paragraph group of the HOME tab. 3. Choose a style from the Numbering Library.',
          'Creating a bulleted list: 1. Select the list. 2. Click on the drop-down arrow of the Bullets option in the Paragraph group of the HOME tab. 3. Choose a style from the Bullet Library',
          'BrightPath Cool Tip: When the ordering of the items is important, you must use numbered list, else you can use bulleted list.',
        ],
      },
      {
        visualBlock: 'ch4-spacing',
        paragraphs: [
          'CHANGING LINE AND PARAGRAPH SPACING: Line spacing is the vertical space between two adjacent lines of a paragraph. By default, line spacing is set at 1.0. Figure 4.11 shows two different options of line spacing: a. 1.0 line spacing, b. 2.0 line spacing.',
          'To change the line spacing of a paragraph, follow these steps (Fig. 4.12). 1. Select the paragraph. 2. Click on the Line and Paragraph Spacing drop-down arrow in the Paragraph group of the HOME tab. 3. Choose an option from the list that appears.',
          'Paragraph spacing is the vertical space before and after a paragraph. To change paragraph spacing, follow these steps (Fig. 4.13). 1. Select the paragraph. 2. Click on the Line and Paragraph Spacing drop-down arrow in the Paragraph group of the HOME tab. 3. Click on Add Space Before Paragraph or Add Space After Paragraph from the list that appears.',
          'You can also use the Paragraph dialog box (Fig. 4.14). 1. Click on the Paragraph dialog box launcher at the bottom-right corner of the Paragraph group of the HOME tab. 2. The Paragraph dialog box appears. 3. Click on the Line spacing drop-down list arrow and choose an option. 4. Choose options to set the Before and After spacing',
        ],
      },
      {
        visualBlock: 'ch4-shortcuts',
        paragraphs: [
          'USING SHORTCUT KEYS: Keyboard shortcuts are a combination of keys you can press on a keyboard to perform a variety of tasks. Using keyboard shortcuts is often faster than using a mouse. Table 4.1 lists some common keyboard shortcuts.',
          'Open: Ctrl + O. Save: Ctrl + S. Close: Ctrl + W. Cut: Ctrl + X. Copy: Ctrl + C. Paste: Ctrl + V. Select all: Ctrl + A. Bold: Ctrl + B. New: Ctrl + N.',
          'Italic: Ctrl + I. Underline: Ctrl + U. Centre text: Ctrl + E. Left align text: Ctrl + L. Right align text: Ctrl + R. Undo: Ctrl + Z. Redo: Ctrl + Y. Spelling and Grammar: F7.',
        ],
      },
      {
        visualBlock: 'ch4-printing',
        paragraphs: [
          'PRINTING A DOCUMENT: You can take a printout of a Word document. To do so, follow these steps.',
          '1. Click on the Print option of the File tab (Fig. 4.15). 2. Choose whether you want to print all the pages or a selected number of pages. 3. Choose whether you want to print on one side or both sides of the paper. 4. Type the number of copies you want in the Copies box. 5. Click on Print to print the document.',
        ],
      },
      {
        visualBlock: 'ch4-flashback-lab',
        paragraphs: [
          'Flashback: Changing the appearance of the text in a document is called formatting. Each letter, number or symbol used in a text document is called a character. Bold text appears darker than normal text. Italicized text appears slanted. Underlined text has a line below it. There are four options you can use to align text: Align text left, Align text Right, Center and Justify. You can create a bulleted or numbered list in a Word document. You can change the line spacing and the paragraph spacing to format a paragraph.',
          'BrightPath Activity Zone: A. Write any short story in a Word document. B. Collect information on any five festivals of India and write the title as Festivals of India.',
          'Lab Activity: MUKESH KEEPS A GOAT — Make the heading bold and underlined, center-align the heading, change the color of the heading to blue, change the color of the text to green, and justify the text.',
          'Group Discussion: Using the Internet, find out the names of any five famous I.T. personalities. Write 2–3 contributions on each personality using the bullets.',
          'Teacher’s Notes: Make the kids write a paragraph on The Benefits of Healthy Food. Bring the heading to the center and give it a bold effect. Change the font size of the heading to 18 and color to brown. Center-align the paragraph and make it italic.',
        ],
      },
    ],
    wordMeanings: [
      { term: 'Formatting', meaning: 'Changing the appearance of the text in a document is called formatting.' },
      { term: 'Character', meaning: 'Each letter, number or symbol used in a text document is called a character.' },
      { term: 'Font', meaning: 'A character designed in a particular way is called a font.' },
      { term: 'Line spacing', meaning: 'Line spacing is the vertical space between two adjacent lines of a paragraph.' },
      { term: 'Paragraph spacing', meaning: 'Paragraph spacing is the vertical space before and after a paragraph.' },
    ],
    keyPoints: [
      'Font, Font Size, Font Color, Bold, Italic & Underline are in the Font group (HOME tab)',
      'Alignments, Bullets, Numbering & Line/Paragraph Spacing are in the Paragraph group (HOME tab)',
      'Default alignment = Left margin · Default line spacing = 1.0 · Print = File tab > Print',
    ],
    examples: [
      { title: 'Bold, Italic, Underline', detail: 'Ctrl + B (Bold) · Ctrl + I (Italic) · Ctrl + U (Underline)', visualEmoji: '🔤' },
      { title: 'Alignment Shortcuts', detail: 'Ctrl + L (Left) · Ctrl + E (Centre) · Ctrl + R (Right)', visualEmoji: '📐' },
      { title: 'Numbered vs Bulleted', detail: 'Use numbered list when order matters; else use bulleted list.', visualEmoji: '📋' },
    ],
    funFact:
      'Use Clear All Formatting in the Font group of the Home tab to quickly remove any formatting applied to the text!',
  },
  {
    id: 'comp-c4-extra-word2019',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 0,
    kind: 'extra',
    title: 'Word 2019 at a Glance',
    subtitle: 'Bonus · Backstage View, Ribbon Display Options, Save As & Choose a Location',
    durationMin: 6,
    xpReward: 30,
    illustrationEmoji: '📄',
    storyIntro:
      'Word is the word processing program of Microsoft Office 2019 suite. The new and improvised version has several new features apart from the existing features.',
    narrationText: 'Computer Bonus: Word 2019 at a Glance.',
    storyContent: {
      visualBlock: 'extra-word2019',
      paragraphs: [
        'THE WORD 2019 INTERFACE: Start screen (Backstage view) lets you create a new document, choose a template, and open recent documents.',
        'COMPONENTS OF WORD 2019: Title Bar, Quick Access Toolbar, Ribbon Display Options (Auto-hide Ribbon, Show Tabs, Show Tabs and Commands), Ribbon, Tabs & File Tab.',
        'Creating, Formatting, Saving & Closing/Exiting Word 2019 — Save dialog includes Choose a Location.',
      ],
    },
    wordMeanings: [],
    keyPoints: [
      'Start screen is also known as Backstage view',
      'Ribbon Display Options hides or shows the Ribbon',
      'Save message box adds Choose a Location option',
    ],
    examples: [],
    funFact:
      'Word 2019 lets you choose Auto-hide Ribbon, Show Tabs, or Show Tabs and Commands right from the Title Bar!',
  },
  {
    id: 'comp-c4-ch5-browsing-internet',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 5,
    kind: 'chapter',
    title: 'Browsing the Internet',
    subtitle: 'Computer · Ch 5 · Internet, ISP, Modem, Browsers, URL, WWW, Search Engines & Worksheet 2',
    durationMin: 14,
    xpReward: 60,
    illustrationEmoji: '🌐',
    storyIntro:
      'Hello kids! The Internet is a fascinating creation! It is a network or connection of many computers all over the world. You can do so many things on the Internet like search for information for a project, send letters, order books, and learn music! In this chapter, you will learn more about the Internet, the basic requirements for an Internet connection, different parts of a browser window and what a search engine is.',
    narrationText: 'Computer, Chapter 5: Browsing the Internet.',
    storyContent: {
      visualBlock: 'ch5-internet-basics',
      paragraphs: [
        'THE INTERNET: While traveling on the road, you must have seen a lot of highways and flyovers criss-crossing each other at the same place. These are called a ‘network’ of roads. They connect one place to other. In the same way, when computers are connected they form a network.',
        'The Internet is a global network of computers (Fig. 5.2). It links millions of people, businesses, government offices and educational institutions. The word ‘Internet’ stands for Interconnected network. Internet enables all the connected computers to share information and services.',
        'BASIC REQUIREMENTS FOR AN INTERNET CONNECTION: To connect to the Internet, you need a computer system with an Internet Service Provider (ISP), a modem, a phone line and a web browser (Fig. 5.3).',
        'Internet Connection: Internet connection is a service provided by Internet Service Providers (ISPs) at various speeds, usually measured in megabits per second (Mbps). An ISP is an organisation that provides Internet services. Some examples of Indian ISPs are Reliance, Sify and Data Infosys.',
        'Modem: A modem is a hardware device that allows a computer to send and receive data. Its full-form is Modulator-Demodulator. It can be either internal or external to your computer. The speed of a modem is measured in bits per second (bps).',
        'Telephone Line: A telephone line connects the computer to an Internet Service Provider. It is a wired medium. These days, wireless medium is also used to transfer data. So, a telephone line is not always required for an Internet connection.',
        'Web browser: The word ‘browse’ means to go through the contents of something. Web browser is a type of software that allows you to access the contents of a website on the Internet. Some popular web browsers are Internet Explorer, Google Chrome, Opera and Mozilla Firefox (Fig. 5.4).',
        'Info Box: A web browser only displays websites that are stored on the Internet, it is not itself the Internet.',
      ],
    },
    extraPages: [
      {
        visualBlock: 'ch5-browser-window',
        paragraphs: [
          'PARTS OF A BROWSER WINDOW: Previously, the names of some of the most commonly used web browsers are mentioned. In this section you will learn about Internet Explorer.',
          'Internet Explorer is a web browser that comes pre-installed with the Windows operating system. To open Internet Explorer, follow these steps (Fig. 5.5): 1. Click on the Start button. 2. Click on All Programs. 3. Click on Internet Explorer.',
          'The homepage of National Geographic website appears (Fig 5.6) after using the Internet Explorer web browser. It has various parts. You can use them to navigate: Back button, Forward button, Address bar, Refresh button, New Tab button, Home button, Favorites button, Close button.',
          'BrightPath Cool Tip: You can also open Internet Explorer by clicking on its icon on the taskbar.',
        ],
      },
      {
        visualBlock: 'ch5-tabs-favorites-history',
        paragraphs: [
          'Address Bar: The address bar is the place where the website address is typed to open it. For example, to open the Disney website, type www.disney.in in the address bar and press the Enter key. The address of a website is also called the Uniform Resource Locator or URL.',
          'Info Box: The URL in the address bar updates automatically when you move from one web page to another.',
          'Tabs: Tabs are used to open many websites at the same time. It displays the currently open websites. You can click on any of them or type a new website address in the address bar. To open more than one tab, click on the New tab button (Fig. 5.7).',
          'Favorites: The Favorites button helps to store (bookmark) your favorite web pages. You can access them later by clicking on the Favorite button and selecting the desired web page from the list. 1. Click on the Favorites button. 2. Click on Add to favorites. The Add a Favorite dialog box appears. 3. Type the name and folder details in the Name box and Create in box. 4. Click on Add.',
          'History: History displays the information related to the work you have done or the websites you have visited since today, last week and so on. You can also reopen or delete the visited files or websites. 1. Click on the Favorites button (Fig. 5.9). 2. Click on History tab from the drop-down menu and choose the appropriate option.',
        ],
      },
      {
        visualBlock: 'ch5-nav-terms',
        paragraphs: [
          'BrightPath Cool Tip: Use the keyboard shortcut key Ctrl+T to open a new tab.',
          'Navigation Buttons: Refresh button: This button is used to reload the current web page. Stop button: This button is used to stop the ongoing search process of the current web page. Home button: This button opens the first page of the web browser at any point of time. Backward and Forward buttons: These buttons let you browse the recently viewed web pages. Close button: This button is used to close the Internet Explorer window.',
          'TERMS RELATED TO THE INTERNET — World Wide Web: The World Wide Web (WWW) is a huge collection of interlinked pages. These pages are called web pages and contain text, pictures, audios and videos. You can use the Internet to locate these web pages. A web browser searches for any desired information in the World Wide Web. The World Wide Web is popularly known as the Web.',
          'URL: A Uniform Resource Locator is the address of a World Wide Web page. It provides a way to locate something on the web. It is typed in small letters and without spaces.',
          'Net Surfing: Net surfing means to browse the internet using a web browser. It is also called web browsing. You surf the net by moving from one web page to another. This is possible because all the web pages are connected. They are linked together through hyperlinks.',
          'A hyperlink is a highlighted text or graphic on a web page that you can click to jump to another location. When you move the cursor over a hyperlink, the arrow changes into a small hand pointing at the link. Clicking on a hyperlink can take you to another part of the same page. Or, it can take you to another page.',
          'BrightPath Practice Time: 1. Click on a web browser on your computer (say Google Chrome). 2. Type www.animalplanet.com in the address bar and press the Enter key. 3. The web browser will display a web page. 4. Click on any hyperlink to jump to another location. The first page that appears when you open a website is called its homepage.',
          'Info Box: The latest version of Google Chrome 68.0 was released on 14 April, 2018.',
        ],
      },
      {
        visualBlock: 'ch5-search-engine',
        paragraphs: [
          'SEARCH ENGINE: Suppose your teacher has given you an assignment on ‘The seventh largest country in the world’. To collect information on this, you would need to go to the school library to read books. But with the help of the Internet, you can search for information on any topic (Fig. 5.10). For this, you use a software called search engine.',
          'Websites that provide the facility of searching for information on various topics are known as search engines. A search engine has a search box in which you can type the word or phrase related to the information you want (Fig 5.10) Some popular search engines and their addresses are as follows: Google (www.google.com), Bing (www.bing.com), Ask (www.ask.com), Yahoo Search (www.search.yahoo.com), AOL Search (www.aol.com), MSN search (www.msn.com).',
          'Info Box: The first search engine was named Archie. Veronica and Jughead are search tools. Archie, Veronica and Jughead are well-known comic characters.',
        ],
      },
      {
        visualBlock: 'ch5-keywords-safety',
        paragraphs: [
          'Keywords to collect Information: When you type a keyword (subject) in the search box, so many links appear! This is like searching for a needle in a haystack. So, you need to plan your search, otherwise you will keep on getting thousands of unwanted pages while searching.',
          'Spell the search words correctly. Do not rush into a search for information. First note down what it is you are searching for. Know what you are looking for. Be specific. Use AND, OR and NOT operators to make your search bigger or smaller. It is a good habit to type these words in upper case letters.',
          'Example: If you type ‘Asia AND tigers’ in the search box, you get information only on tigers from Asia. AND makes your search smaller. Example: If you type ‘oceans OR rivers’ in the search box, you get information on oceans or rivers or both. OR makes your search larger. Example: If you type ‘tables NOT chairs’, you get information only on the first keyword—tables. NOT makes your search smaller.',
          'BrightPath Cool Tip: You can use a plus sign (+) instead of AND and a minus sign (−) instead of OR.',
          'A Note on Responsible Browsing: Always have a parent or an adult around when you are surfing the net. Don’t post any personal information online – like your address, email address or mobile number. Check with your parents/guardians before downloading or installing software or doing anything that could harm your computer.',
        ],
      },
      {
        visualBlock: 'ch5-flashback-lab',
        paragraphs: [
          'Flashback: You must have a computer system with an Internet Service Provider, a modem and a web browser to connect to the Internet. An Internet Service Provider (ISP) is an organisation that provides Internet services. Internet Explorer comes pre-installed with the Windows operating system. A website is a collection of related/interlinked web pages. The address bar is the place where you type the address of the website. The address of a website is also called the Uniform Resource Locator. The first page of a website is called the homepage. The Favorites button helps to store favorite web pages that can be accessed later. The World Wide Web (WWW) is a huge collection of web pages. The web pages are linked together by hyperlinks. Some of the popular search engines Google, Bing, Ask, Yahoo and so on.',
          'BrightPath Activity Zone: A. Search for information about ‘The deepest point on the Earth’ using the Internet. B. Use Internet to read interesting facts about the new 2000-rupee note. C. Crossword: Browser, Internet Explorer, Favorites, Modem, Network, Search Engine, Hyperlink, URL.',
          'Lab Activity: A. Search for information about ‘The first woman astronaut from India in space’ using the Internet and write a paragraph on it.',
          'Group Discussion: Use the Search Engine of your choice and find information on ‘Planets and the Solar System’. Make a board display on any one planet after discussion with your classmates.',
          'Teacher’s Notes: Talk to the students about being safe online. They should be careful and should be able to protect their own privacy and that of their family, school, etc.',
        ],
      },
      {
        visualBlock: 'ch5-worksheet2',
        paragraphs: [
          'WORKSHEET 2 — Based on chapters 3–5.',
          'A. Name the keys: text till the end of the line (Shift + End), beginning of the line (Shift + Home), entire document (Ctrl + A), one character right (Shift + Right Arrow), one line down (Shift + Down Arrow).',
          'B. Order the steps to print a document: 1. Click Print on File tab. 2. Choose all or selected pages. 3. Choose one side or both sides. 4. Type number of copies. 5. Click Print.',
          'C. Icons: Font Color (Home, Font), Align Left (Home, Paragraph), Copy (Home, Clipboard), Read Mode (View, Views).',
          'D. Rearrange letters: CRHEIA = ARCHIE, SWTEBIE = WEBSITE, HLYPERIKN = HYPERLINK, ARSCHE GENEIN = SEARCH ENGINE.',
        ],
      },
    ],
    wordMeanings: [
      { term: 'Internet', meaning: 'The word ‘Internet’ stands for Interconnected network.' },
      { term: 'ISP', meaning: 'An Internet Service Provider (ISP) is an organisation that provides Internet services.' },
      { term: 'Modem', meaning: 'A modem (Modulator-Demodulator) is a hardware device that allows a computer to send and receive data.' },
      { term: 'URL', meaning: 'Uniform Resource Locator — the address of a World Wide Web page.' },
      { term: 'Hyperlink', meaning: 'A highlighted text or graphic on a web page that you can click to jump to another location.' },
    ],
    keyPoints: [
      'ISP speeds are measured in Mbps · Modem speed is measured in bps',
      'URL is typed in small letters without spaces · Ctrl + T opens a new tab',
      'AND / NOT make searches smaller · OR makes searches larger',
    ],
    examples: [
      { title: 'Popular Browsers', detail: 'Internet Explorer, Google Chrome, Opera, Mozilla Firefox', visualEmoji: '🧭' },
      { title: 'Popular Search Engines', detail: 'Google, Bing, Ask, Yahoo Search, AOL Search, MSN search', visualEmoji: '🔎' },
      { title: 'First Page of Website', detail: 'Homepage — linked to other pages using hyperlinks.', visualEmoji: '🏠' },
    ],
    funFact:
      'The first search engine was named Archie. Veronica and Jughead are search tools — all three are well-known comic characters!',
  },
  {
    id: 'comp-c4-ch6-presentation-software',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 6,
    kind: 'chapter',
    title: 'Presentation Software',
    subtitle: 'Computer · Ch 6 · PowerPoint Window, Slides, Layouts, Views, Slide Show & .pptx',
    durationMin: 14,
    xpReward: 60,
    illustrationEmoji: '📊',
    storyIntro:
      'Children, your teacher must have showed you images of animals and plants using a presentation. You enjoy watching such presentations. These presentations display information with the help of pictures, charts, audios, videos and text. A presentation helps the students to easily understand the lesson. To make such presentations, you need a presentation software in your computer. One such software is Microsoft PowerPoint.',
    narrationText: 'Computer, Chapter 6: Presentation Software.',
    storyContent: {
      visualBlock: 'ch6-intro-start',
      paragraphs: [
        'Info Box: A Smart Class is one that uses an interactive smartboard and other devices. Students learn through modules that include videos, animations and presentations.',
        'STARTING MICROSOFT POWERPOINT: Microsoft PowerPoint is a part of the Microsoft Office package. You use it to create a presentation on the computer.',
        'A student can use a presentation to make projects more interesting (Fig. 6.1). A salesperson can use a presentation to talk about his products (Fig. 6.2). A teacher can use a presentation to teach in her class (Fig. 6.3). Pratibha works in an office. She can use a presentation to talk about her work (Fig. 6.4).',
        'Info Box: A company called Forethought developed PowerPoint in 1984. Forethought was later bought by another company called Microsoft.',
        'To start Microsoft PowerPoint 2013, follow these steps (Fig. 6.5). 1. Click on the Start button. 2. Click on All Programs. 3. Click on Microsoft Office. 4. Click on Microsoft PowerPoint 2013. The Microsoft PowerPoint window appears.',
      ],
    },
    extraPages: [
      {
        visualBlock: 'ch6-window-components',
        paragraphs: [
          'COMPONENTS OF THE POWERPOINT WINDOW: The Microsoft PowerPoint 2013 window (Fig. 6.6) has many components. Some of these are Title bar, Tabs, Ribbon, Dialog box launcher, Slide Navigation pane, Placeholder, Notes, Comments, View buttons, Zoom Control and Scroll bars.',
          '1. Title bar: Displayed at the top of the PowerPoint window. To the left of the title bar is the Quick Access toolbar. To the right of the title bar, there are five buttons – Minimize, Maximize/Restore Down, and Close. 2. Ribbon: Lies just below the title bar. 3. Dialog Box Launcher: Appears in some groups at the bottom-right corner. 4. Slide Navigation pane: View all the slides in your presentation. 5. Placeholder: A dotted rectangular box on a slide that can hold text, images and so on.',
          '6. Notes: Add speaker’s notes to the current slide. 7. Comments: Used by reviewers to insert comments. 8. View Buttons: Normal, Slide Sorter, Reading View, Slide Show. 9. Zoom Control: Click and drag the slider. 10. Scroll Bars: Vertical and horizontal.',
        ],
      },
      {
        visualBlock: 'ch6-create-insert',
        paragraphs: [
          'CREATING A PRESENTATION: When you start PowerPoint, it opens a new presentation with the title ‘Presentation1’. The slide pane shows a slide with two placeholders. This slide is known as the Title slide.',
          'Adding text into a placeholder: Just click inside a placeholder and start typing (Fig. 6.9).',
          'Adding text anywhere — Inserting a text box: 1. Click on the Text Box option in the Text group of the INSERT tab. 2. Click on the slide. 3. Type your text in the text box. To delete a text box, click on the border of the text box and press the Delete key.',
          'Inserting a picture on a slide: 1. Click on the Pictures button in the Images group of the INSERT tab. 2. Select a picture from the Pictures library. 3. Click Insert. Or use ONLINE PICTURES to insert pictures from the Internet.',
        ],
      },
      {
        visualBlock: 'ch6-save-review',
        paragraphs: [
          'SAVING A PRESENTATION: 1. Click on the FILE tab. 2. Click on Save. 3. Select Computer and click Browse. 4. Save As dialog box appears. 5. Type a file name in the File name box. 6. Click Save.',
          'All PowerPoint presentations are saved with the extension .pptx. If you name your presentation as Supercomputer, then PowerPoint will save it as Supercomputer.pptx.',
        ],
      },
      {
        visualBlock: 'ch6-views-slideshow',
        paragraphs: [
          'VIEWING A SLIDE SHOW: A slide show displays a series of slides on the full computer screen. PowerPoint views are found in the Presentation Views group on the VIEW tab and on the bottom-right side of the status bar.',
          'Normal view: default view. Outline view: quick editing of slide text. Slide Sorter view: thumbnail form. Notes Page view: add notes. Reading view: preview presentation.',
          'Press the F5 key on the keyboard to start the slide show from the first slide. Click on the Slide Show button on the status bar to start from the current slide. BrightPath Cool Tip: During the slide show, use the Right arrow key for next slide and Left arrow key for previous slide.',
          'CLOSING A PRESENTATION: 1. Click on the FILE tab. 2. Click on Close. Choose Save, Don’t Save or Cancel.',
        ],
      },
      {
        visualBlock: 'ch6-open-layouts',
        paragraphs: [
          'OPENING A SAVED PRESENTATION: 1. Click on the Open tab. 2. Click on Recent Presentations. 3. Click on the file you wish to open.',
          'Adding a slide: Click on the New Slide option in the Slides group of the HOME tab (Fig. 6.18).',
          'Slide layout: Microsoft PowerPoint includes nine built-in slide layouts. Title Slide, Title and Content, Title Only, Blank.',
          'BrightPath Cool Tip: You can go to the Navigation pane and right click and select new slide to add a slide wherever you want.',
          'BrightPath Practice Time: Kiara has made a presentation called Penguins. Open it, select the slide, and press Ctrl + M to insert a new slide.',
        ],
      },
      {
        visualBlock: 'ch6-delete-nav-exit',
        paragraphs: [
          'DELETING A SLIDE: 1. Select a slide from the Navigation pane. 2. Right-click and select Delete Slide, or press the Delete key.',
          'NAVIGATE BETWEEN SLIDES: Press the down arrow key to move to the next slide. Press the up arrow key to move to the previous slide.',
          'EXITING POWERPOINT: 1. Click FILE tab. 2. Click Close. 3. If not saved, Save / Don’t Save / Cancel dialog appears.',
        ],
      },
      {
        visualBlock: 'ch6-flashback',
        paragraphs: [
          'Flashback: A presentation is a way of displaying information using pictures, charts, music and speech. Microsoft PowerPoint is a software used to create presentations. You can create, save, open and edit a PowerPoint presentation using various tools. You can add text and pictures to a slide in a presentation. All PowerPoint presentations are saved with the extension .pptx. PowerPoint includes nine built-in slide layouts. You can add and delete slides in a presentation.',
          'BrightPath Activity Zone · Lab Activity A: Create a presentation on Pollution (Steps 1–11: Blank Presentation, Title Slide, Insert Picture, New Slide, Save as Pollution, press F5 to start slide show).',
          'Lab Activity B: Create a PowerPoint Presentation on The Four Seasons (Slide 1: Winters, Spring, Summer and Autumn; Slide 2: Winter; Slide 3: Spring; Slide 4: Summer; Slide 5: Autumn).',
          'Group Discussion: Create slides introducing yourself, things you like, things you dislike, and your hobbies. Teacher’s Notes: Explain the importance of creating presentations and situations in which they are used.',
        ],
      },
    ],
    wordMeanings: [
      { term: 'Placeholder', meaning: 'A dotted rectangular box on a slide that can hold text, images and so on.' },
      { term: 'Slide show', meaning: 'Displays a series of slides on the full computer screen.' },
      { term: 'Slide layout', meaning: 'An arrangement of all the items that make up a slide in a presentation.' },
      { term: '.pptx', meaning: 'The file extension used to save all PowerPoint presentations.' },
    ],
    keyPoints: [
      'Default presentation name = Presentation1 · File extension = .pptx',
      '9 built-in slide layouts · Start slide show from first slide = F5',
      'Add new slide = Ctrl + M (or Home → Slides → New Slide)',
    ],
    examples: [
      { title: 'Navigate Slides (Editing)', detail: 'Down arrow = Next slide · Up arrow = Previous slide', visualEmoji: '↕️' },
      { title: 'Navigate Slides (Slide Show)', detail: 'Right arrow = Next slide · Left arrow = Previous slide', visualEmoji: '↔️' },
      { title: 'Slide Sorter View', detail: 'Displays thumbnails of all slides in a presentation.', visualEmoji: '🗂️' },
    ],
    funFact:
      'A company called Forethought developed PowerPoint in 1984 — it was later bought by Microsoft!',
  },
  {
    id: 'comp-c4-ch7-stepwise-thinking',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 7,
    kind: 'chapter',
    title: 'Stepwise Thinking',
    subtitle: 'Computer · Ch 7 · Stepwise Thinking, Reasoning, Problem Solving & Algorithm',
    durationMin: 10,
    xpReward: 60,
    illustrationEmoji: '🪜',
    storyIntro:
      'Students, during exams, you need to plan your studies so that you can study for each subject properly. For this you need to plan and organise your time-table so that you can study well. How can you do this? By using the stepwise thinking approach! We will learn more about it in this chapter.',
    narrationText: 'Computer, Chapter 7: Stepwise Thinking.',
    storyContent: {
      visualBlock: 'ch7-intro-stepwise',
      paragraphs: [
        'Figure 7.1 shows the steps to make a dog’s face by folding paper. If you follow the steps in the correct order, you can make a dog’s face. If you do not follow the order of the steps, you will not be able to make it. So, it is important to follow stepwise instructions.',
        'Steps to get ready for school in the morning: 1. Wake up on time. 2. Brush your teeth. 3. Take a bath. 4. Comb your hair. 5. Wear your school uniform. 6. Eat your breakfast. 7. Wear your socks and shoes. 8. Put your lunchbox and water-bottle in your packed school-bag.',
        'STEPWISE THINKING: When all your thoughts are put together in the correct order, it is known as stepwise thinking. Stepwise thinking helps you to break up a task into a sequence of steps. Harnidh gets a cookie from the jar in 7 steps.',
      ],
    },
    extraPages: [
      {
        visualBlock: 'ch7-reasoning',
        paragraphs: [
          'REASONING: Miss Nafisi should first make a list of the students who are going. Then she should book the bus or buses.',
          'Thinking about doing a task logically is called reasoning.',
        ],
      },
      {
        visualBlock: 'ch7-problem-solving',
        paragraphs: [
          'PROBLEM SOLVING: Calvin cannot ride a bicycle. To solve a problem, follow these steps: 1. Identify the problem. 2. Think of possible solutions. 3. Select the best solution. 4. Test the solution.',
          'Calvin was not able to ride a bicycle on his own. He asked his friend Hobbes to help him out (trying another solution).',
        ],
      },
      {
        visualBlock: 'ch7-algorithm',
        paragraphs: [
          'Hari wants to calculate (10 × 2) + 3 using his computer. The result is displayed on the monitor as 23.',
          'The step-by-step instructions used to solve a problem is called an algorithm. Creating an algorithm is the first step in the process of giving instructions to computers.',
          'Info Box: Google makes changes to its algorithm roughly 500 times a year.',
          'BrightPath Practice Time: Ambika birthday party algorithm — make a list of friends, order decorations, order cake, arrange food and drinks, list games, list songs, arrange return gifts.',
        ],
      },
      {
        visualBlock: 'ch7-flashback-lab',
        paragraphs: [
          'Flashback: Stepwise thinking is used to break up a task into a sequence of steps. The step of problem solving are: Identify the problem; Think of possible solutions; Select the best solution and Test the solution. Creating an algorithm is the first step used in the process of giving instructions to computers.',
          'BrightPath Activity Zone: Help the thirsty camel reach the water. List the tasks to plan a family vacation.',
          'Lab Activity: First Aid algorithm for a friend who fell down and hurt his knee (Steps 1–6).',
        ],
      },
    ],
    wordMeanings: [
      { term: 'Stepwise thinking', meaning: 'Putting all your thoughts together in the correct order to break up a task into a sequence of steps.' },
      { term: 'Reasoning', meaning: 'Thinking about doing a task logically is called reasoning.' },
      { term: 'Algorithm', meaning: 'The step-by-step instructions used to solve a problem is called an algorithm.' },
    ],
    keyPoints: [
      '4 steps of problem solving: Identify → Think → Select best → Test',
      'Creating an algorithm is the first step in giving instructions to computers',
      'A computer cannot think on its own — it works using our instructions',
    ],
    examples: [
      { title: 'Miss Nafisi (Reasoning)', detail: 'First list the students, then book the buses.', visualEmoji: '🚌' },
      { title: 'Hari’s Math Problem', detail: '(10 × 2) + 3 = 23 using step-by-step instructions.', visualEmoji: '🧮' },
      { title: 'Calvin & Hobbes', detail: 'If one solution fails, try another until you succeed!', visualEmoji: '🚲' },
    ],
    funFact: 'Google makes changes to its algorithm roughly 500 times a year!',
  },
  {
    id: 'comp-c4-ch8-file-management',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 8,
    kind: 'chapter',
    title: 'Features of File Management',
    subtitle: 'Computer · Ch 8 · Desktop, Files/Folders, Copy/Move, Rename, Delete, Restore & Tampering',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '📁',
    storyIntro:
      'Kids, did you know that a lot of schools and offices are reducing the use of paper in their daily lives? If this is so, where will they keep their documents and folders? They will use a computer to store all their important folders! In this chapter, you will learn about the following key concepts.',
    narrationText: 'Computer, Chapter 8: Features of File Management.',
    storyContent: {
      visualBlock: 'ch8-desktop-files',
      paragraphs: [
        'WINDOWS 7 DESKTOP: Standard Windows desktop icons are Computer, Recycle Bin, Documents and Internet Explorer. Double-clicking Computer shows two panes with C: Drive and D: Drive.',
        'Files and Folders: A file is an object that stores data. A folder can contain various files and folders inside it. Info Box: The word ‘file’ was taken from the Latin word ‘filum’ which means a ‘thread’.',
        'FILE MANAGEMENT: A folder is a place in the memory of a computer. The process of organizing files and folders is known as file management.',
      ],
    },
    extraPages: [
      {
        visualBlock: 'ch8-copy-move',
        paragraphs: [
          'COPYING A FILE OR FOLDER: Copying allows you to also keep it in its original location. Shortcuts: Ctrl + C (copy), Ctrl + V (paste).',
          'MOVING A FILE OR FOLDER: The original file or folder itself is shifted to the new location. Shortcuts: Ctrl + X (cut), Ctrl + V (paste).',
        ],
      },
      {
        visualBlock: 'ch8-drag-rename',
        paragraphs: [
          'Moving a file or folder using drag and drop: Press Ctrl during drag and drop to make a copy. Press Shift during drag and drop to move the original file.',
          'RENAMING A FILE OR FOLDER: Right-click → Rename → type new name → Enter. Shortcut: press F2 function key to rename.',
        ],
      },
      {
        visualBlock: 'ch8-delete-restore',
        paragraphs: [
          'DELETING A FILE OR FOLDER: Three ways — Delete key (easiest), pop-up menu, or Organize menu. Press Ctrl + left click to select multiple files. Press Shift + Delete to permanently delete.',
          'Restoring a File/Folder: Double-click Recycle Bin → select file → click Restore this item (or Restore all items). Empty Recycle Bin deletes all files permanently.',
        ],
      },
      {
        visualBlock: 'ch8-tampering-flashback',
        paragraphs: [
          'TAMPERING WITH FILES OF OTHERS: Tampering includes opening, editing, moving, renaming and deleting files belonging to someone else without permission. Always work only on your own files.',
          'Flashback: File management allows you to create, select, copy, move and rename files and folders. A folder can also contain other folders. Copying keeps the file in its original location; moving shifts it. Delete via Delete key, pop-up menu, or Organize menu. Restoring brings back a deleted file from Recycle Bin.',
        ],
      },
      {
        visualBlock: 'ch8-lab-activities',
        paragraphs: [
          'BrightPath Activity Zone: Create About Me, Pic1, My Pictures, Class-IV and rename Class-IV as File Management.',
          'Lab Activity: Create My Activities on Desktop, copy to D: drive, and delete from Desktop (Steps 1–15).',
        ],
      },
    ],
    wordMeanings: [
      { term: 'File', meaning: 'An object that stores data. Taken from the Latin word ‘filum’ meaning ‘thread’.' },
      { term: 'Folder', meaning: 'A place in the memory of a computer that can contain files and other folders.' },
      { term: 'File management', meaning: 'The process of organizing files and folders on a computer.' },
      { term: 'Tampering', meaning: 'Opening, editing, moving, renaming and deleting files of others without permission.' },
    ],
    keyPoints: [
      'Copy = Ctrl + C · Cut = Ctrl + X · Paste = Ctrl + V · Rename = F2',
      'Drag & drop: Ctrl = Copy · Shift = Move · Shift + Delete = Permanent delete',
      'Deleted files go to Recycle Bin and can be restored with Restore this item',
    ],
    examples: [
      { title: 'Standard Desktop Icons', detail: 'Computer, Recycle Bin, Documents & Internet Explorer', visualEmoji: '🖥️' },
      { title: '3 Ways to Delete', detail: 'Delete key · Pop-up menu · Organize menu', visualEmoji: '🗑️' },
      { title: 'Multi-select Files', detail: 'Hold Ctrl and left-click the files you want.', visualEmoji: '🖱️' },
    ],
    funFact: 'The word ‘file’ was taken from the Latin word ‘filum’ which means a ‘thread’!',
  },
  {
    id: 'comp-c4-extra-win10-files',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 0,
    kind: 'extra',
    title: 'Glimpse of Windows 10 · Files',
    subtitle: 'Bonus · File Management, Organize Menu (Home Tab), Restore & Cortana',
    durationMin: 6,
    xpReward: 30,
    illustrationEmoji: '📂',
    storyIntro:
      'Vijayan wants to find his project work he did on the medal winners from India at Olympics. Learn how File Management works in Windows 10!',
    narrationText: 'Computer Bonus: Glimpse of Windows 10 — File Management.',
    storyContent: {
      visualBlock: 'extra-win10-files',
      paragraphs: [
        'FILE MANAGEMENT (WINDOWS 10): Organize files into folders like Book Covers. Copy, Move, Rename (F2), Delete (Delete key, pop-up menu, or Organize menu under Home tab), and Restore from Recycle Bin.',
        'Info Box: Windows 10 introduces Cortana — a personal digital assistant search bar next to the Start button.',
      ],
    },
    wordMeanings: [],
    keyPoints: [
      'Organize menu is under the Home tab in Windows 10',
      'Restore the selected items or Restore all items from Recycle Bin',
      'Cortana sits next to the Start button as a search bar',
    ],
    examples: [],
    funFact:
      'Windows 10 introduces ‘Cortana’ to the desktop — a personal digital assistant search bar next to the Start button!',
  },
  {
    id: 'comp-c4-extra-worksheets',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 0,
    kind: 'extra',
    title: 'Worksheets 1 & 3 (Revision)',
    subtitle: 'Bonus · Ch 1–2 Full Forms & Match + Ch 6–8 Word Search Maze',
    durationMin: 8,
    xpReward: 40,
    illustrationEmoji: '📝',
    storyIntro:
      'Quick revision worksheets from your Computer textbook covering Chapters 1–2 (Worksheet 1) and Chapters 6–8 (Worksheet 3).',
    narrationText: 'Computer Bonus: Worksheets 1 and 3 Revision.',
    storyContent: {
      visualBlock: 'extra-worksheets',
      paragraphs: [
        'WORKSHEET 1 (Chapters 1–2): Full forms of RAM, ROM, DVD, GUI, CUI & CD; Match icons; Odd one out.',
        'WORKSHEET 3 (Chapters 6–8): Find PRESENTATION, POWERPOINT, ALGORITHM, REASONING, FOLDER, ORGANIZE & SOLUTION in the maze.',
      ],
    },
    wordMeanings: [],
    keyPoints: [
      'Practice all Worksheet 1 & 3 answers as clickable MCQs in Practice!',
    ],
    examples: [],
    funFact:
      'Worksheet 2 (Chapters 3–5) is included at the end of Chapter 5!',
  },
  {
    id: 'comp-c4-extra-glossary',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 0,
    kind: 'extra',
    title: 'Glossary (A–W)',
    subtitle: 'Bonus · All 30 key Computer textbook terms & definitions',
    durationMin: 5,
    xpReward: 25,
    illustrationEmoji: '📘',
    storyIntro:
      'A quick dictionary of all 30 important Computer terms from Algorithm to WWW.',
    narrationText: 'Computer Bonus: Glossary.',
    storyContent: {
      visualBlock: 'extra-glossary',
      paragraphs: [
        'Glossary of 30 terms: Algorithm, Alignment of text, Bit, Character, Cloud storage, Data, Default, Desktop, File, Folder, Font, Formatting, Home page, Hyperlink, Icon, Information, Interface, Modem, Net surfing, Notification area, Placeholder, Screen Saver, Slide, Taskbar, Thesaurus, Wallpaper, Web browser, Web page, Website, WWW.',
      ],
    },
    wordMeanings: [],
    keyPoints: [
      'Tap Practice → Computer · Bonus → Glossary Quick Quiz to test yourself!',
    ],
    examples: [],
    funFact: 'Quick exam revision: study all 30 terms from Algorithm to WWW!',
  },
  {
    id: 'gk-c4-ch1-fragrant-flowers',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 1,
    kind: 'chapter',
    title: 'Fragrant Flowers',
    subtitle: 'Plants and Animals · Flowers from India, Nepal, Sikkim & Pakistan',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🌸',
    storyIntro:
      'Everyone loves to watch the beautiful flowers blooming all around, especially during winter and spring. They beautify nature and its surroundings. There are different types of flowers with different colours and fragrance.',
    narrationText:
      'Chapter 1: Fragrant Flowers. Everyone loves to watch the beautiful flowers blooming all around, especially during winter and spring. They beautify nature and its surroundings. There are different types of flowers with different colours and fragrance. Lotus is the National Flower of India. Rhododendron is the National Flower of Nepal. Noble Orchid is the State Flower of Sikkim. Jasmine is the National Flower of Pakistan. Marigold is a source of oil for perfumes. Infopedia: Lotus is also the national flower of Egypt and Vietnam.',
    storyContent: {
      intro:
        'Everyone loves to watch the beautiful flowers blooming all around, especially during winter and spring. They beautify nature and its surroundings. There are different types of flowers with different colours and fragrance.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch1-lotus.jpg',
          imageAlt: 'Pink Lotus flower blooming on a pond',
          paragraphs: [
            '1. Lotus — It is the National Flower of India. It is planted in the soil bed of the pond. The leaves of the flower float on top of the water surface.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch1-rhododendron.jpg',
          imageAlt: 'Bright pink Rhododendron flowers',
          paragraphs: [
            '2. Rhododendron — It is the National Flower of Nepal. The leaves are spirally arranged. The size of the leaf ranges from 1.2 cm to 50 cm.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch1-noble-orchid.jpg',
          imageAlt: 'Purple-pink Noble Orchid blossoms',
          paragraphs: [
            '3. Noble Orchid — It is the State Flower of Sikkim. It is an orchid found in the Himalayan regions.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch1-jasmine.jpg',
          imageAlt: 'White fragrant Jasmine flowers',
          paragraphs: [
            '4. Jasmine — It is the National Flower of Pakistan. It is a shrub widely cultivated because of the characteristic fragrance of their flowers.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch1-marigold.jpg',
          imageAlt: 'Bright orange Marigold flower',
          paragraphs: [
            '5. Marigold — Its species vary in size from 0.01 m to 2.2 m. They have a musky, pungent smell. It is a source of oil for perfumes.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch1-lotus-mini.jpg',
          imageAlt: 'Lotus floating on water',
          paragraphs: [
            'Infopedia: Lotus is also the national flower of Egypt and Vietnam.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Fragrance', meaning: 'A pleasant, sweet smell' },
      { term: 'Spirally', meaning: 'Arranged in a twisting, winding curve around a stem' },
      { term: 'Pungent', meaning: 'Having a sharp, strong smell' },
      { term: 'Cultivated', meaning: 'Grown and cared for by people' },
    ],
    keyPoints: [
      'Lotus is the National Flower of India (and also Egypt and Vietnam).',
      'Rhododendron is the National Flower of Nepal.',
      'Noble Orchid is the State Flower of Sikkim, found in the Himalayan regions.',
      'Jasmine is the National Flower of Pakistan, known for its sweet fragrance.',
      'Marigold has a musky, pungent smell and is a source of oil for perfumes.',
    ],
    examples: [
      { title: 'India', detail: 'National Flower: Lotus', visualEmoji: '🪷' },
      { title: 'Nepal', detail: 'National Flower: Rhododendron', visualEmoji: '🌺' },
      { title: 'Sikkim', detail: 'State Flower: Noble Orchid', visualEmoji: '🌸' },
      { title: 'Pakistan', detail: 'National Flower: Jasmine', visualEmoji: '🌼' },
    ],
    funFact: 'Lotus is also the national flower of Egypt and Vietnam!',
  },
  {
    id: 'gk-c4-ch2-bird-watch',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 2,
    kind: 'chapter',
    title: 'Bird Watch',
    subtitle: 'Amazing Birds · Fastest, smallest, tallest & heaviest flyers',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🦅',
    storyIntro:
      'Some birds have very unique features. There is no match for them in the world of birds.',
    narrationText:
      'Chapter 2: Bird Watch. Some birds have very unique features. There is no match for them in the world of birds. Antarctic Penguin dives upto a depth of 1300 feet and swims at 9 miles per hour. Kori Bustard is the heaviest flying bird at about 19 kgs. Turkey Vulture has the keenest sense of smell and sight. Bee Hummingbird is the smallest bird on earth with a heartbeat of 1000 times per minute and can fly backwards. Peregrine Falcon is the fastest flying bird diving at 180 miles per hour. Sarus Crane is the tallest bird which can easily fly, almost 6 feet tall.',
    storyContent: {
      intro:
        'Some birds have very unique features. There is no match for them in the world of birds.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch2-penguin.jpg',
          imageAlt: 'Antarctic Penguin standing by icy water',
          paragraphs: [
            '1. Antarctic Penguin — These birds are great swimmers. They can dive upto a depth of 1300 feet. They can swim at a speed of 9 miles per hour.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch2-kori-bustard.jpg',
          imageAlt: 'Kori Bustard walking in grass',
          paragraphs: [
            '2. Kori Bustard — With a body weight of approximately 19 kgs, these birds are the heaviest flying birds.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch2-turkey-vulture.jpg',
          imageAlt: 'Turkey Vulture soaring in the sky',
          paragraphs: [
            '3. Turkey Vulture — These birds are famous for their keenest sense of smell and sight.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch2-hummingbird.jpg',
          imageAlt: 'Tiny Bee Hummingbird near an orange flower',
          paragraphs: [
            '4. Bee Hummingbird — It is the smallest bird on earth with a heartbeat of 1000 times per minute. It can fly backwards also.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch2-falcon.jpg',
          imageAlt: 'Peregrine Falcon swooping through the air',
          paragraphs: [
            '5. Peregrine Falcon — This is the fastest flying bird which dives on its prey at a speed of 180 miles per hour.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch2-sarus-crane.jpg',
          imageAlt: 'Two tall Sarus Cranes standing by water',
          paragraphs: [
            '6. Sarus Crane — With a height of almost 6 feet, this is the tallest bird which can easily fly.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Unique', meaning: 'Being the only one of its kind; very special' },
      { term: 'Keenest', meaning: 'Sharpest and strongest (sense of smell or sight)' },
      { term: 'Prey', meaning: 'An animal hunted and eaten by another animal' },
      { term: 'Approximately', meaning: 'Close to an exact amount; about' },
    ],
    keyPoints: [
      'Antarctic Penguin: great swimmer, dives up to 1300 feet, swims at 9 mph.',
      'Kori Bustard: heaviest flying bird (approximately 19 kgs).',
      'Turkey Vulture: famous for keenest sense of smell and sight.',
      'Bee Hummingbird: smallest bird on earth, heartbeat 1000/min, flies backwards.',
      'Peregrine Falcon: fastest flying bird, dives at 180 mph.',
      'Sarus Crane: tallest flying bird (almost 6 feet tall).',
    ],
    examples: [
      { title: 'Smallest Bird', detail: 'Bee Hummingbird (1000 beats/min)', visualEmoji: '🐦' },
      { title: 'Fastest Bird', detail: 'Peregrine Falcon (180 mph dive)', visualEmoji: '⚡' },
      { title: 'Heaviest Flyer', detail: 'Kori Bustard (~19 kgs)', visualEmoji: '🪶' },
      { title: 'Tallest Flyer', detail: 'Sarus Crane (almost 6 feet)', visualEmoji: '🦩' },
    ],
    funFact: 'The tiny Bee Hummingbird can fly backwards and its heart beats 1000 times per minute!',
  },
  {
    id: 'gk-c4-ch3-green-grasses',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 3,
    kind: 'chapter',
    title: 'Green Grasses',
    subtitle: 'Useful Grasses · Food crops & building materials',
    durationMin: 5,
    xpReward: 40,
    illustrationEmoji: '🌾',
    storyIntro:
      'Many varieties of grasses grow on our planet earth. We get many food items from these grasses. Some types of grasses give us building materials too.',
    narrationText:
      'Chapter 3: Green Grasses. Many varieties of grasses grow on our planet earth. We get many food items from these grasses. Some types of grasses give us building materials too. The eight grasses shown are Wheat, Rice, Bahia Grass, Maize, Bamboo, Sugarcane, Barley, and Millet. Infopedia: Bamboo is the fastest growing grass which can grow upto 1 metre in a day.',
    storyContent: {
      intro:
        'Many varieties of grasses grow on our planet earth. We get many food items from these grasses. Some types of grasses give us building materials too.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch3-wheat.jpg',
          imageAlt: 'Green wheat grass growing in a field',
          paragraphs: [
            '1. Wheat — A major grain grass used across the world to make flour, bread, and rotis.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch3-rice.jpg',
          imageAlt: 'Golden rice panicles ready for harvest',
          paragraphs: [
            '2. Rice — One of the most important food grains grown from grass plants.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch3-bahia.jpg',
          imageAlt: 'Thick green blades of Bahia Grass',
          paragraphs: [
            '3. Bahia Grass — A hardy green lawn and pasture grass.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch3-maize.jpg',
          imageAlt: 'Maize corn cobs growing on tall green stalks',
          paragraphs: [
            '4. Maize — Also known as corn, a tall food grass bearing golden kernels.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch3-bamboo.jpg',
          imageAlt: 'Tall green Bamboo stalks',
          paragraphs: [
            '5. Bamboo — A giant woody grass used as a strong building material. Infopedia: Bamboo is the fastest growing grass which can grow upto 1 metre in a day.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch3-sugarcane.jpg',
          imageAlt: 'Tall Sugarcane stalks in a farm',
          paragraphs: [
            '6. Sugarcane — A tall sweet grass whose juice gives us sugar and jaggery.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch3-barley.jpg',
          imageAlt: 'Green Barley spikes with long awns',
          paragraphs: [
            '7. Barley — A cereal grass grain used in soups, porridges, and health drinks.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch3-millet.jpg',
          imageAlt: 'Tall Millet seed heads growing in a field',
          paragraphs: [
            '8. Millet — A nutritious small-seeded grain grass grown in dry regions.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Varieties', meaning: 'Different types or kinds of something' },
      { term: 'Building materials', meaning: 'Items like bamboo used to build houses and structures' },
    ],
    keyPoints: [
      'Wheat, Rice, Maize, Barley, and Millet are food grain grasses.',
      'Sugarcane is a tall grass that gives us sugar.',
      'Bahia Grass is a thick green grass.',
      'Bamboo is the fastest growing grass — it can grow upto 1 metre in a day!',
    ],
    examples: [
      { title: 'Food Grains', detail: 'Wheat, Rice, Maize, Barley, Millet', visualEmoji: '🌽' },
      { title: 'Sweet Grass', detail: 'Sugarcane', visualEmoji: '🎋' },
      { title: 'Building Material', detail: 'Bamboo (fastest growing!)', visualEmoji: '🎍' },
    ],
    funFact: 'Bamboo is the fastest growing grass which can grow upto 1 metre in a day.',
  },
  {
    id: 'gk-c4-ch4-interesting-insects',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 4,
    kind: 'chapter',
    title: 'Interesting Insects',
    subtitle: 'Record Breakers · Fastest, longest, heaviest & largest insects',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🦋',
    storyIntro:
      'Insects are found all over the world. They are the largest group of animals in the world.',
    narrationText:
      'Chapter 4: Interesting Insects. Insects are found all over the world. They are the largest group of animals in the world. Australian Tiger Beetle is the world’s fastest running insect. Flea is a wingless insect that can jump up to 30 cm in the air. Goliath Beetle is the world’s heaviest flying insect at 100 grams. Queen Alexandra’s Birdwing is the world’s largest butterfly with wings 25 cm wide. Stick Insect is the world’s longest insect, as long as 64 cm. Infopedia: The honeybee has to travel an average of 43,000 miles to collect enough nectar to make a pound of honey. Cockroaches can eat just about anything and can survive without food for long periods of time.',
    storyContent: {
      intro:
        'Insects are found all over the world. They are the largest group of animals in the world.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch4-tiger-beetle.jpg',
          imageAlt: 'Long-legged Australian Tiger Beetle',
          paragraphs: [
            '1. Australian Tiger Beetle — It is the world’s fastest running insect.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch4-flea.jpg',
          imageAlt: 'Close-up of a brown wingless Flea',
          paragraphs: [
            '2. Flea — It is a wingless insect. It can jump up to 30 cm in the air.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch4-goliath-beetle.jpg',
          imageAlt: 'Black-and-white patterned Goliath Beetle',
          paragraphs: [
            '3. Goliath Beetle — It is the world’s heaviest flying insect - 100gm in weight.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch4-birdwing.jpg',
          imageAlt: 'Large black and yellow Queen Alexandra’s Birdwing butterfly',
          paragraphs: [
            '4. Queen Alexandra’s Birdwing — It is the world’s largest butterfly. Its wings are 25 cm wide.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch4-stick-insect.jpg',
          imageAlt: 'Very long thin brown Stick Insect resting on a twig',
          paragraphs: [
            '5. Stick Insect — It is the world’s longest insect - as long as 64 cm.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Wingless', meaning: 'Without wings' },
      { term: 'Nectar', meaning: 'A sweet liquid inside flowers collected by bees' },
      { term: 'Survive', meaning: 'To stay alive even in difficult conditions' },
    ],
    keyPoints: [
      'Australian Tiger Beetle: world’s fastest running insect.',
      'Flea: wingless insect that jumps up to 30 cm in the air.',
      'Goliath Beetle: heaviest flying insect (100gm).',
      'Queen Alexandra’s Birdwing: largest butterfly (wings 25 cm wide).',
      'Stick Insect: longest insect (as long as 64 cm).',
      'Honeybee travels an average of 43,000 miles to make a pound of honey!',
      'Cockroaches can eat just about anything and survive without food for long periods.',
    ],
    examples: [
      { title: 'Fastest Runner', detail: 'Australian Tiger Beetle', visualEmoji: '🐞' },
      { title: 'Heaviest Flyer', detail: 'Goliath Beetle (100gm)', visualEmoji: '🪲' },
      { title: 'Largest Butterfly', detail: 'Queen Alexandra’s Birdwing (25 cm)', visualEmoji: '🦋' },
      { title: 'Longest Insect', detail: 'Stick Insect (64 cm)', visualEmoji: '🌿' },
    ],
    funFact:
      'The honeybee has to travel an average of 43,000 miles to collect enough nectar to make a pound of honey!',
  },
  {
    id: 'gk-c4-ch5-desert-animals',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 5,
    kind: 'chapter',
    title: 'Desert Animals',
    subtitle: 'Smart Survivors · 8 animals adapted to harsh desert life',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🦎',
    storyIntro:
      'Animals living in the desert need special adaptations to survive in the hostile living conditions of the desert.',
    narrationText:
      'Chapter 5: Desert Animals. Animals living in the desert need special adaptations to survive in the hostile living conditions of the desert. Greater Roadrunner eats insects, lizards, spiders, snakes, fruits, seeds and sometimes rodents, and nests in a bush, tree or cactus. Desert Toad is found in underground burrows or abandoned rodent tunnels and feeds on insects, spiders and small mice. Rattlesnake is a poisonous snake with a rattle on its tail, with about 30 species around the world. Meerkat is a small burrowing mammal in the mongoose family living in underground tunnels; a large group is called a mob. Caracal lives in dry scrubs, dry woodlands and semi-deserts of Africa and strongly resembles the lynx. Fennec Fox digs an underground burrow to sleep during the hottest day; its ears keep it cool and help it hear prey. Jerboa takes large leaps over the hot desert sand with its hind legs. Kangaroo Rat lives in arid open areas, comes out at night when it is cooler, and has mouth pouches to carry food. Infopedia: Cactus Wren is a desert bird. Its average size is about 8 inches. It makes its nest in cactus.',
    storyContent: {
      intro:
        'Animals living in the desert need special adaptations to survive in the hostile living conditions of the desert.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch5-roadrunner.jpg',
          imageAlt: 'Greater Roadrunner standing on sandy desert ground',
          paragraphs: [
            '1. Greater Roadrunner — It eats insects, lizards, spiders, snakes, fruits, seeds and sometimes rodents. It usually makes a nest a few feet above the ground in a bush, tree or cactus.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch5-desert-toad.jpg',
          imageAlt: 'Camouflaged Desert Toad on pale desert sand',
          paragraphs: [
            '2. Desert Toad — This animal is found in underground burrows or in abandoned rodent tunnels, if available. It feeds on insects, spiders and small mice.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch5-rattlesnake.jpg',
          imageAlt: 'Coiled Rattlesnake with open mouth in the desert',
          paragraphs: [
            '3. Rattlesnake — It is a poisonous snake with a rattle on its tail. It can often be found buried in the sand of the desert or in animal burrows. There are about 30 species of this snake around the world.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch5-meerkat.jpg',
          imageAlt: 'Alert Meerkat standing upright',
          paragraphs: [
            '4. Meerkat — It is a small burrowing mammal and a member of the mongoose family. It lives in a complex underground tunnel system. A large group of it is called a mob.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch5-caracal.jpg',
          imageAlt: 'Caracal wild cat with tufted ears',
          paragraphs: [
            '5. Caracal — It can be found in dry scrubs, dry woodlands and semi-deserts of Africa. It bears a strong resemblance to the lynx.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch5-fennec-fox.jpg',
          imageAlt: 'Fennec Fox with huge ears',
          paragraphs: [
            '6. Fennec Fox — It will dig a burrow underground and sleep there during the day when it is the hottest. Its ears help to keep it cool and also enables it to hear its prey in the vast desert as well as under the ground.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch5-jerboa.jpg',
          imageAlt: 'Small desert Jerboa with big ears on sand',
          paragraphs: [
            '7. Jerboa — It is not easy for this animal to walk on the sand during the daytime in a hot desert. It can take large leaps over the sand with its hind legs.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch5-kangaroo-rat.jpg',
          imageAlt: 'Kangaroo Rat beside its underground burrow',
          paragraphs: [
            '8. Kangaroo Rat — It tends to live in arid, open areas and only go out at night when the temperatures are cooler. They have pouches on the sides of their mouth that can be used for carrying food.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Adaptations', meaning: 'Special body features or habits that help animals survive' },
      { term: 'Hostile', meaning: 'Harsh, unfriendly, and difficult to live in' },
      { term: 'Burrows', meaning: 'Holes or tunnels dug underground by animals' },
      { term: 'Mob', meaning: 'The name for a large group of meerkats' },
      { term: 'Resemblance', meaning: 'Looking very similar to something or someone else' },
      { term: 'Arid', meaning: 'Extremely dry with very little rain' },
    ],
    keyPoints: [
      'Greater Roadrunner nests a few feet above ground in a bush, tree, or cactus.',
      'Desert Toad lives in underground burrows or abandoned rodent tunnels.',
      'Rattlesnake is poisonous, has a rattle on its tail, and has about 30 species worldwide.',
      'Meerkat belongs to the mongoose family; a large group is called a mob.',
      'Caracal lives in dry scrubs, woodlands, and semi-deserts of Africa and resembles the lynx.',
      'Fennec Fox has large ears that keep it cool and help it hear prey underground.',
      'Jerboa takes large leaps over hot desert sand with its hind legs.',
      'Kangaroo Rat comes out at night and carries food in pouches on the sides of its mouth.',
      'Infopedia: Cactus Wren is a desert bird (~8 inches) that makes its nest in cactus.',
    ],
    examples: [
      { title: 'Cactus Nester', detail: 'Greater Roadrunner & Cactus Wren', visualEmoji: '🐦' },
      { title: 'Tunnel Dwellers', detail: 'Desert Toad, Meerkat & Fennec Fox', visualEmoji: '🐾' },
      { title: 'Sand Jumper', detail: 'Jerboa (hind-leg leaps)', visualEmoji: '🦘' },
      { title: 'Night Forager', detail: 'Kangaroo Rat (mouth pouches)', visualEmoji: '🌙' },
    ],
    funFact: 'Cactus Wren is a desert bird. Its average size is about 8 inches. It makes its nest in cactus!',
  },
  {
    id: 'gk-c4-ch6-plantations',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 6,
    kind: 'chapter',
    title: 'Plantations',
    subtitle: 'Places Where Plants Grow · Orchards, vineyards, gardens & more',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🍇',
    storyIntro:
      'The places where different plants are grown are known by different names. How many are you aware of?',
    narrationText:
      'Chapter 6: Plantations. Orchard is a land where fruit trees are grown. Greenhouse is a glass building in which plants are grown to save them from bad weather. Nursery is a land where young plants are grown and sold. Farm is a land where we grow crops and rear useful or domestic animals. Vineyard is a place where grapes are grown. Garden is a place where flowers, vegetables and other plants are grown. Forest is a large area of land which is covered with trees. Pasture is a grassy land where cows, sheep and other farm animals graze. Infopedia: A place where water hyacinth, lotus or water chestnuts grow is called a pond.',
    storyContent: {
      intro:
        'The places where different plants are grown are known by different names. How many are you aware of?',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch6-orchard.jpg',
          imageAlt: 'Apple fruit trees in an orchard',
          paragraphs: ['1. Orchard (Across) — A land where fruit trees are grown.'],
        },
        {
          imageUrl: '/images/gk/gk-ch6-vineyard.jpg',
          imageAlt: 'Grapes growing on vines in a vineyard',
          paragraphs: [
            '2. Greenhouse (Across) — A glass building in which plants are grown to save them from bad weather.',
            '3. Nursery (Across) — A land where young plants are grown and sold.',
            '4. Farm (Across) — A land where we grow crops and rear useful or domestic animals.',
            '5. Vineyard (Down) — A place where grapes are grown.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch6-garden.jpg',
          imageAlt: 'Colourful flower beds in a garden',
          paragraphs: ['6. Garden (Down) — A place where flowers, vegetables and other plants are grown.'],
        },
        {
          imageUrl: '/images/gk/gk-ch6-forest.jpg',
          imageAlt: 'Dense green trees in a forest',
          paragraphs: ['7. Forest (Down) — A large area of land which is covered with trees.'],
        },
        {
          imageUrl: '/images/gk/gk-ch6-pasture.jpg',
          imageAlt: 'Sheep grazing on grassy pasture land',
          paragraphs: [
            '8. Pasture (Down) — A grassy land where cows, sheep and other farm animals graze.',
            'Infopedia: A place where water hyacinth, lotus or water chestnuts grow is called a pond.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Orchard', meaning: 'A piece of land planted with fruit trees' },
      { term: 'Greenhouse', meaning: 'A glass building protecting plants from bad weather' },
      { term: 'Pasture', meaning: 'Grassy land where cows, sheep and farm animals graze' },
      { term: 'Pond', meaning: 'A place where water hyacinth, lotus or water chestnuts grow' },
    ],
    keyPoints: [
      'Orchard: fruit trees · Vineyard: grapes · Nursery: young plants grown and sold.',
      'Greenhouse: glass building protecting plants from bad weather.',
      'Farm: crops & domestic animals · Garden: flowers, vegetables and other plants.',
      'Forest: large area covered with trees · Pasture: grassy grazing land.',
      'Infopedia: water hyacinth, lotus or water chestnuts grow in a pond.',
    ],
    examples: [
      { title: 'Fruit Trees', detail: 'Orchard', visualEmoji: '🍎' },
      { title: 'Grapes', detail: 'Vineyard', visualEmoji: '🍇' },
      { title: 'Young Plants', detail: 'Nursery', visualEmoji: '🌱' },
      { title: 'Grazing Land', detail: 'Pasture', visualEmoji: '🐑' },
    ],
    funFact: 'A place where water hyacinth, lotus or water chestnuts grow is called a pond!',
  },
  {
    id: 'gk-c4-ch7-harvest-celebrations',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 7,
    kind: 'chapter',
    title: 'Harvest Celebrations',
    subtitle: 'Discover India · Bihu, Baisakhi, Pongal, Onam & Basant Panchami',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🎉',
    storyIntro:
      'India is a land of agriculture. Harvest is celebrated when the crops are ripe and have been gathered. There are different forms of harvest festivals celebrated in different states of India.',
    narrationText:
      'Chapter 7: Harvest Celebrations. India is a land of agriculture. Harvest is celebrated when the crops are ripe and have been gathered. The five harvest festivals are Bihu, Baisakhi, Pongal, Onam, and Basant Panchami. Infopedia: Onam is the State festival of Kerala which is also called as the Festival of Rain Flowers.',
    storyContent: {
      intro:
        'India is a land of agriculture. Harvest is celebrated when the crops are ripe and have been gathered. There are different forms of harvest festivals celebrated in different states of India.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch7-bihu.jpg',
          imageAlt: 'Traditional Bihu folk dancers in Assam',
          paragraphs: ['1. Bihu — A joyful harvest festival celebrated with traditional folk dance and music.'],
        },
        {
          imageUrl: '/images/gk/gk-ch7-baisakhi.jpg',
          imageAlt: 'Colourful Baisakhi dance celebration with dhol',
          paragraphs: ['2. Baisakhi — A vibrant spring harvest festival celebrated with lively dance and drums.'],
        },
        {
          imageUrl: '/images/gk/gk-ch7-pongal.jpg',
          imageAlt: 'Traditional Pongal harvest feast on banana leaf with sugarcane',
          paragraphs: ['3. Pongal — A traditional harvest celebration offering freshly cooked sweet rice and sugarcane.'],
        },
        {
          imageUrl: '/images/gk/gk-ch7-onam.jpg',
          imageAlt: 'Onam celebration featuring Mahabali, flower carpet and boat race',
          paragraphs: [
            '4. Onam — Infopedia: Onam is the State festival of Kerala which is also called as the ‘Festival of Rain Flowers’.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch7-basant.jpg',
          imageAlt: 'Children dressed in yellow celebrating Basant Panchami',
          paragraphs: ['5. Basant Panchami — A bright yellow spring festival welcoming the blooming season.'],
        },
      ],
    },
    wordMeanings: [
      { term: 'Agriculture', meaning: 'Farming — growing crops and raising animals for food' },
      { term: 'Harvest', meaning: 'Gathering ripe crops from the fields' },
    ],
    keyPoints: [
      'India celebrates harvest when crops are ripe and gathered.',
      'Five major harvest festivals: Bihu, Baisakhi, Pongal, Onam & Basant Panchami.',
      'Infopedia: Onam is the State festival of Kerala, also called the ‘Festival of Rain Flowers’.',
    ],
    examples: [
      { title: 'Kerala', detail: 'Onam (Festival of Rain Flowers)', visualEmoji: '🌼' },
      { title: 'Harvest Feast', detail: 'Pongal', visualEmoji: '🍲' },
      { title: 'Folk Dances', detail: 'Bihu & Baisakhi', visualEmoji: '🥁' },
      { title: 'Yellow Spring', detail: 'Basant Panchami', visualEmoji: '💛' },
    ],
    funFact: 'Onam is the State festival of Kerala which is also called as the ‘Festival of Rain Flowers’!',
  },
  {
    id: 'gk-c4-ch8-ancient-scientists',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 8,
    kind: 'chapter',
    title: 'Scientists of Ancient India',
    subtitle: 'Great Minds · Medicine, surgery, maths, grammar & yoga',
    durationMin: 8,
    xpReward: 45,
    illustrationEmoji: '🔭',
    storyIntro:
      'Scientists of ancient India have contributed a lot in the fields of Science, Mathematics and Medicine. Many great Indians are known all over the world for their valuable contributions.',
    narrationText:
      'Chapter 8: Scientists of Ancient India. Charaka is known as The Father of Indian Medicine. Bhaskaracharya wrote Siddhanta Shiromani. Panini was an ancient grammarian who wrote Ashtadhyayi with 3,959 rules of Sanskrit grammar. Brahmagupta gifted zero to the world. Sushruta is known as The Father of Surgery. Chanakya helped establish the Mauryan Empire. Aryabhatta discovered that the earth is round and moves on its axis. Patanjali was the founder of the Yoga system.',
    storyContent: {
      intro:
        'Scientists of ancient India have contributed a lot in the fields of Science, Mathematics and Medicine. Many great Indians are known all over the world for their valuable contributions.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch8-charaka.jpg',
          imageAlt: 'Portrait of Charaka',
          paragraphs: ['1. Charaka (Across) — He is known as ‘The Father of Indian Medicine’.'],
        },
        {
          imageUrl: '/images/gk/gk-ch8-bhaskara.jpg',
          imageAlt: 'Portrait of Bhaskaracharya',
          paragraphs: ['2. Bhaskaracharya (Across) — A great mathematician and astronomer who wrote ‘Siddhanta Shiromani’.'],
        },
        {
          imageUrl: '/images/gk/gk-ch8-panini.jpg',
          imageAlt: 'Illustration of Panini writing Sanskrit grammar',
          paragraphs: ['3. Panini (Across) — He was an ancient grammarian who wrote ‘Ashtadhyayi’ - a book with 3,959 rules of Sanskrit grammar.'],
        },
        {
          imageUrl: '/images/gk/gk-ch8-brahmagupta.jpg',
          imageAlt: 'Illustration of Brahmagupta',
          paragraphs: ['4. Brahmagupta (Across) — He was a great mathematician who gifted ‘zero’ to the world.'],
        },
        {
          imageUrl: '/images/gk/gk-ch8-sushruta.jpg',
          imageAlt: 'Illustration of Sushruta performing ancient surgery',
          paragraphs: ['5. Sushruta (Down) — He was an ancient surgeon who is known as ‘The Father of Surgery’.'],
        },
        {
          imageUrl: '/images/gk/gk-ch8-chanakya.jpg',
          imageAlt: 'Portrait of Chanakya',
          paragraphs: ['6. Chanakya (Down) — A great politician and economist who helped to establish the Mauryan Empire.'],
        },
        {
          imageUrl: '/images/gk/gk-ch8-aryabhatta.jpg',
          imageAlt: 'Portrait of Aryabhatta with starry sky',
          paragraphs: ['7. Aryabhatta (Down) — He discovered that the earth is round and moves on its axis.'],
        },
        {
          imageUrl: '/images/gk/gk-ch8-patanjali.jpg',
          imageAlt: 'Statue representing Patanjali and Yoga',
          paragraphs: ['8. Patanjali (Down) — He was the founder of the Yoga system.'],
        },
      ],
    },
    wordMeanings: [
      { term: 'Astronomer', meaning: 'A scientist who studies stars, planets and space' },
      { term: 'Grammarian', meaning: 'A scholar who studies and writes rules of language' },
      { term: 'Axis', meaning: 'The imaginary line around which the Earth spins' },
    ],
    keyPoints: [
      'Charaka: Father of Indian Medicine · Sushruta: Father of Surgery.',
      'Bhaskaracharya wrote ‘Siddhanta Shiromani’.',
      'Panini wrote ‘Ashtadhyayi’ (3,959 rules of Sanskrit grammar).',
      'Brahmagupta gifted ‘zero’ to the world.',
      'Chanakya helped establish the Mauryan Empire.',
      'Aryabhatta discovered Earth is round and moves on its axis.',
      'Patanjali founded the Yoga system.',
    ],
    examples: [
      { title: 'Medicine & Surgery', detail: 'Charaka & Sushruta', visualEmoji: '🩺' },
      { title: 'Mathematics', detail: 'Brahmagupta (zero) & Bhaskaracharya', visualEmoji: '➗' },
      { title: 'Astronomy', detail: 'Aryabhatta (round Earth)', visualEmoji: '🌍' },
      { title: 'Grammar & Yoga', detail: 'Panini & Patanjali', visualEmoji: '🧘' },
    ],
    funFact: 'Panini’s book ‘Ashtadhyayi’ contains 3,959 rules of Sanskrit grammar!',
  },
  {
    id: 'gk-c4-ch9-indian-women-power',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 9,
    kind: 'chapter',
    title: 'Indian Women Power',
    subtitle: 'Courageous Leaders · Freedom fighters & pioneers',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '👩‍⚖️',
    storyIntro:
      'India has given birth to many courageous women. Their sacrifices and achievements are a source of inspiration for us.',
    narrationText:
      'Chapter 9: Indian Women Power. Begum Hazrat Mahal was the Begum of Awadh who fought against the Britishers. Rani Laxmi Bai was the first woman freedom fighter who led the freedom struggle of 1857. Annie Besant started the All India Home Rule League with Lokmanya Tilak in 1914. Madam Bhikaji Cama unfurled the flag of independence in Germany on 22 August 1907. Sarojini Naidu is called The Nightingale of India and was the first woman Governor of any Indian state. Infopedia: Justice M Fathima Beevi became the first woman judge of the Supreme Court of India on 6 October 1989.',
    storyContent: {
      intro:
        'India has given birth to many courageous women. Their sacrifices and achievements are a source of inspiration for us.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch9-hazrat-mahal.jpg',
          imageAlt: 'Portrait of Begum Hazrat Mahal',
          paragraphs: [
            '1. Begum Hazrat Mahal — She was the ‘Begum of Awadh’ who actively participated in the fight against the Britishers for freedom and protested against the demolition of temples and mosques.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch9-laxmi-bai.jpg',
          imageAlt: 'Illustration of Rani Laxmi Bai on horseback',
          paragraphs: [
            '2. Rani Laxmi Bai — She was the first woman freedom fighter who led the freedom struggle of 1857. She died in the battlefield fighting against the Britishers.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch9-annie-besant.jpg',
          imageAlt: 'Portrait of Annie Besant',
          paragraphs: [
            '3. Annie Besant — She was a British socialist who supported Indian self-rule. She started All India Home Rule League with Lokmanya Tilak in 1914.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch9-bhikaji-cama.jpg',
          imageAlt: 'Portrait of Madam Bhikaji Cama',
          paragraphs: [
            '4. Madam Bhikaji Cama — She unfurled the flag of independence in Germany on 22 August, 1907. She was sent to exile in Europe until 1935.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch9-sarojini-naidu.jpg',
          imageAlt: 'Portrait of Sarojini Naidu',
          paragraphs: [
            '5. Sarojini Naidu — She is called ‘The Nightingale of India’. She actively participated in the freedom struggle. She was the first woman to become the Governor of any Indian state.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Self-rule', meaning: 'Governing one’s own country independently' },
      { term: 'Unfurled', meaning: 'Opened out and raised a flag' },
      { term: 'Exile', meaning: 'Being forced to live away from one’s own country' },
    ],
    keyPoints: [
      'Begum Hazrat Mahal: ‘Begum of Awadh’, fought against the Britishers.',
      'Rani Laxmi Bai: led the freedom struggle of 1857.',
      'Annie Besant: started All India Home Rule League with Lokmanya Tilak (1914).',
      'Madam Bhikaji Cama: unfurled India’s flag in Germany (22 August 1907).',
      'Sarojini Naidu: ‘The Nightingale of India’ & first woman Governor.',
      'Infopedia: Justice M Fathima Beevi was the first woman Supreme Court judge (6 Oct 1989 – 29 Apr 1992).',
    ],
    examples: [
      { title: '1857 Leader', detail: 'Rani Laxmi Bai', visualEmoji: '⚔️' },
      { title: '1907 Flag in Germany', detail: 'Madam Bhikaji Cama', visualEmoji: '🇮🇳' },
      { title: 'Nightingale of India', detail: 'Sarojini Naidu', visualEmoji: '🎤' },
      { title: 'First Woman SC Judge', detail: 'Justice M Fathima Beevi', visualEmoji: '⚖️' },
    ],
    funFact:
      'The first woman judge to be appointed to the Supreme Court of India on 6 October, 1989 was Justice M Fathima Beevi. She retired on 29 April, 1992.',
  },
  {
    id: 'gk-c4-ch10-wildlife-wealth',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 10,
    kind: 'chapter',
    title: 'Wildlife Wealth of India',
    subtitle: 'National Parks · 7 famous sanctuaries protecting rare animals',
    durationMin: 8,
    xpReward: 45,
    illustrationEmoji: '🦏',
    storyIntro:
      'India is rich in its forest wealth. People appreciate the beauty of India’s landscape. Indian forests are home to many species of endangered animals. The government has set up many sanctuaries to protect these animals.',
    narrationText:
      'Chapter 10: Wildlife Wealth of India. Gir National Park in Gujarat protects Asian Lions. Bandhavgarh National Park in Madhya Pradesh is famous for White Tigers. Keoladeo National Park in Bharatpur Rajasthan is a wetland for migratory birds. Kaziranga National Park in Assam protects the One-Horned Rhinoceros. Jim Corbett National Park in Uttarakhand was set up in 1936 to protect the Bengal Tiger. Dudhwa National Park in Uttar Pradesh protects Swamp Deer and tigers. Bandipur National Park 80 kms from Mysore is home to elephants. Infopedia: Jaisalmer Desert National Park (294 sq. km.) and Wild Ass Sanctuary in the Rann of Kutch.',
    storyContent: {
      intro:
        'India is rich in its forest wealth. People appreciate the beauty of India’s landscape. Indian forests are home to many species of endangered animals. The government has set up many sanctuaries to protect these animals.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch10-gir.jpg',
          imageAlt: 'Asian Lions drinking at Gir National Park',
          paragraphs: [
            '1. Gir National Park — Located in the State of Gujarat, this park was established on 18 September 1965. It is the only Wildlife Sanctuary in India with the majestic Asian Lions.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch10-bandhavgarh.jpg',
          imageAlt: 'White Tiger walking in Bandhavgarh National Park',
          paragraphs: [
            '2. Bandhavgarh National Park — Declared as a National Park in the year 2006, it is one of the largest National Parks of Madhya Pradesh. It is famous for its White Tigers.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch10-keoladeo.jpg',
          imageAlt: 'Migratory birds flying over Keoladeo wetland',
          paragraphs: [
            '3. Keoladeo National Park — Located in Bharatpur district of Rajasthan, this is a man-made wet land declared as a National Park. It is one of the best places to observe the beauty of migratory birds and other birds of India.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch10-kaziranga.jpg',
          imageAlt: 'One-horned rhinoceros in Kaziranga National Park',
          paragraphs: [
            '4. Kaziranga National Park — It is the only natural habitat of the endangered One-Horned Rhinoceros in the world. Located in Assam, it is one of the largest and most visited National Parks of India. It was declared a Tiger Reserve Forest in 2006.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch10-jim-corbett.jpg',
          imageAlt: 'Bengal Tiger crossing near safari jeeps in Jim Corbett National Park',
          paragraphs: [
            '5. Jim Corbett National Park — In the Himalayan range of Uttarakhand, it is one of the best and the oldest National Parks of India. It was set up in 1936 to protect the Bengal Tiger.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch10-dudhwa.jpg',
          imageAlt: 'Tiger and swamp deer in Dudhwa National Park',
          paragraphs: [
            '6. Dudhwa National Park — Situated in the State of Uttar Pradesh, it was declared a Wildlife Sanctuary for Swamp Deer in the year 1958. It was declared as a Tiger Reserve in 1987 due to its large number of tigers.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch10-bandipur.jpg',
          imageAlt: 'Herd of wild elephants in Bandipur National Park',
          paragraphs: [
            '7. Bandipur National Park — It is one of the most beautiful National Parks of India. It is a natural home to elephants and other endangered species of animals. It is 80 kms away from Mysore.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Endangered', meaning: 'At serious risk of disappearing forever' },
      { term: 'Sanctuary', meaning: 'A protected natural area where wild animals live safely' },
      { term: 'Migratory birds', meaning: 'Birds that travel long distances between seasons' },
    ],
    keyPoints: [
      'Gir (Gujarat, 1965): Asian Lions · Bandhavgarh (Madhya Pradesh): White Tigers.',
      'Keoladeo (Bharatpur, Rajasthan): migratory birds wetland.',
      'Kaziranga (Assam): One-Horned Rhinoceros (Tiger Reserve 2006).',
      'Jim Corbett (Uttarakhand, 1936): oldest park, Bengal Tiger.',
      'Dudhwa (Uttar Pradesh): Swamp Deer (1958), Tiger Reserve (1987).',
      'Bandipur (80 kms from Mysore): elephants & endangered animals.',
      'Infopedia: Jaisalmer Desert National Park (294 sq. km.) & Wild Ass Sanctuary (Rann of Kutch).',
    ],
    examples: [
      { title: 'Gujarat', detail: 'Gir (Asian Lions)', visualEmoji: '🦁' },
      { title: 'Assam', detail: 'Kaziranga (One-Horned Rhino)', visualEmoji: '🦏' },
      { title: 'Uttarakhand', detail: 'Jim Corbett (1936, Bengal Tiger)', visualEmoji: '🐅' },
      { title: 'Near Mysore', detail: 'Bandipur (Elephants)', visualEmoji: '🐘' },
    ],
    funFact:
      'The two famous wildlife sanctuaries located in the desert region of India are the 294 sq. km. Jaisalmer Desert National Park and the Wild Ass Sanctuary in the Rann of Kutch!',
  },
  {
    id: 'gk-c4-ch11-nobel-laureates',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 11,
    kind: 'chapter',
    title: 'Nobel Laureates of India',
    subtitle: 'Pride of India · 9 Nobel Prize winners from 1913 to 2019',
    durationMin: 8,
    xpReward: 45,
    illustrationEmoji: '🏅',
    storyIntro:
      'India is proud of its Nobel Prize winners who achieved greatness in Literature, Physics, Medicine, Peace, Economics and Chemistry.',
    narrationText:
      'Chapter 11: Nobel Laureates of India. Rabindranath Tagore won Literature in 1913. C V Raman won Physics in 1930 for scattering of light. Har Gobind Khorana won Physiology and Medicine in 1968. Mother Teresa won Peace in 1979. Amartya Sen won Welfare Economics in 1998. Kailash Satyarthi won Peace with Malala Yousafzai in 2014. S Chandrasekhar won Physics in 1983. V Ramakrishnan won Chemistry in 2009. Abhijit Banerjee won Economics in 2019.',
    storyContent: {
      intro:
        'Explore the inspiring Nobel Prize winners of India and the fields in which they made history:',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch11-tagore.jpg',
          imageAlt: 'Portrait of Rabindranath Tagore',
          paragraphs: ['1. Rabindranath Tagore — He was the first Asian to be awarded the Nobel Prize for Literature in the year 1913.'],
        },
        {
          imageUrl: '/images/gk/gk-ch11-cv-raman.jpg',
          imageAlt: 'Portrait of C V Raman',
          paragraphs: ['2. C V Raman — He received a Nobel Prize in Physics for his work on the scattering of light in the year 1930.'],
        },
        {
          imageUrl: '/images/gk/gk-ch11-khorana.jpg',
          imageAlt: 'Portrait of Har Gobind Khorana',
          paragraphs: ['3. Har Gobind Khorana — He was the winner of the Nobel Prize for Physiology and Medicine in the year 1968.'],
        },
        {
          imageUrl: '/images/gk/gk-ch11-teresa.jpg',
          imageAlt: 'Portrait of Mother Teresa',
          paragraphs: ['4. Mother Teresa — She was the first Indian Woman to receive the Nobel Prize for Peace in the year 1979.'],
        },
        {
          imageUrl: '/images/gk/gk-ch11-amartya-sen.jpg',
          imageAlt: 'Portrait of Amartya Sen',
          paragraphs: ['5. Amartya Sen — He was awarded the Nobel Prize for his contribution to welfare economics in the year 1998.'],
        },
        {
          imageUrl: '/images/gk/gk-ch11-satyarthi.jpg',
          imageAlt: 'Portrait of Kailash Satyarthi',
          paragraphs: ['6. Kailash Satyarthi — He was awarded the Nobel Prize for Peace along with Malala Yousafzai in the year 2014.'],
        },
        {
          imageUrl: '/images/gk/gk-ch11-chandrasekhar.jpg',
          imageAlt: 'Portrait of S Chandrasekhar',
          paragraphs: ['7. S Chandrasekhar — He was awarded the Nobel Prize for Physics in the year 1983.'],
        },
        {
          imageUrl: '/images/gk/gk-ch11-ramakrishnan.jpg',
          imageAlt: 'Portrait of V Ramakrishnan',
          paragraphs: ['8. V Ramakrishnan — He was awarded the Nobel Prize for Chemistry in the year 2009.'],
        },
        {
          imageUrl: '/images/gk/gk-ch11-banerjee.jpg',
          imageAlt: 'Portrait of Abhijit Banerjee',
          paragraphs: ['9. Abhijit Banerjee — He is an Indian American who, along with his team, won the Nobel Prize for Economics in 2019.'],
        },
      ],
    },
    wordMeanings: [
      { term: 'Laureate', meaning: 'A person honoured with a very high prize like the Nobel Prize' },
      { term: 'Scattering of light', meaning: 'The spreading of light rays when they hit tiny particles' },
    ],
    keyPoints: [
      '1913 Literature: Rabindranath Tagore (first Asian).',
      '1930 Physics: C V Raman · 1983 Physics: S Chandrasekhar.',
      '1968 Medicine: Har Gobind Khorana · 2009 Chemistry: V Ramakrishnan.',
      '1979 Peace: Mother Teresa · 2014 Peace: Kailash Satyarthi (with Malala Yousafzai).',
      '1998 Economics: Amartya Sen · 2019 Economics: Abhijit Banerjee.',
    ],
    examples: [
      { title: 'Literature (1913)', detail: 'Rabindranath Tagore', visualEmoji: '📚' },
      { title: 'Physics (1930)', detail: 'C V Raman', visualEmoji: '💡' },
      { title: 'Peace (1979 & 2014)', detail: 'Mother Teresa & Kailash Satyarthi', visualEmoji: '🕊️' },
      { title: 'Economics (1998 & 2019)', detail: 'Amartya Sen & Abhijit Banerjee', visualEmoji: '📈' },
    ],
    funFact: 'Rabindranath Tagore was the first Asian ever to win a Nobel Prize (Literature, 1913)!',
  },
  {
    id: 'gk-c4-ch12-business-magnates',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 12,
    kind: 'chapter',
    title: 'Indian Business Magnates',
    subtitle: 'Industry Leaders · Founders & chairpersons of major companies',
    durationMin: 7,
    xpReward: 40,
    illustrationEmoji: '🏢',
    storyIntro:
      'Since ancient times, India had trade links with many countries. In those times Indians traded in spices and cotton. Since then Indian business has come a long way.',
    narrationText:
      'Chapter 12: Indian Business Magnates. Mukesh Ambani is Chairman of Reliance Industries. Kiran Mazumdar Shaw is Chairperson of Biocon Limited. Kumar Mangalam Birla chairs the Aditya Birla Group. Gautam Adani founded the Adani Group. Adi Godrej chairs the Godrej Group. Savitri Jindal is chairperson emeritus of O.P. Jindal Group. Ratan Tata led the Tata Group and Nano car. Lakshmi Mittal directs ArcelorMittal. Infopedia: On 10th February 1929, JRD Tata obtained the first pilot licence issued in India.',
    storyContent: {
      intro:
        'Since ancient times, India had trade links with many countries. In those times Indians traded in spices and cotton. Since then Indian business has come a long way.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch12-ambani.jpg',
          imageAlt: 'Portrait of Mukesh Ambani',
          paragraphs: ['1. Mukesh Ambani — Chairman of the Reliance Industries which is now a company with involvement in diversified business fields.'],
        },
        {
          imageUrl: '/images/gk/gk-ch12-mazumdar.jpg',
          imageAlt: 'Portrait of Kiran Mazumdar Shaw',
          paragraphs: ['2. Kiran Mazumdar Shaw — She is the chairperson of Biocon Limited. She has earned the Padma Shri and the Padma Vibhushan Awards.'],
        },
        {
          imageUrl: '/images/gk/gk-ch12-birla.jpg',
          imageAlt: 'Portrait of Kumar Mangalam Birla',
          paragraphs: ['3. Kumar Mangalam Birla — Currently the chairman of Aditya Birla Group which has its presence in more than 30 countries.'],
        },
        {
          imageUrl: '/images/gk/gk-ch12-adani.jpg',
          imageAlt: 'Portrait of Gautam Adani',
          paragraphs: ['4. Gautam Adani — He is the chairman and the founder of the Adani Group. He is an Ahmedabad-based multinational conglomerate involved in port development.'],
        },
        {
          imageUrl: '/images/gk/gk-ch12-godrej.jpg',
          imageAlt: 'Portrait of Adi Godrej',
          paragraphs: ['5. Adi Godrej — Chairman of the Godrej Group and the fourth richest Parsi in the world.'],
        },
        {
          imageUrl: '/images/gk/gk-ch12-jindal.jpg',
          imageAlt: 'Portrait of Savitri Jindal',
          paragraphs: ['6. Savitri Jindal — The wealthiest woman of India. She was the chairperson emeritus of O.P. Jindal Group.'],
        },
        {
          imageUrl: '/images/gk/gk-ch12-ratan-tata.jpg',
          imageAlt: 'Portrait of Ratan Tata',
          paragraphs: ['7. Ratan Tata — He was the Chairman of the Tata Group. He was the person behind the cheapest car ‘Nano’ and is the richest Parsi in the world.'],
        },
        {
          imageUrl: '/images/gk/gk-ch12-mittal.jpg',
          imageAlt: 'Portrait of Lakshmi Mittal',
          paragraphs: ['8. Lakshmi Mittal — Director of the world’s largest steel making company called ArcelorMittal.'],
        },
      ],
    },
    wordMeanings: [
      { term: 'Magnate', meaning: 'A very successful and influential business leader' },
      { term: 'Diversified', meaning: 'Working across many different kinds of businesses' },
      { term: 'Conglomerate', meaning: 'A large company combining several different businesses' },
    ],
    keyPoints: [
      'Mukesh Ambani (Reliance) · Kiran Mazumdar Shaw (Biocon).',
      'Kumar Mangalam Birla (Aditya Birla Group) · Gautam Adani (Adani Group).',
      'Adi Godrej (Godrej Group) · Savitri Jindal (O.P. Jindal Group).',
      'Ratan Tata (Tata Group, Nano) · Lakshmi Mittal (ArcelorMittal).',
      'Infopedia: On 10th February, 1929, JRD Tata obtained the first pilot licence issued in India.',
    ],
    examples: [
      { title: 'Reliance Industries', detail: 'Mukesh Ambani', visualEmoji: '🏭' },
      { title: 'Biocon Limited', detail: 'Kiran Mazumdar Shaw', visualEmoji: '🧬' },
      { title: 'Tata Group (Nano)', detail: 'Ratan Tata', visualEmoji: '🚗' },
      { title: 'ArcelorMittal', detail: 'Lakshmi Mittal', visualEmoji: '🏗️' },
    ],
    funFact: 'On 10th February, 1929, JRD Tata obtained the first pilot licence issued in India!',
  },
  {
    id: 'gk-c4-ch13-indias-extremes',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 13,
    kind: 'chapter',
    title: 'India’s Extremes',
    subtitle: 'Superlatives of India · 10 tallest, longest, largest & smallest records',
    durationMin: 8,
    xpReward: 45,
    illustrationEmoji: '🗺️',
    storyIntro:
      'From the Himalayan peaks to the coasts of the Indian Ocean, India is a very vast country. It is the seventh largest country in the world by area.',
    narrationText:
      'Chapter 13: India’s Extremes. Qutub Minar is the Highest Minar. Gol Gumbaz is the Largest Dome. Bhupen Hazarika Setu (Dhola-Sadiya Bridge) is the Longest Bridge. Indian Museum is the Largest Museum. Akshardham is the Largest Hindu Temple Complex. Kangchenjunga is the Highest Peak. Statue of Unity is the Highest Statue. Tehri Dam is the Highest Dam. Lakshadweep is the Smallest Union Territory. Ganga is the Longest River.',
    storyContent: {
      intro:
        'From the Himalayan peaks to the coasts of the Indian Ocean, India is a very vast country. It is the seventh largest country in the world by area.',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch13-qutub-minar.jpg',
          imageAlt: 'Qutub Minar tower',
          paragraphs: ['1. The Highest Minar — Qutub Minar.'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-gol-gumbaz.jpg',
          imageAlt: 'Gol Gumbaz monument',
          paragraphs: ['2. The Largest Dome — Gol Gumbaz.'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-bhupen-setu.jpg',
          imageAlt: 'Bhupen Hazarika Setu long bridge across river',
          paragraphs: ['3. The Longest Bridge — Bhupen Hazarika Setu (Dhola - Sadiya Bridge).'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-indian-museum.jpg',
          imageAlt: 'Courtyard of the Indian Museum',
          paragraphs: ['4. The Largest Museum — Indian Museum.'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-akshardham.jpg',
          imageAlt: 'Akshardham Temple Complex',
          paragraphs: ['5. The Largest Hindu Temple Complex — Akshardham.'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-kangchenjunga.jpg',
          imageAlt: 'Snow-covered peak of Kangchenjunga',
          paragraphs: ['6. The Highest Peak — Kangchenjunga.'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-statue-unity.jpg',
          imageAlt: 'Statue of Unity',
          paragraphs: ['7. The Highest Statue — Statue of Unity.'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-tehri-dam.jpg',
          imageAlt: 'Tehri Dam',
          paragraphs: ['8. The Highest Dam — Tehri Dam.'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-lakshadweep.jpg',
          imageAlt: 'Aerial island view of Lakshadweep',
          paragraphs: ['9. The Smallest Union Territory — Lakshadweep.'],
        },
        {
          imageUrl: '/images/gk/gk-ch13-ganga.jpg',
          imageAlt: 'Wide view of River Ganga along ghats',
          paragraphs: ['10. The Longest River — Ganga.'],
        },
      ],
    },
    wordMeanings: [
      { term: 'Superlative', meaning: 'The highest, largest, longest or smallest of its kind' },
      { term: 'Union Territory', meaning: 'A region of India governed directly by the central government' },
    ],
    keyPoints: [
      'India is the seventh largest country in the world by area.',
      'Highest Minar: Qutub Minar · Largest Dome: Gol Gumbaz · Largest Museum: Indian Museum.',
      'Longest Bridge: Bhupen Hazarika Setu (Dhola - Sadiya Bridge) · Longest River: Ganga.',
      'Largest Hindu Temple Complex: Akshardham · Highest Peak: Kangchenjunga.',
      'Highest Statue: Statue of Unity · Highest Dam: Tehri Dam · Smallest UT: Lakshadweep.',
    ],
    examples: [
      { title: 'Highest Peak', detail: 'Kangchenjunga', visualEmoji: '🏔️' },
      { title: 'Highest Statue', detail: 'Statue of Unity', visualEmoji: '🗿' },
      { title: 'Longest River', detail: 'Ganga', visualEmoji: '🌊' },
      { title: 'Smallest UT', detail: 'Lakshadweep', visualEmoji: '🏝️' },
    ],
    funFact: 'India is the seventh largest country in the world by area!',
  },
  {
    id: 'gk-c4-ch14-quiz-india',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 14,
    kind: 'chapter',
    title: 'Quiz India',
    subtitle: 'Know Your Country · 14 essential facts about India',
    durationMin: 7,
    xpReward: 45,
    illustrationEmoji: '🇮🇳',
    storyIntro: 'Check how much you know about your country, India!',
    narrationText:
      'Chapter 14: Quiz India. India has 28 States and 8 Union Territories. Chandigarh is the only planned city of India. Sachin Tendulkar was the first Indian sports person to receive the Bharat Ratna. The Indian Ocean is named after India. JRD Tata was the first licenced pilot of India. The first struggle of India’s independence started in 1857. Savitri Bai Phule was the first woman teacher of India. India has the largest population in the world. Mother Teresa was the first Indian woman to receive the Nobel Prize. Acharya Vinoba Bhave was the first Indian to receive the Ramon Magsaysay Award. Ganga is the longest river of India. Jana Gana Mana is the National Anthem of India. Lakshadweep is the smallest Union Territory of India. Durba Banerjee was the first woman air pilot of India. Infopedia: India is the world’s largest democracy with respect for basic human rights.',
    storyContent: {
      intro: 'Learn these 14 important facts about India:',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch14-india-map.jpg',
          imageAlt: 'Map of India in tricolour',
          paragraphs: [
            '1. India has 28 States and 8 Union Territories.',
            '2. Chandigarh is the only planned city of India.',
            '3. Sachin Tendulkar was the first Indian sports person to receive the Bharat Ratna.',
            '4. The Indian Ocean is named after India.',
            '5. The first licenced pilot of India was JRD Tata.',
            '6. The first struggle of India’s independence started in 1857.',
            '7. The first woman teacher of India was Savitri Bai Phule.',
            '8. India has the largest population in the world.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch14-vinoba-bhave.jpg',
          imageAlt: 'Portrait of Acharya Vinoba Bhave',
          paragraphs: [
            '10. The first Indian to receive the Ramon Magsaysay Award was Acharya Vinoba Bhave.',
            '11. Ganga is the longest river of India.',
            '12. Jana Gana Mana is the National Anthem of India.',
            '13. Lakshadweep is the smallest Union Territory of India.',
            '14. The first woman air pilot of India was Durba Banerjee.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch14-mother-teresa.jpg',
          imageAlt: 'Portrait of Mother Teresa',
          paragraphs: [
            '9. The first Indian woman to receive the Nobel Prize was Mother Teresa.',
            'Infopedia: India is the world’s largest democracy with respect for basic human rights.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Planned city', meaning: 'A city carefully designed and laid out before being built' },
      { term: 'Democracy', meaning: 'A system where citizens choose their leaders by voting' },
    ],
    keyPoints: [
      '28 States & 8 Union Territories · Only planned city: Chandigarh.',
      'First Bharat Ratna sportsperson: Sachin Tendulkar · Ocean named after India: Indian Ocean.',
      'First licenced pilot: JRD Tata · First woman air pilot: Durba Banerjee.',
      '1857: First struggle of independence · First woman teacher: Savitri Bai Phule.',
      'First Indian woman Nobel Prize winner: Mother Teresa · Ramon Magsaysay Award: Acharya Vinoba Bhave.',
      'Longest river: Ganga · National Anthem: Jana Gana Mana · Smallest UT: Lakshadweep.',
      'Infopedia: India is the world’s largest democracy with respect for basic human rights.',
    ],
    examples: [
      { title: 'States & UTs', detail: '28 States & 8 Union Territories', visualEmoji: '🗺️' },
      { title: 'First Pilots', detail: 'JRD Tata & Durba Banerjee', visualEmoji: '✈️' },
      { title: 'National Anthem', detail: 'Jana Gana Mana', visualEmoji: '🎶' },
    ],
    funFact: 'India is the world’s largest democracy with respect for basic human rights!',
  },
  {
    id: 'gk-c4-ch15-famous-cartoons',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 15,
    kind: 'chapter',
    title: 'Famous Cartoons',
    subtitle: 'Art and Literature · Beloved cartoon characters & their creators',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🐭',
    storyIntro:
      'Everyone loves to watch cartoons. Some characters are as endearing to adults as to children. People love these characters and adore them.',
    narrationText:
      'Chapter 15: Famous Cartoons. Alice was created by Lewis Carroll. Bagheera by Rudyard Kipling. Chacha Chaudhary by Pran Kumar Sharma. Goofy by Art Babbitt. Betty Boop by Max Fleischer. Mickey Mouse by Walt Disney. Shin-chan by Yoshito Usui. Spiderman by Stan Lee and Steve Ditko. Infopedia: Winnie-the-Pooh was created by an English author, A.A. Milne.',
    storyContent: {
      intro:
        'Everyone loves to watch cartoons. Some characters are as endearing to adults as to children. People love these characters and adore them.',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch15-alice.jpg', imageAlt: 'Alice cartoon character', paragraphs: ['1. Alice — Created by Lewis Carroll.'] },
        { imageUrl: '/images/gk/gk-ch15-bagheera.jpg', imageAlt: 'Bagheera the black panther', paragraphs: ['2. Bagheera — Created by Rudyard Kipling.'] },
        { imageUrl: '/images/gk/gk-ch15-chacha.jpg', imageAlt: 'Chacha Chaudhary and dog', paragraphs: ['3. Chacha Chaudhary — Created by Pran Kumar Sharma.'] },
        { imageUrl: '/images/gk/gk-ch15-goofy.jpg', imageAlt: 'Goofy cartoon character', paragraphs: ['4. Goofy — Created by Art Babbitt.'] },
        { imageUrl: '/images/gk/gk-ch15-betty-boop.jpg', imageAlt: 'Betty Boop cartoon character', paragraphs: ['5. Betty Boop — Created by Max Fleischer.'] },
        { imageUrl: '/images/gk/gk-ch15-mickey.jpg', imageAlt: 'Mickey Mouse cartoon character', paragraphs: ['6. Mickey Mouse — Created by Walt Disney.'] },
        { imageUrl: '/images/gk/gk-ch15-shinchan.jpg', imageAlt: 'Shin-chan cartoon character', paragraphs: ['7. Shin-chan — Created by Yoshito Usui.'] },
        {
          imageUrl: '/images/gk/gk-ch15-spiderman.jpg',
          imageAlt: 'Spiderman superhero',
          paragraphs: [
            '8. Spiderman — Created by Stan Lee & Steve Ditko.',
            'Infopedia: Winnie-the-Pooh was created by an English author, A.A. Milne.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Endearing', meaning: 'Easy to love and very charming' },
      { term: 'Creator', meaning: 'The person who invented, drew or wrote a character' },
    ],
    keyPoints: [
      'Alice: Lewis Carroll · Bagheera: Rudyard Kipling · Chacha Chaudhary: Pran Kumar Sharma.',
      'Goofy: Art Babbitt · Betty Boop: Max Fleischer · Mickey Mouse: Walt Disney.',
      'Shin-chan: Yoshito Usui · Spiderman: Stan Lee & Steve Ditko.',
      'Infopedia: Winnie-the-Pooh was created by A.A. Milne.',
    ],
    examples: [
      { title: 'Mickey Mouse', detail: 'Walt Disney', visualEmoji: '🐭' },
      { title: 'Chacha Chaudhary', detail: 'Pran Kumar Sharma', visualEmoji: '👴' },
      { title: 'Spiderman', detail: 'Stan Lee & Steve Ditko', visualEmoji: '🕷️' },
    ],
    funFact: 'Winnie-the-Pooh was created by an English author, A.A. Milne!',
  },
  {
    id: 'gk-c4-ch16-story-land',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 16,
    kind: 'chapter',
    title: 'Story Land',
    subtitle: 'Popular Storybooks · 12 classic fairy tales & fables',
    durationMin: 8,
    xpReward: 45,
    illustrationEmoji: '🧚',
    storyIntro: 'We all love to read storybooks. They give us knowledge and pleasure.',
    narrationText:
      'Chapter 16: Story Land. Explore 12 famous storybook facts from Jack and the Beanstalk, The Little Mermaid, The Lion and the Mouse, Monkey and Crocodile, Popeye, The Three Little Pigs, Hansel and Gretel, Pinocchio, Goldilocks, The Wizard of Oz, The Ant and the Dove, and Cinderella.',
    storyContent: {
      intro: 'We all love to read storybooks. They give us knowledge and pleasure.',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch16-jack.jpg', imageAlt: 'Jack climbing the beanstalk', paragraphs: ['1. Jack and the Beanstalk — Jack sells his cow.'] },
        { imageUrl: '/images/gk/gk-ch16-mermaid.jpg', imageAlt: 'The Little Mermaid', paragraphs: ['2. The Little Mermaid — She was 15 years old when she swam upto the surface of the sea.'] },
        { imageUrl: '/images/gk/gk-ch16-lion-mouse.jpg', imageAlt: 'Lion and little mouse', paragraphs: ['3. “Pardon me O King”, cried the little mouse — from The Lion and The Mouse.'] },
        { imageUrl: '/images/gk/gk-ch16-monkey-croc.jpg', imageAlt: 'Monkey and crocodile at river', paragraphs: ['4. “I am going to drown you and take your heart back to my wife” — The crocodile wants the monkey’s heart.'] },
        { imageUrl: '/images/gk/gk-ch16-popeye.jpg', imageAlt: 'Popeye eating spinach', paragraphs: ['5. Popeye has a statue created in his honour in Crystal City, Texas.'] },
        { imageUrl: '/images/gk/gk-ch16-three-pigs.jpg', imageAlt: 'The Three Little Pigs', paragraphs: ['6. The Three Little Pigs — The Wicked Wolf huffed and puffed and blew down the houses of two pigs.'] },
        { imageUrl: '/images/gk/gk-ch16-hansel.jpg', imageAlt: 'Hansel and Gretel at candy house', paragraphs: ['7. Hansel and Gretel — Gretel pushed the wicked witch into the oven.'] },
        { imageUrl: '/images/gk/gk-ch16-pinocchio.jpg', imageAlt: 'Geppetto making Pinocchio', paragraphs: ['8. Pinocchio — The wooden puppet made by Geppetto.'] },
        { imageUrl: '/images/gk/gk-ch16-goldilocks.jpg', imageAlt: 'Goldilocks approaching cottage', paragraphs: ['9. Goldilocks — The girl who had long golden hair.'] },
        { imageUrl: '/images/gk/gk-ch16-oz.jpg', imageAlt: 'Characters from Wizard of Oz', paragraphs: ['10. The Wizard of Oz — Lived in the Emerald City.'] },
        { imageUrl: '/images/gk/gk-ch16-ant-dove.jpg', imageAlt: 'Ant and dove by river', paragraphs: ['11. The Ant and the Dove — The ant saved The Dove from the hunter by biting his bare ankle.'] },
        { imageUrl: '/images/gk/gk-ch16-cinderella.jpg', imageAlt: 'Cinderella in blue gown', paragraphs: ['12. Cinderella — The Fairy Godmother used a pumpkin to make her coach.'] },
      ],
    },
    wordMeanings: [
      { term: 'Fable', meaning: 'A short story, often with animals, that teaches a moral' },
      { term: 'Coach', meaning: 'A large horse-drawn carriage' },
    ],
    keyPoints: [
      'Jack sold his cow · Little Mermaid was 15 years old · Popeye has a statue in Crystal City, Texas.',
      'Gretel pushed the witch · Geppetto made Pinocchio · Wizard of Oz lived in Emerald City.',
      'Ant saved The Dove · Cinderella’s coach was made from a pumpkin.',
    ],
    examples: [
      { title: 'Crystal City, Texas', detail: 'Statue of Popeye', visualEmoji: '💪' },
      { title: 'Wizard of Oz', detail: 'Emerald City', visualEmoji: '💚' },
      { title: 'Cinderella', detail: 'Coach made from a pumpkin', visualEmoji: '🎃' },
    ],
    funFact: 'Popeye has a real statue created in his honour in Crystal City, Texas!',
  },
  {
    id: 'gk-c4-ch17-proverbs',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 17,
    kind: 'chapter',
    title: 'Wise Sayings (Proverbs)',
    subtitle: 'Statements of Wisdom · 10 classic proverbs & their meanings',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '💡',
    storyIntro: 'Proverbs are very short statements of wisdom.',
    narrationText:
      'Chapter 17: Wise Sayings, Proverbs. Learn 10 famous proverbs and what they teach us about patience, hard work, friendship, and honesty.',
    storyContent: {
      intro: 'Proverbs are very short statements of wisdom. Read each proverb and what it means:',
      paragraphs: [
        '1. All good things come to those who wait. — Patience brings rewards.',
        '2. An idle brain is the devil’s workshop. — When you work, you avoid temptation.',
        '3. All good things must come to an end. — Nothing lasts forever.',
        '4. Any time means no time. — If the date of event remains vague, it will never happen.',
        '5. Actions speak louder than words. — What a person actually does is more important than what he says he will do.',
        '6. A flower blooms more than once. — If you miss an occasion, you can avail it another time.',
        '7. All’s well that ends well. — If the outcome of a situation is happy, this compensates for any previous difficulties.',
        '8. Advisers run no risks. — It’s easier to give advice than to act.',
        '9. All that glitters is not gold. — Appearances can be deceptive.',
        '10. A friend in need is a friend indeed. — Someone who helps you when you are in trouble is a real friend.',
      ],
    },
    wordMeanings: [
      { term: 'Proverb', meaning: 'A short traditional saying expressing wise advice' },
      { term: 'Deceptive', meaning: 'Looking different from what something really is' },
      { term: 'Vague', meaning: 'Not clearly decided or stated' },
    ],
    keyPoints: [
      'Patience brings rewards: All good things come to those who wait.',
      'Actions matter more than promises: Actions speak louder than words.',
      'Appearances can fool us: All that glitters is not gold.',
      'True friendship: A friend in need is a friend indeed.',
    ],
    examples: [
      { title: 'Patience', detail: 'All good things come to those who wait.', visualEmoji: '⏳' },
      { title: 'Real Friend', detail: 'A friend in need is a friend indeed.', visualEmoji: '🤝' },
      { title: 'Appearances', detail: 'All that glitters is not gold.', visualEmoji: '✨' },
    ],
    funFact: 'Every proverb in this chapter begins with the letter A!',
  },
  {
    id: 'gk-c4-ch18-books-authors',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 18,
    kind: 'chapter',
    title: 'Books and Authors',
    subtitle: 'Famous Classics · 14 beloved books and who wrote them',
    durationMin: 7,
    xpReward: 40,
    illustrationEmoji: '📚',
    storyIntro:
      'Many famous authors have written valuable books for us which are read by us even today with great pleasure.',
    narrationText:
      'Chapter 18: Books and Authors. Learn 14 classic books paired with their famous authors.',
    storyContent: {
      intro: 'Many famous authors have written valuable books for us which are read by us even today with great pleasure.',
      paragraphs: [
        '1. Gitanjali — Rabindranath Tagore',
        '2. Midnight’s Children — Salman Rushdie',
        '3. Jungle Book — Rudyard Kipling',
        '4. Pride and Prejudice — Jane Austen',
        '5. Gulliver’s Travels — Jonathan Swift',
        '6. Oliver Twist — Charles Dickens',
        '7. Othello — William Shakespeare',
        '8. War and Peace — Leo Tolstoy',
        '9. Coolie — Mulk Raj Anand',
        '10. The Apple Cart — George Bernard Shaw',
        '11. Wake Up, India — Annie Besant',
        '12. The Adventures of Sherlock Holmes — Arthur Conan Doyle',
        '13. Alice In Wonderland — Lewis Carroll',
        '14. Adventures of Tom Sawyer — Mark Twain',
      ],
    },
    wordMeanings: [
      { term: 'Author', meaning: 'The writer of a book, story or poem' },
      { term: 'Classic', meaning: 'A famous book admired across many generations' },
    ],
    keyPoints: [
      'Gitanjali (Rabindranath Tagore) · Midnight’s Children (Salman Rushdie) · Coolie (Mulk Raj Anand).',
      'Jungle Book (Rudyard Kipling) · Alice In Wonderland (Lewis Carroll) · Tom Sawyer (Mark Twain).',
      'Oliver Twist (Charles Dickens) · Pride and Prejudice (Jane Austen) · Othello (William Shakespeare).',
      'War and Peace (Leo Tolstoy) · Sherlock Holmes (Arthur Conan Doyle) · Wake Up, India (Annie Besant).',
    ],
    examples: [
      { title: 'Gitanjali', detail: 'Rabindranath Tagore', visualEmoji: '📖' },
      { title: 'Jungle Book', detail: 'Rudyard Kipling', visualEmoji: '🐺' },
      { title: 'Sherlock Holmes', detail: 'Arthur Conan Doyle', visualEmoji: '🔍' },
    ],
    funFact: 'Rabindranath Tagore, who wrote Gitanjali, was the first Asian to win a Nobel Prize!',
  },
  {
    id: 'gk-c4-ch19-worlds-firsts',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 19,
    kind: 'chapter',
    title: 'World’s Firsts',
    subtitle: 'World at a Glance · 7 legendary pioneers & explorers',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🚀',
    storyIntro:
      'Many people in the world are pioneers in their fields of operation. They have the distinction of being the first person to have done something.',
    narrationText:
      'Chapter 19: World’s Firsts. Yuri Gagarin was the first person to go to space. Reinhold Messner climbed Mount Everest without supplemental oxygen. George Washington was the first President of the United States. Roald Amundsen reached the South Pole first. Neil Armstrong stepped on the moon first. Fa-Hien was the first Chinese traveller to India. Robert Peary reached the North Pole first.',
    storyContent: {
      intro:
        'Many people in the world are pioneers in their fields of operation. They have the distinction of being the first person to have done something.',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch19-yuri-gagarin.jpg', imageAlt: 'Portrait of Yuri Gagarin', paragraphs: ['1. Yuri Gagarin — First person to go to space.'] },
        { imageUrl: '/images/gk/gk-ch19-messner.jpg', imageAlt: 'Portrait of Reinhold Messner', paragraphs: ['2. Reinhold Messner — First person to climb Mount Everest without supplemental oxygen.'] },
        { imageUrl: '/images/gk/gk-ch19-washington.jpg', imageAlt: 'Portrait of George Washington', paragraphs: ['3. George Washington — First President of the United States.'] },
        { imageUrl: '/images/gk/gk-ch19-amundsen.jpg', imageAlt: 'Portrait of Roald Amundsen', paragraphs: ['4. Roald Amundsen — First person to reach the South Pole.'] },
        { imageUrl: '/images/gk/gk-ch19-armstrong.jpg', imageAlt: 'Portrait of Neil Armstrong', paragraphs: ['5. Neil Armstrong — First person to step on the moon.'] },
        { imageUrl: '/images/gk/gk-ch19-fahien.jpg', imageAlt: 'Illustration of Fa-Hien travelling', paragraphs: ['6. Fa-Hien — First Chinese traveller to India.'] },
        { imageUrl: '/images/gk/gk-ch19-peary.jpg', imageAlt: 'Portrait of Robert Peary', paragraphs: ['7. Robert Peary — First person to reach the North Pole.'] },
      ],
    },
    wordMeanings: [
      { term: 'Pioneer', meaning: 'The very first person to explore or achieve something new' },
      { term: 'Supplemental', meaning: 'Extra supply added to what is already there' },
    ],
    keyPoints: [
      'Space: Yuri Gagarin · Moon: Neil Armstrong.',
      'South Pole: Roald Amundsen · North Pole: Robert Peary.',
      'Everest (no extra oxygen): Reinhold Messner · US President: George Washington.',
      'Chinese traveller to India: Fa-Hien.',
    ],
    examples: [
      { title: 'First in Space', detail: 'Yuri Gagarin', visualEmoji: '🚀' },
      { title: 'First on Moon', detail: 'Neil Armstrong', visualEmoji: '🌙' },
      { title: 'South & North Poles', detail: 'Roald Amundsen & Robert Peary', visualEmoji: '🧭' },
    ],
    funFact: 'Reinhold Messner was the first person to climb Mount Everest without supplemental oxygen!',
  },
  {
    id: 'gk-c4-ch20-nicknames',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 20,
    kind: 'chapter',
    title: 'Nicknames',
    subtitle: 'Famous Titles · 11 iconic nicknames & original names',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🏷️',
    storyIntro: 'Many famous people in history are lovingly or famously known by special nicknames.',
    narrationText:
      'Chapter 20: Nicknames. Nightingale of India is Sarojini Naidu. Saint of the Gutters is Mother Teresa. Punjab Kesari is Lala Lajpat Rai. Bard of Avon is William Shakespeare. Iron Duke is Arthur Wellesley. Fuhrer is Adolf Hitler. Maid of Orleans is Joan of Arc. Man of Destiny is Napoleon Bonaparte. The Enlightened One is Gautam Buddha. Il Duce is Benito Mussolini. Lady with the Lamp is Florence Nightingale. Infopedia: Milkha Singh is The Flying Sikh and Sachin Tendulkar is The Master Blaster.',
    storyContent: {
      intro: 'Learn the original names behind these 11 famous nicknames:',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch20-napoleon.jpg',
          imageAlt: 'Portrait of Napoleon Bonaparte',
          paragraphs: [
            '1. Nightingale of India — Sarojini Naidu',
            '2. Saint of the Gutters — Mother Teresa',
            '3. Punjab Kesari — Lala Lajpat Rai',
            '4. Bard of Avon — William Shakespeare',
            '5. Iron Duke — Arthur Wellesley, 1st duke of Wellington',
            '6. Fuhrer — Adolf Hitler',
            '7. Maid of Orleans — Joan of Arc',
            '8. Man of Destiny — Napoleon Bonaparte',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch20-buddha.jpg',
          imageAlt: 'Illustration of Gautam Buddha',
          paragraphs: [
            '9. The Enlightened One — Gautam Buddha',
            '10. Il Duce — Benito Mussolini',
            '11. Lady with the Lamp — Florence Nightingale',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch20-teresa.jpg',
          imageAlt: 'Portrait of Mother Teresa',
          paragraphs: [
            'Infopedia: The nickname of Milkha Singh is The Flying Sikh.',
            'Infopedia: The nickname of Sachin Tendulkar is The Master Blaster.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Nickname', meaning: 'A special familiar or honorary name given to someone' },
    ],
    keyPoints: [
      'Nightingale of India: Sarojini Naidu · Saint of the Gutters: Mother Teresa.',
      'Punjab Kesari: Lala Lajpat Rai · Bard of Avon: William Shakespeare.',
      'Man of Destiny: Napoleon Bonaparte · The Enlightened One: Gautam Buddha.',
      'Lady with the Lamp: Florence Nightingale · Maid of Orleans: Joan of Arc.',
      'Infopedia: Milkha Singh = The Flying Sikh · Sachin Tendulkar = The Master Blaster.',
    ],
    examples: [
      { title: 'The Flying Sikh', detail: 'Milkha Singh', visualEmoji: '🏃' },
      { title: 'The Master Blaster', detail: 'Sachin Tendulkar', visualEmoji: '🏏' },
      { title: 'The Enlightened One', detail: 'Gautam Buddha', visualEmoji: '🪷' },
    ],
    funFact: 'Milkha Singh is nicknamed The Flying Sikh and Sachin Tendulkar is The Master Blaster!',
  },
  {
    id: 'gk-c4-ch21-social-reformers',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 21,
    kind: 'chapter',
    title: 'Social Reformers',
    subtitle: 'Changing the World · 8 reformers who built modern society',
    durationMin: 7,
    xpReward: 40,
    illustrationEmoji: '🤝',
    storyIntro:
      'Our modern society is a result of the foresight and hard work of some people. They are called Social Reformers.',
    narrationText:
      'Chapter 21: Social Reformers. Henry Dunant founded the Red Cross. Louis Braille developed Braille. William Wilberforce abolished slavery. Nelson Mandela abolished apartheid. Emmeline Pankhurst worked for women’s voting rights. Raja Ram Mohan Roy abolished Sati Pratha. Florence Nightingale developed the art of nursing. Maria Montessori developed the nursery system. Infopedia: Braille is the script for the blind written in raised dots.',
    storyContent: {
      intro:
        'Our modern society is a result of the foresight and hard work of some people. They are called Social Reformers.',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch21-dunant.jpg', imageAlt: 'Portrait of Henry Dunant', paragraphs: ['1. Henry Dunant — Founder of Red Cross.'] },
        { imageUrl: '/images/gk/gk-ch21-braille.jpg', imageAlt: 'Portrait of Louis Braille', paragraphs: ['2. Louis Braille — Developed Braille.'] },
        { imageUrl: '/images/gk/gk-ch21-wilberforce.jpg', imageAlt: 'Portrait of William Wilberforce', paragraphs: ['3. William Wilberforce — Abolished Slavery.'] },
        { imageUrl: '/images/gk/gk-ch21-mandela.jpg', imageAlt: 'Portrait of Nelson Mandela', paragraphs: ['4. Nelson Mandela — Abolished Apartheid.'] },
        { imageUrl: '/images/gk/gk-ch21-pankhurst.jpg', imageAlt: 'Portrait of Emmeline Pankhurst', paragraphs: ['5. Emmeline Pankhurst — Women’s Voting Rights.'] },
        { imageUrl: '/images/gk/gk-ch21-raja-ram.jpg', imageAlt: 'Portrait of Raja Ram Mohan Roy', paragraphs: ['6. Raja Ram Mohan Roy — Abolished Sati Pratha.'] },
        { imageUrl: '/images/gk/gk-ch21-nightingale.jpg', imageAlt: 'Portrait of Florence Nightingale', paragraphs: ['7. Florence Nightingale — Developed Art of Nursing.'] },
        {
          imageUrl: '/images/gk/gk-ch21-montessori.jpg',
          imageAlt: 'Portrait of Maria Montessori',
          paragraphs: [
            '8. Maria Montessori — Developed Nursery System.',
            'Infopedia: Braille is the script for the blind. It is an alphabet written in raised dots. The blind people can feel these dots with their hands and read.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Reformer', meaning: 'Someone who works to improve unfair laws or customs' },
      { term: 'Abolished', meaning: 'Officially put an end to a practice' },
      { term: 'Braille', meaning: 'An alphabet of raised dots that blind people read with their fingers' },
    ],
    keyPoints: [
      'Henry Dunant: Red Cross · Louis Braille: Braille script · William Wilberforce: Abolished slavery.',
      'Nelson Mandela: Abolished apartheid · Emmeline Pankhurst: Women’s voting rights.',
      'Raja Ram Mohan Roy: Abolished Sati Pratha · Florence Nightingale: Art of Nursing.',
      'Maria Montessori: Nursery System.',
    ],
    examples: [
      { title: 'Red Cross', detail: 'Henry Dunant', visualEmoji: '➕' },
      { title: 'Braille Script', detail: 'Louis Braille (raised dots)', visualEmoji: '⠿' },
      { title: 'Nursery System', detail: 'Maria Montessori', visualEmoji: '🏫' },
    ],
    funFact: 'Braille is an alphabet written in raised dots so blind people can feel them with their hands and read!',
  },
  {
    id: 'gk-c4-ch22-worlds-delicacies',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 22,
    kind: 'chapter',
    title: 'World’s Delicacies',
    subtitle: 'Food Around the World · 9 famous dishes & their origin countries',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🍕',
    storyIntro: 'Do you know from where the different food items you eat originated?',
    narrationText:
      'Chapter 22: World’s Delicacies. Chole Bhature originated in India. Chow Mein in China. Sushi in Japan. Hamburger in Germany. Pizza in Italy. French Fries in Belgium. Ice Cream in China. Chocolate in Central America. Kebab in Afghanistan.',
    storyContent: {
      intro: 'Discover the famous dishes and the countries where they originated:',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch22-chole-bhature.jpg', imageAlt: 'Plate of Chole Bhature', paragraphs: ['1. Chole Bhature — Country of origin: India.'] },
        { imageUrl: '/images/gk/gk-ch22-chow-mein.jpg', imageAlt: 'Plate of Chow Mein noodles', paragraphs: ['2. Chow Mein — Country of origin: China.'] },
        { imageUrl: '/images/gk/gk-ch22-sushi.jpg', imageAlt: 'Platter of Sushi', paragraphs: ['3. Sushi — Country of origin: Japan.'] },
        { imageUrl: '/images/gk/gk-ch22-hamburger.jpg', imageAlt: 'Hamburger', paragraphs: ['4. Hamburger — Country of origin: Germany.'] },
        { imageUrl: '/images/gk/gk-ch22-pizza.jpg', imageAlt: 'Pizza', paragraphs: ['5. Pizza — Country of origin: Italy.'] },
        { imageUrl: '/images/gk/gk-ch22-french-fries.jpg', imageAlt: 'Plate of French Fries', paragraphs: ['6. French Fries — Country of origin: Belgium.'] },
        { imageUrl: '/images/gk/gk-ch22-ice-cream.jpg', imageAlt: 'Bowl of Ice Cream', paragraphs: ['7. Ice Cream — Country of origin: China.'] },
        { imageUrl: '/images/gk/gk-ch22-chocolate.jpg', imageAlt: 'Pieces of dark Chocolate', paragraphs: ['8. Chocolate — Region of origin: Central America.'] },
        { imageUrl: '/images/gk/gk-ch22-kebab.jpg', imageAlt: 'Plate of grilled Kebabs', paragraphs: ['9. Kebab — Country of origin: Afghanistan.'] },
      ],
    },
    wordMeanings: [
      { term: 'Delicacy', meaning: 'A special, delicious or popular food item' },
      { term: 'Originated', meaning: 'First began or was invented in a particular place' },
    ],
    keyPoints: [
      'India: Chole Bhature · China: Chow Mein & Ice Cream · Japan: Sushi.',
      'Germany: Hamburger · Italy: Pizza · Belgium: French Fries.',
      'Central America: Chocolate · Afghanistan: Kebab.',
    ],
    examples: [
      { title: 'Belgium', detail: 'French Fries', visualEmoji: '🍟' },
      { title: 'Central America', detail: 'Chocolate', visualEmoji: '🍫' },
      { title: 'Japan', detail: 'Sushi', visualEmoji: '🍣' },
    ],
    funFact: 'French Fries actually originated in Belgium — and Ice Cream originated in China!',
  },
  {
    id: 'gk-c4-ch23-worlds-wonders',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 23,
    kind: 'chapter',
    title: 'World’s Wonders',
    subtitle: 'Ancient & Iconic Masterpieces · Top 10 wonders of the world',
    durationMin: 8,
    xpReward: 45,
    illustrationEmoji: '🏛️',
    storyIntro:
      'People in the ancient times had made great masterpieces of skill. They had no machines, yet they created wonders.',
    narrationText:
      'Chapter 23: World’s Wonders. Top 10 wonders: The Great Wall of China, Petra in Jordan, Christ the Redeemer, Taj Mahal built by Shah Jahan for Mumtaz Mahal, Hagia Sophia in Turkey, The Temple of Artemis, The Hanging Gardens of Babylon, Victoria Falls on the Zambezi river, The Lighthouse of Alexandria in Egypt, and The Great Pyramid of Giza.',
    storyContent: {
      intro:
        'Explore the top 10 wonders from pages 30–31 of your GK textbook:',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch23-great-wall.jpg',
          imageAlt: 'The Great Wall of China across misty mountains',
          paragraphs: [
            '1. The Great Wall of China — It was constructed in the 7th century BC to protect the empire of China.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-petra.jpg',
          imageAlt: 'Rock-cut architecture of Petra in Jordan',
          paragraphs: [
            '2. Petra — It is an archaeological city of Jordan which is famous for its rock-cut architecture.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-christ.jpg',
          imageAlt: 'Christ the Redeemer statue',
          paragraphs: [
            '3. Christ the Redeemer — It is the 5th largest statue of Jesus in the world.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-taj-mahal.jpg',
          imageAlt: 'The Taj Mahal in Agra',
          paragraphs: [
            '4. Taj Mahal — It was constructed by the famous Mughal ruler, Shah Jahan in the memory of his beloved wife Mumtaz Mahal.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-hagia-sophia.jpg',
          imageAlt: 'Hagia Sophia in Turkey',
          paragraphs: [
            '5. Hagia Sophia — It was a cathedral which was converted into a famous mosque in Turkey by Mehmat II. It became a museum in 1935 and later, in 2020, it was reclassified as a mosque.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-artemis.jpg',
          imageAlt: 'The Temple of Artemis columns',
          paragraphs: [
            '6. The Temple of Artemis — Situated near the present Turkey, it is also known as ‘Temple of Diana’. It was completely rebuilt three times before its final destruction in 401.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-babylon.jpg',
          imageAlt: 'The Hanging Gardens of Babylon illustration',
          paragraphs: [
            '7. The Hanging Gardens of Babylon — It is one of the wonders that may have been purely legendary.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-victoria-falls.jpg',
          imageAlt: 'Victoria Falls waterfall',
          paragraphs: [
            '8. Victoria Falls — It is a waterfall on Zambezi river between the countries of Zambia and Zimbabwe in Southern Africa.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-lighthouse.jpg',
          imageAlt: 'The Lighthouse of Alexandria',
          paragraphs: [
            '9. The Lighthouse of Alexandria — With an estimated height between 393 and 450 ft., it was a tower built between 280 and 247 BC on the island of Pharaohs at Alexandria, Egypt.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch23-giza.jpg',
          imageAlt: 'The Great Pyramid of Giza in Egypt',
          paragraphs: [
            '10. The Great Pyramid of Giza — The only wonder that still exists, stood as the world’s tallest human made structure for nearly 4000 years.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Archaeological', meaning: 'Relating to ancient buildings and remains studied from the past' },
      { term: 'Legendary', meaning: 'Famous from old stories, though not fully proven to exist' },
    ],
    keyPoints: [
      'Great Wall of China (7th century BC) · Petra (Jordan, rock-cut architecture).',
      'Christ the Redeemer · Taj Mahal (built by Shah Jahan for Mumtaz Mahal).',
      'Hagia Sophia (Turkey) · Temple of Artemis (‘Temple of Diana’).',
      'Hanging Gardens of Babylon (legendary) · Victoria Falls (Zambezi river, Zambia & Zimbabwe).',
      'Lighthouse of Alexandria (Egypt, 393–450 ft.) · Great Pyramid of Giza (tallest for ~4000 years).',
    ],
    examples: [
      { title: 'India', detail: 'Taj Mahal', visualEmoji: '🕌' },
      { title: 'Jordan', detail: 'Petra', visualEmoji: '🏜️' },
      { title: 'Egypt', detail: 'Great Pyramid of Giza', visualEmoji: '🔺' },
    ],
    funFact: 'The Great Pyramid of Giza stood as the world’s tallest human made structure for nearly 4000 years!',
  },
  {
    id: 'gk-c4-ch24-countries-capitals',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 24,
    kind: 'chapter',
    title: 'Countries with their Capitals',
    subtitle: 'World Geography · 16 countries and their capital cities',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🌍',
    storyIntro:
      'Learn the capital cities of 16 countries from around the world (unscrambled from Chapter 24’s jumble puzzle).',
    narrationText:
      'Chapter 24: Countries with their Capitals. Iran: Tehran. Germany: Berlin. Australia: Canberra. Afghanistan: Kabul. Greece: Athens. China: Beijing. France: Paris. Turkey: Ankara. Russia: Moscow. Austria: Vienna. Indonesia: Jakarta. Egypt: Cairo. Ireland: Dublin. Bangladesh: Dhaka. Canada: Ottawa. Japan: Tokyo.',
    storyContent: {
      intro: 'Here are all 16 countries and their unjumbled capitals:',
      paragraphs: [
        '1. Iran — Tehran (from ARHETN)',
        '2. Germany — Berlin (from EBRLIN)',
        '3. Australia — Canberra (from NACBEARR)',
        '4. Afghanistan — Kabul (from AKBUL)',
        '5. Greece — Athens (from EATHNS)',
        '6. China — Beijing (from EIBINGJ)',
        '7. France — Paris (from APRIS)',
        '8. Turkey — Ankara (from RANKAA)',
        '9. Russia — Moscow (from SOMCOW)',
        '10. Austria — Vienna (from EIVNNA)',
        '11. Indonesia — Jakarta (from AKJARTA)',
        '12. Egypt — Cairo (from ARIOC)',
        '13. Ireland — Dublin (from UBLIND)',
        '14. Bangladesh — Dhaka (from HADKA)',
        '15. Canada — Ottawa (from TOTAWA)',
        '16. Japan — Tokyo (from OKTYO)',
      ],
    },
    wordMeanings: [
      { term: 'Capital', meaning: 'The main city where a country’s government is located' },
    ],
    keyPoints: [
      'Asia: Iran (Tehran), Afghanistan (Kabul), China (Beijing), Indonesia (Jakarta), Bangladesh (Dhaka), Japan (Tokyo).',
      'Europe: Germany (Berlin), Greece (Athens), France (Paris), Russia (Moscow), Austria (Vienna), Ireland (Dublin).',
      'Other regions: Australia (Canberra), Turkey (Ankara), Egypt (Cairo), Canada (Ottawa).',
    ],
    examples: [
      { title: 'Australia', detail: 'Canberra', visualEmoji: '🦘' },
      { title: 'Japan', detail: 'Tokyo', visualEmoji: '🗼' },
      { title: 'Canada', detail: 'Ottawa', visualEmoji: '🍁' },
    ],
    funFact: 'Try unjumbling all 16 capitals in Activities and Puzzle games!',
  },
  {
    id: 'gk-c4-ch25-parliaments',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 25,
    kind: 'chapter',
    title: 'Parliaments of the World',
    subtitle: 'Law-Making Bodies · 6 countries + India’s two houses',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '⚖️',
    storyIntro:
      'Parliament is the place where representatives of the people make laws for the country.',
    narrationText:
      'Chapter 25: Parliaments of the World. United States of America: Congress. Norway: Storting. Israel: Knesset. Indonesia: Majlis. Sweden: Riksdag. Japan: National Diet. Infopedia: We have Lok Sabha (Lower House) and Rajya Sabha (Upper House) in our country.',
    storyContent: {
      intro: 'Match each country with the name of its Parliament:',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch25-usa.jpg', imageAlt: 'United States Capitol building', paragraphs: ['1. United States of America — Congress.'] },
        { imageUrl: '/images/gk/gk-ch25-norway.jpg', imageAlt: 'Storting parliament building of Norway', paragraphs: ['2. Norway — Storting.'] },
        { imageUrl: '/images/gk/gk-ch25-israel.jpg', imageAlt: 'Knesset building of Israel', paragraphs: ['3. Israel — Knesset.'] },
        { imageUrl: '/images/gk/gk-ch25-indonesia.jpg', imageAlt: 'Majlis building of Indonesia', paragraphs: ['4. Indonesia — Majlis.'] },
        { imageUrl: '/images/gk/gk-ch25-sweden.jpg', imageAlt: 'Riksdag building of Sweden', paragraphs: ['5. Sweden — Riksdag.'] },
        {
          imageUrl: '/images/gk/gk-ch25-japan.jpg',
          imageAlt: 'National Diet building of Japan',
          paragraphs: [
            '6. Japan — National Diet.',
            'Infopedia: We have Lok Sabha (Lower House) and Rajya Sabha (Upper House) in our country.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Parliament', meaning: 'The place where representatives of the people make laws' },
      { term: 'Representatives', meaning: 'People chosen by citizens to speak and decide for them' },
    ],
    keyPoints: [
      'USA: Congress · Norway: Storting · Israel: Knesset.',
      'Indonesia: Majlis · Sweden: Riksdag · Japan: National Diet.',
      'Infopedia: India has Lok Sabha (Lower House) and Rajya Sabha (Upper House).',
    ],
    examples: [
      { title: 'India', detail: 'Lok Sabha & Rajya Sabha', visualEmoji: '🇮🇳' },
      { title: 'USA', detail: 'Congress', visualEmoji: '🏛️' },
      { title: 'Japan', detail: 'National Diet', visualEmoji: '🗾' },
    ],
    funFact: 'We have Lok Sabha (Lower House) and Rajya Sabha (Upper House) in our country!',
  },
  {
    id: 'gk-c4-ch26-sobriquets',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 26,
    kind: 'chapter',
    title: 'Sobriquets',
    subtitle: 'Famous Place Nicknames · 15 world & Indian sobriquets',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🗺️',
    storyIntro: 'Nicknames given to persons, places or things are called sobriquets.',
    narrationText:
      'Chapter 26: Sobriquets. Learn 15 famous nicknames of places around the world including Island of Pearls, Land of Midnight Sun, Land of Thousand Lakes, Spice Garden of India, and more.',
    storyContent: {
      intro: 'Nicknames given to persons, places or things are called sobriquets:',
      paragraphs: [
        '1. The Island of Pearls — Bahrain',
        '2. The Land of Midnight Sun — Norway',
        '3. The Land of Thousand Lakes — Finland',
        '4. The City of Seven Hills — Rome',
        '5. The Sugar Bowl of the World — Cuba',
        '6. The Lion City — Singapore',
        '7. The Spice Garden of India — Kerala',
        '8. The Cockpit of Europe — Belgium',
        '9. The Land of Kangaroos — Australia',
        '10. The Gift of the Nile — Egypt',
        '11. The Land of White Elephants — Thailand',
        '12. The Land of Rising Sun — Japan',
        '13. The Land of Thunderbolt — Bhutan',
        '14. The Holy Land — Israel',
        '15. The Playground of Europe — Switzerland',
      ],
    },
    wordMeanings: [
      { term: 'Sobriquet', meaning: 'A special nickname given to a person, place or thing' },
    ],
    keyPoints: [
      'Kerala is called The Spice Garden of India.',
      'Japan is The Land of Rising Sun · Norway is The Land of Midnight Sun.',
      'Finland: Thousand Lakes · Egypt: Gift of the Nile · Belgium: Cockpit of Europe.',
      'Bhutan: Land of Thunderbolt · Switzerland: Playground of Europe.',
    ],
    examples: [
      { title: 'Spice Garden of India', detail: 'Kerala', visualEmoji: '🌴' },
      { title: 'Land of Rising Sun', detail: 'Japan', visualEmoji: '🌅' },
      { title: 'Gift of the Nile', detail: 'Egypt', visualEmoji: '🏛️' },
    ],
    funFact: 'Notice Chapter 26 is marked IMP in your book — practice all 15 sobriquets!',
  },
  {
    id: 'gk-c4-ch27-sports-personalities',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 27,
    kind: 'chapter',
    title: 'Sports Personalities',
    subtitle: 'Sports and Entertainment · 8 world-famous champions',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🏆',
    storyIntro: 'Recognise 8 inspiring Indian and international sports champions.',
    narrationText:
      'Chapter 27: Sports Personalities. Rohit Sharma, Usain Bolt, Chanu Saikhom Mirabai, Serena Williams, P V Sindhu, Novak Djokovic, Lionel Messi, and Vishwanathan Anand.',
    storyContent: {
      intro: 'Identify these 8 famous sports personalities:',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch27-rohit.jpg', imageAlt: 'Portrait of Rohit Sharma', paragraphs: ['1. Rohit Sharma.'] },
        { imageUrl: '/images/gk/gk-ch27-usain.jpg', imageAlt: 'Portrait of Usain Bolt holding medal', paragraphs: ['2. Usain Bolt.'] },
        { imageUrl: '/images/gk/gk-ch27-mirabai.jpg', imageAlt: 'Chanu Saikhom Mirabai holding Olympic medal', paragraphs: ['3. Chanu Saikhom Mirabai.'] },
        { imageUrl: '/images/gk/gk-ch27-serena.jpg', imageAlt: 'Serena Williams holding tennis trophy', paragraphs: ['4. Serena Williams.'] },
        { imageUrl: '/images/gk/gk-ch27-sindhu.jpg', imageAlt: 'P V Sindhu holding Olympic medal', paragraphs: ['5. P V Sindhu.'] },
        { imageUrl: '/images/gk/gk-ch27-djokovic.jpg', imageAlt: 'Novak Djokovic celebrating', paragraphs: ['6. Novak Djokovic.'] },
        { imageUrl: '/images/gk/gk-ch27-messi.jpg', imageAlt: 'Lionel Messi in football jersey', paragraphs: ['7. Lionel Messi.'] },
        { imageUrl: '/images/gk/gk-ch27-anand.jpg', imageAlt: 'Vishwanathan Anand holding chess piece', paragraphs: ['8. Vishwanathan Anand.'] },
      ],
    },
    wordMeanings: [
      { term: 'Personality', meaning: 'A famous or well-known person in a particular field' },
    ],
    keyPoints: [
      'Indian icons: Rohit Sharma, Chanu Saikhom Mirabai, P V Sindhu, Vishwanathan Anand.',
      'Global icons: Usain Bolt, Serena Williams, Novak Djokovic, Lionel Messi.',
    ],
    examples: [
      { title: 'Weightlifting & Badminton', detail: 'Mirabai Chanu & P V Sindhu', visualEmoji: '🥇' },
      { title: 'Chess & Cricket', detail: 'Vishwanathan Anand & Rohit Sharma', visualEmoji: '♟️' },
      { title: 'Tennis & Football', detail: 'Serena Williams, Djokovic & Messi', visualEmoji: '🎾' },
    ],
    funFact: 'Vishwanathan Anand is holding a chess piece in his portrait — India’s legendary chess grandmaster!',
  },
  {
    id: 'gk-c4-ch28-lets-play-hockey',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 28,
    kind: 'chapter',
    title: 'Let’s Play Hockey',
    subtitle: 'Types, Field Diagram, Dhyan Chand & Tokyo 2020 History',
    durationMin: 7,
    xpReward: 45,
    illustrationEmoji: '🏑',
    storyIntro:
      'Hockey is a game played on a field by two opposing teams of 11 players each, who try to hit a ball into their opponent’s goal post using long sticks curved at the end.',
    narrationText:
      'Chapter 28: Let’s Play Hockey. Types include Ice Hockey, Inline Hockey, Field hockey, Sledge Hockey, Air Hockey, and Underwater Hockey. Hockey wizard: Dhyan Chand. Infopedia: Hockey is one of the popular games of India. Indian Hockey Federation was formed on 7 November 1925 at Gwalior. Indian Hockey team took part in Olympics for the first time in 1928 in Amsterdam. At Tokyo Olympics 2020, India claimed an Olympic medal in men’s hockey after 41 years, defeating Germany 5-4 to win bronze.',
    storyContent: {
      intro:
        'Hockey is a game played on a field by two opposing teams of 11 players each, who try to hit a ball into their opponent’s goal post using long sticks curved at the end. Hockey is of many types:',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch28-ice.jpg', imageAlt: 'Ice Hockey match', paragraphs: ['Type 1: Ice Hockey.'] },
        { imageUrl: '/images/gk/gk-ch28-inline.jpg', imageAlt: 'Inline Hockey players', paragraphs: ['Type 2: Inline Hockey.'] },
        { imageUrl: '/images/gk/gk-ch28-field.jpg', imageAlt: 'Field hockey players', paragraphs: ['Type 3: Field hockey.'] },
        { imageUrl: '/images/gk/gk-ch28-sledge.jpg', imageAlt: 'Sledge Hockey players', paragraphs: ['Type 4: Sledge Hockey.'] },
        { imageUrl: '/images/gk/gk-ch28-air.jpg', imageAlt: 'Air Hockey table', paragraphs: ['Type 5: Air Hockey.'] },
        { imageUrl: '/images/gk/gk-ch28-underwater.jpg', imageAlt: 'Underwater Hockey players', paragraphs: ['Type 6: Underwater Hockey.'] },
        {
          imageUrl: '/images/gk/gk-ch28-dhyan-chand.jpg',
          imageAlt: 'Hockey wizard Dhyan Chand',
          paragraphs: ['Can you name this Hockey wizard? — Dhyan Chand.'],
        },
        {
          imageUrl: '/images/gk/gk-ch28-diagram-left.jpg',
          imageAlt: 'Hockey field diagram left half',
          paragraphs: [
            'Field Markings (Left Half): Goal, Goal line, Striking circle, 25 Yd line, 5.5 Yd line, Sideline, Center line, Coach, Officials, Right wing, Right inside forward, Center forward, Left inside forward, Left wing.',
            'Infopedia: Hockey is one of the popular games of India.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch28-diagram-right.jpg',
          imageAlt: 'Hockey field diagram right half',
          paragraphs: [
            'Field Markings (Right Half): Right half, Center half, Left half, Right back, Left back, Referee, Goalkeeper, Corner flag.',
            'Infopedia: Indian Hockey Federation was formed on 7 November 1925 at Gwalior. Indian Hockey team took part in Olympics for the first time in 1928 in Amsterdam.',
            'Tokyo Olympics 2020: India won an Olympic medal in men’s hockey after 41 years, defeating Germany 5 - 4 to win the bronze medal.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Striking circle', meaning: 'The curved area in front of each goal from where goals are scored' },
      { term: 'Federation', meaning: 'An official organisation that manages a sport' },
    ],
    keyPoints: [
      'Two opposing teams of 11 players each using curved sticks.',
      '6 types: Ice, Inline, Field, Sledge, Air & Underwater Hockey.',
      'Hockey wizard: Dhyan Chand.',
      'Indian Hockey Federation formed on 7 November 1925 at Gwalior; first Olympics 1928 (Amsterdam).',
      'Tokyo Olympics 2020: Men’s team won bronze after 41 years, beating Germany 5–4.',
    ],
    examples: [
      { title: 'Players per Team', detail: '11 players each', visualEmoji: '👥' },
      { title: 'Hockey Wizard', detail: 'Dhyan Chand', visualEmoji: '⭐' },
      { title: 'Tokyo 2020', detail: 'Bronze vs Germany (5–4)', visualEmoji: '🥉' },
    ],
    funFact:
      'India’s men’s hockey team won an Olympic bronze medal at Tokyo 2020 after 41 years, defeating Germany 5–4!',
  },
  {
    id: 'gk-c4-ch29-aquatic-sports',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 29,
    kind: 'chapter',
    title: 'Aquatic Sports',
    subtitle: 'Fun in Water · 8 thrilling sports played in, on or under water',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🏄',
    storyIntro:
      'Aquatic sports can be played in, on or under water. There is never a boring moment with this sport. It is always fun in the water.',
    narrationText:
      'Chapter 29: Aquatic Sports. Water Skiing, Parasailing, Jet Skiing, Rafting, Yachting, Boat Racing, Wind Surfing, and Water Polo.',
    storyContent: {
      intro: 'Learn all 8 exciting aquatic sports:',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch29-water-skiing.jpg', imageAlt: 'Person water skiing behind a boat', paragraphs: ['1. Water Skiing — Gliding on the surface of water, being pulled by a high-speed boat.'] },
        { imageUrl: '/images/gk/gk-ch29-parasailing.jpg', imageAlt: 'Parasailing parachute behind a power boat', paragraphs: ['2. Parasailing — Hanging on a parachute and being towed by a power boat.'] },
        { imageUrl: '/images/gk/gk-ch29-jet-skiing.jpg', imageAlt: 'Person riding a jet ski', paragraphs: ['3. Jet Skiing — Racing on a one-man watercraft.'] },
        { imageUrl: '/images/gk/gk-ch29-rafting.jpg', imageAlt: 'Group white-water rafting', paragraphs: ['4. Rafting — Sailing in an inflated raft on rough water.'] },
        { imageUrl: '/images/gk/gk-ch29-yachting.jpg', imageAlt: 'White yachts sailing on sea', paragraphs: ['5. Yachting — Sailing on a yacht.'] },
        { imageUrl: '/images/gk/gk-ch29-boat-racing.jpg', imageAlt: 'Power boat racing on water', paragraphs: ['6. Boat Racing — Using power boat in racing.'] },
        { imageUrl: '/images/gk/gk-ch29-wind-surfing.jpg', imageAlt: 'Wind surfer sailing across waves', paragraphs: ['7. Wind Surfing — Sailing on water with sails.'] },
        { imageUrl: '/images/gk/gk-ch29-water-polo.jpg', imageAlt: 'Players playing water polo with a ball', paragraphs: ['8. Water Polo — Playing with a ball in water.'] },
      ],
    },
    wordMeanings: [
      { term: 'Aquatic', meaning: 'Connected with water or done in/on water' },
      { term: 'Towed', meaning: 'Pulled along behind a vehicle or boat' },
    ],
    keyPoints: [
      'Water Skiing (pulled by high-speed boat) · Parasailing (parachute towed by power boat).',
      'Jet Skiing (one-man watercraft) · Rafting (inflated raft on rough water).',
      'Yachting (yacht) · Boat Racing (power boat) · Wind Surfing (sails) · Water Polo (ball in water).',
    ],
    examples: [
      { title: 'Parachute + Boat', detail: 'Parasailing', visualEmoji: '🪂' },
      { title: 'Ball in Water', detail: 'Water Polo', visualEmoji: '🤽' },
      { title: 'Rough Water Raft', detail: 'Rafting', visualEmoji: '🚣' },
    ],
    funFact: 'Aquatic sports can be played in, on, or even under water!',
  },
  {
    id: 'gk-c4-ch30-sports-world',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 30,
    kind: 'chapter',
    title: 'Sports World',
    subtitle: 'Popular Games · Football, Badminton, Cricket, Table-tennis & Polo',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '⚽',
    storyIntro: 'Let us look at the different sports around the world:',
    narrationText:
      'Chapter 30: Sports World. Modern football rules were written in 1863. Badminton uses a shuttlecock and racquets upto 68 cm long. Cricket has two teams of 11 players each and a central strip called the pitch. Table-tennis is an indoor game played on a table divided into two equal courts with a net. Polo is one of the oldest games played on horse-back.',
    storyContent: {
      intro: 'Read about 5 popular sports around the world:',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch30-football.jpg',
          imageAlt: 'Football match',
          paragraphs: [
            'Football is one of the most popular games in the world. The rules of the modern day football game were written in 1863.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch30-badminton.jpg',
          imageAlt: 'Badminton doubles players',
          paragraphs: [
            'Badminton is a game in which opposing players use racquets to hit a shuttle or shuttlecock back and forth, over a net. The badminton racquet can be upto 68 cm long. People play singles and doubles.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch30-cricket.jpg',
          imageAlt: 'Cricket batter hitting the ball',
          paragraphs: [
            'Cricket is a game played with a bat and a ball by two teams of 11 players each. It is played on a ground or an oval grass field. The action centre on the central strip of the cricket field between the wickets is called the pitch.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch30-table-tennis.jpg',
          imageAlt: 'Table-tennis indoor match',
          paragraphs: [
            'Table-tennis is an indoor game played on a table. The table is divided into two equal courts with a net fixed in the middle. A light weight ball and small racquets are used to play this game.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch30-polo.jpg',
          imageAlt: 'Polo player riding a horse',
          paragraphs: [
            'Polo is one of the oldest games in the world. It was played in Iran in the 18th century A.D. Indian Polo was introduced in the 13th century. Polo is played with a stick and a ball on horse-back.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Pitch', meaning: 'The central strip of the cricket field between the wickets' },
      { term: 'Singles / Doubles', meaning: 'One player per side (singles) or two players per side (doubles)' },
    ],
    keyPoints: [
      'Football: modern rules written in 1863.',
      'Badminton: racquet can be upto 68 cm long; singles & doubles.',
      'Cricket: 2 teams of 11 players each; central strip is the pitch.',
      'Table-tennis: indoor game, light weight ball & small racquets.',
      'Polo: played on horse-back; Iran (18th century A.D.) & Indian Polo (13th century).',
    ],
    examples: [
      { title: '1863 Rules', detail: 'Football', visualEmoji: '⚽' },
      { title: '68 cm Racquet', detail: 'Badminton', visualEmoji: '🏸' },
      { title: 'On Horse-back', detail: 'Polo', visualEmoji: '🐎' },
    ],
    funFact: 'Indian Polo was introduced in the 13th century — one of the oldest games in the world!',
  },
  {
    id: 'gk-c4-ch31-natures-fury',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 31,
    kind: 'chapter',
    title: 'Nature’s Fury',
    subtitle: 'Science and Technology · 6 natural calamities & their causes',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🌋',
    storyIntro:
      'Nature has her own laws. Any imbalance in nature causes great calamity. We can call these calamities as nature’s fury. These can be avoided by proper conservation of nature.',
    narrationText:
      'Chapter 31: Nature’s Fury. Volcano, Drought, Storm, Flood, Earthquake, and Tsunami.',
    storyContent: {
      intro: 'Identify these 6 natural calamities:',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch31-volcano.jpg',
          imageAlt: 'Erupting volcano with smoke cloud',
          paragraphs: ['1. Volcano — An opening in the earth’s crust through which lava, magma and ash come out, causing great destruction.'],
        },
        {
          imageUrl: '/images/gk/gk-ch31-drought.jpg',
          imageAlt: 'Cracked dry soil during drought',
          paragraphs: ['2. Drought — A long period of no rain which makes the soil dry and crack, killing many people and cattle.'],
        },
        {
          imageUrl: '/images/gk/gk-ch31-storm-1.jpg',
          imageAlt: 'Dark lightning storm over landscape',
          paragraphs: ['3. Storm — Violent wind accompanied by heavy rainfall causing great loss of life and property.'],
        },
        {
          imageUrl: '/images/gk/gk-ch31-storm-2.jpg',
          imageAlt: 'Heavy storm clouds gathering',
          paragraphs: ['Storm clouds bring violent wind and heavy rainfall.'],
        },
        {
          imageUrl: '/images/gk/gk-ch31-flood-1.jpg',
          imageAlt: 'People being rescued on boat during flood',
          paragraphs: ['4. Flood — Overflowing of water from the rivers submerging vast areas of land and washing away crops and life.'],
        },
        {
          imageUrl: '/images/gk/gk-ch31-flood-2.jpg',
          imageAlt: 'People wading through flood water',
          paragraphs: ['Flood waters submerge roads and homes.'],
        },
        {
          imageUrl: '/images/gk/gk-ch31-earthquake.jpg',
          imageAlt: 'Damaged building after an earthquake',
          paragraphs: ['5. Earthquake — A sudden shaking of the earth which makes many buildings fall down.'],
        },
        {
          imageUrl: '/images/gk/gk-ch31-tsunami.jpg',
          imageAlt: 'Huge tsunami sea waves flooding coast',
          paragraphs: ['6. Tsunami — Huge sea waves caused by an earthquake under the sea.'],
        },
      ],
    },
    wordMeanings: [
      { term: 'Calamity', meaning: 'A sudden natural disaster causing severe damage' },
      { term: 'Conservation', meaning: 'Protecting and caring for nature and resources' },
      { term: 'Submerging', meaning: 'Covering completely with water' },
    ],
    keyPoints: [
      'Volcano: lava, magma & ash · Drought: long period of no rain.',
      'Storm: violent wind & heavy rainfall · Flood: overflowing rivers.',
      'Earthquake: sudden shaking of earth · Tsunami: huge sea waves from undersea earthquake.',
    ],
    examples: [
      { title: 'Lava & Ash', detail: 'Volcano', visualEmoji: '🌋' },
      { title: 'No Rain', detail: 'Drought', visualEmoji: '☀️' },
      { title: 'Undersea Quake', detail: 'Tsunami', visualEmoji: '🌊' },
    ],
    funFact: 'Proper conservation of nature helps prevent imbalance and natural calamities!',
  },
  {
    id: 'gk-c4-ch32-space-probe',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 32,
    kind: 'chapter',
    title: 'Space Probe',
    subtitle: 'Space Missions · Sputnik, Apollo 11, Rakesh Sharma, Chandrayaan & Mars 2020',
    durationMin: 8,
    xpReward: 50,
    illustrationEmoji: '🚀',
    storyIntro:
      'Artificial satellites are man-made objects which are sent into space. Scientists use them to study the universe, forecast weather and for many other purposes.',
    narrationText:
      'Chapter 32: Space Probe. Sputnik-1 launched October 1957. Laika flew on Sputnik-2 in November 1957. Yuri Gagarin in 1961 and Valentina Tereshkova in 1963. Neil Armstrong walked on the moon on 20 July 1969 with Apollo 11, Michael Collins and Edwin Aldrin. Rakesh Sharma flew in 1984 on Soyuz T-11 to Salyut 7. Chandrayaan-1 launched 22 October 2008 and landed 14 November 2008. Chandrayaan-2 launched 22 July 2019 on GSLV MK III with Orbiter, Lander Vikram and Rover Pragyan. Mars 2020 Perseverance and Ingenuity launched 30 July 2020 and landed in Jezero crater on 18 February 2021.',
    storyContent: {
      intro: 'Let us know more about some historic space missions:',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch32-sputnik1.jpg',
          imageAlt: 'Sputnik-1 artificial satellite',
          paragraphs: ['The first artificial satellite to go around the earth was the Russian Satellite Sputnik-1, launched in October 1957.'],
        },
        {
          imageUrl: '/images/gk/gk-ch32-laika.jpg',
          imageAlt: 'Laika the Russian space dog',
          paragraphs: ['Laika, a Russian dog, was the first animal to go into space on the Russian Satellite Sputnik-2 in November, 1957. She died a few hours after the launch due to stress and overheating.'],
        },
        {
          imageUrl: '/images/gk/gk-ch32-gagarin.jpg',
          imageAlt: 'Yuri Gagarin portrait',
          paragraphs: ['In 1961, Yuri Gagarin became the first human being to go into space.'],
        },
        {
          imageUrl: '/images/gk/gk-ch32-tereshkova.jpg',
          imageAlt: 'Valentina Tereshkova portrait',
          paragraphs: ['The first woman to travel to space was Valentina Tereshkova, another Russian cosmonaut in 1963.'],
        },
        {
          imageUrl: '/images/gk/gk-ch32-apollo11.jpg',
          imageAlt: 'Apollo 11 crew astronauts',
          paragraphs: [
            'On 20 July 1969, Neil Armstrong, an American astronaut, became the first person to step on the moon. He travelled in the spacecraft Apollo 11, along with astronauts Michael Collins and Edwin Aldrin. Armstrong described the first step on the moon as ‘one giant leap for mankind’.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch32-rakesh-sharma.jpg',
          imageAlt: 'Rakesh Sharma in spacesuit',
          paragraphs: [
            'The first Indian to go into space was Rakesh Sharma. In a joint mission between India and Russia, he was carried by the spacecraft Soyuz T-11 to the Soviet Space Station Salyut 7, in 1984.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch32-chandrayaan1.jpg',
          imageAlt: 'Chandrayaan-1 rocket on launch pad',
          paragraphs: [
            'On 22 October 2008, the launch of the spacecraft Chandrayaan-1 marked India’s first mission to the moon. The unmanned spacecraft landed on the moon successfully on 14 November 2008 making India the fourth country to place its flag on the moon.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch32-chandrayaan2.jpg',
          imageAlt: 'Chandrayaan-2 GSLV MK III',
          paragraphs: [
            'GSLV MK III was the spacecraft chosen to launch Chandrayaan-2. It was launched on 22 July 2019. The new mission consisted of an Orbiter, a Lander and a Rover. However, the lander crashed when it deviated from its intended trajectory while attempting to land on 6 September 2019.',
          ],
        },
        { imageUrl: '/images/gk/gk-ch32-orbiter.jpg', imageAlt: 'Chandrayaan-2 Orbiter', paragraphs: ['Chandrayaan-2 Part 1: Orbiter.'] },
        { imageUrl: '/images/gk/gk-ch32-vikram.jpg', imageAlt: 'Chandrayaan-2 Lander Vikram', paragraphs: ['Chandrayaan-2 Part 2: Lander - Vikram.'] },
        { imageUrl: '/images/gk/gk-ch32-pragyan.jpg', imageAlt: 'Chandrayaan-2 Rover Pragyan', paragraphs: ['Chandrayaan-2 Part 3: Rover - Pragyan.'] },
        {
          imageUrl: '/images/gk/gk-ch32-mars2020.jpg',
          imageAlt: 'Mars 2020 Perseverance rover',
          paragraphs: [
            'Infopedia: Mars 2020 is NASA’s Mars Exploration Program. It includes the rover Perseverance and the small robotic, coaxial helicopter Ingenuity. Mars 2020 was launched from Earth on an Atlas V launch vehicle on 30 July 2020, and confirmation of touch down in the Martian crater Jezero was received on 18 February 2021.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Cosmonaut', meaning: 'A Russian astronaut' },
      { term: 'Trajectory', meaning: 'The curved path followed by a spacecraft' },
      { term: 'Unmanned', meaning: 'Operating without any humans on board' },
    ],
    keyPoints: [
      '1957: Sputnik-1 (Oct) & Laika on Sputnik-2 (Nov).',
      '1961: Yuri Gagarin · 1963: Valentina Tereshkova · 1969: Apollo 11 (Neil Armstrong, Michael Collins, Edwin Aldrin).',
      '1984: Rakesh Sharma (Soyuz T-11 to Salyut 7).',
      'Chandrayaan-1 (22 Oct 2008 / 14 Nov 2008) · Chandrayaan-2 (22 Jul 2019, GSLV MK III: Orbiter, Vikram, Pragyan).',
      'Quick Space Quiz: Dennis Tito (2001), ISRO = Indian Space Research Organisation, Kalpana Chawla (Columbia), Alexei Leonov (first spacewalk), Sunita Williams.',
    ],
    examples: [
      { title: 'First Space Tourist', detail: 'Dennis Tito (2001)', visualEmoji: '🧑‍🚀' },
      { title: 'ISRO', detail: 'Indian Space Research Organisation', visualEmoji: '🇮🇳' },
      { title: 'Mars 2020', detail: 'Perseverance & Ingenuity', visualEmoji: '🔴' },
    ],
    funFact: 'Mars 2020 carried both the rover Perseverance and the small robotic helicopter Ingenuity!',
  },
  {
    id: 'gk-c4-ch33-body-facts',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 33,
    kind: 'chapter',
    title: 'Body Facts',
    subtitle: 'Human Body Systems · Largest, smallest & bone records',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🦴',
    storyIntro: 'Explore the Skeletal System, Muscular System, and 8 amazing facts about the human body.',
    narrationText:
      'Chapter 33: Body Facts. Largest muscle: Gluteus Maximus. Largest organ: Skin. Smallest muscle: Stapedius. Largest gland: Liver. Largest bone: Femur. Bones in adult skeleton: 206. Longest muscle: Sartorius. Shortest bone: Stapes. Infopedia: A newborn baby has 300 bones; 94 fuse together as the baby grows, leaving 206 in an adult. COVID-19 stands for Coronavirus disease 2019.',
    storyContent: {
      intro: 'Look at the two body systems and key human body facts:',
      paragraphs: [],
      panels: [
        {
          imageUrl: '/images/gk/gk-ch33-skeletal.jpg',
          imageAlt: 'The Skeletal System diagram',
          paragraphs: [
            'The Skeletal System.',
            'Infopedia: A new born baby has 300 bones, out of which 94 bones fuse together as the baby grows. An adult has only 206 bones.',
          ],
        },
        {
          imageUrl: '/images/gk/gk-ch33-muscular.jpg',
          imageAlt: 'The Muscular System diagram',
          paragraphs: [
            'The Muscular System.',
            '1. Largest muscle: Gluteus Maximus · 2. Largest organ: Skin · 3. Smallest muscle: Stapedius · 4. Largest gland: Liver.',
            '5. Largest bone: Femur · 6. Bones in skeleton: 206 · 7. Longest muscle: Sartorius · 8. Shortest bone: Stapes.',
            'Infopedia: The full form of COVID-19 is the Coronavirus disease 2019. It was originally identified in China in 2019 and became a pandemic in 2020.',
          ],
        },
      ],
    },
    wordMeanings: [
      { term: 'Fuse', meaning: 'To join together into one solid piece' },
      { term: 'Pandemic', meaning: 'A disease that spreads across many countries worldwide' },
    ],
    keyPoints: [
      'Largest: muscle = Gluteus Maximus, organ = Skin, gland = Liver, bone = Femur.',
      'Smallest / Shortest: muscle = Stapedius, bone = Stapes · Longest muscle = Sartorius.',
      'Bones: Newborn = 300 (94 fuse) → Adult = 206.',
      'COVID-19 = Coronavirus disease 2019 (identified 2019, pandemic 2020).',
    ],
    examples: [
      { title: 'Largest Organ', detail: 'Skin', visualEmoji: '🧍' },
      { title: 'Largest Bone', detail: 'Femur', visualEmoji: '🦴' },
      { title: 'Adult Bones', detail: '206 (from 300 in newborn)', visualEmoji: '👶' },
    ],
    funFact: 'A new born baby has 300 bones, out of which 94 bones fuse together to leave 206 in an adult!',
  },
  {
    id: 'gk-c4-ch34-computer-quiz',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 34,
    kind: 'chapter',
    title: 'Computer Quiz',
    subtitle: 'Tech Basics · Antivirus, Excel, Intel, GIGO, RAM & CPU',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '💻',
    storyIntro: 'Test your everyday computer smarts with 10 quick textbook facts.',
    narrationText:
      'Chapter 34: Computer Quiz. Antivirus protects your computer. Microsoft Excel is a spreadsheet software. Intel manufactures silicon chips. Google Search is a web search engine. Windows 11 is the latest version of Microsoft Operating System. GIGO stands for Garbage In Garbage Out. RAM stands for Random Access Memory. Tamil is not a computer language. Web Camera is an input device. CPU is the brain of the computer.',
    storyContent: {
      intro: 'Review all 10 quick computer quiz facts:',
      paragraphs: [
        '1. Protects your computer — Antivirus.',
        '2. Microsoft Excel is a spreadsheet software.',
        '3. The Intel company manufactures silicon chips.',
        '4. Google Search is a web search engine.',
        '5. Windows 11 is the latest version of Microsoft Operating System.',
        '6. Full form of GIGO — Garbage In Garbage Out.',
        '7. RAM stands for Random Access Memory.',
        '8. Not a computer language — Tamil (JAVA is a computer language).',
        '9. Web Camera is an input device.',
        '10. Brain of the computer — CPU.',
        'Infopedia: A computer is a smart device. It can perform tasks with unthinkable speed and accuracy.',
      ],
    },
    wordMeanings: [
      { term: 'Antivirus', meaning: 'Software that protects your computer from harmful viruses' },
      { term: 'GIGO', meaning: 'Garbage In Garbage Out — wrong input gives wrong output' },
    ],
    keyPoints: [
      'Antivirus protects · Excel = spreadsheet · Intel = silicon chips.',
      'Google Search = web search engine · Windows 11 = latest Microsoft OS.',
      'GIGO = Garbage In Garbage Out · RAM = Random Access Memory · CPU = brain.',
    ],
    examples: [
      { title: 'GIGO', detail: 'Garbage In Garbage Out', visualEmoji: '♻️' },
      { title: 'RAM', detail: 'Random Access Memory', visualEmoji: '🧠' },
      { title: 'Brain', detail: 'CPU', visualEmoji: '⚡' },
    ],
    funFact: 'A computer is a smart device. It can perform tasks with unthinkable speed and accuracy!',
  },
  {
    id: 'gk-c4-ch35-environment-conscious',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 35,
    kind: 'chapter',
    title: 'Environment Conscious',
    subtitle: 'Mixed Bag · Good vs bad habits for protecting Earth',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🌱',
    storyIntro: 'We must stop all those activities which cause harm to our environment.',
    narrationText:
      'Chapter 35: Environment Conscious. Decide which everyday actions are good and which are bad for our environment.',
    storyContent: {
      intro: 'Read each habit carefully and see whether it helps or harms our environment:',
      paragraphs: [
        '1. Ravi switches off the vehicle’s engine at the traffic light. — ✓ Good habit!',
        '2. Sonam burns crackers to celebrate Diwali. — ✗ Harmful (causes air & noise pollution).',
        '3. Sweety throws away used batteries which leak toxic elements polluting the soil and water. — ✗ Harmful!',
        '4. Rohit convinced his mother to use a solar water heater instead of the wood burning stove. — ✓ Good habit!',
        '5. Rahul plays music softly keeping in mind that he is not disturbing anyone. — ✓ Good habit!',
        '6. Arpith always carries a cloth shopping bag and refuses unnecessary carry bags. — ✓ Good habit!',
        '7. Shruti always puts plastic bags, ice cream cups, wrappers of snacks etc. in the compost pit. — ✗ Harmful (plastics don’t decompose!).',
        '8. Ajeet buys cold drinks sold in glass bottles. — ✗ Marked bad in textbook key (avoid packaged cold drinks, though glass itself is recyclable compared to plastic).',
      ],
    },
    wordMeanings: [
      { term: 'Toxic', meaning: 'Poisonous and harmful to soil, water or living things' },
      { term: 'Compost pit', meaning: 'A pit where kitchen & garden waste turns into natural manure' },
    ],
    keyPoints: [
      'Good: turn off engine at signals, solar heater, soft music, cloth shopping bags.',
      'Bad: crackers, dumping batteries, plastics in compost pits.',
    ],
    examples: [
      { title: 'Save Fuel', detail: 'Switch off engine at traffic light', visualEmoji: '🚦' },
      { title: 'Clean Energy', detail: 'Use solar water heater', visualEmoji: '☀️' },
      { title: 'Less Plastic', detail: 'Carry a cloth shopping bag', visualEmoji: '🛍️' },
    ],
    funFact: 'Never put plastic bags or wrappers in a compost pit — only biodegradable waste belongs there!',
  },
  {
    id: 'gk-c4-ch36-hobby-hut',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 36,
    kind: 'chapter',
    title: 'Hobby Hut',
    subtitle: 'Leisure Activities · 8 fun hobbies for relaxation & joy',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🎨',
    storyIntro:
      'Many people do some activities in their leisure time for recreation, pleasure and relaxation. These leisure time activities are called their hobbies.',
    narrationText:
      'Chapter 36: Hobby Hut. Gardening, Stamp Collecting, Dancing, Painting, Cooking, Photography, Coin Collecting, and Singing.',
    storyContent: {
      intro: 'Explore 8 popular hobbies:',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch36-gardening.jpg', imageAlt: 'Watering flowers in a garden', paragraphs: ['1. Gardening.'] },
        { imageUrl: '/images/gk/gk-ch36-stamps.jpg', imageAlt: 'Collection of colourful postage stamps', paragraphs: ['2. Stamp Collecting.'] },
        { imageUrl: '/images/gk/gk-ch36-dancing.jpg', imageAlt: 'Dancers in blue dresses performing', paragraphs: ['3. Dancing.'] },
        { imageUrl: '/images/gk/gk-ch36-painting.jpg', imageAlt: 'Artist painting a sky canvas', paragraphs: ['4. Painting.'] },
        { imageUrl: '/images/gk/gk-ch36-cooking.jpg', imageAlt: 'People cooking in a kitchen', paragraphs: ['5. Cooking.'] },
        { imageUrl: '/images/gk/gk-ch36-photography.jpg', imageAlt: 'Photographer aiming a camera', paragraphs: ['6. Photography.'] },
        { imageUrl: '/images/gk/gk-ch36-coins.jpg', imageAlt: 'Pile of collectible coins', paragraphs: ['7. Coin Collecting.'] },
        { imageUrl: '/images/gk/gk-ch36-singing.jpg', imageAlt: 'Singer performing into a microphone', paragraphs: ['8. Singing.'] },
      ],
    },
    wordMeanings: [
      { term: 'Leisure', meaning: 'Free time when you are not studying or working' },
      { term: 'Recreation', meaning: 'Activities done for enjoyment and relaxation' },
    ],
    keyPoints: [
      'Creative hobbies: Dancing, Painting, Cooking, Photography, Singing.',
      'Collecting & nature hobbies: Gardening, Stamp Collecting, Coin Collecting.',
    ],
    examples: [
      { title: 'Nature', detail: 'Gardening', visualEmoji: '🌷' },
      { title: 'Collecting', detail: 'Stamps & Coins', visualEmoji: '🪙' },
      { title: 'Art & Music', detail: 'Painting, Dancing & Singing', visualEmoji: '🎵' },
    ],
    funFact: 'Hobbies help us relax, learn new skills, and enjoy our free time!',
  },
  {
    id: 'gk-c4-ch37-logic-quest',
    subjectId: 'gk',
    classLevel: 4,
    chapterNumber: 37,
    kind: 'chapter',
    title: 'Logic Quest',
    subtitle: 'Brain Teasers · Spot the odd one out in 7 visual rows',
    durationMin: 6,
    xpReward: 40,
    illustrationEmoji: '🧩',
    storyIntro: 'Spot the odd one out in each row and sharpen your logical thinking!',
    narrationText:
      'Chapter 37: Logic Quest. Spot the odd one out in each of the seven rows by comparing lines, arrows, symmetry, shapes, angles, numbers and dots.',
    storyContent: {
      intro: 'Study each row carefully and notice which pattern does NOT match the other three:',
      paragraphs: [],
      panels: [
        { imageUrl: '/images/gk/gk-ch37-q1.jpg', imageAlt: 'Logic row 1 dots and lines', paragraphs: ['Row 1: Compare the lines drawn beside the vertical dots.'] },
        { imageUrl: '/images/gk/gk-ch37-q2.jpg', imageAlt: 'Logic row 2 arrow directions', paragraphs: ['Row 2: Look carefully at which way BOTH arrows point in each box.'] },
        { imageUrl: '/images/gk/gk-ch37-q3.jpg', imageAlt: 'Logic row 3 letters A B E F with symmetry lines', paragraphs: ['Row 3: Check which letter is NOT symmetrical along the dashed line.'] },
        { imageUrl: '/images/gk/gk-ch37-q4.jpg', imageAlt: 'Logic row 4 nested geometric shapes', paragraphs: ['Row 4: Compare whether the inner and outer shapes are the same.'] },
        { imageUrl: '/images/gk/gk-ch37-q5.jpg', imageAlt: 'Logic row 5 angles', paragraphs: ['Row 5: Compare the angle shapes formed by the lines.'] },
        { imageUrl: '/images/gk/gk-ch37-q6.jpg', imageAlt: 'Logic row 6 numbers 33 34 44 55', paragraphs: ['Row 6: Compare the digits of 33, 34, 44 and 55.'] },
        { imageUrl: '/images/gk/gk-ch37-q7.jpg', imageAlt: 'Logic row 7 red dot and triangle', paragraphs: ['Row 7: Check whether the red dot faces the pointed vertex or the flat side of the triangle.'] },
      ],
    },
    wordMeanings: [
      { term: 'Symmetry', meaning: 'When two halves of a shape match exactly like a mirror image' },
      { term: 'Odd one out', meaning: 'The item that does not follow the rule shared by the others' },
    ],
    keyPoints: [
      'Always check shape, count, direction, symmetry and number patterns.',
      'Jump to Activities to test all 7 odd-one-out puzzles interactively!',
    ],
    examples: [
      { title: 'Number Rule', detail: '33, 44, 55 have matching digits — 34 does not!', visualEmoji: '🔢' },
      { title: 'Symmetry Rule', detail: 'A, B, E are symmetrical — F is not!', visualEmoji: '🔤' },
    ],
    funFact: 'Solving odd-one-out visual puzzles trains your brain like a superpower!',
  },
  {
    id: 'sci-c4-t1-plants-food',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 1,
    kind: 'chapter',
    title: 'Plants: Preparing and Storing Food',
    subtitle: 'Photosynthesis, parts of a leaf, unusual plants & balance in nature',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '🌿',
    storyIntro:
      'How green and beautiful is this tree! Why are leaves green, and how do plants make and store food?',
    narrationText:
      'Ribbon Term 1, Science Chapter 1: Plants: Preparing and Storing Food. The presence of a substance called chlorophyll makes a leaf green. Only green leaves can make food for the plant or the tree since they contain chlorophyll. A plant takes in water from the soil and carbon dioxide from the air. In the presence of sunlight, the green leaves change air and water into food in the form of sugar. This process is called photosynthesis.',
    storyContent: {
      intro: 'Explore how green leaves prepare food using air, water, chlorophyll and sunlight.',
      paragraphs: [],
      visualBlock: 'sci1-get-set-go',
      narrationText:
        'How green and beautiful is this tree! It is full of green leaves. Why are leaves green? Why do most plants and trees have green leaves? The presence of a substance called chlorophyll makes a leaf green. Only green leaves can make food for the plant or the tree since they contain chlorophyll. Green leaves need air, water and sunlight to prepare food. Food for Plants. A plant takes in water from the soil and carbon dioxide from the air. In the presence of sunlight, the green leaves change air and water into food in the form of sugar. Sunlight provides energy to these leaves for preparing food. Hence, water, carbon dioxide, chlorophyll and sunlight are needed by leaves to prepare food. Photo means light and synthesis means putting together. Since sunlight is required to put water and carbon dioxide together to prepare food, this process is called photosynthesis.',
    },
    extraPages: [
      {
        intro: 'Parts of a leaf, stomata, and how plants use and store their food.',
        paragraphs: [],
        visualBlock: 'sci1-food-leaf',
        narrationText:
          'Parts of a Leaf. Take a peepal leaf. Observe the lower surface of the leaf. You will see a main vein running along the centre of the leaf. It has a number of side veins. The main vein is called midrib. It is formed by a double pipeline of cells. One pipeline carries water and minerals to all the cells of the leaf. The other carries prepared food from the green cells to the other parts of the plant. On the underside of a leaf are tiny pores called stomata, singular stoma. During photosynthesis, a leaf takes in carbon dioxide and gives out oxygen and water vapour through the stomata. How do plants use their food? The food prepared by plants is in the form of simple sugar. It is used in a number of ways by the plant. It is used to get energy. Some of it is used for growth. Extra food is stored in the form of starch in leaves, stems or roots. We eat that part of a plant which has food stored in it: mango fruit, spinach leaves, peas seeds, carrot root, and sugarcane stem.',
      },
      {
        intro: 'Some unusual plants and Experiment 1: Does a green leaf have starch?',
        paragraphs: [],
        visualBlock: 'sci1-unusual-exp1',
        narrationText:
          'Some Unusual Plants. Some plants like the cactus do not have leaves. Where, then, is their food made? It is made in their green stems. Moulds and mushrooms are non-green plants. They do not have chlorophyll. They cannot make their food. They get their food from dead and decaying plants and animals. The leaves of some plants like the croton have chlorophyll, but they appear dark red. This is because of the presence of a red substance that hides the green chlorophyll. Does photosynthesis take place in such leaves? Yes, it does, because chlorophyll is present. Experiment 1: Does a green leaf have starch? Step 1: Pick a fallen green leaf of a healthy plant. Step 2: Bleach the leaf by first boiling it in water and then boiling it in alcohol. Step 3: Wash it in cold water. Step 4: Add a few drops of iodine. Conclusion: When you add iodine to the bleached leaf, it turns blue-black. This shows that starch is present in a green leaf.',
      },
      {
        intro: 'Experiment 2 (sunlight) & Experiment 3 (chlorophyll).',
        paragraphs: [],
        visualBlock: 'sci1-exp2-exp3',
        narrationText:
          'Experiment 2: Is sunlight needed for photosynthesis? Step 1: Take a healthy potted plant and keep it in the dark for about twenty-four hours. Step 2: Cover one of its leaves partly with a strip of black paper. Keep the plant out in the sunlight for four to five hours. Step 3: Bleach the covered leaf by first boiling it in water and then in alcohol. Step 4: Wash it in cold water. Add a few drops of iodine. Conclusion: The part of the leaf that was covered with black paper does not turn blue-black. This part of the leaf does not contain starch, because it did not get any sunlight. So, sunlight is needed for photosynthesis. Experiment 3: Is chlorophyll needed for photosynthesis? Step 1: Take a coleus leaf. Draw its outline on a sheet of paper. Mark the green and non-green areas. Step 2: Bleach the leaf by first boiling it in water and then boiling it in alcohol. Step 3: Wash it in cold water. Add a few drops of iodine. Step 4: With the help of the paper outline, find out which parts of the leaf turn blue-black. Conclusion: The parts of the leaf which are green in colour show the presence of starch. This shows that the green substance, that is chlorophyll, is needed for photosynthesis.',
      },
      {
        intro: 'Energy flow, interdependence & maintaining the balance in nature.',
        paragraphs: [],
        visualBlock: 'sci1-energy-balance',
        narrationText:
          'Energy Flow in Living Things. We need energy for every activity we do. This energy comes from food. This food is prepared by green plants. Green plants trap the sun’s energy during photosynthesis to prepare food. This energy is passed on to humans and animals when they eat the plants. This way energy flows from the sun to plants and then to animals and human beings. Animals, Plants and Humans Depend on Each Other. Animals and plants depend on each other for survival. Animals and humans need food to eat and oxygen to breathe. Plants give them this food and oxygen. Plants need carbon dioxide to prepare food. Animals and humans breathe out carbon dioxide. This is used by plants. So, plants, animals and humans depend on each other. Balance in Nature. A balance needs to be maintained between the number of plants and animals. To maintain this balance in nature, we have to protect both plant and animal life. Under wildlife protection programmes, wild animals are given special protection in forest reserves, national parks and sanctuaries. Programmes like Vanamahotsava help promote the planting of trees. People are made aware of the harmful effects caused by the continuous cutting down of trees. If life on earth has to go on, a balance in nature must be maintained.',
      },
    ],
    wordMeanings: [
      {
        term: 'photosynthesis',
        meaning: 'the process of preparation of food by green leaves of plants',
      },
      {
        term: 'stomata',
        meaning: 'openings on the underside of a leaf',
      },
    ],
    keyPoints: [
      'The process of preparation of food in the green leaves of plants is known as photosynthesis.',
      'Water, carbon dioxide, chlorophyll and sunlight are required by plants to prepare food.',
      'Leaves have a. stomata to take in carbon dioxide and give out oxygen and water vapour, b. veins to carry water and food, and c. green cells with chlorophyll to make food.',
      'The food made by a leaf is a. used to get energy, b. used for growth, and c. stored as starch.',
      'The energy from the sun is trapped by plants and then passed on to animals and humans in the form of food.',
      'Animals, plants and humans depend on each other for survival. A balance between plants and animals is needed for life on earth to go on.',
    ],
    examples: [
      { title: 'Mango', detail: 'Fruit', visualEmoji: '🥭' },
      { title: 'Spinach', detail: 'Leaves', visualEmoji: '🥬' },
      { title: 'Peas', detail: 'Seeds', visualEmoji: '🫛' },
      { title: 'Carrot', detail: 'Root', visualEmoji: '🥕' },
      { title: 'Sugarcane', detail: 'Stem', visualEmoji: '🎋' },
    ],
    funFact:
      'Programmes like Vanamahotsava help promote the planting of trees to keep the balance in nature!',
  },
  {
    id: 'sci-c4-t1-plants-surviving',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 2,
    kind: 'chapter',
    title: 'Plants: Living and Surviving',
    subtitle: 'Terrestrial plants, aquatic plants, grass family, insectivorous plants & rainforests',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '🌴',
    storyIntro:
      'Plants grow on mountain slopes, on ocean beds, in deserts and in river valleys — how do they survive in each place?',
    narrationText:
      'Ribbon Term 1, Science Chapter 2: Plants: Living and Surviving. Plants differ from each other depending on the surroundings where they grow. Terrestrial plants grow on land in hilly areas, plains, hot and damp areas, deserts and marshy areas. Aquatic plants grow in water as floating, fixed or underwater plants.',
    storyContent: {
      intro: 'Terrestrial plants — hilly areas and the plains.',
      paragraphs: [],
      visualBlock: 'sci2-terrestrial-1',
      narrationText:
        'Plants grow on mountain slopes, on ocean beds, in deserts and in river valleys. In fact they grow almost everywhere. Plants differ from each other depending on the surroundings where they grow. Terrestrial Plants. The word terrestrial means living on land. Plants that grow on land are called terrestrial plants. In hilly areas, where it is generally cold, trees are tall and straight. These trees have needle-like leaves. Instead of flowers, these trees bear cones. The pine, fir and cedar, deodar, are some such trees. Spruce trees are found in very cold places. In the plains, trees have lots of branches. These trees can bear the heat, but shed their leaves during winter. Teak, sheesham, neem, peepal, and sal are some such trees.',
    },
    extraPages: [
      {
        intro: 'Hot and damp areas, deserts and marshy areas.',
        paragraphs: [],
        visualBlock: 'sci2-terrestrial-2',
        narrationText:
          'In hot and damp areas, trees have lots of leaves. But they do not shed their leaves in winter. They remain evergreen. Some plants that grow in such places are coconut, pepper, rubber, ebony, mahogany and rosewood. In deserts, most plants grow without leaves. Cactus is one such plant. Some desert plants have spines instead of leaves. Spines prevent the loss of water. The green, fleshy stem of such plants contains chlorophyll and makes food. It also stores water. In marshy areas, the soil is sticky and clayey. The plants that grow here are called mangroves. Their roots do not get air as the soil is covered with water. So, the roots grow out of the soil and water to breathe. Such roots are called breathing roots.',
      },
      {
        intro: 'Aquatic plants — floating, fixed and underwater plants.',
        paragraphs: [],
        visualBlock: 'sci2-aquatic',
        narrationText:
          'Aquatic Plants. Plants that grow in water are called aquatic plants. Aquatic plants are of three types: floating plants, fixed plants and underwater plants. Floating plants: Duckweed, water lettuce and water hyacinth float because they are light or small in size. These plants protect small water animals from the heat of the sun. Fixed plants: Lotus and water lily are fixed to the bed of the pond. The stem of the lotus is hollow and light which keeps the leaves and flowers afloat. The leaves are broad and have stomata only on the upper side. Underwater plants: Hydrilla, tape grass and pondweed remain under water. They have long, ribbon-like, narrow leaves with no stomata at all. They breathe through their body surface and clean aquarium water by removing carbon dioxide breathed out by fish and turtles.',
      },
      {
        intro: 'Plants of the grass family — cereals, sugar, bamboo and paper.',
        paragraphs: [],
        visualBlock: 'sci2-grass',
        narrationText:
          'Plants of the Grass Family. Cereal plants like wheat, rice, jowar, bajra and oats provide food for humans and fodder for animals. Sugar is obtained from sugarcane plants. Bamboo plants are actually giant grass. Bamboo is used for making brooms, baskets, chairs, mats, curtains, toys and huts. Bamboo shoots are rich in vitamins. Paper was first made by the people of Egypt from a grass called papyrus. From papyrus comes the word paper. Some plants of the grass family are used in preparing medicines. Dried grass is used as packing material. The roots of the plants of the grass family help to bind the soil.',
      },
      {
        intro: 'Insectivorous plants, rainforests, Fun To Do & indoor plant life skills.',
        paragraphs: [],
        visualBlock: 'sci2-unusual-rainforests',
        narrationText:
          'Some Unusual Plants. Plants which eat animals, insects, are called insectivorous plants. In Venus flytrap, the leaf is folded into two halves. When an insect sits on the leaf, the two halves close and the insect is trapped. The pitcher plant and the sundew are other examples of insectivorous plants. Rainforests. Rainforests are hot and wet forests that are found mostly near the equator. Most rainforests exist in parts of Asia, Africa, South America and Australia. Climbers that grow in rainforests are called lianas. Some are as thick and strong as ropes. Life Skills: Keep a plate under a pot, water regularly, keep near a window, remove yellow leaves, and transfer it to the veranda after a few days.',
      },
    ],
    wordMeanings: [
      { term: 'marshy areas', meaning: 'low-lying and wet areas' },
      { term: 'insectivorous plants', meaning: 'plants that eat insects' },
    ],
    keyPoints: [
      'Plants have different features to suit their natural surroundings.',
      'In hilly areas, plants have needle-like leaves. In the plains, plants have lots of branches. In deserts, plants have no leaves at all.',
      'The plants that grow in marshy areas are called mangroves. They have breathing roots.',
      'Aquatic plants have special features to help them float or stay under water.',
      'Plants of the grass family are useful to us in many ways.',
      'Insectivorous plants eat insects.',
    ],
    examples: [
      { title: 'Hilly Areas', detail: 'Pine, fir, cedar & spruce', visualEmoji: '🌲' },
      { title: 'Hot & Damp', detail: 'Coconut, pepper & rubber', visualEmoji: '🥥' },
      { title: 'Desert', detail: 'Cactus (spines & green stem)', visualEmoji: '🌵' },
      { title: 'Marshy', detail: 'Mangroves (breathing roots)', visualEmoji: '🌿' },
      { title: 'Aquatic', detail: 'Duckweed, lotus & hydrilla', visualEmoji: '🪷' },
      { title: 'Insectivorous', detail: 'Venus flytrap, pitcher plant & sundew', visualEmoji: '🪴' },
    ],
    funFact:
      'Climbers that grow in rainforests are called lianas. Some are as thick and strong as ropes!',
  },
  {
    id: 'sci-c4-t1-animals-life',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 3,
    kind: 'chapter',
    title: 'Animals: How Life Goes On',
    subtitle: 'Mammals, eggs, chick embryo, frog, cockroach & butterfly life cycles',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '🦋',
    storyIntro:
      'Living things do not live forever — how do mammals, birds, frogs, reptiles and insects keep life going on earth?',
    narrationText:
      'Ribbon Term 1, Science Chapter 3: Animals: How Life Goes On. The process by which living things produce more of their own kind is called reproduction. Some animals give birth to young ones and feed them on their milk — they are mammals. Others like birds, fish, frogs, reptiles and insects lay eggs.',
    storyContent: {
      intro: 'Lifespan, reproduction, mammals & care of the young.',
      paragraphs: [],
      visualBlock: 'sci3-mammals',
      narrationText:
        'Living things do not live forever. They die after completing their lifespan. For life to go on, living things must produce more of their own kind. The process by which living things produce more of their own kind is called reproduction. Animals reproduce in two different ways. Some give birth to young ones whereas some lay eggs. Animals which give birth to young ones and feed them on their milk are called mammals. They are the most developed among all animals. Examples are cats, horses, goats, rabbits, rats and humans. Bats, whales and dolphins are also mammals. The smallest living mammal is the Kitti’s hog-nosed bat, about one inch long and weighing about two grams. Mammals take care of their babies for a long period of time.',
    },
    extraPages: [
      {
        intro: 'Birds, parts of an egg & 21-day development of a chick embryo.',
        paragraphs: [],
        visualBlock: 'sci3-birds-egg',
        narrationText:
          'Some Animals Lay Eggs. Birds reproduce by laying eggs. Most birds build nests to lay eggs and sit on them to keep them warm. Each egg has a hard protective outer shell. Within the shell is the egg white called the albumen. Within the albumen is the round, yellow yolk. The chick is formed and grows inside the yolk. A growing baby is called an embryo. The chick embryo uses the yolk as its food. The chick comes out after twenty-one days.',
      },
      {
        intro: 'Fish, frogs, reptiles & 3-stage insect life cycle (cockroach).',
        paragraphs: [],
        visualBlock: 'sci3-frog-cockroach',
        narrationText:
          'Other egg-laying animals. Fish and frogs lay eggs in water. A fish lays thousands of eggs at a time; many eggs and baby fish are eaten by big fish. A frog’s egg develops into a tadpole, which slowly changes into an adult frog. Reptiles like lizards, turtles and snakes lay their eggs in holes in the ground. All insects hatch from eggs. Grasshoppers and cockroaches have three stages: egg, nymph, and adult. After moulting many times, a nymph changes into an adult.',
      },
      {
        intro: '4-stage insect life cycle — butterfly (egg, caterpillar, pupa, adult).',
        paragraphs: [],
        visualBlock: 'sci3-butterfly',
        narrationText:
          'Other insects like houseflies and butterflies have four stages in their life cycle. The young one that hatches from the egg is called a larva. The larva of a housefly is called a maggot. The larva of a butterfly is called a caterpillar. The caterpillar eats leaves and grows rapidly. After some time it forms a covering called pupa around itself. Later the pupa bursts open and the butterfly comes out. Adult insects do not look after their babies.',
      },
      {
        intro: 'Butterfly experiment, crossword clues & balcony nest values.',
        paragraphs: [],
        visualBlock: 'sci3-do-and-learn',
        narrationText:
          'Experiment G: Observe the life cycle of a butterfly using lemon leaves inside a wide-mouthed jar covered with thin muslin cloth. Try Crossword H and Balcony Bird Nest Values I inside Activities!',
      },
    ],
    wordMeanings: [
      { term: 'lifespan', meaning: 'the period of time for which a living thing lives or is expected to live' },
      { term: 'reproduction', meaning: 'the process of producing young ones of the same kind' },
      { term: 'nymph', meaning: 'young one of an insect resembling the adult' },
      { term: 'moulting', meaning: 'shedding of old skin or shell' },
      { term: 'larva', meaning: 'the young one that is different from the adult insect' },
    ],
    keyPoints: [
      'Animals need to reproduce so that life on earth goes on.',
      'Animals reproduce by giving birth to young ones or by laying eggs.',
      'Animals that give birth to young ones and suckle them are called mammals.',
      'Mammals are the most developed among all animals.',
      'Birds, fish, frogs, reptiles and insects reproduce by laying eggs.',
      'Some animals give more parental care to their young ones than others do.',
    ],
    examples: [
      { title: 'Mammals', detail: 'Humans, cats, bats, whales & dolphins', visualEmoji: '🐋' },
      { title: 'Egg Parts', detail: 'Shell, albumen (white) & yolk (yellow)', visualEmoji: '🥚' },
      { title: '3-Stage Insects', detail: 'Egg → Nymph → Adult (cockroach)', visualEmoji: '🪳' },
      { title: '4-Stage Insects', detail: 'Egg → Larva → Pupa → Adult (butterfly)', visualEmoji: '🦋' },
    ],
    funFact:
      'The smallest living mammal is the Kitti’s hog-nosed bat — about one inch long and weighing just two grams!',
  },
  {
    id: 'sci-c4-t1-animals-surviving',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 4,
    kind: 'chapter',
    title: 'Animals: Living and Surviving',
    subtitle: 'Adaptation, habitats, food habits, camouflage & protection',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '🦁',
    storyIntro:
      'Millions of years ago dinosaurs disappeared — how do animals adapt to their habitats, food habits and enemies to survive?',
    narrationText:
      'Ribbon Term 1, Science Chapter 4: Animals: Living and Surviving. The process of changing to suit the surroundings is called adaptation. The natural home of an animal is called its habitat. Animals are grouped as terrestrial, aquatic, amphibian, aerial and arboreal according to their habitats.',
    storyContent: {
      intro: 'Adaptation, habitat & terrestrial animals.',
      paragraphs: [],
      visualBlock: 'sci4-habitats-1',
      narrationText:
        'Millions of years ago, huge animals called dinosaurs roamed the earth. They could not adjust to the cold conditions and died. The process of changing to suit the surroundings is called adaptation. The natural home of an animal is called its habitat. Terrestrial animals like horses, lions and camels live on land, move with legs, and breathe through lungs. Snakes crawl using plates or scales. Polar bears and arctic foxes have fur and fat under the skin to keep warm. Lizards and frogs sleep for several months to protect themselves from the cold — this is called hibernation. Desert animals have thick, less hairy skin.',
    },
    extraPages: [
      {
        intro: 'Aquatic animals & amphibians.',
        paragraphs: [],
        visualBlock: 'sci4-habitats-2',
        narrationText:
          'Aquatic animals like fish, snails, turtles and crabs live in water. They have fins, webbed feet or paddle-like limbs suited for swimming. Fish and crabs have gills to breathe in water. Amphibians like frogs, toads, salamanders and newts live both on land and in water. They have limbs for swimming, moist skin to breathe in water, and lungs to breathe on land.',
      },
      {
        intro: 'Aerial animals & arboreal animals.',
        paragraphs: [],
        visualBlock: 'sci4-aerial-arboreal',
        narrationText:
          'Aerial animals fly in the air using wings. Bats are the only mammals that can fly. Flying animals have light bones, feathers, and a boat-shaped body. Arboreal animals like monkeys, tree lizards, flying squirrels and opossums spend most of their time on trees. They have claws, broad hip girdles, and a monkey has a long curly tail.',
      },
      {
        intro: 'Adaptations for food, camouflage, protection & FactWise.',
        paragraphs: [],
        visualBlock: 'sci4-food-protection',
        narrationText:
          'Herbivores eat plants. Carnivores eat flesh and have tearing teeth. Omnivores like bears, crows and cockroaches eat both plants and animals. Parasites like mosquitoes, leeches, hookworms and bugs live on or inside hosts. Animals protect themselves by fast movement, large size, and camouflage — like zebras, tigers, leopards, arctic foxes, stick insects and leaf insects. FactWise: the tiny sea urchin can bore its way out of a shark stomach!',
      },
      {
        intro: 'Habitat table quiz, field trip & Giant Panda Club!',
        paragraphs: [],
        visualBlock: 'sci4-do-and-learn',
        narrationText:
          'Try completing the habitat table in Activities C! Field Trip G: visit a zoo, wildlife sanctuary or national park. Project H: Giant Pandas live in bamboo forests high in the mountains.',
      },
    ],
    wordMeanings: [
      { term: 'adaptation', meaning: 'process of changing to suit the environment' },
      { term: 'amphibian', meaning: 'animal that lives both on land and in water' },
      { term: 'aerial animals', meaning: 'animals that fly in the air most of the time' },
      { term: 'arboreal animals', meaning: 'animals that spend most of their time on trees' },
      { term: 'carnivores', meaning: 'animals that eat flesh' },
      { term: 'omnivores', meaning: 'animals that eat both plants and flesh' },
      { term: 'parasites', meaning: 'animals that live on or inside the bodies of other animals' },
    ],
    keyPoints: [
      'In the natural world, a plant or an animal adapts or changes itself to suit its surroundings.',
      'Animals can be grouped according to their habitats as a. terrestrial, b. aquatic, c. amphibian, d. aerial, and e. arboreal.',
      'Animals can be grouped as herbivores, carnivores, omnivores and parasites according to their food habits.',
      'Fast movement, large size and merging with the surroundings are three common ways by which animals protect themselves from their enemies.',
    ],
    examples: [
      { title: 'Terrestrial', detail: 'Horse, deer, camel, polar bear', visualEmoji: '🐪' },
      { title: 'Aquatic', detail: 'Fish, turtle, crab', visualEmoji: '🐢' },
      { title: 'Amphibian', detail: 'Frog, toad, salamander', visualEmoji: '🐸' },
      { title: 'Aerial', detail: 'Swallow, bat, eagle, goose', visualEmoji: '🦅' },
      { title: 'Arboreal', detail: 'Monkey, flying squirrel, opossum', visualEmoji: '🐒' },
    ],
    funFact:
      'The sea urchin is just 3 to 10 cm long — when swallowed by a shark, it curls into a spiky ball and bores its way out!',
  },
  {
    id: 'sci-c4-t1-food-digestion',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 1',
    chapterNumber: 5,
    kind: 'chapter',
    title: 'Food and Digestion',
    subtitle: 'Nutrients, balanced diet, digestion, preparing & preserving food',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '🥗',
    storyIntro:
      'All living things need food — what nutrients does food give us, how is it digested, and how do we preserve it?',
    narrationText:
      'Ribbon Term 1, Science Chapter 5: Food and Digestion. Food contains substances called nutrients which provide nourishment to the body — proteins, carbohydrates, fats, vitamins and minerals, plus roughage and water.',
    storyContent: {
      intro: 'Why we need food & nutrients in food.',
      paragraphs: [],
      visualBlock: 'sci5-intro-nutrients',
      narrationText:
        'All living things need food. Food helps us to grow and to stay alive. It gives us energy to work and keeps us fit and healthy. Food contains substances called nutrients which provide nourishment to the body. Food contains nutrients like proteins, carbohydrates, fats, vitamins and minerals. Food also contains roughage and water.',
    },
    extraPages: [
      {
        intro: 'What carbohydrates, fats, proteins, vitamins, minerals, roughage & water do for us.',
        paragraphs: [],
        visualBlock: 'sci5-nutrient-types',
        narrationText:
          'Carbohydrates give us energy to work; sugar and starch are two types of carbohydrates. Fats give us more energy than starch or sugar and help keep our body warm. Foods rich in carbohydrates and fats are energy-giving foods. Proteins help us to grow — they are body-building foods. Vitamins help our body fight diseases. Minerals help in the formation of bones, teeth and blood. Foods rich in vitamins and minerals are protective foods. Roughage is fibre that adds bulk to food. Water makes up three-fourths of our body weight. A balanced diet has the right amounts of all nutrients.',
      },
      {
        intro: 'Digestion of food, the human digestive system & tips for proper digestion.',
        paragraphs: [],
        visualBlock: 'sci5-digestion',
        narrationText:
          'Digestion is the process of breaking down of food into a simpler form. Digestion begins in the mouth where saliva changes insoluble starch into soluble sugar. Food passes through the food pipe into the stomach, a hollow muscular bag that churns food and breaks down proteins. In the small intestine, juices from its walls, liver and pancreas completely digest food, and blood vessels absorb it. The large intestine absorbs extra water, and waste passes out through the anus. FactWise: if our intestines were not coiled but straight, we would be nearly thirty-three feet tall!',
      },
      {
        intro: 'Preparing food & things to remember while cooking.',
        paragraphs: [],
        visualBlock: 'sci5-preparing',
        narrationText:
          'We eat raw as well as cooked food. Wash raw fruits and vegetables properly before eating. Rice and potatoes are boiled, idlis are steamed, puris are fried, and potatoes, brinjals and meat are sometimes roasted. Cooking makes food soft, tasty and easily digestible and kills germs. Remember: do not throw away pulse-soaking water, do not wash vegetables and fruits after cutting them, and do not overcook.',
      },
      {
        intro: 'Methods of preserving food, digestive diagram & balanced meal plates.',
        paragraphs: [],
        visualBlock: 'sci5-preserving',
        narrationText:
          'Preservation is the process of treating food in a way that preserves its value for a long time. Fig. 5.7 shows six methods of preserving food: refrigeration, pickling using salt, drying, jellying using sugar, canning and boiling. Try Activity G to label the digestive system and Life Skills J to compare Plate A and Plate B inside Activities!',
      },
    ],
    wordMeanings: [
      { term: 'nutrients', meaning: 'substances in food which keep us alive and healthy' },
      { term: 'digestion', meaning: 'the process of breaking down of food into a simpler form' },
    ],
    keyPoints: [
      'Food helps us to grow, gives us energy and keeps us healthy.',
      'Carbohydrates and fats give us energy and keep us warm. Proteins help us to grow.',
      'Vitamins and minerals keep us fit and healthy.',
      'Digestion is the process of changing food into a simpler form that can be absorbed and used by the body.',
      'Digestive juices from our mouth, stomach and small intestine help us to digest our food.',
      'Cooking makes food soft, tasty and easily digestible.',
      'Cooked or uncooked food can be preserved in different ways.',
    ],
    examples: [
      { title: 'Energy-giving', detail: 'Carbohydrates & Fats (rice, potato, butter)', visualEmoji: '⚡' },
      { title: 'Body-building', detail: 'Proteins (eggs, fish, pulses, milk)', visualEmoji: '🥚' },
      { title: 'Protective', detail: 'Vitamins & Minerals (fruits & veggies)', visualEmoji: '🥦' },
      { title: 'Preservation', detail: 'Refrigeration, pickling, drying, jellying, canning, boiling', visualEmoji: '🫙' },
    ],
    funFact:
      'If our intestines were not coiled but straight, we would have had to be nearly thirty-three feet tall!',
  },
  {
    id: 'sci-c4-t2-teeth-microbes',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 1,
    kind: 'chapter',
    title: 'Teeth and Microbes',
    subtitle: 'Sets & kinds of teeth, tooth structure, dental care & microbes',
    durationMin: 12,
    xpReward: 60,
    illustrationEmoji: '🦷',
    storyIntro:
      'Clean teeth help us smile, speak clearly and chew food — and tiny microbes live all around us!',
    narrationText:
      'Ribbon Term 2, Science Chapter 1: Teeth and Microbes. Humans have two sets of teeth: 20 milk or temporary teeth, and 32 permanent teeth. A tooth has crown, neck and root, and three layers: enamel, dentine and pulp. Microbes are tiny living things seen only through a microscope.',
    storyContent: {
      intro: 'Get Set, Go! brushing poem & two sets of teeth.',
      paragraphs: [],
      visualBlock: 'sci-t2-c1-sets',
      narrationText:
        'Your teeth are important, they help you to chew, they help you to smile and say How do you do. Be sure to take care of them morning and night, by brushing and flossing, you will keep your teeth bright. A newborn baby has no teeth. By age two-and-a-half, a child has 20 milk or temporary teeth. Between ages six and twelve, 32 permanent teeth replace them: 16 in the upper jaw and 16 in the lower jaw.',
    },
    extraPages: [
      {
        intro: 'Four kinds of teeth & structure of a tooth.',
        paragraphs: [],
        visualBlock: 'sci-t2-c1-kinds-struct',
        narrationText:
          'Incisors are four chisel-shaped front teeth for cutting and biting. Canines are sharp tearing teeth. Premolars are four broad cracking teeth in each jaw, like nutcrackers. Molars are six broad grinding teeth in each jaw. A tooth has three parts: crown, neck and root. Its three layers are hard outer enamel (the hardest substance in our body), middle dentine, and soft inner pulp containing blood vessels and nerves.',
      },
      {
        intro: 'Care of teeth, brushing tips & introduction to microbes.',
        paragraphs: [],
        visualBlock: 'sci-t2-c1-care-microbes',
        narrationText:
          'Bacteria attack stuck food bits and form sticky plaque, leading to tooth decay, bad breath, cavities, toothache, bleeding gums and indigestion. Calcium and Vitamin C keep teeth and gums healthy. Brush every morning and night moving upwards and downwards, use dental floss, rinse after meals, avoid too many sweets and colas, and visit your dentist regularly. Microbes are tiny living things seen only through a microscope and grow rapidly with warmth, moisture, food and air. Disease-causing microbes are called germs.',
      },
      {
        intro: 'Viruses, protozoa, fungi, useful microbes & crossword.',
        paragraphs: [],
        visualBlock: 'sci-t2-c1-microbes-useful',
        narrationText:
          'FactWise: microbes are the oldest form of life on earth and most do not cause disease. Viruses are smaller than bacteria and cause chickenpox, flu, polio, dengue and common cold. Protozoa cause malaria and dysentery. Fungi cause ringworm and athlete’s foot. Useful microbes include yeast (makes bread soft) and helpful bacteria that turn milk into curd, produce vitamins, rot dead matter, and help digest roughage in animals.',
      },
    ],
    wordMeanings: [
      { term: 'decaying', meaning: 'here, germs infecting and weakening a tooth' },
      { term: 'dental floss', meaning: 'a silk thread used for cleaning between the teeth' },
      { term: 'microbes', meaning: 'tiny living things that can be seen only through a microscope' },
    ],
    keyPoints: [
      'Good teeth a. make us look good, b. help us to speak clearly and c. help us to chew.',
      'Humans have two sets of teeth – milk teeth and permanent teeth.',
      'There are 20 teeth in the set of milk teeth and 32 teeth in the set of permanent teeth.',
      'A tooth has three parts – crown, neck and root.',
      'A tooth has three layers – enamel, dentine and pulp.',
      'Tooth decay results in bad breath, bleeding of gums and indigestion.',
      'Microbes are very small living things that can be seen only through a microscope.',
      'Some microbes are harmful as they cause diseases. Disease-causing microbes are called germs. Some microbes are useful.',
    ],
    examples: [
      { title: 'Incisors & Canines', detail: 'Cutting/biting & tearing teeth', visualEmoji: '✂️' },
      { title: 'Premolars & Molars', detail: 'Cracking & grinding teeth', visualEmoji: '🦷' },
      { title: 'Tooth Layers', detail: 'Enamel, dentine & pulp', visualEmoji: '✨' },
      { title: '4 Microbes', detail: 'Bacteria, viruses, protozoa & fungi', visualEmoji: '🔬' },
    ],
    funFact:
      'Enamel is the hardest substance in our body — and microbes are the oldest form of life on earth!',
  },
  {
    id: 'sci-c4-t2-safety-first',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 2,
    kind: 'chapter',
    title: 'Safety First',
    subtitle: 'Safety at home, school, playground, road & first aid',
    durationMin: 10,
    xpReward: 55,
    illustrationEmoji: '🩹',
    storyIntro:
      'Accidents can be avoided when we follow safety rules — and knowing first aid can save lives!',
    narrationText:
      'Ribbon Term 2, Science Chapter 2: Safety First. Accidents cause harm to life and property. Follow safety rules at home, school, on the playground, in the swimming pool, and on the road. Always remember: Prevention is better than cure.',
    storyContent: {
      intro: 'Safety at home: slipping on the floor.',
      paragraphs: [],
      visualBlock: 'sci-t2-c2-home-1',
      narrationText:
        'Accidents cause harm to life and property, pain and suffering. They can be avoided by following safety rules at home, at school, on the playground and on the road. Common injuries at home are slipping on the floor, burns, electric shocks and chemical poisoning. Keep floors clean and dry, do not leave toys on the floor, and use a step ladder or stool to reach high places.',
    },
    extraPages: [
      {
        intro: 'Burns, electric shocks, poisoning & safety at school.',
        paragraphs: [],
        visualBlock: 'sci-t2-c2-home-2',
        narrationText:
          'Never wear synthetic clothes in the kitchen as they catch fire easily. Turn off gas stoves when not in use and check gas pipes regularly. Do not touch electrical fittings with wet hands, stay away from running table fans or heaters, and turn off the main switch or MCB if there is an electric shock or spark. Label poisonous chemicals, keep them away from eatables, and never take medicine without asking an adult. At school, do not rush on stairs, climb desks or slide down railings.',
      },
      {
        intro: 'Playground, swimming pool & road safety.',
        paragraphs: [],
        visualBlock: 'sci-t2-c2-pool-road',
        narrationText:
          'On the playground, follow the rules of the game and wait for your turn at rides. Use a swimming tube if you are not an expert swimmer and always swim in the presence of an adult. On the road, walk on the footpath, cross only at the zebra crossing after looking right, left and right again when traffic stops, and never rush.',
      },
      {
        intro: 'First aid for cuts, fainting, insect bites & burns.',
        paragraphs: [],
        visualBlock: 'sci-t2-c2-first-aid',
        narrationText:
          'First aid is the medical help given to an injured person before proper medical aid arrives. Be calm and keep the person comfortable. For minor cuts: wash with water, apply antiseptic cream, bandage bleeding wounds, keep away dirt and flies, and call a doctor. If someone faints: lay them with head lower than the body, allow fresh air, loosen clothes, and sprinkle cold water. For insect bites: wash with soap and water and apply ice. For minor burns: wash with cold running water, put an ice pack, and apply antiseptic cream. Always remember: Prevention is better than cure.',
      },
    ],
    wordMeanings: [
      { term: 'electrical appliances', meaning: 'gadgets, like toasters and irons, which run on electricity' },
    ],
    keyPoints: [
      'Accidents cause harm to life and damage to property. They also cause pain and suffering.',
      'Follow safety rules to avoid accidents.',
      'Accidents at home include slipping on the floor, burns, electric shocks and poisoning.',
      'Bleeding wounds, fainting, insect bites, snake bites and burns are a few emergencies that need first aid.',
    ],
    examples: [
      { title: 'Kitchen Safety', detail: 'Avoid synthetic clothes; turn off gas', visualEmoji: '🔥' },
      { title: 'Electric Safety', detail: 'Dry hands; turn off MCB if spark', visualEmoji: '⚡' },
      { title: 'Road Safety', detail: 'Footpath & zebra crossing', visualEmoji: '🚶' },
      { title: 'First Aid', detail: 'Cuts, burns, fainting & insect bites', visualEmoji: '🩹' },
    ],
    funFact: 'Always remember: “Prevention is better than cure!” — and never take medicine without checking its expiry date.',
  },
  {
    id: 'sci-c4-t2-clothes-wear',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 3,
    kind: 'chapter',
    title: 'The Right Clothes to Wear',
    subtitle: 'Natural & synthetic fibres, traditional wear, uniforms & care of clothes',
    durationMin: 10,
    xpReward: 55,
    illustrationEmoji: '👕',
    storyIntro:
      'Clothes are as important to us as a house — how do we choose and care for the right clothes?',
    narrationText:
      'Ribbon Term 2, Science Chapter 3: The Right Clothes to Wear. Clothes protect us from dust, heat, cold, rain and insect bites. They are made from natural fibres (cotton, jute, linen, wool, silk, fur) or synthetic fibres (nylon, rayon, polyester).',
    storyContent: {
      intro: 'Get Set, Go! & early humans and clothes across seasons.',
      paragraphs: [],
      visualBlock: 'sci-t2-c3-intro',
      narrationText:
        'Long ago, when humans lived in caves, they used animal skin, leaves and the bark of trees to cover themselves. Gradually they learnt the art of weaving and stitching clothes. We need clothes all the time: for home, school, play, parties, sleeping, and different seasons. Clothes are as important to us as a house.',
    },
    extraPages: [
      {
        intro: 'Why we need clothes, natural fibres & synthetic fibres.',
        paragraphs: [],
        visualBlock: 'sci-t2-c3-fibres',
        narrationText:
          'Clothes make us look smart and protect us from dust, heat, cold, rain and insect bites. Natural fibres come from plants (cotton, jute, linen) or animals (wool, silk, fur). Synthetic fibres like nylon, rayon and polyester are prepared artificially and are stretchable, waterproof, wrinkle-free and non-porous. In hot weather, white or light-coloured cotton clothes keep us cool.',
      },
      {
        intro: 'Regional, traditional & workplace clothes.',
        paragraphs: [],
        visualBlock: 'sci-t2-c3-regions-work',
        narrationText:
          'In cold weather, woollen clothes prevent body heat from escaping. People in different regions wear traditional clothes suited to climate and custom — like saree in India and kimono in Japan. Doctors and nurses wear white coats, factory workers wear overalls, soldiers wear uniforms made from tough material, and students wear school uniforms.',
      },
      {
        intro: 'Socks and shoes, care & storing of clothes & Indian states puzzle.',
        paragraphs: [],
        visualBlock: 'sci-t2-c3-care',
        narrationText:
          'Socks and shoes protect our feet from dust, heat, cold, germs and worms. Never wear wet or dirty socks or tight shoes. Wash dirty clothes with soap or detergent, dry in the sun, iron them, and mend tears in time. Disinfect a patient’s clothes with antiseptic solution. Store silk and woollen clothes with mothballs or dried neem leaves to keep insects away. Try Fun To Do F to identify the four Indian states inside Activities!',
      },
    ],
    wordMeanings: [
      { term: 'waterproof', meaning: 'through which water cannot pass' },
      { term: 'non-porous', meaning: 'something that does not allow water or air to pass through it' },
      { term: 'overall', meaning: 'a single piece of clothing that covers a person from the head or neck to the feet' },
      { term: 'disinfected', meaning: 'freed from germs' },
    ],
    keyPoints: [
      'Clothes protect us from dust, heat, cold, rain and insect bites.',
      'We must wear clothes that are suited to the climate.',
      'Shoes and socks protect our feet from dust, heat, cold and infection.',
      'Clean clothes make us look smart and keep us healthy.',
      'Regular washing and proper storing of clothes make them last longer.',
    ],
    examples: [
      { title: 'Plant Fibres', detail: 'Cotton, jute & linen', visualEmoji: '🌿' },
      { title: 'Animal Fibres', detail: 'Wool, silk & fur', visualEmoji: '🧶' },
      { title: 'Synthetic Fibres', detail: 'Nylon, rayon & polyester', visualEmoji: '👗' },
      { title: 'Storage Care', detail: 'Mothballs or dried neem leaves', visualEmoji: '🍃' },
    ],
    funFact: 'Remember: “A stitch in time saves nine!” — mending tears early makes clothes last longer.',
  },
  {
    id: 'sci-c4-t2-air-water-weather',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 2',
    chapterNumber: 4,
    kind: 'chapter',
    title: 'Air, Water and Weather',
    subtitle: 'Sun, winds, land & sea breeze, evaporation, purification, underground water & Revision Worksheet',
    durationMin: 14,
    xpReward: 65,
    illustrationEmoji: '🌤️',
    storyIntro:
      'Why does a sunny day suddenly turn rainy? Discover how the sun drives winds, breezes, clouds, rain and clean drinking water!',
    narrationText:
      'Ribbon Term 2, Science Chapter 4: Air, Water and Weather. The sun causes changes in weather. Warm air rises and cooler air moves in to take its place. Water changes into vapour by evaporation and back into drops by condensation.',
    storyContent: {
      intro: 'Get Set, Go! weather words, the sun, wind & hot/cold air experiments.',
      paragraphs: [],
      visualBlock: 'sci-t2-c4-sun-air',
      narrationText:
        'It is the sun which causes changes in the weather. Weather is the condition of the atmosphere surrounding us at a particular time. In India, winter, summer and rainy season are the three main seasons. Noon is the hottest part of the day because the sun is overhead and its rays fall straight. Warm air is lighter and rises up; cool air is heavier and moves in to take its place, causing wind to blow. Experiment 1 shows a candle flame always burns upwards. Experiment 2 shows hot air always rises up.',
    },
    extraPages: [
      {
        intro: 'Air currents, sand vs water experiment, sea breeze & land breeze.',
        paragraphs: [],
        visualBlock: 'sci-t2-c4-breeze',
        narrationText:
          'Experiment 3 shows air currents formed inside a box with two chimneys. Experiment 4 shows sand absorbs heat faster than water and cools down faster too. During the day, a cool sea breeze blows towards the land. At night, a cool land breeze blows towards the sea.',
      },
      {
        intro: 'Evaporation, condensation & forms of water in nature.',
        paragraphs: [],
        visualBlock: 'sci-t2-c4-water-forms',
        narrationText:
          'Evaporation is water changing into water vapour on heating. It is faster when there is strong wind, a large exposed surface, high temperature and dry air. Condensation is water vapour changing into water on cooling. In nature, we see fog, dew, frost, hail and snow.',
      },
      {
        intro: 'Impurities, purification of water & underground water.',
        paragraphs: [],
        visualBlock: 'sci-t2-c4-purify-ground',
        narrationText:
          'Water contains insoluble impurities, soluble impurities and disease-causing germs. Insoluble impurities are removed by sedimentation, decantation and filtration. Germs are killed by chlorination, bleaching powder, potassium permanganate (for wells) and boiling (safest method). Rainwater seeps through soil and porous rocks to collect underground; its level is called the water table.',
      },
      {
        intro: 'Experiments F & G, Crossword H, Values J & Term 2 Revision Worksheet.',
        paragraphs: [],
        visualBlock: 'sci-t2-c4-do-learn',
        narrationText:
          'Try Experiment F (evaporation under a fan), Activity G (comparing cloth, strainer and filter paper), Crossword H, Values J, and the complete Term 2 Revision Worksheet inside Activities!',
      },
    ],
    wordMeanings: [
      { term: 'humid', meaning: 'when you feel sticky and sweat doesn’t dry; it is humid because there is a lot of moisture in the air' },
      { term: 'evaporation', meaning: 'water changing into water vapour on heating' },
      { term: 'condensation', meaning: 'water vapour changing into water on cooling' },
      { term: 'sedimentation', meaning: 'settling down of heavy insoluble impurities in a liquid' },
      { term: 'decantation', meaning: 'gently pouring liquid into another vessel after sedimentation' },
      { term: 'filtration', meaning: 'purifying impure liquid by straining' },
    ],
    keyPoints: [
      'The sun causes changes in weather. It affects the temperature and causes winds to blow.',
      'Air currents are set up when warm air rises and cooler air takes its place.',
      'Land gets heated faster than water. It cools down faster too.',
      'On heating, liquid water changes into water vapour. This is called evaporation.',
      'On cooling, water vapour changes into liquid water. This is called condensation.',
      'In nature, the effect of evaporation and condensation of water is seen as rain, dew, frost, fog, hail and snow.',
      'Water has soluble impurities, insoluble impurities and disease-causing germs.',
      'Insoluble impurities are removed by sedimentation and decantation, and filtration.',
    ],
    examples: [
      { title: 'Sea Breeze', detail: 'Day · Sea → Land', visualEmoji: '🌊' },
      { title: 'Land Breeze', detail: 'Night · Land → Sea', visualEmoji: '🌙' },
      { title: 'Forms of Water', detail: 'Fog, dew, frost, hail & snow', visualEmoji: '❄️' },
      { title: 'Purification', detail: 'Sedimentation, filtration, boiling & chlorination', visualEmoji: '🚰' },
    ],
    funFact: 'The safest method of purifying water is to boil it, as boiling destroys germs!',
  },
  {
    id: 'sci-c4-t3-earth-and-neighbours',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 1,
    kind: 'chapter',
    title: 'The Earth and Its Neighbours',
    subtitle: 'Stars, planets, solar system, Earth layers, volcanoes, seasons & Indian festivals',
    durationMin: 15,
    xpReward: 70,
    illustrationEmoji: '🪐',
    storyIntro:
      'Look up at the night sky! Travel from twinkling stars and the Milky Way to all eight planets, inside Earth’s glowing core, and around the Sun to discover why seasons change.',
    narrationText:
      'Ribbon Term 3, Science Chapter 1: The Earth and Its Neighbours. Stars are huge balls of gases that give off their own heat and light. The Sun and the eight planets revolving around it along with their satellites make up the solar system.',
    storyContent: {
      intro: 'The Sky, Stars, Constellations, Milky Way & Planets (page 99).',
      paragraphs: [],
      visualBlock: 'sci-t3-c1-sky-stars',
      narrationText:
        'The sky is full of heavenly objects. You can see the Sun in the day sky, and the Moon and innumerable twinkling stars at night. A star is a huge ball of gases that gives out light and heat. Patterns of stars are called constellations. Our Milky Way Galaxy is spiral-shaped and has billions of stars. The Earth on which we live is a planet; it does not have light or heat of its own.',
    },
    extraPages: [
      {
        intro: 'Planets, Orbits, Satellites & Our Solar System (page 100).',
        paragraphs: [],
        visualBlock: 'sci-t3-c1-solar-system',
        narrationText:
          'When the sun’s light falls upon the Earth it shines. Eight planets move around the Sun in fixed circular paths known as orbits. Mars is called the Red Planet. Venus is called the morning star or evening star. Uranus and Neptune can be seen only through a telescope. Satellites are small heavenly bodies that revolve around planets. The Sun, the eight planets and their satellites make up the solar system.',
      },
      {
        intro: 'More About Planets table, FactWise Venus & Our Planet Earth (page 101).',
        paragraphs: [],
        visualBlock: 'sci-t3-c1-more-planets',
        narrationText:
          'Mercury (Budh) is first with 0 satellites; Venus (Shukra) second with 0; Earth (Prithvi) third with 1; Mars (Mangal) fourth with 2; Jupiter (Brihaspati) fifth with 79; Saturn (Shani) sixth with 82; Uranus (Arun) seventh with 27; Neptune (Varun) eighth with 14. Venus is covered with thick white clouds that trap heat, making its rocks hotter than boiling water.',
      },
      {
        intro: 'Layers of the Earth, Volcanoes & Movements of the Earth (page 102).',
        paragraphs: [],
        visualBlock: 'sci-t3-c1-earth-layers',
        narrationText:
          'Today the Earth is like a half-boiled egg: its outer hard surface is the crust, inside is the hot molten core, and between them is the solid mantle. Volcanoes can be active, dormant or extinct. The axis runs through the North Pole and South Pole, and the equator divides the Earth into two equal halves.',
      },
      {
        intro: 'Seasons, Tilted Axis & Festivals and the Heavenly Bodies (pages 104–105).',
        paragraphs: [],
        visualBlock: 'sci-t3-c1-seasons-festivals',
        narrationText:
          'When the North Pole is towards the Sun, it is summer in the Northern Hemisphere and winter in the Southern Hemisphere. When the North Pole is turned away, it is winter in the Northern Hemisphere and summer in the Southern Hemisphere. Seasons are caused by the tilted axis of the Earth and the revolution of the Earth. Many festivals like Eid, Holi, Pongal, Ugadi, Baisakhi and Bihu are linked to heavenly bodies and seasons.',
      },
      {
        intro: 'Do and Learn: Project F, Fun To Do G, Science Online H & Life Skills I (page 107).',
        paragraphs: [],
        visualBlock: 'sci-t3-c1-do-learn',
        narrationText:
          'Try making a solar system chart in nine teams, act out the cycle of day and night, visit rsgr.in/ri-sc-4-4 to learn more about planets and satellites, and answer the Life Skills festival activity inside Activities!',
      },
    ],
    wordMeanings: [
      { term: 'star', meaning: 'a heavenly body having its own heat and light' },
      { term: 'planet', meaning: 'a heavenly body with no heat or light of its own' },
      { term: 'hemisphere', meaning: 'one half of a sphere, here, the Earth' },
      { term: 'rotation', meaning: 'spinning of the Earth on its axis' },
      { term: 'revolution', meaning: 'movement of the Earth around the Sun' },
    ],
    keyPoints: [
      'A star is a huge ball of gases. A star gives off its own heat and light.',
      'Constellations are groups of stars which appear in definite patterns.',
      'A planet is a heavenly body that moves around the Sun in a fixed orbit. It reflects the Sun’s light which falls on it.',
      'Including the Earth, there are eight planets that orbit around the Sun. The Sun, the eight planets and their natural satellites form the solar system.',
      'Satellites are small heavenly bodies that revolve around planets. The Moon is the Earth’s natural satellite.',
      'Seasons are caused due to the Earth’s tilted axis and its revolution around the Sun.',
    ],
    examples: [
      { title: 'Inner Planets', detail: 'Mercury, Venus, Earth & Mars', visualEmoji: '🔴' },
      { title: 'Outer Planets', detail: 'Jupiter, Saturn, Uranus & Neptune', visualEmoji: '🪐' },
      { title: 'Earth Layers', detail: 'Crust, mantle & core', visualEmoji: '🌋' },
      { title: 'Seasons & Festivals', detail: 'Holi, Eid-ul-Fitr, Pongal, Ugadi, Baisakhi & Bihu', visualEmoji: '🪔' },
    ],
    funFact: 'Venus rotates backwards, so on Venus the sun rises in the west and sets in the east!',
  },
  {
    id: 'sci-c4-t3-solids-liquids-gases',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 2,
    kind: 'chapter',
    title: 'Solids, Liquids and Gases',
    subtitle: 'Matter, molecules, interchangeable states, solute, solvent & solution',
    durationMin: 12,
    xpReward: 65,
    illustrationEmoji: '🧪',
    storyIntro:
      'Why does a pencil stay hard while milk pours and perfume fills a whole room? Zoom inside matter to see how tiny molecules behave!',
    narrationText:
      'Ribbon Term 3, Science Chapter 2: Solids, Liquids and Gases. Matter is anything that occupies space and has weight. All matter is made up of tiny molecules and exists in three interchangeable states: solid, liquid and gas.',
    storyContent: {
      intro: 'What is Matter?, Molecules & States of Matter (page 108).',
      paragraphs: [],
      visualBlock: 'sci-t3-c2-matter',
      narrationText:
        'Things around us are made of different materials like wood, glass, metal, paper and plastic. Matter is anything that occupies space and has weight. All matter is made up of molecules, the smallest substances in matter that can exist independently. Matter exists in three states: solid, liquid and gas.',
    },
    extraPages: [
      {
        intro: 'Properties of Solids, Liquids & Gases + Experiment 1 (page 109).',
        paragraphs: [],
        visualBlock: 'sci-t3-c2-states',
        narrationText:
          'Solids have tightly packed molecules, so they have a fixed shape and fixed volume. Liquids have loosely packed molecules, so they have no fixed shape and can be poured, but keep a fixed volume. Gases have very loosely packed molecules, so they have no fixed shape or volume and flow easily. Solid, liquid and gas are interchangeable states.',
      },
      {
        intro: 'Experiment 2, Fig. 2.2 Interchangeable States, Wax Candle & Checkpoint (page 110).',
        paragraphs: [],
        visualBlock: 'sci-t3-c2-interchange',
        narrationText:
          'One form of matter can be changed into another by heating or cooling: ice heats to water, water heats to water vapour, water vapour cools to water, and water cools to ice. Solid wax also melts when heated.',
      },
      {
        intro: 'Dissolving Solids in Water, Solute, Solvent, Solution & Experiments 3–4 (page 111).',
        paragraphs: [],
        visualBlock: 'sci-t3-c2-dissolving',
        narrationText:
          'When sugar dissolves in water, sugar is the solute, water is the solvent, and sweet water is the solution. Sugar molecules scatter into the empty spaces between water molecules, so the volume of the solution remains almost the same as the volume of the solvent.',
      },
      {
        intro: 'Do and Learn: Experiment G & Field Trip H (page 113).',
        paragraphs: [],
        visualBlock: 'sci-t3-c2-do-learn',
        narrationText:
          'Try Experiment G with four tumblers of sugar, sand, salt and chalk powder inside Activities, and learn how an ice factory makes ice!',
      },
    ],
    wordMeanings: [
      { term: 'material', meaning: 'a substance that things can be made from' },
      { term: 'molecules', meaning: 'tiny particles that make up matter' },
      { term: 'volume', meaning: 'the space occupied by a solid, liquid or gas' },
    ],
    keyPoints: [
      'Matter occupies space and has weight.',
      'Matter is found in three states – solid, liquid and gas.',
      'A solid substance that dissolves in a liquid is called a solute.',
      'The liquid in which a solid dissolves is called a solvent.',
      'The solute and the solvent together form a solution.',
    ],
    examples: [
      { title: 'Solids', detail: 'Pencil, book, chair, stone, candle', visualEmoji: '🧱' },
      { title: 'Liquids', detail: 'Milk, water, tea, ink', visualEmoji: '🥛' },
      { title: 'Gases', detail: 'Air, oxygen, smoke, perfume vapour', visualEmoji: '💨' },
      { title: 'Solution', detail: 'Sugar (solute) + Water (solvent)', visualEmoji: '🧪' },
    ],
    funFact: 'Dissolving sugar in water does not raise the water level because sugar molecules tuck into empty spaces between water molecules!',
  },
  {
    id: 'sci-c4-t3-force-work-energy',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 3,
    kind: 'chapter',
    title: 'Force, Work and Energy',
    subtitle: 'Types of force, work, simple machines & sources of energy',
    durationMin: 14,
    xpReward: 70,
    illustrationEmoji: '⚡',
    storyIntro:
      'From hitting a cricket ball to lifting loads with pulleys and powering homes with sunlight — discover how force, work, simple machines and energy move our world!',
    narrationText:
      'Ribbon Term 3, Science Chapter 3: Force, Work and Energy. Force is a push or pull that can move a body, stop a moving body or change its direction. Work is done when force moves an object through a distance. Simple machines make work easier, and energy is the ability to do work.',
    storyContent: {
      intro: 'Force & Types of Force (pages 114–115).',
      paragraphs: [],
      visualBlock: 'sci-t3-c3-force',
      narrationText:
        'Force is used to move a body, stop a moving body and change the direction of a moving body. Different types of force include muscular force, mechanical force, elastic force, gravitational force and frictional force.',
    },
    extraPages: [
      {
        intro: 'Work & Simple Machines: Lever, Pulley, Wheel and Axle, Inclined Plane (page 115).',
        paragraphs: [],
        visualBlock: 'sci-t3-c3-work',
        narrationText:
          'When we use force on an object and the object moves through a distance, work is done. Simple machines such as the lever, pulley, wheel and axle, inclined plane, screw and wedge help us do work faster, with less effort, or by changing the direction of force.',
      },
      {
        intro: 'Simple Machines Examples, Screw, Wedge, Experiment 1 & Energy (page 116).',
        paragraphs: [],
        visualBlock: 'sci-t3-c3-machines',
        narrationText:
          'A screw is an inclined plane wound around a rod and holds things together. A wedge is shaped like two inclined planes attached back to back and cuts hard objects. Energy is the ability to do work.',
      },
      {
        intro: 'Sources of Energy & Different Forms of Energy (pages 117–118).',
        paragraphs: [],
        visualBlock: 'sci-t3-c3-energy',
        narrationText:
          'Most of our energy comes from the sun. We also get energy from wind, water, atoms and the hot interior of the earth, called geothermal energy. Energy can be changed from one form to another.',
      },
      {
        intro: 'Words to Know, Quick Recap, Project E & Life Skills F (pages 118–119).',
        paragraphs: [],
        visualBlock: 'sci-t3-c3-do-learn',
        narrationText:
          'Review the key terms force, work, machine and energy, try the energy exhibition project, and practice saving electricity in daily life!',
      },
    ],
    wordMeanings: [
      { term: 'force', meaning: 'a push or a pull that makes a body move or stop moving' },
      { term: 'work', meaning: 'when force is applied on a body to make it move through a distance' },
      { term: 'machine', meaning: 'a tool that makes work easy' },
      { term: 'energy', meaning: 'the ability to do work' },
    ],
    keyPoints: [
      'Force can move a body, stop a moving body and change the direction of a moving body.',
      'Force is applied to push or pull something.',
      'Work is done when force moves an object through a certain distance.',
      'Work is made easier by using tools. These tools are called simple machines.',
      'Energy is the ability to do work.',
    ],
    examples: [
      { title: 'Types of Force', detail: 'Muscular, mechanical, elastic, gravitational, frictional', visualEmoji: '💪' },
      { title: 'Simple Machines', detail: 'Lever, pulley, wheel and axle, inclined plane, screw, wedge', visualEmoji: '⚙️' },
      { title: 'Sources of Energy', detail: 'Sun (solar), wind, water, atom, geothermal', visualEmoji: '☀️' },
      { title: 'Energy Change', detail: 'Electric motor: electrical → mechanical; Drum: muscular → sound', visualEmoji: '🥁' },
    ],
    funFact: 'Standing still all day with a heavy load on your head counts as zero scientific work because the load does not move through a distance!',
  },
  {
    id: 'sci-c4-t3-clean-world',
    subjectId: 'science',
    classLevel: 4,
    term: 'Ribbon Term 3',
    chapterNumber: 4,
    kind: 'chapter',
    title: 'A Clean World',
    subtitle: 'Pollution, biodegradable & non-biodegradable waste, reuse & recycle',
    durationMin: 14,
    xpReward: 70,
    illustrationEmoji: '🌍',
    storyIntro:
      'What makes our air, water and land dirty, and how can we protect our planet? Learn the four types of pollution, waste types and smart recycling habits!',
    narrationText:
      'Ribbon Term 3, Science Chapter 4: A Clean World. Our environment includes all living and non-living things surrounding us. Pollution means the presence of harmful substances in air, water and land. We must segregate biodegradable and non-biodegradable waste and say no to plastic bags.',
    storyContent: {
      intro: 'Our Environment & Pollution (page 120).',
      paragraphs: [],
      visualBlock: 'sci-t3-c4-environment',
      narrationText:
        'The environment includes all living and non-living things surrounding us. Rising population leads to cutting trees, more factories and more vehicles. Pollution means the presence of harmful substances in air, water and land, called pollutants.',
    },
    extraPages: [
      {
        intro: 'Types of Pollution: Air, Water, Land & Noise + Checkpoint (pages 121–122).',
        paragraphs: [],
        visualBlock: 'sci-t3-c4-pollution-types',
        narrationText:
          'There are four main types of pollution: air pollution from smoke and gases, water pollution from waste and chemicals, land pollution from domestic, industrial and agricultural waste, and noise pollution from loudspeakers, vehicles and machines.',
      },
      {
        intro: 'Types of Waste & Preventing Pollution (page 122).',
        paragraphs: [],
        visualBlock: 'sci-t3-c4-waste',
        narrationText:
          'Biodegradable waste like fruit peels, paper and wood decomposes into the soil. Non-biodegradable waste like plastic, metal, glass and rubber never rots. Separating wet and dry waste and using CNG or LPG helps prevent pollution.',
      },
      {
        intro: 'Reuse or Recycle, Words to Know & Quick Recap (page 123).',
        paragraphs: [],
        visualBlock: 'sci-t3-c4-recycle',
        narrationText:
          'Say no to plastic bags and carry paper or jute bags. Plastics that can be recycled carry the universal recycling symbol.',
      },
      {
        intro: 'Do and Learn: Recycling Paper, Project G & Values I (page 125).',
        paragraphs: [],
        visualBlock: 'sci-t3-c4-do-learn',
        narrationText:
          'Try making recycled paper from old newspaper with an adult, collect pollution pictures for a chart, and donate old clothes to help others!',
      },
    ],
    wordMeanings: [
      { term: 'biodegradable waste', meaning: 'waste that decomposes or rots and gets mixed with the soil' },
      { term: 'non-biodegradable waste', meaning: 'waste that never rots or decomposes' },
    ],
    keyPoints: [
      'Our environment includes everything that surrounds us.',
      'Pollution means the presence of harmful substances in air, water and land.',
      'Air pollution is caused by smoke and poisonous gases from vehicles and industrial units.',
      'Water pollution is caused by the disposal of waste from living things, industries and agricultural fields into water.',
      'Land pollution is caused by the disposal of domestic, industrial and agricultural waste on land.',
      'Noise pollution is caused by loudspeakers, music systems, vehicles and machines.',
      'As responsible citizens we must help panchayats, municipalities and corporations to reduce pollution. Say ‘No’ to plastic.',
    ],
    examples: [
      { title: 'Air Pollution', detail: 'Smoke from factories, coal, petrol, diesel', visualEmoji: '🏭' },
      { title: 'Water Pollution', detail: 'Soapy waste, sewage, fertilizers, chemicals', visualEmoji: '💧' },
      { title: 'Biodegradable', detail: 'Fruit peels, vegetable peels, paper, wood', visualEmoji: '🍂' },
      { title: 'Non-biodegradable', detail: 'Plastic, metal, glass, rubber', visualEmoji: '♻️' },
    ],
    funFact: 'Wet waste can be turned into nutrient-rich manure or compost inside decomposing pits instead of polluting landfills!',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'ch1-q1',
    subjectId: 'english',
    classLevel: 4,
    chapterTitle: 'The Demon and the Dancer',
    prompt: 'Bhasmasura got his name because',
    visualEmoji: '🔥',
    hint: 'Think about what happened whenever he placed his hand on someone’s head.',
    options: [
      'he was a good dancer.',
      'everything he touched turned to ashes.',
      'he was the king of fire and ashes.',
    ],
    correctIndex: 1,
    explanation: 'Whatever Bhasmasura touched turned to ashes — so he became Bhasmasura, the demon of ashes.',
    xp: 20,
  },
  {
    id: 'ch1-q2',
    subjectId: 'english',
    classLevel: 4,
    chapterTitle: 'The Demon and the Dancer',
    prompt: 'In order to defeat Bhasmasura, the young dancer used her',
    visualEmoji: '💃',
    hint: 'She got him to copy her dance steps.',
    options: ['physical strength.', 'intelligence.', 'magic.'],
    correctIndex: 1,
    explanation: 'She cleverly used her intelligence to defeat Bhasmasura.',
    xp: 20,
  },
  {
    id: 'ch2-q1',
    subjectId: 'english',
    classLevel: 4,
    chapterTitle: 'An Adventure',
    prompt: 'At the entrance to the cave, Seema found',
    visualEmoji: '📄',
    hint: 'It had “CLP” written on it.',
    options: ['Arun.', 'a piece of paper.', 'a smuggler.'],
    correctIndex: 1,
    explanation: 'Seema found a torn, crumpled piece of paper on the ground.',
    xp: 20,
  },
  {
    id: 'ch2-q2',
    subjectId: 'english',
    classLevel: 4,
    chapterTitle: 'An Adventure',
    prompt: 'The man they found near the dry river bed was a',
    visualEmoji: '👮',
    hint: 'He was in plain clothes following a gang of smugglers.',
    options: ['policeman.', 'smuggler.', 'thief.'],
    correctIndex: 0,
    explanation: 'He was a police officer in plain clothes!',
    xp: 20,
  },
  {
    id: 'ch3-q1',
    subjectId: 'english',
    classLevel: 4,
    chapterTitle: 'The Lake of the Moon',
    prompt: 'The little rabbit told the Elephant King that he brought a message from',
    visualEmoji: '🌕',
    hint: 'Whose reflection moved in the lake water?',
    options: ['the Rabbit King.', 'the mighty Moon.'],
    correctIndex: 1,
    explanation: 'The clever rabbit pretended to bring a message from the mighty Moon.',
    xp: 20,
  },
  {
    id: 'ch3-q2',
    subjectId: 'english',
    classLevel: 4,
    chapterTitle: 'The Lake of the Moon',
    prompt: 'When he heard the Moon’s message, the elephant felt very',
    visualEmoji: '🐘',
    hint: 'He wanted to ask the Moon’s forgiveness.',
    options: ['angry.', 'happy.', 'sorry.'],
    correctIndex: 2,
    explanation: 'The Elephant King felt very sorry and promised not to hurt any more rabbits.',
    xp: 20,
  },
];

export const COMPETITIONS: CompetitionEvent[] = [];

export const LEADERBOARD: LeaderboardEntry[] = [];

export const BADGES: BadgeItem[] = [
  { id: 'b1', title: 'First Chapter', description: 'Complete your first chapter', emoji: '📖', unlocked: false, bgColor: '#EEF6F1' },
  { id: 'b2', title: 'Quiz Starter', description: 'Finish your first activity quiz', emoji: '🎯', unlocked: false, bgColor: '#FEF9E6' },
  { id: 'b3', title: 'Term 3 Reader', description: 'Complete all 3 Ribbon Term 3 stories', emoji: '🌟', unlocked: false, bgColor: '#ECF4FD' },
  { id: 'b4', title: 'Challenge Winner', description: 'Win a friendly chapter challenge', emoji: '⚔️', unlocked: false, bgColor: '#EFF7F6' },
];

export const AI_TUTOR_QUICK_PROMPTS = [
  'Who is Bhasmasura?',
  'What happened in An Adventure?',
  'How did the rabbit save the rabbits?',
  'Explain ie vs ei spelling rule',
  'What is the difference between listen and hear?',
];

export function getTutorResponse(question: string, classLevel: number): { text: string; topicTag: string } {
  const q = question.toLowerCase();

  if (Number(classLevel) !== 4) {
    return {
      topicTag: `Class ${classLevel} Buddy`,
      text: `I only answer questions from your Class ${classLevel} chapters. Try asking about a topic from your Class ${classLevel} lessons in Learn!`,
    };
  }

  if (q.includes('bhasmasura') || q.includes('demon') || q.includes('dancer') || q.includes('midas')) {
    return {
      topicTag: 'Ch 1 · The Demon and the Dancer',
      text: `Bhasmasura was a clever demon who prayed hard for power. He wished that anyone whose head he touched would turn to ashes. A clever young dancer copied dance steps with him until he put his own hand on his head and turned into ashes!`,
    };
  }
  if (q.includes('adventure') || q.includes('seema') || q.includes('arun') || q.includes('smuggler') || q.includes('clp')) {
    return {
      topicTag: 'Ch 2 · An Adventure',
      text: `In Vishnupur, twins Seema and Arun found a torn paper reading “CLP” — really “HELP”! Following the clue to Meena Bazaar’s secret passage, they rescued a tied-up police officer in plain clothes who was tracking smugglers.`,
    };
  }
  if (q.includes('rabbit') || q.includes('elephant') || q.includes('moon') || q.includes('lake')) {
    return {
      topicTag: 'Ch 3 · The Lake of the Moon',
      text: `A small clever rabbit pretended to be a messenger from the mighty Moon. He led the Elephant King to the lake, and when the king dipped his trunk in, the Moon’s reflection shook! Thinking the Moon was angry, the elephants promised never to hurt the rabbits again.`,
    };
  }
  if (q.includes('ie') || q.includes('ei') || q.includes('spell')) {
    return {
      topicTag: 'Spell Right · Ch 1',
      text: `Remember the rule from Chapter 1: write “i” before “e”, except after “c”! Examples: thief, chief, piece, quiet — and after “c”: ceiling, receipt!`,
    };
  }
  if (q.includes('listen') || q.includes('hear')) {
    return {
      topicTag: 'Word Wise · Ch 3',
      text: `Use “listen” when you pay attention on purpose (e.g., “Listen to the teacher”). Use “hear” when a sound simply reaches your ears (e.g., “I didn’t hear the bell ring”).`,
    };
  }
  if (q.includes('adverb')) {
    return {
      topicTag: 'Grammar · Ch 1',
      text: `Adverbs tell us when, where, and how something happened — they tell us more about verbs! For example: “yesterday” (when), “there” (where), and “softly” (how).`,
    };
  }
  if (q.includes('preposition')) {
    return {
      topicTag: 'Grammar · Ch 2',
      text: `Prepositions connect nouns or pronouns to other words and often tell where something is — like at, in, for, on, behind, under, inside, between, and over!`,
    };
  }
  if (q.includes('less') || q.includes('suffix') || q.includes('opposite')) {
    return {
      topicTag: 'Word Wise · Ch 1',
      text: `Adding “-less” makes the opposite of “-ful” words! Careful → careless, harmful → harmless, fearful → fearless, meaningful → meaningless, thoughtful → thoughtless, hopeful → hopeless.`,
    };
  }
  if (
    q.includes('photosynthesis') ||
    q.includes('chlorophyll') ||
    q.includes('stomata') ||
    q.includes('stoma') ||
    q.includes('midrib') ||
    q.includes('starch')
  ) {
    return {
      topicTag: 'Science · Ch 1 · Plants: Preparing and Storing Food',
      text: `Green leaves contain chlorophyll and prepare food (sugar) from water, carbon dioxide and sunlight — a process called photosynthesis. The main vein (midrib) carries water/minerals and food, stomata on the underside of leaves exchange carbon dioxide, oxygen and water vapour, and extra food is stored as starch!`,
    };
  }
  if (
    q.includes('cactus') ||
    q.includes('croton') ||
    q.includes('mould') ||
    q.includes('mushroom') ||
    q.includes('vanamahotsava') ||
    q.includes('balance in nature')
  ) {
    return {
      topicTag: 'Science · Ch 1 · Unusual Plants & Balance in Nature',
      text: `A cactus prepares food in its green stem. Moulds and mushrooms are non-green plants without chlorophyll that get food from dead and decaying plants and animals. Croton leaves look dark red because a red substance hides their green chlorophyll, so they still perform photosynthesis. Vanamahotsava promotes planting trees to keep a balance in nature!`,
    };
  }
  if (
    q.includes('mangrove') ||
    q.includes('breathing root') ||
    q.includes('marshy') ||
    q.includes('terrestrial') ||
    q.includes('aquatic') ||
    q.includes('hydrilla') ||
    q.includes('duckweed') ||
    q.includes('papyrus') ||
    q.includes('liana') ||
    q.includes('insectivorous') ||
    q.includes('venus flytrap') ||
    q.includes('pitcher plant') ||
    q.includes('sundew') ||
    q.includes('rainforest')
  ) {
    return {
      topicTag: 'Science · Ch 2 · Plants: Living and Surviving',
      text: `Terrestrial plants live on land: hilly areas (pine, fir, cedar), plains (mango, banyan, neem), hot & damp areas (coconut, pepper, rubber), deserts (cactus), and marshy areas (mangroves with breathing roots). Aquatic plants include floating (duckweed, water lettuce, water hyacinth), fixed (lotus, water lily), and underwater (hydrilla, tape grass, pondweed). Venus flytrap, pitcher plant and sundew are insectivorous plants, and papyrus grass gave us paper in Egypt!`,
    };
  }
  if (
    q.includes('mammal') ||
    q.includes('reproduction') ||
    q.includes('lifespan') ||
    q.includes('albumen') ||
    q.includes('yolk') ||
    q.includes('embryo') ||
    q.includes('tadpole') ||
    q.includes('nymph') ||
    q.includes('moulting') ||
    q.includes('larva') ||
    q.includes('maggot') ||
    q.includes('caterpillar') ||
    q.includes('pupa') ||
    q.includes('cockroach') ||
    q.includes('butterfly') ||
    q.includes('whale') ||
    q.includes('dolphin') ||
    q.includes('kitti')
  ) {
    return {
      topicTag: 'Science · Ch 3 · Animals: How Life Goes On',
      text: `Animals reproduce by giving birth (mammals — including bats, whales and dolphins!) or laying eggs (birds, fish, frogs, reptiles, insects). A bird's egg has shell, albumen (white), and yolk (yellow food for the embryo; hatches in 21 days). Cockroaches/grasshoppers have 3 stages (egg → nymph → adult by moulting), while butterflies/houseflies have 4 stages (egg → larva [caterpillar/maggot] → pupa → adult)!`,
    };
  }
  if (
    q.includes('adaptation') ||
    q.includes('habitat') ||
    q.includes('hibernation') ||
    q.includes('amphibian') ||
    q.includes('aerial') ||
    q.includes('arboreal') ||
    q.includes('herbivore') ||
    q.includes('carnivore') ||
    q.includes('omnivore') ||
    q.includes('parasite') ||
    q.includes('camouflage') ||
    q.includes('ostrich') ||
    q.includes('sea urchin') ||
    q.includes('giant panda')
  ) {
    return {
      topicTag: 'Science · Ch 4 · Animals: Living and Surviving',
      text: `Adaptation is changing to suit the environment (habitat). Animals are grouped by habitat: terrestrial (lungs/legs), aquatic (gills/fins), amphibian (moist skin + lungs), aerial (wings & light boat-shaped body — bats are the only flying mammals!), and arboreal (claws & curly tails). By food: herbivores, carnivores, omnivores and parasites. Animals stay safe through fast movement, large size, and camouflage!`,
    };
  }
  if (
    q.includes('nutrient') ||
    q.includes('carbohydrate') ||
    q.includes('protein') ||
    q.includes('vitamin') ||
    q.includes('mineral') ||
    q.includes('roughage') ||
    q.includes('balanced diet') ||
    q.includes('digestion') ||
    q.includes('saliva') ||
    q.includes('intestine') ||
    q.includes('pancreas') ||
    q.includes('liver') ||
    q.includes('preservation') ||
    q.includes('pickling') ||
    q.includes('jellying')
  ) {
    return {
      topicTag: 'Science · Ch 5 · Food and Digestion',
      text: `Nutrients in food include carbohydrates & fats (energy-giving), proteins (body-building), and vitamins & minerals (protective), plus roughage and water. Digestion starts in the mouth with saliva, continues in the stomach, and finishes in the small intestine (with liver & pancreas juices) where blood absorbs nutrients! Preserve food by refrigeration, pickling (salt), drying, jellying (sugar), canning and boiling.`,
    };
  }
  if (
    q.includes('tooth') ||
    q.includes('teeth') ||
    q.includes('incisor') ||
    q.includes('canine') ||
    q.includes('premolar') ||
    q.includes('molar') ||
    q.includes('enamel') ||
    q.includes('dentine') ||
    q.includes('pulp') ||
    q.includes('plaque') ||
    q.includes('floss') ||
    q.includes('microbe') ||
    q.includes('bacteria') ||
    q.includes('virus') ||
    q.includes('protozoa') ||
    q.includes('fungi') ||
    q.includes('fungus') ||
    q.includes('yeast')
  ) {
    return {
      topicTag: 'Science · Ribbon 2 Ch 1 · Teeth and Microbes',
      text: `Humans get 20 milk teeth and then 32 permanent teeth (incisors cut, canines tear, premolars crack, molars grind). Each tooth has crown, neck and root, plus enamel (hardest substance!), dentine and soft pulp. Microbes (bacteria, viruses, protozoa, fungi) need warmth, moisture, food and air. Harmful ones are germs; useful ones include yeast (soft bread) and curd-making bacteria!`,
    };
  }
  if (
    q.includes('safety') ||
    q.includes('first aid') ||
    q.includes('electric shock') ||
    q.includes('mcb') ||
    q.includes('synthetic') ||
    q.includes('zebra crossing') ||
    q.includes('footpath') ||
    q.includes('faint') ||
    q.includes('insect bite') ||
    q.includes('burn') ||
    q.includes('expiry')
  ) {
    return {
      topicTag: 'Science · Ribbon 2 Ch 2 · Safety First',
      text: `Follow safety rules at home (dry floors, put away toys, no synthetic clothes in kitchen, never touch electrical fittings with wet hands, labelled chemicals away from eatables), at school, in pools (swimming tube + adult) and on the road (footpath & zebra crossing). First aid helps cuts (wash, antiseptic, bandage), fainting (head lower than body, fresh air), insect bites (soap, water & ice), and minor burns (cold water, ice pack, antiseptic cream)!`,
    };
  }
  if (
    q.includes('fibre') ||
    q.includes('fiber') ||
    q.includes('linen') ||
    q.includes('nylon') ||
    q.includes('rayon') ||
    q.includes('polyester') ||
    q.includes('kimono') ||
    q.includes('overall') ||
    q.includes('mothball') ||
    q.includes('neem leaves') ||
    q.includes('waterproof') ||
    q.includes('non-porous') ||
    q.includes('disinfect')
  ) {
    return {
      topicTag: 'Science · Ribbon 2 Ch 3 · The Right Clothes to Wear',
      text: `Clothes protect us from dust, heat, cold, rain and insect bites. Natural fibres come from plants (cotton, jute, linen) or animals (wool, silk, fur); synthetic fibres (nylon, rayon, polyester) are human-made, waterproof, stretchable and non-porous. Disinfect a patient's clothes, wear clean dry socks and proper shoes, and store silk/woollen clothes with mothballs or dried neem leaves!`,
    };
  }
  if (
    q.includes('weather') ||
    q.includes('sea breeze') ||
    q.includes('land breeze') ||
    q.includes('evaporation') ||
    q.includes('condensation') ||
    q.includes('humid') ||
    q.includes('frost') ||
    q.includes('hail') ||
    q.includes('fog') ||
    q.includes('dew') ||
    q.includes('sedimentation') ||
    q.includes('decantation') ||
    q.includes('filtration') ||
    q.includes('chlorination') ||
    q.includes('water table') ||
    q.includes('potassium permanganate')
  ) {
    return {
      topicTag: 'Science · Ribbon 2 Ch 4 · Air, Water and Weather',
      text: `The sun causes changes in weather and winds (warm air rises, cooler air moves in). Land heats and cools faster than water, causing cool sea breeze (day) and land breeze (night). Evaporation turns water into vapour; condensation turns vapour into water (rain, fog, dew, frost, hail, snow). Purify water by sedimentation/decantation, filtration, chlorination, potassium permanganate (wells) and boiling! The level of underground water is the water table.`,
    };
  }

  return {
    topicTag: `Class ${classLevel} · Ribbon Term 3`,
    text: `Ask me about your three English Ribbon Term 3 chapters: The Demon and the Dancer, An Adventure, or The Lake of the Moon — or grammar topics like adverbs, prepositions, ie/ei spelling, suffixes (-less), and listen vs hear!`,
  };
}
