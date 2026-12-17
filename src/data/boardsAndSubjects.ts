import { BoardInfo, BoardSyllabusUpdate, Subject } from '../types/curriculum';

export const BOARDS: BoardInfo[] = [
  {
    code: 'CBSE',
    name: { en: 'CBSE (Central Board)', hi: 'सीबीएसई (केंद्रीय माध्यमिक शिक्षा बोर्ड)' },
    shortName: { en: 'CBSE', hi: 'CBSE' },
    textbookSeries: { en: 'NCERT Rationalised Textbooks (2025–26)', hi: 'एनसीईआरटी युक्तिसंगत पाठ्यपुस्तकें (2025–26)' },
    syllabusNote: {
      en: 'Follows latest CBSE Class 9 rationalised syllabus: 12 chapters in Maths, 12 in Science, and updated internal assessment guidelines.',
      hi: 'नवीनतम सीबीएसई कक्षा 9 युक्तिसंगत पाठ्यक्रम पर आधारित: गणित में 12 अध्याय, विज्ञान में 12 अध्याय और अद्यतन आंतरिक मूल्यांकन।',
    },
    academicSession: '2025–26',
    accent: 'blue',
  },
  {
    code: 'NCERT',
    name: { en: 'NCERT Complete Curriculum', hi: 'एनसीईआरटी संपूर्ण पाठ्यक्रम' },
    shortName: { en: 'NCERT', hi: 'NCERT' },
    textbookSeries: { en: 'Official NCERT Textbooks (English & Hindi)', hi: 'आधिकारिक एनसीईआरटी पाठ्यपुस्तकें (अंग्रेज़ी व हिन्दी)' },
    syllabusNote: {
      en: 'Aligned chapter-for-chapter with official NCERT Class 9 textbooks including exercises, exemplar concepts, and activities.',
      hi: 'आधिकारिक एनसीईआरटी कक्षा 9 की पाठ्यपुस्तकों के प्रत्येक अध्याय, अभ्यास और गतिविधियों के पूर्णतः अनुरूप।',
    },
    academicSession: '2025–26',
    accent: 'green',
  },
  {
    code: 'UP_BOARD',
    name: { en: 'UP Board (UPMSP)', hi: 'यूपी बोर्ड (UPMSP)' },
    shortName: { en: 'UP Board', hi: 'यूपी बोर्ड' },
    textbookSeries: { en: 'NCERT-based UPMSP Hindi & English Books', hi: 'एनसीईआरटी आधारित यूपीएमएसपी हिन्दी व अंग्रेज़ी पुस्तकें' },
    syllabusNote: {
      en: 'Includes UPMSP 20-mark OMR MCQ exam pattern alongside descriptive questions, plus UP Board Hindi/Sanskrit grammar tracks.',
      hi: 'यूपीएमएसपी के 20 अंकों के OMR बहुविकल्पीय पैटर्न, वर्णनात्मक प्रश्नों तथा यूपी बोर्ड हिन्दी/संस्कृत व्याकरण सहित।',
    },
    academicSession: '2025–26',
    accent: 'orange',
  },
  {
    code: 'RBSE',
    name: { en: 'Rajasthan Board (RBSE)', hi: 'राजस्थान बोर्ड (RBSE)' },
    shortName: { en: 'RBSE', hi: 'RBSE' },
    textbookSeries: { en: 'RBSE NCERT-aligned + Rajasthan Studies', hi: 'RBSE एनसीईआरटी आधारित + राजस्थान अध्ययन' },
    syllabusNote: {
      en: 'Covers NCERT core chapters for Maths, Science, SST along with RBSE language and environmental education modules.',
      hi: 'गणित, विज्ञान, सामाजिक विज्ञान के एनसीईआरटी अध्यायों के साथ आरबीएसई भाषा व पर्यावरण शिक्षा मॉड्यूल।',
    },
    academicSession: '2025–26',
    accent: 'purple',
  },
  {
    code: 'MP_BOARD',
    name: { en: 'MP Board (MPBSE)', hi: 'एमपी बोर्ड (MPBSE)' },
    shortName: { en: 'MP Board', hi: 'एमपी बोर्ड' },
    textbookSeries: { en: 'MPBSE NCERT Curriculum + Bridge Modules', hi: 'एमपीबीएसई एनसीईआरटी पाठ्यक्रम + ब्रिज मॉड्यूल' },
    syllabusNote: {
      en: 'Follows MPBSE blueprint with 30% objective questions (MCQs, Fill-in-the-blanks, True/False, Match) and NCERT syllabus.',
      hi: 'एमपीबीएसई ब्लूप्रिंट के अनुसार 30% वस्तुनिष्ठ प्रश्न (MCQ, रिक्त स्थान, सत्य/असत्य) एवं एनसीईआरटी पाठ्यक्रम।',
    },
    academicSession: '2025–26',
    accent: 'blue',
  },
  {
    code: 'MAHA_BOARD',
    name: { en: 'Maharashtra Board (MSBSHSE)', hi: 'महाराष्ट्र बोर्ड (MSBSHSE)' },
    shortName: { en: 'Maha Board', hi: 'महाराष्ट्र बोर्ड' },
    textbookSeries: { en: 'Balbharati Class 9 (Maths I & II, Science)', hi: 'बालभारती कक्षा 9 (गणित I व II, विज्ञान)' },
    syllabusNote: {
      en: 'Highlights MSBSHSE-specific topics such as Algebra/Geometry split, Cylinder/Cuboid mensuration, and compulsory EVS.',
      hi: 'महाराष्ट्र बोर्ड के विशेष विषय जैसे बीजगणित/ज्यामिति विभाजन, बेलन-घनाभ क्षेत्रमिति और अनिवार्य पर्यावरण अध्ययन।',
    },
    academicSession: '2025–26',
    accent: 'green',
  },
  {
    code: 'BIHAR_BOARD',
    name: { en: 'Bihar Board (BSEB)', hi: 'बिहार बोर्ड (BSEB)' },
    shortName: { en: 'Bihar Board', hi: 'बिहार बोर्ड' },
    textbookSeries: { en: 'SCERT Bihar / NCERT Aligned Textbooks', hi: 'एससीईआरटी बिहार / एनसीईआरटी आधारित पुस्तकें' },
    syllabusNote: {
      en: 'Includes BSEB 50% Objective + 50% Subjective pattern practice with extra coverage of Hindi, Sanskrit, and full mensuration.',
      hi: 'बीएसईबी के 50% वस्तुनिष्ठ + 50% विषयनिष्ठ पैटर्न के साथ हिन्दी, संस्कृत और पूर्ण क्षेत्रमिति अभ्यास।',
    },
    academicSession: '2025–26',
    accent: 'orange',
  },
];

export const SUBJECTS: Subject[] = [
  {
    id: 'mathematics',
    name: { en: 'Mathematics', hi: 'गणित' },
    shortDesc: {
      en: 'Complete NCERT exercises, theorems with proofs, formula sheets & geometry visuals.',
      hi: 'संपूर्ण एनसीईआरटी अभ्यास, प्रमेय व उपपत्तियाँ, सूत्र-पत्र और ज्यामिति चित्र।',
    },
    accent: 'blue',
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    subDisciplines: ['Number System', 'Algebra', 'Coordinate Geometry', 'Geometry', 'Mensuration', 'Statistics'],
    bookTitle: { en: 'NCERT Mathematics Class IX', hi: 'एनसीईआरटी गणित कक्षा 9' },
  },
  {
    id: 'science',
    name: { en: 'Science', hi: 'विज्ञान' },
    shortDesc: {
      en: 'Physics numericals, Chemistry equations, Biology diagrams & lab experiments.',
      hi: 'भौतिकी आंकिक प्रश्न, रासायनिक समीकरण, जीव विज्ञान चित्र एवं प्रयोग।',
    },
    accent: 'green',
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    subDisciplines: ['Chemistry', 'Biology', 'Physics'],
    bookTitle: { en: 'NCERT Science Class IX', hi: 'एनसीईआरटी विज्ञान कक्षा 9' },
  },
  {
    id: 'social-science',
    name: { en: 'Social Science', hi: 'सामाजिक विज्ञान' },
    shortDesc: {
      en: 'History timelines, Geography maps, Political Science civics & Economics flowcharts.',
      hi: 'इतिहास समयरेखा, भूगोल मानचित्र, राजनीति विज्ञान एवं अर्थशास्त्र।',
    },
    accent: 'orange',
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    subDisciplines: ['History', 'Geography', 'Political Science', 'Economics'],
    bookTitle: {
      en: 'India & Contemporary World-I, Contemporary India-I, Democratic Politics-I, Economics',
      hi: 'भारत और समकालीन विश्व-1, समकालीन भारत-1, लोकतांत्रिक राजनीति-1, अर्थशास्त्र',
    },
  },
  {
    id: 'english',
    name: { en: 'English', hi: 'अंग्रेज़ी' },
    shortDesc: {
      en: 'Beehive prose & poetry, Moments summaries, word meanings, grammar & writing formats.',
      hi: 'बीहाइव गद्य-पद्य, मोमेंट्स सारांश, शब्दार्थ, व्याकरण व लेखन कौशल।',
    },
    accent: 'purple',
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    subDisciplines: ['Prose', 'Poetry', 'Supplementary', 'Grammar & Writing'],
    bookTitle: { en: 'Beehive & Moments (NCERT)', hi: 'बीहाइव एवं मोमेंट्स (एनसीईआरटी)' },
  },
  {
    id: 'hindi',
    name: { en: 'Hindi', hi: 'हिन्दी' },
    shortDesc: {
      en: 'Kshitij & Kritika chapter solutions, poetry bhavarth, grammar, letters & essays.',
      hi: 'क्षितिज व कृतिका पाठ प्रश्नोत्तर, काव्य भावार्थ, व्याकरण, पत्र एवं अनुच्छेद लेखन।',
    },
    accent: 'orange',
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    subDisciplines: ['गद्य (क्षितिज)', 'काव्य (क्षितिज)', 'कृतिका', 'व्याकरण एवं लेखन'],
    bookTitle: { en: 'Kshitij Bhag-1 & Kritika Bhag-1', hi: 'क्षितिज भाग-1 एवं कृतिका भाग-1' },
  },
  {
    id: 'sanskrit',
    name: { en: 'Sanskrit', hi: 'संस्कृत' },
    shortDesc: {
      en: 'Shemushi chapters with Hindi/English translation, Sandhi, Shabda-roop & translation.',
      hi: 'शेमुषी पाठ हिन्दी व अंग्रेज़ी अनुवाद, सन्धि, शब्दरूप-धातुरूप एवं अनुवाद अभ्यास।',
    },
    accent: 'purple',
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'BIHAR_BOARD'],
    subDisciplines: ['शेमुषी (पद्य)', 'शेमुषी (गद्य)', 'व्याकरणम् एवं अनुवादः'],
    bookTitle: { en: 'Shemushi Prathamo Bhagah', hi: 'शेमुषी प्रथमो भागः' },
  },
  {
    id: 'it-computer',
    name: { en: 'IT / Computer', hi: 'सूचना प्रौद्योगिकी / कंप्यूटर' },
    shortDesc: {
      en: 'CBSE IT Code 402, computer architecture, Writer, Calc spreadsheets, Cyber Safety & Python.',
      hi: 'सीबीएसई IT कोड 402, कंप्यूटर संरचना, डॉक्यूमेंटेशन, स्प्रेडशीट, साइबर सुरक्षा व पायथन।',
    },
    accent: 'blue',
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    subDisciplines: ['IT Fundamentals', 'Office Suite', 'Cyber Safety & Coding'],
    bookTitle: { en: 'CBSE Information Technology (Code 402) & State Computer', hi: 'सूचना प्रौद्योगिकी (कोड 402) एवं कंप्यूटर विज्ञान' },
  },
  {
    id: 'additional',
    name: { en: 'Additional Subjects', hi: 'अतिरिक्त बोर्ड विषय' },
    shortDesc: {
      en: 'Board-specific subjects: Elements of Business (Commerce) & Environmental Studies (EVS).',
      hi: 'बोर्ड-विशेष विषय: वाणिज्य के मूल तत्व (कॉमर्स) और पर्यावरण अध्ययन (EVS)।',
    },
    accent: 'green',
    boards: ['CBSE', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    subDisciplines: ['Commerce', 'Environmental Studies'],
    bookTitle: { en: 'CBSE Skill Subjects & State Board Electives', hi: 'सीबीएसई कौशल विषय एवं राज्य बोर्ड वैकल्पिक विषय' },
  },
];

export const DEFAULT_BOARD_UPDATES: BoardSyllabusUpdate[] = [
  {
    id: 'cbse-2025-26-rationalised',
    boardCode: 'CBSE',
    academicYear: '2025–26',
    titleEn: 'CBSE Class 9 Rationalised Syllabus Active (Maths 12 & Science 12 Chapters)',
    titleHi: 'सीबीएसई कक्षा 9 युक्तिसंगत पाठ्यक्रम लागू (गणित 12 व विज्ञान 12 अध्याय)',
    notesEn:
      'In CBSE Class 9, Areas of Parallelograms & Triangles, Constructions, and Probability are removed from Maths; Diversity in Living Organisms, Why Do We Fall Ill, and Natural Resources are excluded from Science board exams.',
    notesHi:
      'सीबीएसई कक्षा 9 में गणित से समांतर चतुर्भुजों का क्षेत्रफल, रचनाएँ और प्रायिकता हटाए गए हैं; विज्ञान से जीवों में विविधता, हम बीमार क्यों होते हैं और प्राकृतिक संपदा परीक्षा पाठ्यक्रम से बाहर हैं।',
    isPublished: true,
  },
  {
    id: 'up-board-2025-26-omr',
    boardCode: 'UP_BOARD',
    academicYear: '2025–26',
    titleEn: 'UPMSP Class 9 Exam Pattern: 20 Marks OMR MCQs + 50 Marks Descriptive',
    titleHi: 'यूपी बोर्ड कक्षा 9 परीक्षा पैटर्न: 20 अंक OMR बहुविकल्पीय + 50 अंक वर्णनात्मक',
    notesEn:
      'UP Board follows NCERT books for Maths, Science, and Social Science with 20 compulsory OMR-sheet multiple choice questions in every paper.',
    notesHi:
      'यूपी बोर्ड में गणित, विज्ञान और सामाजिक विज्ञान की एनसीईआरटी पुस्तकें लागू हैं तथा प्रत्येक विषय में 20 अनिवार्य OMR बहुविकल्पीय प्रश्न पूछे जाते हैं।',
    isPublished: true,
  },
  {
    id: 'maha-board-2025-26-evs',
    boardCode: 'MAHA_BOARD',
    academicYear: '2025–26',
    titleEn: 'Maharashtra Board Balbharati Split: Maths Part I/II & Compulsory EVS',
    titleHi: 'महाराष्ट्र बोर्ड बालभारती विभाजन: गणित भाग I/II और अनिवार्य पर्यावरण अध्ययन',
    notesEn:
      'Maharashtra State Board students study Algebra (Part I) and Geometry (Part II) separately, retain Cylinder & Cuboid mensuration, and complete Environmental Studies.',
    notesHi:
      'महाराष्ट्र राज्य बोर्ड के छात्र बीजगणित (भाग I) और ज्यामिति (भाग II) अलग-अलग पढ़ते हैं तथा बेलन-घनाभ और पर्यावरण अध्ययन पाठ्यक्रम में सम्मिलित हैं।',
    isPublished: true,
  },
];
