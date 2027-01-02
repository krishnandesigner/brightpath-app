export type ExamTerm = 'Term 1' | 'Term 2' | 'Term 3';

export const EXAM_TERMS: ExamTerm[] = ['Term 1', 'Term 2', 'Term 3'];

export type ExamQuestionBlock =
  | {
      kind: 'written';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      modelAnswer: string;
      placeholder?: string;
      sourceTag?: string;
    }
  | {
      kind: 'subjects';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      items: {
        id: string;
        label: string;
        sentenceAfter: string;
        modelAnswer: string;
      }[];
    }
  | {
      kind: 'type-punct';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      choices: ('S' | 'Q' | 'P')[];
      groups?: {
        groupLabel?: string;
        items: {
          id: string;
          label: string;
          text: string;
          expectedType: 'S' | 'Q' | 'P';
          expectedPunct: '.' | '?' | 'none';
          correctSentence: string;
        }[];
      }[];
    }
  | {
      kind: 'alpha-order';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      words: string[];
      correctOrder: string[];
    }
  | {
      kind: 'true-false';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      items: {
        id: string;
        label: string;
        statement: string;
        answer: boolean;
        explanation: string;
        sourceTag?: string;
      }[];
    }
  | {
      kind: 'mcq-group';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      /** Renders compact textbook tick-box style `(a) Option [ ]  (b) Option [ ]  (c) Option [ ]` */
      tickStyle?: boolean;
      items: {
        id: string;
        label: string;
        prompt: string;
        options: string[];
        correctIndex: number;
        explanation: string;
        imageUrl?: string;
        sourceTag?: string;
      }[];
    }
  | {
      kind: 'image-identify';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      items: {
        id: string;
        label: string;
        imageUrl: string;
        hint?: string;
        modelAnswer: string;
        acceptedAnswers?: string[];
        explanation?: string;
        sourceTag?: string;
      }[];
    }
  | {
      kind: 'match-pairs';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      pairs: {
        id: string;
        leftLabel: string;
        left: string;
        right: string;
        sourceTag?: string;
      }[];
      shuffledRight: {
        key: string;
        text: string;
      }[];
    }
  | {
      kind: 'short-answer-group';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      layout: 'blanks' | 'name';
      items: {
        id: string;
        label: string;
        prompt: string;
        modelAnswer: string;
        acceptedAnswers?: string[];
        explanation?: string;
        sourceTag?: string;
      }[];
    }
  | {
      kind: 'meaning-group';
      id: string;
      numberLabel: string;
      prompt: string;
      marks: number;
      marksLabel: string;
      items: {
        id: string;
        label: string;
        word: string;
        modelAnswer: string;
        sourceTag?: string;
      }[];
    };

export interface ExamSection {
  id: 'A' | 'B' | 'C' | 'D';
  heading: string;
  subheading?: string;
  instruction?: string;
  extract?: {
    title?: string;
    isPoem?: boolean;
    stanzas?: string[][];
    paragraphs?: string[];
    sourceChapter?: string;
  };
  blocks: ExamQuestionBlock[];
}

export interface UnifiedExamPaper {
  id: string;
  source: 'school' | 'generated';
  term?: ExamTerm;
  schoolName: string;
  title: string;
  subject: 'English' | 'Hindi' | 'Malayalam' | 'EVS' | string;
  subjectColor: string;
  subjectBg: string;
  classLabel: string;
  totalMarks: number;
  durationMinutes: number;
  instructions: string[];
  chapterSummary?: string;
  sections: ExamSection[];
}

export const SCHOOL_EXAM_PAPERS: UnifiedExamPaper[] = [
  {
    id: 'eng-mid-sem-1-2026',
    source: 'school',
    term: 'Term 1',
    schoolName: 'DARSANA CMI INTERNATIONAL SCHOOL, PUTHUPPALLY',
    title: 'First Mid Semester Examination July 2026–’27',
    subject: 'English',
    subjectColor: '#4E8A6E',
    subjectBg: '#EEF6F1',
    classLabel: 'Class : IV',
    totalMarks: 25,
    durationMinutes: 60,
    instructions: [
      'All questions are compulsory.',
      'Read the extract and each instruction carefully before answering.',
      'Check punctuation marks for sentences and questions.',
      'Marks for each question are indicated in brackets.',
    ],
    sections: [
      {
        id: 'A',
        heading: 'SECTION A',
        instruction: 'Read the following extract and answer the questions that follow:',
        extract: {
          title: 'Poem Extract',
          isPoem: true,
          stanzas: [
            [
              "I know the world's a crowded place,",
              'And elephants do take up space,',
              'But if it makes a difference,',
              "Lord, I'd gladly share my room and board.",
            ],
            [
              'A baby elephant would do... But,',
              'if he brings his mother too,',
              "There's Dad's garage. He wouldn't mind.",
              "To elephants he's more than kind.",
            ],
          ],
          sourceChapter: 'Make Room for Elephants',
        },
        blocks: [
          {
            kind: 'written',
            id: 'q1',
            numberLabel: '1.',
            prompt:
              'Who is speaking in the poem? What does the speaker want to share with the elephant?',
            marks: 2,
            marksLabel: '[2]',
            modelAnswer:
              'A child is speaking in the poem. The speaker wants to share his/her room and board (food) with the elephant.',
          },
          {
            kind: 'written',
            id: 'q2',
            numberLabel: '2.',
            prompt: 'Who might come along with the baby elephant?',
            marks: 1,
            marksLabel: '[1]',
            modelAnswer: "The baby elephant's mother.",
          },
          {
            kind: 'written',
            id: 'q3',
            numberLabel: '3.',
            prompt: 'Where will the mother elephant stay?',
            marks: 1,
            marksLabel: '[1]',
            modelAnswer: "In Dad's garage.",
          },
          {
            kind: 'written',
            id: 'q4',
            numberLabel: '4.',
            prompt: 'Give a suitable title to the poem.',
            marks: 1,
            marksLabel: '[1]',
            modelAnswer: 'Make Room for Elephants',
          },
        ],
      },
      {
        id: 'B',
        heading: 'SECTION B',
        subheading: 'Grammar',
        blocks: [
          {
            kind: 'subjects',
            id: 'q5',
            numberLabel: '5.',
            prompt: 'Complete these sentences with suitable subjects.',
            marks: 1,
            marksLabel: '[1]',
            items: [
              {
                id: 'q5a',
                label: 'a.',
                sentenceAfter: 'is full of oranges.',
                modelAnswer: 'The basket / The tree / The bowl',
              },
              {
                id: 'q5b',
                label: 'b.',
                sentenceAfter: 'is enjoying the snow.',
                modelAnswer: 'The child / The dog / Riya',
              },
            ],
          },
          {
            kind: 'type-punct',
            id: 'q6',
            numberLabel: '6.',
            prompt:
              'Read these sentences. Write S if it is a statement or Q if it is a question. Put full stops or question marks at the end.',
            marks: 1,
            marksLabel: '[1]',
            choices: ['S', 'Q'],
            groups: [
              {
                items: [
                  {
                    id: 'q6a',
                    label: 'a.',
                    text: 'Soma performed Manipuri dance',
                    expectedType: 'S',
                    expectedPunct: '.',
                    correctSentence: 'Soma performed Manipuri dance.',
                  },
                  {
                    id: 'q6b',
                    label: 'b.',
                    text: 'Did you see her dance',
                    expectedType: 'Q',
                    expectedPunct: '?',
                    correctSentence: 'Did you see her dance?',
                  },
                ],
              },
            ],
          },
          {
            kind: 'type-punct',
            id: 'q7',
            numberLabel: '7.',
            prompt:
              'Read each group of words. Write P for phrase and S for sentence. Punctuate the sentences with full stops or question marks.',
            marks: 6,
            marksLabel: '[1 for each]',
            choices: ['P', 'S'],
            groups: [
              {
                groupLabel: '(1)',
                items: [
                  {
                    id: 'q7-1a',
                    label: 'a.',
                    text: 'Eating too many sweets',
                    expectedType: 'P',
                    expectedPunct: 'none',
                    correctSentence: 'Eating too many sweets (Phrase)',
                  },
                  {
                    id: 'q7-1b',
                    label: 'b.',
                    text: 'Eating too many sweets is not healthy',
                    expectedType: 'S',
                    expectedPunct: '.',
                    correctSentence: 'Eating too many sweets is not healthy.',
                  },
                ],
              },
              {
                groupLabel: '(2)',
                items: [
                  {
                    id: 'q7-2a',
                    label: 'a.',
                    text: 'Students of Class',
                    expectedType: 'P',
                    expectedPunct: 'none',
                    correctSentence: 'Students of Class (Phrase)',
                  },
                  {
                    id: 'q7-2b',
                    label: 'b.',
                    text: 'Where are the students of Class 4',
                    expectedType: 'S',
                    expectedPunct: '?',
                    correctSentence: 'Where are the students of Class 4?',
                  },
                ],
              },
              {
                groupLabel: '(3)',
                items: [
                  {
                    id: 'q7-3a',
                    label: 'a.',
                    text: 'Watching television',
                    expectedType: 'P',
                    expectedPunct: 'none',
                    correctSentence: 'Watching television (Phrase)',
                  },
                  {
                    id: 'q7-3b',
                    label: 'b.',
                    text: 'Mummy is watching television',
                    expectedType: 'S',
                    expectedPunct: '.',
                    correctSentence: 'Mummy is watching television.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alpha-order',
            id: 'q8',
            numberLabel: '8.',
            prompt: 'Arrange the words in the alphabetical order.',
            marks: 2,
            marksLabel: '[2]',
            words: ['Tuesday', 'Thursday', 'Sunday', 'Monday', 'Wednesday', 'Friday'],
            correctOrder: ['Friday', 'Monday', 'Sunday', 'Thursday', 'Tuesday', 'Wednesday'],
          },
        ],
      },
      {
        id: 'C',
        heading: 'SECTION C',
        subheading: 'Literature',
        blocks: [
          {
            kind: 'written',
            id: 'q9',
            numberLabel: '9.',
            prompt: 'Why was Raghu looking forward to the English exam?',
            marks: 2,
            marksLabel: '[2]',
            modelAnswer:
              'English was Raghu’s favourite subject and he had prepared well for it. He was eager to write the exam and hoped to do well.',
          },
          {
            kind: 'written',
            id: 'q10',
            numberLabel: '10.',
            prompt: 'What did his teacher say to Raghu?',
            marks: 2,
            marksLabel: '[2]',
            modelAnswer:
              'The teacher spoke kindly to Raghu and asked him if he had checked the datesheet. When Raghu was in tears, she said: “Raghu, don’t be so upset. Read the questions. I’m sure you will be able to answer most of them.”',
          },
          {
            kind: 'true-false',
            id: 'q11',
            numberLabel: '11.',
            prompt: 'Write true or false',
            marks: 4,
            marksLabel: '[1 mark each]',
            items: [
              {
                id: 'q11a',
                label: 'a.',
                statement: 'Raghu was well prepared for the English exam',
                answer: true,
                explanation: 'True — Raghu had prepared well for his English exam.',
              },
              {
                id: 'q11b',
                label: 'b.',
                statement: 'Raghu was quite happy to see the Maths paper',
                answer: false,
                explanation:
                  'False — Raghu was shocked, confused, and in tears when he saw the Maths paper.',
              },
              {
                id: 'q11c',
                label: 'c.',
                statement:
                  'Mini & Vijay were excited because Uncle Anand was going to look after them',
                answer: true,
                explanation: 'True — Mini and Vijay were very excited to stay with Uncle Anand.',
              },
              {
                id: 'q11d',
                label: 'd.',
                statement:
                  'They liked Uncle Anand because he thought of exciting things to do',
                answer: true,
                explanation:
                  'True — Uncle Anand was great fun and always thought of exciting things to do.',
              },
            ],
          },
          {
            kind: 'meaning-group',
            id: 'q12',
            numberLabel: '12.',
            prompt: 'Write the meaning of the following:',
            marks: 5,
            marksLabel: '[1 mark each]',
            items: [
              {
                id: 'q12a',
                label: 'a.',
                word: 'Birdbrain',
                modelAnswer: 'silly, a word used to tease someone',
              },
              {
                id: 'q12b',
                label: 'b.',
                word: 'Hoarding',
                modelAnswer: 'a large board to display advertisements',
              },
              {
                id: 'q12c',
                label: 'c.',
                word: 'Come over',
                modelAnswer: 'here, come to stay',
              },
              {
                id: 'q12d',
                label: 'd.',
                word: 'Excited',
                modelAnswer: 'feeling very happy and eager',
              },
              {
                id: 'q12e',
                label: 'e.',
                word: 'Favourite',
                modelAnswer: 'liked more than all others',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'school-hindi-term2-2026',
    source: 'school',
    term: 'Term 2',
    schoolName: 'DARSANA CMI INTERNATIONAL SCHOOL, PUTHUPPALLY',
    title: 'FIRST SEMESTER EXAMINATION OCTOBER 2026-2027',
    subject: 'Hindi',
    subjectColor: '#C86D2D',
    subjectBg: '#FDF3EC',
    classLabel: 'Class IV',
    totalMarks: 40,
    durationMinutes: 120,
    instructions: [],
    sections: [
      {
        id: 'A',
        heading: 'SECTION I–VI',
        subheading: 'अर्थ, विलोम, वचन, पर्याय और सही शब्द (Vocabulary & Grammar)',
        blocks: [
          {
            kind: 'mcq-group',
            id: 'hi-t2-q1',
            numberLabel: 'I.',
            prompt: 'अंग्रेज़ी अर्थ लिखो। (write the meanings in English)',
            marks: 3,
            marksLabel: '[3 · 0.5 each]',
            items: [
              {
                id: 'hi-t2-1',
                label: '1.',
                prompt: 'प्रतिदिन',
                options: ['Daily / Every day', 'Yesterday', 'Night', 'Festival'],
                correctIndex: 0,
                explanation: 'प्रतिदिन = Daily / Every day (पाठ 8: चतुर सियार).',
              },
              {
                id: 'hi-t2-2',
                label: '2.',
                prompt: 'प्राण',
                options: ['Sky', 'Life', 'Path', 'Rule'],
                correctIndex: 1,
                explanation: 'प्राण = Life (पाठ 8: चतुर सियार).',
              },
              {
                id: 'hi-t2-3',
                label: '3.',
                prompt: 'प्रारंभ',
                options: ['End', 'Angry', 'Beginning / Start', 'Friend'],
                correctIndex: 2,
                explanation: 'प्रारंभ = Beginning / Start.',
              },
              {
                id: 'hi-t2-4',
                label: '4.',
                prompt: 'शासन',
                options: ['Forest', 'Rule / Governance', 'Story', 'Garden'],
                correctIndex: 1,
                explanation: 'शासन = Rule / Governance (पाठ 6: चाचा नेहरू).',
              },
              {
                id: 'hi-t2-5',
                label: '5.',
                prompt: 'गगन',
                options: ['Earth', 'River', 'Moon', 'Sky'],
                correctIndex: 3,
                explanation: 'गगन = Sky (पाठ 5: सितारे).',
              },
              {
                id: 'hi-t2-6',
                label: '6.',
                prompt: 'त्योहार',
                options: ['Festival', 'Morning', 'Journey', 'Flower'],
                correctIndex: 0,
                explanation: 'त्योहार = Festival (पाठ 4: दीपावली).',
              },
            ],
          },
          {
            kind: 'mcq-group',
            id: 'hi-t2-q2',
            numberLabel: 'II.',
            prompt: 'हिन्दी अर्थ लिखो। (write the meanings in Hindi)',
            marks: 3,
            marksLabel: '[3 · 0.5 each]',
            items: [
              {
                id: 'hi-t2-7',
                label: '7.',
                prompt: 'बीमार',
                options: ['स्वस्थ', 'रोगी', 'धनी', 'प्रसन्न'],
                correctIndex: 1,
                explanation: 'बीमार = रोगी (पाठ 3: लालची औरत).',
              },
              {
                id: 'hi-t2-8',
                label: '8.',
                prompt: 'धनी',
                options: ['गरीब', 'असहाय', 'अमीर', 'दुःखी'],
                correctIndex: 2,
                explanation: 'धनी = अमीर (पाठ 3: लालची औरत).',
              },
              {
                id: 'hi-t2-9',
                label: '9.',
                prompt: 'मित्र',
                options: ['दोस्त', 'शत्रु', 'राजा', 'राहगीर'],
                correctIndex: 0,
                explanation: 'मित्र = दोस्त (पाठ 2: कौआ और खरगोश).',
              },
              {
                id: 'hi-t2-10',
                label: '10.',
                prompt: 'उपवन',
                options: ['नदी', 'बगीचा', 'महल', 'आकाश'],
                correctIndex: 1,
                explanation: 'उपवन = बगीचा / बाग.',
              },
              {
                id: 'hi-t2-11',
                label: '11.',
                prompt: 'कथा',
                options: ['कविता', 'रास्ता', 'गीत', 'कहानी'],
                correctIndex: 3,
                explanation: 'कथा = कहानी.',
              },
              {
                id: 'hi-t2-12',
                label: '12.',
                prompt: 'पथ',
                options: ['रास्ता', 'पर्वत', 'कमरा', 'घर'],
                correctIndex: 0,
                explanation: 'पथ = रास्ता / मार्ग (पाठ 5: सितारे).',
              },
            ],
          },
          {
            kind: 'mcq-group',
            id: 'hi-t2-q3',
            numberLabel: 'III.',
            prompt: 'विलोम शब्द लिखो। (write the opposites)',
            marks: 2,
            marksLabel: '[2 · 0.5 each]',
            items: [
              {
                id: 'hi-t2-13',
                label: '13.',
                prompt: 'हँसना × ?',
                options: ['मुस्कुराना', 'रोना', 'खेलना', 'गाना'],
                correctIndex: 1,
                explanation: 'हँसना × रोना.',
              },
              {
                id: 'hi-t2-14',
                label: '14.',
                prompt: 'बाहर × ?',
                options: ['ऊपर', 'नीचे', 'अंदर', 'दूर'],
                correctIndex: 2,
                explanation: 'बाहर × अंदर.',
              },
              {
                id: 'hi-t2-15',
                label: '15.',
                prompt: 'अच्छा × ?',
                options: ['बुरा', 'सुंदर', 'प्यारा', 'नया'],
                correctIndex: 0,
                explanation: 'अच्छा × बुरा.',
              },
              {
                id: 'hi-t2-16',
                label: '16.',
                prompt: 'दिन × ?',
                options: ['सुबह', 'दोपहर', 'शाम', 'रात'],
                correctIndex: 3,
                explanation: 'दिन × रात.',
              },
            ],
          },
          {
            kind: 'mcq-group',
            id: 'hi-t2-q4',
            numberLabel: 'IV.',
            prompt: 'वचन बदलो। (change the number)',
            marks: 2,
            marksLabel: '[2 · 0.5 each]',
            items: [
              {
                id: 'hi-t2-18',
                label: '18.',
                prompt: 'किताब → ?',
                options: ['किताबें', 'किताबियाँ', 'किताबों', 'किताबे'],
                correctIndex: 0,
                explanation: 'किताब → किताबें.',
              },
              {
                id: 'hi-t2-19',
                label: '19.',
                prompt: 'कली → ?',
                options: ['कले', 'कलियाँ', 'कलीएँ', 'कलिया'],
                correctIndex: 1,
                explanation: 'कली → कलियाँ.',
              },
              {
                id: 'hi-t2-20',
                label: '20.',
                prompt: 'आवाज़ → ?',
                options: ['आवाज़ियाँ', 'आवाजे', 'आवाज़ें', 'आवाज़ों'],
                correctIndex: 2,
                explanation: 'आवाज़ → आवाज़ें.',
              },
              {
                id: 'hi-t2-21',
                label: '21.',
                prompt: 'दादी → ?',
                options: ['दादियाँ', 'दादीएँ', 'दादें', 'दादीयाँ'],
                correctIndex: 0,
                explanation: 'दादी → दादियाँ.',
              },
            ],
          },
          {
            kind: 'mcq-group',
            id: 'hi-t2-q5',
            numberLabel: 'V.',
            prompt: 'पर्याय शब्द लिखो। (write the synonyms)',
            marks: 2,
            marksLabel: '[2 · 1 each]',
            items: [
              {
                id: 'hi-t2-22',
                label: '22.',
                prompt: 'सूर्य',
                options: ['चाँद, शशि', 'सूरज, रवि', 'बादल, मेघ', 'पवन, हवा'],
                correctIndex: 1,
                explanation: 'सूर्य के पर्यायवाची: सूरज, रवि, दिनकर।',
              },
              {
                id: 'hi-t2-23',
                label: '23.',
                prompt: 'फूल',
                options: ['पेड़, वृक्ष', 'फल, मेवा', 'पुष्प, सुमन', 'पत्ता, दल'],
                correctIndex: 2,
                explanation: 'फूल के पर्यायवाची: पुष्प, सुमन, कुसुम।',
              },
            ],
          },
          {
            kind: 'mcq-group',
            id: 'hi-t2-q6',
            numberLabel: 'VI.',
            prompt: 'ठीक शब्द लिखो। (write the correct word)',
            marks: 1,
            marksLabel: '[1 · 0.5 each]',
            items: [
              {
                id: 'hi-t2-24',
                label: '24.',
                prompt: 'सही वर्तनी चुनिए:',
                options: ['प्रसन्नता', 'प्रसनता'],
                correctIndex: 0,
                explanation: 'सही शब्द: प्रसन्नता।',
              },
              {
                id: 'hi-t2-25',
                label: '25.',
                prompt: 'सही वर्तनी चुनिए:',
                options: ['दोसत', 'दोस्त'],
                correctIndex: 1,
                explanation: 'सही शब्द: दोस्त।',
              },
            ],
          },
        ],
      },
      {
        id: 'B',
        heading: 'SECTION VII',
        subheading: 'चुनकर लिखो (Choose the correct answer)',
        blocks: [
          {
            kind: 'mcq-group',
            id: 'hi-t2-q7',
            numberLabel: 'VII.',
            prompt: 'चुनकर लिखो। (सियार, पीपल, लालची, खरगोश, चतुराई, गाँधीजी)',
            marks: 6,
            marksLabel: '[6 · 1 each]',
            items: [
              {
                id: 'hi-t2-26',
                label: '26.',
                prompt: 'वह ______ को मारने का उपाय सोचने लगा।',
                options: ['सियार', 'पीपल', 'लालची', 'खरगोश', 'चतुराई', 'गाँधीजी'],
                correctIndex: 0,
                explanation: 'पाठ 8 (चतुर सियार): “वह सियार को मारने के उपाय सोचने लगा।”',
              },
              {
                id: 'hi-t2-27',
                label: '27.',
                prompt: 'सियार की ______ काम कर गई।',
                options: ['सियार', 'पीपल', 'लालची', 'खरगोश', 'चतुराई', 'गाँधीजी'],
                correctIndex: 4,
                explanation: 'पाठ 8 (चतुर सियार): “सियार की चतुराई काम कर गई।”',
              },
              {
                id: 'hi-t2-28',
                label: '28.',
                prompt: 'नेहरू जी ______ के शिष्य थे।',
                options: ['सियार', 'पीपल', 'लालची', 'खरगोश', 'चतुराई', 'गाँधीजी'],
                correctIndex: 5,
                explanation: 'पाठ 6 (चाचा नेहरू): “गाँधी जी उनको अपना शिष्य मानते थे।”',
              },
              {
                id: 'hi-t2-29',
                label: '29.',
                prompt: 'किसी गाँव के बाहर ______ का घना पेड़ था।',
                options: ['सियार', 'पीपल', 'लालची', 'खरगोश', 'चतुराई', 'गाँधीजी'],
                correctIndex: 1,
                explanation: 'पाठ 2 (कौआ और खरगोश): “किसी गाँव के बाहर एक पीपल का घना पेड़ था।”',
              },
              {
                id: 'hi-t2-30',
                label: '30.',
                prompt: '______ औरत अकेली रह गई।',
                options: ['सियार', 'पीपल', 'लालची', 'खरगोश', 'चतुराई', 'गाँधीजी'],
                correctIndex: 2,
                explanation: 'पाठ 3 (लालची औरत): “लालची औरत अकेली रह गई।”',
              },
              {
                id: 'hi-t2-31',
                label: '31.',
                prompt: 'तुम्हारे बिल के बाहर ______ घूम रहा है।',
                options: ['सियार', 'पीपल', 'लालची', 'खरगोश', 'चतुराई', 'गाँधीजी'],
                correctIndex: 0,
                explanation: 'पाठ 2 (कौआ और खरगोश): “तुम्हारे बिल के बाहर सियार घूम रहा है।”',
              },
            ],
          },
        ],
      },
      {
        id: 'C',
        heading: 'SECTION VIII–XI',
        subheading: 'वाक्य, कविता, निबंध और प्रश्नोत्तर (Writing & Literature)',
        blocks: [
          {
            kind: 'mcq-group',
            id: 'hi-t2-q8',
            numberLabel: 'VIII.',
            prompt: 'वाक्यों में प्रयोग करो। (make the sentence — select the correct sentence)',
            marks: 3,
            marksLabel: '[3 · 1 each]',
            items: [
              {
                id: 'hi-t2-32',
                label: '32.',
                prompt: 'गाँव',
                options: [
                  'मेरे गाँव में एक बड़ा समुद्र तैर रहा है।',
                  'मेरे गाँव में बहुत हरे-भरे पेड़ और खेत हैं।',
                ],
                correctIndex: 1,
                explanation: 'सही वाक्य: मेरे गाँव में बहुत हरे-भरे पेड़ और खेत हैं।',
              },
              {
                id: 'hi-t2-33',
                label: '33.',
                prompt: 'बच्चा',
                options: [
                  'बच्चा बहुत खुश होकर खेल रहा है।',
                  'बच्चा आकाश में पंख लगाकर उड़ रहा है।',
                ],
                correctIndex: 0,
                explanation: 'सही वाक्य: बच्चा बहुत खुश होकर खेल रहा है।',
              },
              {
                id: 'hi-t2-34',
                label: '34.',
                prompt: 'जीवन',
                options: [
                  'हमें जीवन में कभी सच नहीं बोलना चाहिए।',
                  'हमें जीवन में हमेशा सच बोलना और परिश्रम करना चाहिए।',
                ],
                correctIndex: 1,
                explanation: 'सही वाक्य: हमें जीवन में हमेशा सच बोलना और परिश्रम करना चाहिए।',
              },
            ],
          },
          {
            kind: 'mcq-group',
            id: 'hi-t2-q9',
            numberLabel: 'IX.',
            prompt: 'कविता की पंक्तियाँ पूरी कीजिए। (write the poem)',
            marks: 3,
            marksLabel: '[3]',
            items: [
              {
                id: 'hi-t2-35',
                label: '35.',
                prompt: 'नील ………… शोभा पाते।',
                options: [
                  'नील-गगन के चाँद-सितारे, सुंदर-सुंदर, प्यारे-प्यारे। आसमान के फूल हैं ये, रंग-बिरंगे न्यारे-न्यारे। सूरज ढलता झट आ जाते, अपने पथ पर शोभा पाते।',
                  'नील-नदी की मछली-बगुले, ऊँचे-ऊँचे पेड़ हमारे। धरती के ये फल हैं मीठे, सूरज आते छिप सब जाते।',
                ],
                correctIndex: 0,
                explanation: 'पाठ 5 (सितारे) की सही पंक्तियाँ।',
              },
            ],
          },
          {
            kind: 'mcq-group',
            id: 'hi-t2-q10',
            numberLabel: 'X.',
            prompt: '‘चाचा नेहरू’ के बारे में पाँच वाक्य चुनिए।',
            marks: 5,
            marksLabel: '[5]',
            items: [
              {
                id: 'hi-t2-36',
                label: '36.',
                prompt: 'सही पाँच वाक्य चुनिए:',
                options: [
                  '1. पंडित जवाहरलाल नेहरू एक प्रसिद्ध व्यापारी थे। 2. उनका जन्म 2 अक्टूबर को मुंबई में हुआ था। 3. उन्हें बच्चों से बिल्कुल प्यार नहीं था। 4. वे भारत के राजा बने थे। 5. उनका जन्मदिन होली के रूप में मनाया जाता है।',
                  '1. पंडित जवाहरलाल नेहरू भारत के प्रथम प्रधानमंत्री थे। 2. उनका जन्म 14 नवंबर, 1889 को इलाहाबाद में हुआ था। 3. उनके पिता का नाम मोतीलाल नेहरू और माता का नाम श्रीमती स्वरूप रानी था। 4. उन्हें बच्चों से बहुत प्यार था, इसलिए बच्चे उन्हें ‘चाचा नेहरू’ कहकर पुकारते थे। 5. उनका जन्मदिन ‘बाल दिवस’ के रूप में मनाया जाता है।',
                ],
                correctIndex: 1,
                explanation: 'पाठ 6 (चाचा नेहरू) के आधार पर सही पाँच वाक्य।',
              },
            ],
          },
          {
            kind: 'mcq-group',
            id: 'hi-t2-q11',
            numberLabel: 'XI.',
            prompt: 'उत्तर लिखो। (Answer the following)',
            marks: 10,
            marksLabel: '[10 · 2 each]',
            items: [
              {
                id: 'hi-t2-37',
                label: '37.',
                prompt: 'नेहरूजी का जन्म कब तथा कहाँ हुआ?',
                options: [
                  '14 नवंबर, 1889 को इलाहाबाद में',
                  '2 अक्टूबर, 1869 को पोरबंदर में',
                  '15 अगस्त, 1947 को दिल्ली में',
                  '26 जनवरी, 1950 को लखनऊ में',
                ],
                correctIndex: 0,
                explanation: 'पाठ 6 (चाचा नेहरू): उनका जन्म 14 नवंबर, 1889 ई० को इलाहाबाद में हुआ।',
              },
              {
                id: 'hi-t2-38',
                label: '38.',
                prompt: 'राहगीरों के नुकसान की भरपाई किसने की?',
                options: ['बीरबल ने', 'सैनिकों ने', 'बादशाह अकबर ने', 'लुटेरों ने'],
                correctIndex: 2,
                explanation: 'पाठ 7 (दीपक तले अँधेरा): बादशाह अकबर ने लूटे गए राहगीरों के नुकसान की भरपाई कर दी।',
              },
              {
                id: 'hi-t2-39',
                label: '39.',
                prompt: 'गुफ़ा में कौन छिपा था?',
                options: ['शेर', 'मगर (मगरमच्छ)', 'सियार', 'खरगोश'],
                correctIndex: 1,
                explanation: 'पाठ 8 (चतुर सियार): एक दिन मगर सियार की गुफा में जाकर छिप गया।',
              },
              {
                id: 'hi-t2-40',
                label: '40.',
                prompt: 'दीपावली के दिन लोग क्या करते हैं?',
                options: [
                  'रंग और गुलाल से खेलते हैं',
                  'घरों को सजाते हैं, दीये जलाते हैं और लक्ष्मी-गणेश की पूजा करते हैं',
                  'पेड़ों पर झूला झूलते हैं',
                  'पतंग उड़ाकर वर्षा मनाते हैं',
                ],
                correctIndex: 1,
                explanation: 'पाठ 4 (दीपावली): लोग घर साफ कर सजाते हैं, दीये जलाते हैं, नए कपड़े पहनते हैं और पूजा करते हैं।',
              },
              {
                id: 'hi-t2-41',
                label: '41.',
                prompt: 'ब्राह्मण ने किस रूप में जन्म लिया?',
                options: ['सुनहरे हंस के रूप में', 'कौए के रूप में', 'सियार के रूप में', 'खरगोश के रूप में'],
                correctIndex: 0,
                explanation: 'पाठ 3 (लालची औरत): मरने के बाद ब्राह्मण ने एक सुनहरे हंस के रूप में जन्म लिया।',
              },
            ],
          },
        ],
      },
    ],
  },
];
