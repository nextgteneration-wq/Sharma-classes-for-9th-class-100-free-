import { Chapter } from '../types/curriculum';

export const LANGUAGES_AND_IT_CHAPTERS: Chapter[] = [
  // ================= ENGLISH =================
  {
    id: 'eng-ch1-fun-they-had',
    subjectId: 'english',
    chapterNumber: 1,
    subDiscipline: 'Prose & Poetry',
    title: { en: 'The Fun They Had & The Road Not Taken', hi: 'The Fun They Had एवं The Road Not Taken (अंग्रेज़ी)' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT Beehive Chapter 1 (Prose by Isaac Asimov) + Poem 1 (by Robert Frost) + Moments (The Lost Child). Complete bilingual summaries, word meanings, poetic devices & character sketches.',
      hi: 'एनसीईआरटी बीहाइव अध्याय 1 (आइज़ैक असिमोव) + कविता 1 (रॉबर्ट फ्रॉस्ट) + मोमेंट्स (The Lost Child) के हिन्दी-अंग्रेज़ी सारांश, शब्दार्थ और चरित्र-चित्रण।',
    },
    exerciseNumbers: ['Beehive Ch 1', 'Beehive Poem 1', 'Moments Ch 1'],
    topics: [
      { en: 'Summary & Character Sketches (Margie, Tommy)', hi: 'सारांश एवं चरित्र-चित्रण (मार्गी, टॉमी)' },
      { en: 'Poetry Explanation & Poetic Devices (ABAAB)', hi: 'कविता की व्याख्या एवं काव्य-सौंदर्य (ABAAB)' },
      { en: 'Word Meanings & Vocabulary', hi: 'कठिन शब्दार्थ एवं शब्दावली' },
    ],
    overview: {
      en: 'Contrasts futuristic mechanical robot-teachers of the year 2157 with warm human classrooms in Isaac Asimov’s "The Fun They Had", alongside Robert Frost’s iconic poem "The Road Not Taken" on life choices.',
      hi: 'आइज़ैक असिमोव की कहानी "The Fun They Had" (वर्ष 2157 के यांत्रिक शिक्षक बनाम पुराने मानवीय विद्यालय) और रॉबर्ट फ्रॉस्ट की प्रसिद्ध कविता "The Road Not Taken" की संपूर्ण व्याख्या।',
    },
    notes: [
      {
        heading: { en: 'Poetry Explanation: The Road Not Taken (Robert Frost)', hi: 'कविता व्याख्या: The Road Not Taken (रॉबर्ट फ्रॉस्ट)' },
        points: [
          { en: 'Theme: The two diverging roads in a yellow wood symbolize crucial choices in human life. Once a path is chosen, one rarely gets to turn back and try the other.', hi: 'मुख्य भाव: पीले जंगल में दो दिशाओं में बंटती सड़कें जीवन के महत्वपूर्ण निर्णयों का प्रतीक हैं। एक मार्ग चुन लेने के बाद प्रायः लौटना संभव नहीं होता।' },
          { en: 'Poetic Devices: Metaphor (roads = life choices), Alliteration ("wanted wear"), Repetition ("Two roads diverged"), Rhyme Scheme = ABAAB.', hi: 'काव्य उपकरण: रूपक (सड़कें = जीवन विकल्प), अनुप्रास ("wanted wear"), तुक योजना = ABAAB।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Telebook', hi: 'टेलीबुक (Telebook)' },
        meaning: { en: 'A digital book displayed on a television/computer screen where words move instead of remaining fixed on printed paper.', hi: 'स्क्रीन पर पढ़ी जाने वाली डिजिटल पुस्तक जिसके शब्द कागज़ पर स्थिर रहने के बजाय स्क्रीन पर चलते हैं।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Beehive Ch 1 Q7',
        question: { en: 'Why did Margie hate her mechanical school and think the old schools must have been fun?', hi: 'मार्गी अपने यांत्रिक स्कूल से नफरत क्यों करती थी और उसे पुराने स्कूल मज़ेदार क्यों लगे?' },
        steps: [
          { en: '1. Lonely Classroom: Margie studied completely alone in a room next to her bedroom with a screen-based mechanical teacher.', hi: '1. अकेलापन: मार्गी अपने कमरे के बगल में एक यांत्रिक शिक्षक के साथ बिल्कुल अकेले पढ़ती थी।' },
          { en: '2. Tough Tests & Homework Slot: Her geography sector was geared too fast, giving her test after test where she scored poorly, and she hated punching homework in punch code.', hi: '2. कठिन परीक्षाएँ: उसके यांत्रिक शिक्षक का भूगोल स्तर तेज़ सेट था जिससे उसे लगातार कठिन टेस्ट देने पड़ते थे।' },
          { en: '3. Joy of Old Schools: She imagined kids from the whole neighbourhood laughing, sitting together in a schoolyard, helping each other with homework, and learning from a kind human teacher.', hi: '3. पुराने स्कूल का आकर्षण: उसने सोचा कि पहले सभी बच्चे एक साथ हँसते-खेलते, एक-दूसरे की मदद करते और मानवीय शिक्षक से पढ़ते थे।' },
        ],
        finalAnswer: { en: 'Margie longed for human companionship, shared classrooms, and empathetic human teachers.', hi: 'मार्गी को सहपाठियों के साथ पढ़ने और मानवीय शिक्षक के स्नेह की कमी खलती थी।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'What date did Margie write in her diary?', hi: 'मार्गी ने अपनी डायरी में कौन-सी तारीख लिखी थी?' },
        a: { en: '17 May 2157 ("Today Tommy found a real book!").', hi: '17 मई 2157 ("आज टॉमी को एक असली किताब मिली!")।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'What does "yellow wood" mean in "The Road Not Taken"?', hi: '"The Road Not Taken" में "yellow wood" का क्या अर्थ है?' },
        a: { en: 'It refers to a forest during the autumn season when tree leaves turn yellow, symbolizing maturity or a transitional phase of life.', hi: 'इसका अर्थ पतझड़ के मौसम का जंगल है जब पत्तियाँ पीली पड़ जाती हैं, जो जीवन के महत्वपूर्ण मोड़ का प्रतीक है।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Compare the character of the County Inspector with a modern school teacher, and summarize "The Lost Child" (Moments).', hi: 'काउंटी इंस्पेक्टर का चरित्र-चित्रण कीजिए तथा "The Lost Child" का सारांश लिखिए।' },
        a: { en: 'County Inspector: A round little man with a red face who was polite, smiled warmly at Margie, gave her an apple, and slowed down her mechanical teacher’s geography sector to an average 10-year level—showing kindness unlike the cold machine.\nThe Lost Child (Mulk Raj Anand): A young boy visits a village spring fair with his parents. Fascinated by toys, sweets, balloons, and the roundabout, he lags behind and gets lost. A kind stranger offers him every single attraction he wanted earlier, yet the boy sobs, "I want my mother, I want my father!"—proving parental love is more precious than all material pleasures.', hi: 'काउंटी इंस्पेक्टर एक विनम्र और दयालु व्यक्ति था जिसने मार्गी को सेब दिया और मशीन की गति ठीक की।\n‘द लॉस्ट चाइल्ड’ (मुल्क राज आनंद): एक छोटा बालक मेले में माता-पिता से बिछड़ जाता है। एक दयालु व्यक्ति उसे खिलौने, मिठाई और झूले देता है, पर बच्चा केवल अपने माता-पिता को ही माँगता है—जो दर्शाता है कि माता-पिता का प्रेम संसार की हर वस्तु से बढ़कर है।' },
      },
    ],
    mcqs: [
      {
        id: 'eng1-q1',
        question: { en: 'What is the rhyme scheme of Robert Frost’s poem "The Road Not Taken"?', hi: 'रॉबर्ट फ्रॉस्ट की कविता "The Road Not Taken" की तुक योजना (Rhyme Scheme) क्या है?' },
        options: [
          { en: 'AABB', hi: 'AABB' },
          { en: 'ABAB', hi: 'ABAB' },
          { en: 'ABAAB', hi: 'ABAAB' },
          { en: 'ABCB', hi: 'ABCB' },
        ],
        correctIndex: 2,
        explanation: { en: 'Each five-line stanza follows the ABAAB rhyme pattern (e.g., wood/both/stood/could/undergrowth).', hi: 'कविता के प्रत्येक पाँच पंक्तियों वाले छंद की तुक योजना ABAAB है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The author of the science-fiction story "The Fun They Had" is ________.', hi: 'विज्ञान-कथा "The Fun They Had" के लेखक ________ हैं।' },
        answer: { en: 'Isaac Asimov', hi: 'आइज़ैक असिमोव' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Tommy was 13 years old and Margie was 11 years old.', hi: 'टॉमी 13 वर्ष का और मार्गी 11 वर्ष की थी।' },
        isTrue: true,
        reason: { en: 'True — Tommy is older (13) and had seen more telebooks than Margie (11).', hi: 'सत्य — टॉमी 13 वर्ष का और मार्गी 11 वर्ष की थी।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 4,
        question: { en: 'Explain the significance of the closing lines: "I took the one less traveled by, / And that has made all the difference."', hi: 'अंतिम पंक्तियों का आशय स्पष्ट कीजिए: "I took the one less traveled by, And that has made all the difference."' },
        answer: { en: 'The poet reflects that choosing an unconventional, less crowded path shaped his entire destiny. It encourages students to make courageous, thoughtful decisions because our choices define who we become.', hi: 'कवि स्पष्ट करता है कि कम प्रचलित किंतु साहसिक मार्ग चुनने ने उसके पूरे जीवन को दिशा दी। यह विद्यार्थियों को सोच-समझकर निर्णय लेने की प्रेरणा देता है।' },
      },
    ],
    wordMeanings: [
      { word: 'Crinkly', meaning: { en: 'With many folds or wrinkles (paper pages)', hi: 'सिलवटों व मोड़ों वाला (पुराना कागज़)' } },
      { word: 'Loftily', meaning: { en: 'In a superior or proud manner', hi: 'श्रेष्ठता के भाव या गर्व से' } },
      { word: 'Diverged', meaning: { en: 'Separated and went in different directions', hi: 'दो अलग दिशाओं में बंटना' } },
      { word: 'Undergrowth', meaning: { en: 'Dense growth of shrubs and bushes under trees', hi: 'पेड़ों के नीचे उगी घनी झाड़ियाँ' } },
    ],
    summaryOrCharacters: [
      {
        title: { en: 'Character Sketch: Margie', hi: 'चरित्र-चित्रण: मार्गी' },
        content: { en: 'Margie is an imaginative, curious 11-year-old girl living in 2157. Though diligent, she feels isolated studying from a mechanical robot teacher and dreams of lively community classrooms of the past.', hi: 'मार्गी 2157 में रहने वाली 11 वर्षीय कल्पनाशील व जिज्ञासु बालिका है, जिसे यांत्रिक शिक्षक के साथ अकेले पढ़ना उबाऊ लगता है।' },
      },
    ],
    mindMap: {
      center: { en: 'English Literature', hi: 'अंग्रेज़ी साहित्य' },
      branches: [
        { label: { en: 'The Fun They Had', hi: 'The Fun They Had' }, color: 'purple', items: [{ en: 'Year 2157, Margie, Tommy, Robot Teacher', hi: 'वर्ष 2157, मार्गी, टॉमी, यांत्रिक शिक्षक' }] },
        { label: { en: 'The Road Not Taken', hi: 'The Road Not Taken' }, color: 'green', items: [{ en: 'Robert Frost, Choices, ABAAB', hi: 'रॉबर्ट फ्रॉस्ट, जीवन निर्णय, ABAAB' }] },
        { label: { en: 'The Lost Child', hi: 'The Lost Child' }, color: 'orange', items: [{ en: 'Spring Fair, Parents > Material Joy', hi: 'मेला, माता-पिता का अनमोल स्नेह' }] },
        { label: { en: 'Vocabulary', hi: 'शब्दावली' }, color: 'blue', items: [{ en: 'Crinkly, Loftily, Diverged, Telebook', hi: 'कठिन शब्दार्थ व मुहावरे' }] },
      ],
    },
  },
  {
    id: 'eng-ch2-grammar-writing',
    subjectId: 'english',
    chapterNumber: 2,
    subDiscipline: 'Grammar & Writing',
    title: { en: 'English Grammar, Translation & Writing Skills', hi: 'अंग्रेज़ी व्याकरण, अनुवाद एवं लेखन कौशल' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'Covers CBSE & State Board Grammar syllabus: Tenses, Modals, Subject-Verb Concord, Reported Speech, Formal Letter, Descriptive Paragraph & Diary Entry.',
      hi: 'सीबीएसई एवं राज्य बोर्ड व्याकरण: काल (Tenses), मॉडल्स, प्रत्यक्ष-अप्रत्यक्ष कथन, औपचारिक पत्र, डायरी व अनुच्छेद लेखन।',
    },
    exerciseNumbers: ['Grammar Sec B', 'Writing Sec B', 'Translation Practice'],
    topics: [
      { en: 'Tenses & Subject-Verb Agreement', hi: 'काल (Tenses) एवं कर्ता-क्रिया अन्विति' },
      { en: 'Reported Speech (Direct to Indirect)', hi: 'प्रत्यक्ष से अप्रत्यक्ष कथन' },
      { en: 'Formal Letter & Diary Entry Formats', hi: 'औपचारिक पत्र व डायरी लेखन प्रारूप' },
    ],
    overview: {
      en: 'Complete Class 9 Grammar & Writing toolkit with exact board marking formats, solved letter/essay/diary samples, and Hindi-to-English translation exercises.',
      hi: 'कक्षा 9 के लिए पूर्ण अंग्रेज़ी व्याकरण और लेखन मार्गदर्शिका—सटीक बोर्ड प्रारूप, हल किए गए पत्र/डायरी उदाहरण और हिन्दी से अंग्रेज़ी अनुवाद अभ्यास।',
    },
    notes: [
      {
        heading: { en: 'Quick Grammar Rules', hi: 'व्याकरण के प्रमुख नियम' },
        points: [
          { en: 'Subject-Verb Concord: "Each", "Everyone", "Neither of" take a SINGULAR verb (e.g., Neither of the boys WAS present).', hi: 'कर्ता-क्रिया नियम: Each, Everyone, Neither of के साथ सदैव एकवचन क्रिया लगती है।' },
          { en: 'Reported Speech Backshift: Present Simple → Past Simple; "will" → "would"; "tomorrow" → "the next day". Universal truths do NOT change tense.', hi: 'अप्रत्यक्ष कथन: Present Simple → Past Simple में बदलता है, किंतु सार्वभौमिक सत्य का काल नहीं बदलता।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Modal Auxiliaries', hi: 'मॉडल सहायक क्रियाएँ' },
        meaning: { en: 'Helping verbs (can, could, may, might, must, should) expressing ability, permission, obligation, or possibility; always followed by base verb (V1).', hi: 'सहायक क्रियाएँ (can, may, must, should) जो क्षमता, अनुमति या कर्तव्य दर्शाती हैं; इनके साथ सदैव क्रिया का प्रथम रूप (V1) आता है।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Grammar Transformation',
        question: { en: 'Convert into Indirect Speech: The teacher said to the students, "The Earth revolves around the Sun."', hi: 'Indirect Speech में बदलिए: The teacher said to the students, "The Earth revolves around the Sun."' },
        steps: [
          { en: 'Step 1: Replace "said to" with "told" and insert conjunction "that".', hi: 'चरण 1: "said to" को "told" में बदलें और संयोजक "that" लगाएँ।' },
          { en: 'Step 2: Since the reported statement is a universal scientific truth, keep the tense unchanged (Present Simple).', hi: 'चरण 2: चूँकि यह सार्वभौमिक सत्य है, अतः काल में परिवर्तन नहीं होगा।' },
        ],
        finalAnswer: { en: 'The teacher told the students that the Earth revolves around the Sun.', hi: 'The teacher told the students that the Earth revolves around the Sun.' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Translate into English: "परिश्रम ही सफलता की कुंजी है।"', hi: 'अंग्रेज़ी में अनुवाद कीजिए: "परिश्रम ही सफलता की कुंजी है।"' },
        a: { en: 'Hard work is the key to success.', hi: 'Hard work is the key to success.' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Fill in the blanks with appropriate modals: (a) We ________ obey traffic rules. (b) ________ I come in, Sir?', hi: 'उचित मॉडल भरिए: (a) We ________ obey traffic rules. (b) ________ I come in, Sir?' },
        a: { en: '(a) must (strong obligation), (b) May (formal permission).', hi: '(a) must (अनिवार्य कर्तव्य), (b) May (औपचारिक अनुमति)।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Write a Diary Entry (100–120 words) expressing your joy after winning First Prize in the Inter-School Science Exhibition.', hi: 'अंतर-विद्यालयी विज्ञान प्रदर्शनी में प्रथम पुरस्कार जीतने की खुशी व्यक्त करते हुए एक डायरी एंट्री लिखिए।' },
        a: { en: 'Monday, 14 October 2026\n9:30 PM\n\nDear Diary,\nToday is one of the happiest days of my Class 9 journey! Our solar-powered rainwater harvester model won First Prize at the District Science Exhibition. For three weeks, my teammate Aarav and I stayed back after school testing circuits and refining our presentation charts. When the chief judge praised our model’s affordability for rural homes, I felt immense pride. Receiving the trophy in front of our Principal and parents made every hour of effort worthwhile. Tomorrow I plan to document our design for the school science magazine.\n\nGoodnight,\nRiya', hi: 'Monday, 14 October 2026\n9:30 PM\n\nDear Diary,\nToday is one of the happiest days of my Class 9 journey! Our solar-powered rainwater harvester model won First Prize at the District Science Exhibition. For three weeks, my teammate Aarav and I stayed back after school testing circuits and refining our presentation charts. When the chief judge praised our model’s affordability for rural homes, I felt immense pride. Receiving the trophy in front of our Principal and parents made every hour of effort worthwhile.\n\nGoodnight,\nRiya' },
      },
    ],
    mcqs: [
      {
        id: 'eng2-q1',
        question: { en: 'Each of the players ________ given a medal yesterday.', hi: 'सही क्रिया चुनिए: Each of the players ________ given a medal yesterday.' },
        options: [
          { en: 'were', hi: 'were' },
          { en: 'was', hi: 'was' },
          { en: 'are', hi: 'are' },
          { en: 'have been', hi: 'have been' },
        ],
        correctIndex: 1,
        explanation: { en: '"Each of" takes a singular verb, and "yesterday" indicates simple past tense → "was".', hi: '"Each of" के साथ एकवचन क्रिया और "yesterday" के कारण भूतकाल → "was"।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'She ________ (study) in this school since 2022.', hi: 'She ________ (study) in this school since 2022.' },
        answer: { en: 'has been studying', hi: 'has been studying' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'A formal letter to an Editor ends with "Yours lovingly".', hi: 'संपादक को लिखे औपचारिक पत्र का समापन "Yours lovingly" से होता है।' },
        isTrue: false,
        reason: { en: 'False — Formal letters end with "Yours sincerely" or "Yours truly".', hi: 'असत्य — औपचारिक पत्र "Yours sincerely" या "Yours truly" से समाप्त होते हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / UP Board 2024',
        marks: 5,
        question: { en: 'Write a Formal Letter to the Principal requesting extra library hours and Class 9 reference books before annual exams.', hi: 'वार्षिक परीक्षाओं से पहले पुस्तकालय समय बढ़ाने व कक्षा 9 की संदर्भ पुस्तकें उपलब्ध कराने हेतु प्रधानाचार्य को प्रार्थना-पत्र लिखिए।' },
        answer: { en: 'The Principal\nGovernment Senior Secondary School, New Delhi\n\nDate: 10 January 2026\n\nSubject: Request for extended library hours and Class 9 reference books.\n\nRespected Sir/Madam,\nWith due respect, I wish to state on behalf of Class 9 students that our annual examinations begin next month. Many students rely on the school library for quiet revision and NCERT Exemplar guides. Kindly extend library hours by one hour after school and add extra Mathematics and Science reference copies.\n\nThanking you,\nYours obediently,\nAnanya Sharma (Class IX-A)', hi: 'The Principal\nGovernment Senior Secondary School, New Delhi\n\nDate: 10 January 2026\n\nSubject: Request for extended library hours and Class 9 reference books.\n\nRespected Sir/Madam,\nWith due respect, I wish to state on behalf of Class 9 students that our annual examinations begin next month. Kindly extend library hours by one hour after school and add extra Mathematics and Science reference copies.\n\nThanking you,\nYours obediently,\nAnanya Sharma (Class IX-A)' },
      },
    ],
    grammarAndWriting: [
      {
        title: { en: 'Formal Letter Blueprint (CBSE / State Boards)', hi: 'औपचारिक पत्र प्रारूप' },
        formatOrRule: { en: '1. Sender’s Address → 2. Date → 3. Receiver’s Designation & Address → 4. Subject (1 line) → 5. Salutation → 6. Body (3 short paragraphs) → 7. Complimentary Close (Yours sincerely) + Name.', hi: '1. प्रेषक का पता → 2. दिनांक → 3. प्राप्तकर्ता का पता → 4. विषय → 5. संबोधन → 6. मुख्य विषयवस्तु → 7. समापन व नाम।' },
        example: { en: 'Always left-align every section; never write punctuation after salutation in modern CBSE format.', hi: 'सभी भागों को बाईं ओर संरेखित (Left-align) रखें।' },
      },
    ],
    mindMap: {
      center: { en: 'English Skills', hi: 'अंग्रेज़ी कौशल' },
      branches: [
        { label: { en: 'Grammar', hi: 'व्याकरण' }, color: 'purple', items: [{ en: 'Tenses, Modals, Reported Speech, Concord', hi: 'काल, मॉडल्स, कथन परिवर्तन' }] },
        { label: { en: 'Writing', hi: 'लेखन' }, color: 'blue', items: [{ en: 'Formal Letter, Diary Entry, Descriptive Para', hi: 'पत्र, डायरी व अनुच्छेद लेखन' }] },
        { label: { en: 'Translation', hi: 'अनुवाद' }, color: 'green', items: [{ en: 'Hindi to English Idiomatic Accuracy', hi: 'हिन्दी से अंग्रेज़ी सटीक अनुवाद' }] },
        { label: { en: 'Exam Tips', hi: 'परीक्षा टिप्स' }, color: 'orange', items: [{ en: 'Word limit 100–120 words & left-aligned format', hi: 'शब्द-सीमा और शुद्ध प्रारूप' }] },
      ],
    },
  },

  // ================= HINDI =================
  {
    id: 'hin-ch1-do-bailon-kabir',
    subjectId: 'hindi',
    chapterNumber: 1,
    subDiscipline: 'क्षितिज एवं व्याकरण',
    title: { en: 'Do Bailon Ki Katha, Kabir Sakhiyan & Hindi Vyakaran', hi: 'दो बैलों की कथा, कबीर की साखियाँ एवं हिन्दी व्याकरण-लेखन' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'Covers NCERT Hindi Course A (Kshitij Bhag-1: Premchand & Kabir; Kritika: Is Jal Pralay Mein) plus complete Class 9 Hindi Grammar (Upsarg, Pratyay, Samas, Alankar, Patra & Anuchhed).',
      hi: 'एनसीईआरटी क्षितिज भाग-1 (प्रेमचंद ‘दो बैलों की कथा’, कबीर की साखियाँ), कृतिका (‘इस जल प्रलय में’) तथा संपूर्ण व्याकरण (उपसर्ग-प्रत्यय, समास, अलंकार, पत्र व अनुच्छेद लेखन)।',
    },
    exerciseNumbers: ['क्षितिज पाठ 1', 'क्षितिज पाठ 9 (कबीर)', 'व्याकरण खंड'],
    topics: [
      { en: 'Do Bailon Ki Katha (Summary & Character Sketch)', hi: 'दो बैलों की कथा (सार व हीरा-मोती चरित्र-चित्रण)' },
      { en: 'Kabir Ki Sakhiyan (Bhavarth & Kavya Saundarya)', hi: 'कबीर की साखियाँ एवं सबद (भावार्थ)' },
      { en: 'Upsarg-Pratyay, Samas, Alankar & Letter Writing', hi: 'उपसर्ग-प्रत्यय, समास, अलंकार एवं पत्र लेखन' },
    ],
    overview: {
      en: 'Complete Class 9 Hindi literature & grammar study module featuring Munshi Premchand’s classic allegory of freedom and friendship, Kabir’s timeless couplets, word meanings, and formal Hindi writing formats.',
      hi: 'मुंशी प्रेमचंद की कालजयी कहानी ‘दो बैलों की कथा’, संत कबीर की साखियों का सरल भावार्थ, कठिन शब्दार्थ, व्याकरण अभ्यास एवं औपचारिक पत्र-अनुच्छेद लेखन।',
    },
    notes: [
      {
        heading: { en: 'दो बैलों की कथा एवं कबीर की साखियाँ — मुख्य बिंदु', hi: 'दो बैलों की कथा एवं कबीर की साखियाँ — मुख्य बिंदु' },
        points: [
          { en: 'Premchand’s "Do Bailon Ki Katha" symbolizes India’s freedom struggle through two oxen, Heera (patient, wise) and Moti (bold, impulsive), proving freedom must be fought for.', hi: 'प्रेमचंद की ‘दो बैलों की कथा’ में हीरा (धैर्यशील) और मोती (उग्र व साहसी) की मित्रता के माध्यम से स्वतंत्रता के महत्व और पशु-मानव भावनात्मक संबंध को दर्शाया गया है।' },
          { en: 'Kabir’s Sakhi ("मानसरोवर सुभर जल..."): Here Mansarovar symbolizes the pure human mind and Hansa (swans) represent the soul enjoying divine devotion.', hi: 'कबीर की साखी: "मानसरोवर सुभर जल, हंसा केलि कराहिं"—यहाँ मानसरोवर शुद्ध मन का तथा हंस जीवात्मा का प्रतीक है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'उपसर्ग एवं प्रत्यय (Prefix & Suffix)', hi: 'उपसर्ग एवं प्रत्यय' },
        meaning: { en: 'उपसर्ग शब्दांश के आरंभ में जुड़कर नया अर्थ बनाता है (जैसे प्र + हार = प्रहार); प्रत्यय शब्द के अंत में जुड़ता है (जैसे समाज + इक = सामाजिक)।', hi: 'उपसर्ग शब्द के आरंभ में जुड़ता है (प्र + हार = प्रहार); प्रत्यय शब्द के अंत में जुड़ता है (समाज + इक = सामाजिक)।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'क्षितिज पाठ 1 प्रश्न 2',
        question: { en: 'छोटी बच्ची को बैलों के प्रति प्रेम क्यों उमड़ आया? (Why did the little girl feel affection for the oxen?)', hi: 'छोटी बच्ची को बैलों के प्रति प्रेम क्यों उमड़ आया?' },
        steps: [
          { en: '1. The little girl’s mother had passed away and her stepmother treated her cruelly.', hi: '1. छोटी बच्ची की माँ मर चुकी थी और उसकी सौतेली माँ उसके साथ कठोर व्यवहार करती थी।' },
          { en: '2. Seeing Heera and Moti mistreated by Gaya, she felt an emotional bond of shared suffering and secretly fed them rotis every night.', hi: '2. गया द्वारा हीरा-मोती पर किए जा रहे अत्याचार को देखकर उसे बैलों के प्रति आत्मीयता महसूस हुई और वह रात को छिपकर उन्हें रोटियाँ खिलाती थी।' },
        ],
        finalAnswer: { en: 'Shared pain of cruelty created deep empathy between the motherless girl and the two oxen.', hi: 'समान पीड़ा और उपेक्षा के कारण बच्ची के मन में बैलों के प्रति गहरा स्नेह उमड़ आया।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'कांजीहौस में कैद पशुओं की हाजिरी क्यों ली जाती थी?', hi: 'कांजीहौस में कैद पशुओं की हाजिरी क्यों ली जाती थी?' },
        a: { en: 'ताकि यह पता चल सके कि कोई पशु भाग या मर तो नहीं गया और उनकी संख्या की जाँच हो सके। (To verify none escaped or died.)', hi: 'ताकि यह सुनिश्चित किया जा सके कि कोई पशु भागा या मरा तो नहीं और उनकी संख्या का रिकॉर्ड बना रहे।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'कबीर ने सच्चे प्रेमी की क्या कसौटी बताई है?', hi: 'कबीर ने सच्चे प्रेमी की क्या कसौटी बताई है?' },
        a: { en: 'कबीर के अनुसार सच्चे प्रेमी (ईश्वर भक्त) से मिलने पर मन का सारा विष (दुर्भावना, अहंकार, पाप) अमृत (सद्भाव और आनंद) में बदल जाता है।', hi: 'कबीर के अनुसार सच्चे प्रेमी (ईश्वर भक्त) से मिलने पर मन का सारा विष (पाप, अहंकार, दुर्भावना) अमृत (सद्गुण व आनंद) में परिवर्तित हो जाता है।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'अपने क्षेत्र में नियमित सफाई व्यवस्था हेतु नगर निगम के स्वास्थ्य अधिकारी को औपचारिक पत्र लिखिए।', hi: 'अपने क्षेत्र में नियमित सफाई व्यवस्था हेतु नगर निगम के स्वास्थ्य अधिकारी को औपचारिक पत्र लिखिए।' },
        a: { en: 'सेवा में,\nस्वास्थ्य अधिकारी,\nनगर निगम, मेरठ।\n\nदिनांक: 12 नवंबर 2026\nविषय: मोहल्ले में नियमित सफाई व्यवस्था हेतु प्रार्थना-पत्र।\n\nमहोदय,\nसविनय निवेदन है कि मैं शास्त्री नगर का निवासी हूँ। पिछले दो सप्ताह से हमारे क्षेत्र में सफाई कर्मचारी नियमित रूप से नहीं आ रहे हैं, जिससे सड़कों पर कूड़े के ढेर लग गए हैं और मच्छरों का प्रकोप बढ़ रहा है। अतः आपसे विनम्र अनुरोध है कि शीघ्र ही नियमित सफाई एवं कीटनाशक छिड़काव की व्यवस्था करवाएँ।\n\nधन्यवाद,\nभवदीय,\nरोहित वर्मा', hi: 'सेवा में,\nस्वास्थ्य अधिकारी,\nनगर निगम, मेरठ।\n\nदिनांक: 12 नवंबर 2026\nविषय: मोहल्ले में नियमित सफाई व्यवस्था हेतु प्रार्थना-पत्र।\n\nमहोदय,\nसविनय निवेदन है कि मैं शास्त्री नगर का निवासी हूँ। पिछले दो सप्ताह से हमारे क्षेत्र में सफाई कर्मचारी नियमित रूप से नहीं आ रहे हैं, जिससे सड़कों पर कूड़े के ढेर लग गए हैं और संक्रामक रोगों का खतरा बढ़ रहा है। अतः शीघ्र नियमित सफाई की व्यवस्था करवाएँ।\n\nधन्यवाद,\nभवदीय,\nरोहित वर्मा' },
      },
    ],
    mcqs: [
      {
        id: 'hin1-q1',
        question: { en: '‘दो बैलों की कथा’ के लेखक कौन हैं?', hi: '‘दो बैलों की कथा’ के लेखक कौन हैं?' },
        options: [
          { en: 'महादेवी वर्मा', hi: 'महादेवी वर्मा' },
          { en: 'मुंशी प्रेमचंद', hi: 'मुंशी प्रेमचंद' },
          { en: 'राहुल सांकृत्यायन', hi: 'राहुल सांकृत्यायन' },
          { en: 'हरिशंकर परसाई', hi: 'हरिशंकर परसाई' },
        ],
        correctIndex: 1,
        explanation: { en: '‘दो बैलों की कथा’ हिंदी के प्रसिद्ध कथाकार मुंशी प्रेमचंद द्वारा रचित है।', hi: '‘दो बैलों की कथा’ मुंशी प्रेमचंद की प्रसिद्ध कहानी है।' },
      },
      {
        id: 'hin1-q2',
        question: { en: '‘पीतांबर’ शब्द में कौन-सा समास है? (पीला है अंबर जिसका — श्रीकृष्ण)', hi: '‘पीतांबर’ (पीला है अंबर जिसका — श्रीकृष्ण) में कौन-सा समास है?' },
        options: [
          { en: 'द्विगु समास', hi: 'द्विगु समास' },
          { en: 'बहुव्रीहि समास', hi: 'बहुव्रीहि समास' },
          { en: 'अव्ययीभाव समास', hi: 'अव्ययीभाव समास' },
          { en: 'द्वंद्व समास', hi: 'द्वंद्व समास' },
        ],
        correctIndex: 1,
        explanation: { en: 'जहाँ दोनों पद मिलकर किसी तीसरे विशेष अर्थ (श्रीकृष्ण) की ओर संकेत करें, वहाँ बहुव्रीहि समास होता है।', hi: 'तीसरे विशेष अर्थ (श्रीकृष्ण) का बोध होने से यहाँ बहुव्रीहि समास है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'झूरी के दोनों बैलों के नाम ________ और ________ थे।', hi: 'झूरी के दोनों बैलों के नाम ________ और ________ थे।' },
        answer: { en: 'हीरा, मोती', hi: 'हीरा, मोती' },
      },
    ],
    trueFalse: [
      {
        statement: { en: '‘काली घटा का घमंड घटा’ पंक्ति में यमक अलंकार है।', hi: '‘काली घटा का घमंड घटा’ पंक्ति में यमक अलंकार है।' },
        isTrue: true,
        reason: { en: 'सत्य — ‘घटा’ शब्द दो बार आया है और दोनों बार अर्थ भिन्न है (बादल और कम होना)।', hi: 'सत्य — ‘घटा’ शब्द दो बार भिन्न अर्थों (बादल, कम होना) में प्रयुक्त हुआ है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / UP Board 2024',
        marks: 4,
        question: { en: '‘दो बैलों की कथा’ से हमें क्या संदेश मिलता है? चार बिंदुओं में लिखिए।', hi: '‘दो बैलों की कथा’ से हमें क्या संदेश मिलता है? चार बिंदुओं में लिखिए।' },
        answer: { en: '1) स्वतंत्रता सहज नहीं मिलती, इसके लिए संघर्ष करना पड़ता है। 2) सच्ची मित्रता कठिन समय में परखी जाती है। 3) एकता में अपार शक्ति होती है। 4) पशु भी प्रेम की भाषा समझते हैं।', hi: '1) स्वतंत्रता के लिए निरंतर संघर्ष आवश्यक है। 2) सच्ची मित्रता संकट में साथ निभाती है। 3) एकता में शक्ति है। 4) पशु भी स्नेह की भाषा समझते हैं।' },
      },
    ],
    wordMeanings: [
      { word: 'सहिष्णुता', meaning: { en: 'Tolerance / Patience', hi: 'सहनशीलता' } },
      { word: 'कांजीहौस', meaning: { en: 'Cattle pound for stray animals', hi: 'लावारिस पशुओं को बंद रखने का स्थान' } },
      { word: 'मुक्ताफल', meaning: { en: 'Pearls (symbol of spiritual bliss)', hi: 'मोती (आनंद रूपी फल)' } },
    ],
    mindMap: {
      center: { en: 'हिन्दी कक्षा 9', hi: 'हिन्दी कक्षा 9' },
      branches: [
        { label: { en: 'गद्य (क्षितिज)', hi: 'गद्य (क्षितिज)' }, color: 'orange', items: [{ en: 'दो बैलों की कथा (प्रेमचंद)', hi: 'दो बैलों की कथा (प्रेमचंद)' }] },
        { label: { en: 'काव्य (क्षितिज)', hi: 'काव्य (क्षितिज)' }, color: 'purple', items: [{ en: 'कबीर की साखियाँ एवं सबद', hi: 'कबीर की साखियाँ एवं सबद' }] },
        { label: { en: 'व्याकरण', hi: 'व्याकरण' }, color: 'blue', items: [{ en: 'उपसर्ग-प्रत्यय, समास, अलंकार', hi: 'उपसर्ग-प्रत्यय, समास, अलंकार' }] },
        { label: { en: 'लेखन कौशल', hi: 'लेखन कौशल' }, color: 'green', items: [{ en: 'औपचारिक पत्र, अनुच्छेद, संवाद', hi: 'औपचारिक पत्र, अनुच्छेद, संवाद' }] },
      ],
    },
  },

  // ================= SANSKRIT =================
  {
    id: 'san-ch1-bharati-vasant-vyakaran',
    subjectId: 'sanskrit',
    chapterNumber: 1,
    subDiscipline: 'शेमुषी एवं व्याकरणम्',
    title: { en: 'Bharati Vasantagiti, Swarnakakah & Sanskrit Grammar', hi: 'भारतीवसन्तगीतिः, स्वर्णकाकः एवं संस्कृत व्याकरणम्' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT Shemushi Prathamo Bhagah Ch 1 & 2 with Sanskrit-to-Hindi/English translation, Sandhi, Shabda-roop, Dhatu-roop, and Sanskrit Anuvad.',
      hi: 'एनसीईआरटी शेमुषी भाग-1 (पाठ 1 व 2) का सरल हिन्दी व अंग्रेज़ी अनुवाद, स्वर-सन्धि, शब्दरूप-धातुरूप तथा संस्कृत अनुवाद अभ्यास।',
    },
    exerciseNumbers: ['शेमुषी पाठ 1', 'शेमुषी पाठ 2', 'व्याकरण अभ्यास'],
    topics: [
      { en: 'Bharati Vasantagiti (Shloka Translation)', hi: 'भारतीवसन्तगीतिः (श्लोक अनुवाद)' },
      { en: 'Swarnakakah (Moral Story & Q&A)', hi: 'स्वर्णकाकः (कथा सार व प्रश्नोत्तर)' },
      { en: 'Swar Sandhi & Sanskrit Sentence Translation', hi: 'स्वर सन्धि एवं संस्कृत अनुवाद' },
    ],
    overview: {
      en: 'Covers Pandit Janakivallabh Shastri’s melodious invocation to Goddess Saraswati ("निनादय नवीनामये वाणि! वीणाम्"), the moral tale "Swarnakakah" warning against greed, and essential Class 9 Sanskrit grammar.',
      hi: 'पं. जानकीवल्लभ शास्त्री रचित ‘भारतीवसन्तगीतिः’, लोभ के दुष्परिणाम को दर्शाती कथा ‘स्वर्णकाकः’, तथा स्वर सन्धि और संस्कृत अनुवाद का संपूर्ण अभ्यास।',
    },
    notes: [
      {
        heading: { en: 'श्लोक व्याख्या एवं सन्धि नियम', hi: 'श्लोक व्याख्या एवं सन्धि नियम' },
        points: [
          { en: 'श्लोक 1: "निनादय नवीनामये वाणि! वीणाम्। मृदुं गाय गीतिं ललित-नीति-लीनाम्।" — हे सरस्वती! नवीन वीणा को बजाइए और सुंदर नीतियों से परिपूर्ण मधुर गीत गाइए। (O Goddess Saraswati! Play a new veena and sing a sweet song imbued with noble values.)', hi: 'श्लोक 1: "निनादय नवीनामये वाणि! वीणाम्। मृदुं गाय गीतिं ललित-नीति-लीनाम्।" — हे सरस्वती! नवीन वीणा को बजाइए और सुंदर नीतियों से युक्त मधुर गीत गाइए।' },
          { en: 'दीर्घ सन्धि: अ/आ + अ/आ = आ (विद्या + आलयः = विद्यालयः)। गुण सन्धि: अ/आ + इ/ई = ए (महा + इन्द्रः = महेन्द्रः)।', hi: 'दीर्घ सन्धि: विद्या + आलयः = विद्यालयः। गुण सन्धि: महा + इन्द्रः = महेन्द्रः। यण् सन्धि: इति + आदि = इत्यादि।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'सन्धिः (Sandhi)', hi: 'सन्धिः' },
        meaning: { en: 'अत्यन्त समीपस्थ दो वर्णों के मेल से उत्पन्न विकार (परिवर्तन) को सन्धि कहते हैं।', hi: 'दो अत्यंत निकटवर्ती वर्णों के मेल से होने वाले परिवर्तन को सन्धि कहते हैं।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'शेमुषी पाठ 1 अभ्यास 1',
        question: { en: 'एकपदेन उत्तरं लिखत: (क) कविः कां सम्बोधयति? (ख) कीदृशीं वीणां निनादयितुं प्रार्थयति?', hi: 'एकपदेन उत्तरं लिखत: (क) कविः कां सम्बोधयति? (ख) कीदृशीं वीणां निनादयितुं प्रार्थयति?' },
        steps: [
          { en: '(क) कविः वाणीम् (सरस्वतीम्) सम्बोधयति। — The poet addresses Goddess Saraswati (Vani).', hi: '(क) उत्तरम्: वाणीम् (सरस्वतीम्)।' },
          { en: '(ख) नवीनाम् वीणाम्। — A new veena.', hi: '(ख) उत्तरम्: नवीनाम्।' },
        ],
        finalAnswer: { en: '(क) वाणीम्, (ख) नवीनाम्', hi: '(क) वाणीम्, (ख) नवीनाम्' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'स्वर्णकाकः कां अखादत्? (What did the golden crow eat?)', hi: 'स्वर्णकाकः कां अखादत्?' },
        a: { en: 'तण्डुलान् (Rice grains / चावलों को)।', hi: 'तण्डुलान् (चावलों को)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'संस्कृते अनुवादं कुरुत: (1) बालक पुस्तक पढ़ता है। (2) गंगा हिमालय से निकलती है।', hi: 'संस्कृत में अनुवाद कीजिए: (1) बालक पुस्तक पढ़ता है। (2) गंगा हिमालय से निकलती है।' },
        a: { en: '(1) बालकः पुस्तकं पठति। (2) गङ्गा हिमालयात् प्रभवति (निःसरति)। (अपादान कारक — पञ्चमी विभक्तिः)', hi: '(1) बालकः पुस्तकं पठति। (2) गङ्गा हिमालयात् प्रभवति।' },
      },
    ],
    laQuestions: [
      {
        q: { en: '‘स्वर्णकाकः’ पाठस्य सारं हिन्दी/अंग्रेज़ी भाषायां लिखत।', hi: '‘स्वर्णकाकः’ पाठ का सार लिखिए।' },
        a: { en: 'एक निर्धन वृद्धा की विनम्र पुत्री ने चावल सुखाते समय स्वर्णकाक के बुलावे पर तांबे की थाली और सबसे छोटी मंजूषा चुनी, जिसमें बहुमूल्य हीरे निकले। वहीं एक लोभी स्त्री की घमंडी पुत्री ने सोने की थाली और सबसे बड़ी मंजूषा चुनी, जिसमें से भयंकर काला सर्प निकला। शिक्षा: लोभ का फल सदैव बुरा होता है और विनम्रता पुरस्कृत होती है।', hi: 'एक निर्धन वृद्धा की विनम्र पुत्री ने स्वर्णकाक के घर सबसे छोटी पेटी चुनी जिसमें हीरे निकले, जबकि लोभी बालिका ने सबसे बड़ी पेटी चुनी जिसमें भयंकर सर्प निकला। इस कथा से शिक्षा मिलती है कि लोभ का परिणाम सदैव दुःखद होता है।' },
      },
    ],
    mcqs: [
      {
        id: 'san1-q1',
        question: { en: '‘सूर्य + उदयः’ इत्यस्य सन्धिपदं किम् अस्ति?', hi: '‘सूर्य + उदयः’ का सन्धिपद क्या है?' },
        options: [
          { en: 'सूर्यादयः', hi: 'सूर्यादयः' },
          { en: 'सूर्योदयः', hi: 'सूर्योदयः' },
          { en: 'सूर्यौदयः', hi: 'सूर्यौदयः' },
          { en: 'सूर्युदयः', hi: 'सूर्युदयः' },
        ],
        correctIndex: 1,
        explanation: { en: 'अ + उ = ओ (गुण सन्धिः) ⇒ सूर्य + उदयः = सूर्योदयः।', hi: 'अ + उ = ओ (गुण सन्धि) से ‘सूर्योदयः’ बनता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'निनादय ________ वाणि! वीणाम्।', hi: 'निनादय ________ वाणि! वीणाम्।' },
        answer: { en: 'नवीनामये', hi: 'नवीनामये' },
      },
    ],
    trueFalse: [
      {
        statement: { en: '‘लोभस्य फलं सदैव शुभं भवति।’', hi: '‘लोभस्य फलं सदैव शुभं भवति।’ (लोभ का फल सदैव शुभ होता है।)' },
        isTrue: false,
        reason: { en: 'असत्यम् — लोभस्य फलं सदैव अशुभं दुःखदं च भवति।', hi: 'असत्य — लोभ का फल सदैव अशुभ व दुःखदायी होता है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / UP Board 2024',
        marks: 3,
        question: { en: 'सन्धि-विच्छेदं कुरुत: (क) विद्यालयः, (ख) रमेशः, (ग) इत्यादि।', hi: 'सन्धि-विच्छेद कीजिए: (क) विद्यालयः, (ख) रमेशः, (ग) इत्यादि।' },
        answer: { en: '(क) विद्या + आलयः (दीर्घ), (ख) रमा + ईशः (गुण), (ग) इति + आदि (यण्)।', hi: '(क) विद्या + आलयः (दीर्घ), (ख) रमा + ईशः (गुण), (ग) इति + आदि (यण्)।' },
      },
    ],
    wordMeanings: [
      { word: 'निनादय', meaning: { en: 'Play / Sound (the veena)', hi: 'बजाओ / गुंजित करो' } },
      { word: 'रसालाः', meaning: { en: 'Mango trees', hi: 'आम के वृक्ष' } },
      { word: 'तण्डुलान्', meaning: { en: 'Rice grains', hi: 'चावलों को' } },
    ],
    mindMap: {
      center: { en: 'संस्कृत कक्षा 9', hi: 'संस्कृत कक्षा 9' },
      branches: [
        { label: { en: 'भारतीवसन्तगीतिः', hi: 'भारतीवसन्तगीतिः' }, color: 'purple', items: [{ en: 'सरस्वती वंदना व वसंत वर्णन', hi: 'सरस्वती वंदना व वसंत वर्णन' }] },
        { label: { en: 'स्वर्णकाकः', hi: 'स्वर्णकाकः' }, color: 'orange', items: [{ en: 'विनम्रता बनाम लोभ', hi: 'विनम्रता बनाम लोभ' }] },
        { label: { en: 'सन्धिः', hi: 'सन्धिः' }, color: 'blue', items: [{ en: 'दीर्घ, गुण, वृद्धि, यण्', hi: 'दीर्घ, गुण, वृद्धि, यण्' }] },
        { label: { en: 'अनुवादः', hi: 'अनुवादः' }, color: 'green', items: [{ en: 'लट्, लृट्, लङ् लकार व कारक', hi: 'लट्, लृट्, लङ् लकार व कारक' }] },
      ],
    },
  },

  // ================= IT / COMPUTER =================
  {
    id: 'it-ch1-fundamentals-spreadsheet',
    subjectId: 'it-computer',
    chapterNumber: 1,
    subDiscipline: 'IT Fundamentals & Office Suite',
    title: { en: 'Computer Fundamentals, Digital Documentation & Spreadsheets (IT 402)', hi: 'कंप्यूटर के मूल सिद्धांत, डिजिटल डॉक्यूमेंटेशन एवं स्प्रेडशीट' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'Aligned with CBSE Class 9 Information Technology (Subject Code 402) Units 1–5 + State Board Computer Science Cyber Safety & Python basics.',
      hi: 'सीबीएसई कक्षा 9 सूचना प्रौद्योगिकी (कोड 402) इकाई 1–5 एवं राज्य बोर्ड कंप्यूटर विज्ञान (साइबर सुरक्षा व पायथन मूल बातें) के अनुरूप।',
    },
    exerciseNumbers: ['IT Unit 1–5', 'Calc Formula Lab', 'Cyber Safety'],
    topics: [
      { en: 'IPO Cycle, CPU (ALU & CU) & Memory Hierarchy', hi: 'IPO चक्र, CPU (ALU व CU) एवं मेमोरी' },
      { en: 'IT-ITeS Industry, BPO & Digital India Services', hi: 'IT-ITeS उद्योग, BPO एवं डिजिटल सेवाएँ' },
      { en: 'Writer Mail Merge & Calc Formulas ($A$1, SUM, IF)', hi: 'राइटर मेल मर्ज एवं कैल्क सूत्र ($A$1, SUM, IF)' },
      { en: 'Cyber Safety & Python Basics', hi: 'साइबर सुरक्षा एवं पायथन मूल बातें' },
    ],
    overview: {
      en: 'Covers computer architecture, volatile vs non-volatile memory, LibreOffice Writer & Calc spreadsheet functions, presentation design, cyber hygiene, and introductory Python syntax.',
      hi: 'कंप्यूटर संरचना, RAM/ROM मेमोरी, डिजिटल डॉक्यूमेंटेशन (मेल मर्ज), स्प्रेडशीट सूत्र, साइबर सुरक्षा और पायथन प्रोग्रामिंग का व्यावहारिक अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Core Architecture & Spreadsheet Mastery', hi: 'कंप्यूटर संरचना एवं स्प्रेडशीट सूत्र' },
        points: [
          { en: 'CPU consists of ALU (Arithmetic Logic Unit for calculations/comparisons), CU (Control Unit managing data flow), and Registers (fastest internal storage).', hi: 'CPU के तीन मुख्य भाग हैं: ALU (अंकगणितीय व तार्किक गणना), CU (नियंत्रण इकाई) और रजिस्टर्स।' },
          { en: 'RAM is volatile primary memory (lost on power off); ROM is non-volatile firmware storing BIOS startup instructions.', hi: 'RAM अस्थायी (वोलाटाइल) मेमोरी है जबकि ROM स्थायी मेमोरी है जो बूटिंग निर्देश रखती है।' },
          { en: 'Spreadsheet Cell Referencing: Relative (A1 changes when copied), Absolute ($A$1 stays locked), Mixed ($A1 or A$1).', hi: 'स्प्रेडशीट सेल रेफरेंसिंग: रिलेटिव (A1), एब्सोल्यूट ($A$1 — स्थिर), और मिक्स्ड ($A1 या A$1)।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Mail Merge', hi: 'मेल मर्ज (Mail Merge)' },
        meaning: { en: 'A word-processor feature that combines a main document template with a data source (address list) to automatically generate personalized letters or certificates.', hi: 'वर्ड प्रोसेसर की सुविधा जो मुख्य दस्तावेज़ को डेटा स्रोत से जोड़कर अनेक व्यक्तिगत पत्र या प्रमाण-पत्र स्वतः तैयार करती है।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Essential Spreadsheet Functions (LibreOffice Calc / Excel)', hi: 'प्रमुख स्प्रेडशीट फ़ंक्शन' },
        expression: '=SUM(B2:B10)  |  =AVERAGE(B2:B10)  |  =MAX(B2:B10)  |  =IF(C2>=33,"Pass","Fail")',
        explanation: { en: 'Every formula begins with an equals (=) sign. Ranges use a colon (:) between start and end cells.', hi: 'प्रत्येक सूत्र बराबर (=) चिह्न से शुरू होता है और सेल रेंज में कोलन (:) का प्रयोग होता है।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Calc Lab Q1',
        question: { en: 'A student’s marks in 5 subjects are stored in cells B2 to F2. Write formulas to find (a) Total Marks in G2, (b) Percentage in H2 (out of 500), and (c) Result ("Pass" if ≥ 33%) in I2.', hi: 'किसी छात्र के 5 विषयों के अंक सेल B2 से F2 में हैं। (a) G2 में कुल अंक, (b) H2 में प्रतिशत (500 में से), और (c) I2 में परिणाम ("Pass" यदि ≥ 33%) के सूत्र लिखिए।' },
        steps: [
          { en: 'Step 1 (Total in G2): =SUM(B2:F2)', hi: 'चरण 1 (G2 में कुल अंक): =SUM(B2:F2)' },
          { en: 'Step 2 (Percentage in H2): =(G2/500)*100', hi: 'चरण 2 (H2 में प्रतिशत): =(G2/500)*100' },
          { en: 'Step 3 (Result in I2): =IF(H2>=33,"Pass","Fail")', hi: 'चरण 3 (I2 में परिणाम): =IF(H2>=33,"Pass","Fail")' },
        ],
        finalAnswer: { en: 'G2: =SUM(B2:F2), H2: =(G2/500)*100, I2: =IF(H2>=33,"Pass","Fail")', hi: 'G2: =SUM(B2:F2), H2: =(G2/500)*100, I2: =IF(H2>=33,"Pass","Fail")' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'What is the full form of ITES and BPO?', hi: 'ITES और BPO का पूरा नाम क्या है?' },
        a: { en: 'ITES = Information Technology Enabled Services; BPO = Business Process Outsourcing.', hi: 'ITES = इन्फॉर्मेशन टेक्नोलॉजी इनेबल्ड सर्विसेज; BPO = बिजनेस प्रोसेस आउटसोर्सिंग।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Give three differences between RAM and ROM.', hi: 'RAM और ROM में तीन अंतर लिखिए।' },
        a: { en: '1) RAM is volatile (data erased when power fails); ROM is non-volatile (permanent). 2) RAM supports fast read & write; ROM is primarily read-only. 3) RAM holds currently running apps; ROM holds boot firmware (BIOS).', hi: '1) RAM अस्थायी है, ROM स्थायी। 2) RAM में पढ़ना व लिखना दोनों संभव है, ROM मुख्यतः केवल पढ़ने योग्य। 3) RAM चालू प्रोग्राम रखती है, ROM बूटिंग निर्देश।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Explain five essential Cyber Safety practices for students using smartphones and the internet.', hi: 'स्मार्टफोन और इंटरनेट उपयोग करने वाले छात्रों के लिए पाँच आवश्यक साइबर सुरक्षा नियम समझाइए।' },
        a: { en: '1) Use strong unique passwords (mix of uppercase, lowercase, digits, symbols) and enable 2FA. 2) Never click suspicious phishing links or share OTPs with anyone. 3) Keep OS and apps updated to patch security holes. 4) Check for HTTPS padlock before submitting forms. 5) Never post private personal details (home address, school ID, phone) publicly on social media.', hi: '1) मजबूत पासवर्ड व 2FA का उपयोग करें। 2) संदिग्ध फ़िशिंग लिंक पर क्लिक न करें और OTP कभी साझा न करें। 3) सॉफ्टवेयर नियमित अपडेट रखें। 4) सुरक्षित HTTPS वेबसाइटों का प्रयोग करें। 5) व्यक्तिगत जानकारी सार्वजनिक न करें।' },
      },
    ],
    mcqs: [
      {
        id: 'it1-q1',
        question: { en: 'Which symbol is used to make a cell reference Absolute in a spreadsheet?', hi: 'स्प्रेडशीट में एब्सोल्यूट सेल रेफरेंस बनाने के लिए किस चिह्न का उपयोग होता है?' },
        options: [
          { en: '#', hi: '#' },
          { en: '$', hi: '$' },
          { en: '@', hi: '@' },
          { en: '&', hi: '&' },
        ],
        correctIndex: 1,
        explanation: { en: 'The dollar sign ($) locks column and/or row references, e.g., $A$1.', hi: 'डॉलर चिह्न ($) रो और कॉलम को स्थिर रखता है, जैसे $A$1।' },
      },
      {
        id: 'it1-q2',
        question: { en: 'Which unit of the CPU performs arithmetic calculations and logical comparisons?', hi: 'CPU की कौन-सी इकाई अंकगणितीय गणना और तार्किक तुलना करती है?' },
        options: [
          { en: 'Control Unit (CU)', hi: 'कंट्रोल यूनिट (CU)' },
          { en: 'Arithmetic Logic Unit (ALU)', hi: 'अरिथमेटिक लॉजिक यूनिट (ALU)' },
          { en: 'ROM', hi: 'ROM' },
          { en: 'Plotter', hi: 'प्लॉटर' },
        ],
        correctIndex: 1,
        explanation: { en: 'ALU handles all math (+, −, ×, ÷) and logic (<, >, =) operations inside the CPU.', hi: 'ALU सभी गणितीय व तार्किक संक्रियाएँ संपन्न करती है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The shortcut key to Save a document in Writer or Calc is ________.', hi: 'राइटर या कैल्क में दस्तावेज़ सेव करने की शॉर्टकट कुंजी ________ है।' },
        answer: { en: 'Ctrl + S', hi: 'Ctrl + S' },
      },
    ],
    trueFalse: [
      {
        statement: { en: '1 Kilobyte (KB) equals 1024 Bytes.', hi: '1 किलोबाइट (KB) में 1024 बाइट्स होते हैं।' },
        isTrue: true,
        reason: { en: 'True — Digital binary storage uses powers of 2: 2¹⁰ = 1024 bytes.', hi: 'सत्य — बाइनरी प्रणाली में 1 KB = 2¹⁰ = 1024 बाइट्स।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE IT 402 (2024)',
        marks: 3,
        question: { en: 'Differentiate between Relative and Absolute cell referencing with an example.', hi: 'उदाहरण सहित रिलेटिव और एब्सोल्यूट सेल रेफरेंसिंग में अंतर लिखिए।' },
        answer: { en: 'Relative reference (e.g., =B2*C2) automatically adjusts row/column addresses when copied to =B3*C3. Absolute reference (e.g., =B2*$D$1) keeps $D$1 fixed across every copied cell—ideal for a fixed tax rate or constant.', hi: 'रिलेटिव रेफरेंस (=B2*C2) कॉपी करने पर स्वतः बदल जाता है, जबकि एब्सोल्यूट रेफरेंस (=B2*$D$1) में $D$1 सदैव स्थिर रहता है।' },
      },
    ],
    visualAidId: 'it-computer-architecture',
    mindMap: {
      center: { en: 'IT / Computer', hi: 'सूचना प्रौद्योगिकी' },
      branches: [
        { label: { en: 'Hardware', hi: 'हार्डवेयर' }, color: 'blue', items: [{ en: 'Input → CPU (ALU+CU) → Output', hi: 'इनपुट → CPU → आउटपुट' }] },
        { label: { en: 'Memory', hi: 'मेमोरी' }, color: 'purple', items: [{ en: 'RAM (Volatile), ROM, SSD/HDD', hi: 'RAM, ROM, द्वितीयक संग्रहण' }] },
        { label: { en: 'Office Suite', hi: 'ऑफिस सूट' }, color: 'green', items: [{ en: 'Writer Mail Merge, Calc Formulas, Impress', hi: 'मेल मर्ज, स्प्रेडशीट सूत्र, प्रेजेंटेशन' }] },
        { label: { en: 'Cyber & Coding', hi: 'साइबर व कोडिंग' }, color: 'orange', items: [{ en: '2FA, Anti-Phishing & Python Basics', hi: 'पासवर्ड सुरक्षा एवं पायथन' }] },
      ],
    },
  },

  // ================= ADDITIONAL BOARD SUBJECTS =================
  {
    id: 'add-ch1-commerce-evs',
    subjectId: 'additional',
    chapterNumber: 1,
    subDiscipline: 'Commerce & EVS',
    title: { en: 'Elements of Business (Commerce) & Environmental Studies (EVS)', hi: 'वाणिज्य के मूल तत्व (कॉमर्स) एवं पर्यावरण अध्ययन (EVS)' },
    boards: ['CBSE', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'Board-Specific Additional Track: CBSE Skill Subject Elements of Business (Code 154), UP/Bihar Board Commerce basics, and Maharashtra/RBSE/MP Board compulsory Environmental Studies (EVS).',
      hi: 'बोर्ड-विशेष अतिरिक्त विषय: सीबीएसई वाणिज्य (कोड 154), यूपी/बिहार बोर्ड कॉमर्स तथा महाराष्ट्र/आरबीएसई/एमपी बोर्ड अनिवार्य पर्यावरण अध्ययन (EVS)।',
    },
    exerciseNumbers: ['Commerce Unit 1–2', 'EVS Module 1–2'],
    topics: [
      { en: 'Business, Profession & Employment', hi: 'व्यवसाय, पेशा और रोजगार' },
      { en: 'Forms of Business & Digital Banking (UPI/NEFT)', hi: 'व्यवसाय के स्वरूप एवं डिजिटल बैंकिंग (UPI/NEFT)' },
      { en: 'Ecosystems, Biodiversity & Sustainable Development', hi: 'पारिस्थितिकी तंत्र, जैव विविधता व सतत विकास' },
    ],
    overview: {
      en: 'Supports students pursuing board-specific electives: foundational Commerce (sole proprietorship, partnership, banking, e-commerce) alongside Environmental Studies (food webs, 3Rs, renewable energy, rainwater harvesting).',
      hi: 'विभिन्न राज्य बोर्डों व सीबीएसई के अतिरिक्त विषयों का समावेश—वाणिज्य के मूल सिद्धांत (एकाकी व्यापार, बैंकिंग, ई-कॉमर्स) तथा पर्यावरण संरक्षण और सतत विकास।',
    },
    notes: [
      {
        heading: { en: 'Commerce & Environmental Studies Essentials', hi: 'वाणिज्य एवं पर्यावरण अध्ययन के मूल तत्व' },
        points: [
          { en: 'Economic Activities: Business (profit motive, risk), Profession (specialized degree like Doctor/CA, fee), Employment (working under employer for salary/wages).', hi: 'आर्थिक क्रियाएँ: व्यवसाय (लाभ व जोखिम), पेशा (विशेष योग्यता व शुल्क), रोजगार (वेतन हेतु कार्य)।' },
          { en: 'Ecosystem Balance: Producers (green plants) → Primary Consumers (herbivores) → Secondary Consumers (carnivores) → Decomposers (bacteria/fungi). Only ~10% energy transfers to the next trophic level.', hi: 'पारिस्थितिकी तंत्र: उत्पादक (हरे पौधे) → प्राथमिक उपभोक्ता → द्वितीयक उपभोक्ता → अपघटक। प्रत्येक पोषी स्तर पर केवल 10% ऊर्जा स्थानांतरित होती है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Sustainable Development', hi: 'सतत विकास (Sustainable Development)' },
        meaning: { en: 'Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.', hi: 'ऐसा विकास जो वर्तमान की आवश्यकताओं को पूरा करते हुए भावी पीढ़ियों के संसाधनों को सुरक्षित रखे।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Commerce & EVS Case',
        question: { en: 'Differentiate between Sole Proprietorship and Partnership forms of business organization (3 points).', hi: 'एकाकी व्यापार और साझेदारी व्यवसाय में तीन प्रमुख अंतर लिखिए।' },
        steps: [
          { en: '1. Ownership: Sole Proprietorship is owned by 1 person | Partnership has 2 to 50 partners governed by the Indian Partnership Act, 1932.', hi: '1. स्वामित्व: एकाकी व्यापार में 1 स्वामी | साझेदारी में 2 से 50 साझेदार।' },
          { en: '2. Capital & Risk: Single owner provides capital and bears all losses | Capital and risks are shared among partners.', hi: '2. पूँजी व जोखिम: एकाकी स्वामी संपूर्ण जोखिम उठाता है | साझेदारी में पूँजी व जोखिम बँट जाता है।' },
          { en: '3. Decision Making: Instant, independent decisions | Requires mutual consent of partners.', hi: '3. निर्णय क्षमता: एकाकी व्यापार में त्वरित निर्णय | साझेदारी में आपसी सहमति आवश्यक।' },
        ],
        finalAnswer: { en: 'Sole proprietorship offers full control; partnership pools capital and shared expertise.', hi: 'एकाकी व्यापार में पूर्ण नियंत्रण तथा साझेदारी में अधिक पूँजी व साझा कौशल मिलता है।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'What are the 3Rs of waste management in Environmental Studies?', hi: 'पर्यावरण अध्ययन में अपशिष्ट प्रबंधन के 3R क्या हैं?' },
        a: { en: 'Reduce, Reuse, and Recycle.', hi: 'कम उपयोग (Reduce), पुनः उपयोग (Reuse) और पुनर्चक्रण (Recycle)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Name three digital banking methods widely used in India today.', hi: 'भारत में प्रचलित तीन डिजिटल बैंकिंग माध्यमों के नाम लिखिए।' },
        a: { en: '1) UPI (Unified Payments Interface — instant 24×7 transfer), 2) NEFT / RTGS (bank-to-bank electronic transfers), 3) Debit/Credit Cards & Net Banking.', hi: '1) UPI (त्वरित 24×7 भुगतान), 2) NEFT / RTGS (इलेक्ट्रॉनिक बैंक ट्रांसफर), 3) डेबिट/क्रेडिट कार्ड व नेट बैंकिंग।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Explain rainwater harvesting and list four ways Class 9 students can promote environmental conservation at school.', hi: 'वर्षा जल संचयन को समझाइए तथा विद्यालय में पर्यावरण संरक्षण के चार उपाय लिखिए।' },
        a: { en: 'Rainwater harvesting collects rooftop rainwater through filtered pipes into underground storage tanks or recharge pits to raise groundwater tables. School actions: (1) Segregating wet/dry waste bins, (2) Switching off fans/lights when leaving classrooms, (3) Planting native shade trees, (4) Avoiding single-use plastic bottles.', hi: 'वर्षा जल संचयन में छतों के वर्षा जल को फिल्टर करके भूमिगत टैंकों या रिचार्ज गड्ढों में संग्रहीत किया जाता है। विद्यालय में उपाय: (1) गीले-सूखे कचरे का पृथक्करण, (2) बिजली की बचत, (3) वृक्षारोपण, (4) सिंगल-यूज़ प्लास्टिक का बहिष्कार।' },
      },
    ],
    mcqs: [
      {
        id: 'add1-q1',
        question: { en: 'According to Lindeman’s 10% Law, if plants capture 1000 J of solar energy, how much energy reaches a secondary consumer?', hi: 'लिंडमैन के 10% नियम के अनुसार, यदि पौधों में 1000 J ऊर्जा है, तो द्वितीयक उपभोक्ता तक कितनी ऊर्जा पहुँचेगी?' },
        options: [
          { en: '100 J', hi: '100 J' },
          { en: '10 J', hi: '10 J' },
          { en: '1 J', hi: '1 J' },
          { en: '500 J', hi: '500 J' },
        ],
        correctIndex: 1,
        explanation: { en: 'Plants (1000 J) → Primary consumer (10% = 100 J) → Secondary consumer (10% = 10 J).', hi: 'पौधे (1000 J) → प्राथमिक उपभोक्ता (100 J) → द्वितीयक उपभोक्ता (10 J)।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The primary objective of a business activity is to earn ________ through customer satisfaction.', hi: 'व्यावसायिक क्रिया का प्राथमिक उद्देश्य ग्राहक संतुष्टि के माध्यम से ________ अर्जित करना है।' },
        answer: { en: 'profit', hi: 'लाभ' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Solar and wind energy are non-renewable resources.', hi: 'सौर और पवन ऊर्जा अनवीकरणीय संसाधन हैं।' },
        isTrue: false,
        reason: { en: 'False — Solar and wind energy are clean, renewable resources.', hi: 'असत्य — सौर और पवन ऊर्जा स्वच्छ व नवीकरणीय संसाधन हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'Maharashtra / CBSE Skill 2024',
        marks: 3,
        question: { en: 'Why is biodiversity conservation vital for human survival?', hi: 'मानव अस्तित्व के लिए जैव विविधता का संरक्षण क्यों आवश्यक है?' },
        answer: { en: 'Biodiversity maintains ecological balance, supplies food, medicines, timber, oxygen, natural pollination, and stabilizes climate against extreme weather.', hi: 'जैव विविधता पारिस्थितिक संतुलन, भोजन, औषधियाँ, ऑक्सीजन, परागण और जलवायु स्थिरता बनाए रखती है।' },
      },
    ],
    mindMap: {
      center: { en: 'Commerce & EVS', hi: 'वाणिज्य व पर्यावरण' },
      branches: [
        { label: { en: 'Business Types', hi: 'व्यवसाय रूप' }, color: 'blue', items: [{ en: 'Sole Proprietorship, Partnership, Company', hi: 'एकाकी, साझेदारी, कंपनी' }] },
        { label: { en: 'Banking', hi: 'बैंकिंग' }, color: 'purple', items: [{ en: 'UPI, NEFT, Savings & E-Commerce', hi: 'UPI, NEFT, डिजिटल बैंकिंग' }] },
        { label: { en: 'Ecosystem', hi: 'पारिस्थितिकी' }, color: 'green', items: [{ en: 'Food Chains, 10% Energy Law, Biodiversity', hi: 'खाद्य श्रृंखला, 10% नियम, जैव विविधता' }] },
        { label: { en: 'Sustainability', hi: 'सतत विकास' }, color: 'orange', items: [{ en: '3Rs, Rainwater Harvesting, Solar Power', hi: '3R, वर्षा जल संचयन, सौर ऊर्जा' }] },
      ],
    },
  },
];
