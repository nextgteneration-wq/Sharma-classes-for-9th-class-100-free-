import { Chapter } from '../types/curriculum';

export const MATH_EXTRA_CHAPTERS: Chapter[] = [
  // =====================================================
  // CHAPTER 3: COORDINATE GEOMETRY
  // =====================================================
  {
    id: 'math-ch3-coordinate-geometry',
    subjectId: 'mathematics',
    chapterNumber: 3,
    subDiscipline: 'Geometry',
    title: { en: 'Coordinate Geometry', hi: 'निर्देशांक ज्यामिति' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 3 (Ex 3.1 & 3.2): Cartesian plane, origin (0,0), abscissa (x), ordinate (y), and 4 quadrants.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 3 (प्रश्नावली 3.1 व 3.2): कार्तीय तल, मूलबिंदु (0,0), भुज (x), कोटि (y) और चारों चतुर्थांश।',
    },
    exerciseNumbers: ['Ex 3.1', 'Ex 3.2'],
    topics: [
      { en: 'Cartesian System & Axes', hi: 'कार्तीय पद्धति और अक्ष' },
      { en: 'Quadrants & Sign Convention', hi: 'चतुर्थांश और चिह्न परिपाटी' },
      { en: 'Abscissa & Ordinate', hi: 'भुज (x-निर्देशांक) और कोटि (y-निर्देशांक)' },
    ],
    overview: {
      en: 'Locate any point uniquely in a 2D plane using ordered pairs (x, y) on mutually perpendicular X and Y axes.',
      hi: 'परस्पर लंबवत X और Y अक्षों पर क्रमित युग्म (x, y) द्वारा किसी बिंदु की सटीक स्थिति ज्ञात करना।',
    },
    notes: [
      {
        heading: { en: 'Cartesian Plane & Four Quadrants', hi: 'कार्तीय तल और चार चतुर्थांश' },
        points: [
          {
            en: 'Horizontal number line is the X-axis (X′OX) and vertical number line is the Y-axis (Y′OY). Their intersection O(0, 0) is the Origin.',
            hi: 'क्षैतिज रेखा X-अक्ष (X′OX) और ऊर्ध्वाधर रेखा Y-अक्ष (Y′OY) कहलाती है। इनका प्रतिच्छेद बिंदु O(0, 0) मूलबिंदु है।',
          },
          {
            en: 'Quadrant signs: Q-I (+, +), Q-II (−, +), Q-III (−, −), Q-IV (+, −). Points on X-axis have form (x, 0) and on Y-axis have form (0, y).',
            hi: 'चतुर्थांश के चिह्न: प्रथम (+, +), द्वितीय (−, +), तृतीय (−, −), चतुर्थ (+, −)। X-अक्ष पर बिंदु (x, 0) और Y-अक्ष पर (0, y) रूप के होते हैं।',
          },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Abscissa (x-coordinate)', hi: 'भुज (x-निर्देशांक)' },
        meaning: {
          en: 'Perpendicular distance of a point from the Y-axis measured along the X-axis.',
          hi: 'किसी बिंदु की Y-अक्ष से लांबिक दूरी को भुज (x-निर्देशांक) कहते हैं।',
        },
      },
      {
        term: { en: 'Ordinate (y-coordinate)', hi: 'कोटि (y-निर्देशांक)' },
        meaning: {
          en: 'Perpendicular distance of a point from the X-axis measured along the Y-axis.',
          hi: 'किसी बिंदु की X-अक्ष से लांबिक दूरी को कोटि (y-निर्देशांक) कहते हैं।',
        },
      },
    ],
    formulas: [
      {
        label: { en: 'Point on X-axis / Y-axis', hi: 'X-अक्ष व Y-अक्ष पर बिंदु' },
        expression: 'X-axis: (x, 0)  |  Y-axis: (0, y)  |  Origin: (0, 0)',
        explanation: {
          en: 'Ordinate is zero on X-axis; abscissa is zero on Y-axis.',
          hi: 'X-अक्ष पर कोटि 0 तथा Y-अक्ष पर भुज 0 होता है।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 3.2 Q1 & Q2',
        question: {
          en: 'Identify the quadrant or axis for points A(−3, 5), B(4, −2), C(−6, −1), D(0, 7) and find the perpendicular distance of A(−3, 5) from the X-axis.',
          hi: 'बिंदु A(−3, 5), B(4, −2), C(−6, −1), D(0, 7) के चतुर्थांश या अक्ष बताइए और A(−3, 5) की X-अक्ष से लांबिक दूरी ज्ञात कीजिए।',
        },
        steps: [
          {
            en: 'A(−3, 5): x < 0, y > 0 ⇒ Quadrant II. Distance from X-axis = |y| = 5 units.',
            hi: 'A(−3, 5): x < 0, y > 0 ⇒ द्वितीय चतुर्थांश। X-अक्ष से दूरी = |y| = 5 इकाई।',
          },
          {
            en: 'B(4, −2): x > 0, y < 0 ⇒ Quadrant IV. C(−6, −1): x < 0, y < 0 ⇒ Quadrant III.',
            hi: 'B(4, −2): x > 0, y < 0 ⇒ चतुर्थ चतुर्थांश। C(−6, −1): x < 0, y < 0 ⇒ तृतीय चतुर्थांश।',
          },
          {
            en: 'D(0, 7): x = 0, y ≠ 0 ⇒ lies on positive Y-axis.',
            hi: 'D(0, 7): x = 0, y ≠ 0 ⇒ धनात्मक Y-अक्ष पर स्थित है।',
          },
        ],
        finalAnswer: {
          en: 'A: Q-II (dist = 5 units), B: Q-IV, C: Q-III, D: Positive Y-axis.',
          hi: 'A: द्वितीय (दूरी = 5 इकाई), B: चतुर्थ, C: तृतीय, D: धनात्मक Y-अक्ष।',
        },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'What is the ordinate of every point on the X-axis?', hi: 'X-अक्ष पर स्थित प्रत्येक बिंदु की कोटि क्या होती है?' },
        a: { en: 'Zero (0).', hi: 'शून्य (0)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'If a point P(a, b) lies in Quadrant III, what are the signs of a and b? Where does Q(−a, b) lie?', hi: 'यदि बिंदु P(a, b) तृतीय चतुर्थांश में है, तो a और b के चिह्न क्या होंगे? Q(−a, b) कहाँ स्थित होगा?' },
        a: {
          en: 'In Quadrant III, a < 0 and b < 0. Hence −a > 0 and b < 0, so Q(−a, b) lies in Quadrant IV.',
          hi: 'तृतीय चतुर्थांश में a < 0 और b < 0 होते हैं। इसलिए −a > 0 और b < 0 होगा, अतः Q(−a, b) चतुर्थ चतुर्थांश में स्थित होगा।',
        },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Plot vertices A(0, 0), B(5, 0), C(5, 3), D(0, 3) on a Cartesian plane. Name the figure formed and compute its area.', hi: 'कार्तीय तल पर A(0, 0), B(5, 0), C(5, 3), D(0, 3) को आलेखित कीजिए। बनी आकृति का नाम व क्षेत्रफल ज्ञात कीजिए।' },
        a: {
          en: 'AB = 5 units along X-axis and AD = 3 units along Y-axis with all right angles. The figure is a rectangle of area = 5 × 3 = 15 sq. units.',
          hi: 'X-अक्ष पर AB = 5 इकाई और Y-अक्ष पर AD = 3 इकाई है तथा सभी कोण समकोण हैं। यह एक आयत है जिसका क्षेत्रफल = 5 × 3 = 15 वर्ग इकाई है।',
        },
      },
    ],
    mcqs: [
      {
        id: 'm3-q1',
        question: { en: 'In which quadrant does the point (−5, 4) lie?', hi: 'बिंदु (−5, 4) किस चतुर्थांश में स्थित है?' },
        options: [
          { en: 'Quadrant I', hi: 'प्रथम चतुर्थांश' },
          { en: 'Quadrant II', hi: 'द्वितीय चतुर्थांश' },
          { en: 'Quadrant III', hi: 'तृतीय चतुर्थांश' },
          { en: 'Quadrant IV', hi: 'चतुर्थ चतुर्थांश' },
        ],
        correctIndex: 1,
        explanation: { en: 'Negative x and positive y correspond to Quadrant II.', hi: 'ऋणात्मक x और धनात्मक y द्वितीय चतुर्थांश में होते हैं।' },
      },
      {
        id: 'm3-q2',
        question: { en: 'Perpendicular distance of point (3, −7) from the Y-axis is:', hi: 'बिंदु (3, −7) की Y-अक्ष से लांबिक दूरी है:' },
        options: [
          { en: '3 units', hi: '3 इकाई' },
          { en: '7 units', hi: '7 इकाई' },
          { en: '−7 units', hi: '−7 इकाई' },
          { en: '10 units', hi: '10 इकाई' },
        ],
        correctIndex: 0,
        explanation: { en: 'Distance from Y-axis is |x| = |3| = 3 units.', hi: 'Y-अक्ष से दूरी |x| = |3| = 3 इकाई होती है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The coordinates of the origin are ______.', hi: 'मूलबिंदु के निर्देशांक ______ होते हैं।' },
        answer: { en: '(0, 0)', hi: '(0, 0)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Point (4, 0) lies on the Y-axis.', hi: 'बिंदु (4, 0) Y-अक्ष पर स्थित है।' },
        isTrue: false,
        reason: { en: 'Since y = 0, (4, 0) lies on the X-axis.', hi: 'चूँकि y = 0 है, (4, 0) X-अक्ष पर स्थित है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 2,
        question: { en: 'Write the mirror image of point (3, −5) across the X-axis and Y-axis.', hi: 'बिंदु (3, −5) का X-अक्ष और Y-अक्ष के सापेक्ष दर्पण प्रतिबिंब लिखिए।' },
        answer: { en: 'Across X-axis: (3, 5). Across Y-axis: (−3, −5).', hi: 'X-अक्ष के सापेक्ष: (3, 5)। Y-अक्ष के सापेक्ष: (−3, −5)।' },
      },
    ],
    mindMap: {
      center: { en: 'Coordinate Geometry', hi: 'निर्देशांक ज्यामिति' },
      branches: [
        { label: { en: 'Axes', hi: 'अक्ष' }, color: 'blue', items: [{ en: 'X-axis & Y-axis', hi: 'X-अक्ष व Y-अक्ष' }, { en: 'Origin (0, 0)', hi: 'मूलबिंदु (0, 0)' }] },
        { label: { en: 'Quadrants', hi: 'चतुर्थांश' }, color: 'green', items: [{ en: 'Q1(+,+), Q2(−,+)', hi: 'Q1(+,+), Q2(−,+)' }, { en: 'Q3(−,−), Q4(+,−)', hi: 'Q3(−,−), Q4(+,−)' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 4: LINEAR EQUATIONS IN TWO VARIABLES
  // =====================================================
  {
    id: 'math-ch4-linear-equations',
    subjectId: 'mathematics',
    chapterNumber: 4,
    subDiscipline: 'Algebra',
    title: { en: 'Linear Equations in Two Variables', hi: 'दो चरों वाले रैखिक समीकरण' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 4 (Ex 4.1 & 4.2): Standard form ax + by + c = 0 and infinitely many solutions.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 4 (प्रश्नावली 4.1 व 4.2): मानक रूप ax + by + c = 0 और अपरिमित रूप से अनेक हल।',
    },
    exerciseNumbers: ['Ex 4.1', 'Ex 4.2'],
    topics: [
      { en: 'Standard Form ax + by + c = 0', hi: 'मानक रूप ax + by + c = 0' },
      { en: 'Finding Ordered Pair Solutions', hi: 'समीकरण के हल ज्ञात करना' },
      { en: 'Word Problems & Linear Models', hi: 'दैनिक जीवन के शाब्दिक प्रश्न' },
    ],
    overview: {
      en: 'Express linear relationships between two unknowns in standard form ax + by + c = 0 and compute solutions systematically.',
      hi: 'दो अज्ञात राशियों के रैखिक संबंध को ax + by + c = 0 के मानक रूप में लिखना और उसके हल ज्ञात करना।',
    },
    notes: [
      {
        heading: { en: 'Standard Form & Infinite Solutions', hi: 'मानक रूप और अपरिमित हल' },
        points: [
          {
            en: 'Any equation ax + by + c = 0 where a, b, c are real numbers and a, b are not both zero is a linear equation in two variables.',
            hi: 'ax + by + c = 0 रूप का समीकरण (जहाँ a, b, c वास्तविक संख्याएँ हैं और a, b एक साथ शून्य नहीं हैं) दो चरों वाला रैखिक समीकरण है।',
          },
          {
            en: 'Every linear equation in two variables has infinitely many ordered pair solutions (x, y) lying on a straight line.',
            hi: 'दो चरों वाले प्रत्येक रैखिक समीकरण के अपरिमित रूप से अनेक हल (x, y) होते हैं जो एक सरल रेखा पर स्थित होते हैं।',
          },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Solution of Linear Equation', hi: 'रैखिक समीकरण का हल' },
        meaning: {
          en: 'An ordered pair (x, y) that makes LHS = RHS when substituted into ax + by + c = 0.',
          hi: 'एक क्रमित युग्म (x, y) जिसे समीकरण में रखने पर बायाँ पक्ष = दायाँ पक्ष हो जाए।',
        },
      },
    ],
    formulas: [
      {
        label: { en: 'Standard Linear Form', hi: 'मानक रैखिक रूप' },
        expression: 'ax + by + c = 0   (a² + b² ≠ 0)',
        explanation: { en: 'Identify coefficients a, b and constant c after moving all terms to LHS.', hi: 'सभी पदों को बाईं ओर लाकर गुणांक a, b और अचर c ज्ञात करें।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 4.2 Q2 & Q4',
        question: {
          en: 'Find the value of k if x = 2, y = 1 is a solution of 2x + 3y = k. Also write three solutions of x + 2y = 6.',
          hi: 'यदि x = 2, y = 1 समीकरण 2x + 3y = k का हल है, तो k का मान ज्ञात कीजिए। साथ ही x + 2y = 6 के तीन हल लिखिए।',
        },
        steps: [
          { en: 'Substitute x = 2, y = 1 in 2x + 3y = k: 2(2) + 3(1) = k ⇒ 4 + 3 = k ⇒ k = 7.', hi: '2x + 3y = k में x = 2, y = 1 रखने पर: 2(2) + 3(1) = k ⇒ 4 + 3 = 7 ⇒ k = 7।' },
          { en: 'For x + 2y = 6: Put y = 0 ⇒ x = 6 → (6, 0). Put y = 1 ⇒ x = 4 → (4, 1). Put y = 2 ⇒ x = 2 → (2, 2).', hi: 'x + 2y = 6 के लिए: y = 0 ⇒ x = 6 → (6, 0); y = 1 ⇒ x = 4 → (4, 1); y = 2 ⇒ x = 2 → (2, 2)।' },
        ],
        finalAnswer: { en: 'k = 7; Three solutions: (6, 0), (4, 1), (2, 2).', hi: 'k = 7; तीन हल: (6, 0), (4, 1), (2, 2)।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Express 2x = −5y in the form ax + by + c = 0 and write a, b, c.', hi: '2x = −5y को ax + by + c = 0 के रूप में लिखिए और a, b, c बताइए।' },
        a: { en: '2x + 5y + 0 = 0 ⇒ a = 2, b = 5, c = 0.', hi: '2x + 5y + 0 = 0 ⇒ a = 2, b = 5, c = 0।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'The cost of a notebook (x) is twice the cost of a pen (y). Write a linear equation in two variables.', hi: 'एक नोटबुक (x) की कीमत एक कलम (y) की कीमत से दोगुनी है। दो चरों वाला रैखिक समीकरण लिखिए।' },
        a: { en: 'x = 2y ⇒ x − 2y = 0 (here a = 1, b = −2, c = 0).', hi: 'x = 2y ⇒ x − 2y = 0 (यहाँ a = 1, b = −2, c = 0)।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'In a city, taxi fare is ₹15 for the first km and ₹8 per km for subsequent distance. Taking total distance = x km and total fare = ₹y, write the linear equation and find fare for 6 km.', hi: 'एक शहर में पहले किमी का किराया ₹15 और उसके बाद प्रति किमी ₹8 है। कुल दूरी x किमी और कुल किराया ₹y लेकर रैखिक समीकरण लिखिए तथा 6 किमी का किराया ज्ञात कीजिए।' },
        a: {
          en: 'y = 15 + 8(x − 1) ⇒ y = 8x + 7 ⇒ 8x − y + 7 = 0. For x = 6 km: y = 8(6) + 7 = ₹55.',
          hi: 'y = 15 + 8(x − 1) ⇒ y = 8x + 7 ⇒ 8x − y + 7 = 0। x = 6 किमी के लिए: y = 8(6) + 7 = ₹55।',
        },
      },
    ],
    mcqs: [
      {
        id: 'm4-q1',
        question: { en: 'How many solutions does the linear equation y = 3x + 5 have?', hi: 'रैखिक समीकरण y = 3x + 5 के कितने हल होते हैं?' },
        options: [
          { en: 'Unique solution', hi: 'अद्वितीय हल' },
          { en: 'Only two solutions', hi: 'केवल दो हल' },
          { en: 'Infinitely many solutions', hi: 'अपरिमित रूप से अनेक हल' },
          { en: 'No solution', hi: 'कोई हल नहीं' },
        ],
        correctIndex: 2,
        explanation: { en: 'For every real x there is a unique real y, giving infinitely many solutions.', hi: 'प्रत्येक वास्तविक x के लिए एक संगत y मिलता है, अतः अपरिमित हल होते हैं।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'If (3, 4) lies on 3y = ax + 7, then a = ______.', hi: 'यदि (3, 4) समीकरण 3y = ax + 7 पर स्थित है, तो a = ______।' },
        answer: { en: '5/3', hi: '5/3' },
      },
    ],
    trueFalse: [
      {
        statement: { en: '(2, 0) is a solution of x − 2y = 4.', hi: '(2, 0) समीकरण x − 2y = 4 का एक हल है।' },
        isTrue: false,
        reason: { en: 'LHS = 2 − 0 = 2 ≠ 4.', hi: 'बायाँ पक्ष = 2 − 0 = 2 ≠ 4।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'Find four solutions of πx + y = 9.', hi: 'πx + y = 9 के चार हल ज्ञात कीजिए।' },
        answer: { en: '(0, 9), (1, 9 − π), (2, 9 − 2π), (9/π, 0).', hi: '(0, 9), (1, 9 − π), (2, 9 − 2π), (9/π, 0)।' },
      },
    ],
    mindMap: {
      center: { en: 'Linear Equations', hi: 'रैखिक समीकरण' },
      branches: [
        { label: { en: 'Standard Form', hi: 'मानक रूप' }, color: 'blue', items: [{ en: 'ax + by + c = 0', hi: 'ax + by + c = 0' }, { en: 'Degree = 1', hi: 'घात = 1' }] },
        { label: { en: 'Solutions', hi: 'हल' }, color: 'orange', items: [{ en: 'Infinitely Many', hi: 'अपरिमित अनेक हल' }, { en: 'Straight Line Graph', hi: 'सरल रेखा ग्राफ' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 5: INTRODUCTION TO EUCLID'S GEOMETRY
  // =====================================================
  {
    id: 'math-ch5-euclids-geometry',
    subjectId: 'mathematics',
    chapterNumber: 5,
    subDiscipline: 'Geometry',
    title: { en: "Introduction to Euclid's Geometry", hi: 'यूक्लिड की ज्यामिति का परिचय' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 5 (Ex 5.1): Euclid’s definitions, 7 Axioms (Common Notions), and 5 Postulates.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 5 (प्रश्नावली 5.1): यूक्लिड की परिभाषाएँ, 7 अभिगृहीत और 5 अभिधारणाएँ।',
    },
    exerciseNumbers: ['Ex 5.1'],
    topics: [
      { en: 'Euclid’s 7 Axioms', hi: 'यूक्लिड के 7 अभिगृहीत' },
      { en: 'Euclid’s 5 Postulates', hi: 'यूक्लिड की 5 अभिधारणाएँ' },
      { en: 'Deductive Proofs Using Axioms', hi: 'अभिगृहीतों द्वारा ज्यामितीय उपपत्ति' },
    ],
    overview: {
      en: 'Understand the logical foundations of geometry built by Euclid using self-evident axioms and geometric postulates.',
      hi: 'स्वयं-सिद्ध अभिगृहीतों और ज्यामितीय अभिधारणाओं पर आधारित यूक्लिड की ज्यामिति की तार्किक नींव को समझना।',
    },
    notes: [
      {
        heading: { en: 'Euclid’s Key Axioms & Five Postulates', hi: 'यूक्लिड के प्रमुख अभिगृहीत और पाँच अभिधारणाएँ' },
        points: [
          {
            en: 'Axiom 1: Things equal to the same thing are equal to one another. Axiom 5: The whole is greater than the part.',
            hi: 'अभिगृहीत 1: वे वस्तुएँ जो एक ही वस्तु के बराबर हों, परस्पर बराबर होती हैं। अभिगृहीत 5: पूर्ण अपने भाग से बड़ा होता है।',
          },
          {
            en: 'Postulate 1: A straight line may be drawn from any one point to any other point. Postulate 4: All right angles are equal to one another.',
            hi: 'अभिधारणा 1: एक बिंदु से अन्य बिंदु तक एक सीधी रेखा खींची जा सकती है। अभिधारणा 4: सभी समकोण परस्पर बराबर होते हैं।',
          },
          {
            en: 'Postulate 5: If a straight line falling on two straight lines makes interior angles on the same side with sum < 180°, the two lines meet on that side when extended.',
            hi: 'अभिधारणा 5: यदि एक सीधी रेखा दो सीधी रेखाओं पर गिरकर एक ही ओर के अंतःकोणों का योग 180° से कम बनाए, तो वे दोनों रेखाएँ बढ़ाने पर उसी ओर मिलती हैं।',
          },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Axioms vs Postulates', hi: 'अभिगृहीत बनाम अभिधारणाएँ' },
        meaning: {
          en: 'Axioms are universal assumptions used throughout mathematics; postulates are assumptions specific to geometry.',
          hi: 'अभिगृहीत संपूर्ण गणित में प्रयुक्त सर्वमान्य सत्य हैं, जबकि अभिधारणाएँ विशेष रूप से ज्यामिति से संबंधित होती हैं।',
        },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Theorem 5.1: Two Distinct Lines Cannot Have More Than One Point in Common', hi: 'प्रमेय 5.1: दो भिन्न रेखाओं में एक से अधिक उभयनिष्ठ बिंदु नहीं हो सकता' },
        statement: { en: 'Two distinct lines intersect at most at one point.', hi: 'दो भिन्न रेखाएँ अधिकतम एक ही बिंदु पर प्रतिच्छेद कर सकती हैं।' },
        proofOrBalance: {
          en: 'Suppose lines l and m intersect at two distinct points P and Q. Then two distinct lines pass through P and Q, contradicting the axiom that a unique line passes through two distinct points. Hence at most one common point.',
          hi: 'माना रेखाएँ l और m दो भिन्न बिंदुओं P और Q पर मिलती हैं। तब P और Q से होकर दो भिन्न रेखाएँ जाएँगी, जो इस अभिगृहीत का विरोधाभास है कि दो बिंदुओं से केवल एक अद्वितीय रेखा जाती है।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 5.1 Q4',
        question: {
          en: 'If a point C lies between two points A and B such that AC = BC, prove that AC = ½ AB.',
          hi: 'यदि दो बिंदुओं A और B के बीच एक बिंदु C ऐसा स्थित है कि AC = BC है, तो सिद्ध कीजिए कि AC = ½ AB है।',
        },
        steps: [
          { en: 'Given: AC = BC and point C lies between A and B.', hi: 'दिया है: AC = BC तथा बिंदु C, A और B के बीच है।' },
          { en: 'Add AC to both sides (Euclid’s Axiom 2: equals added to equals are equal): AC + AC = BC + AC.', hi: 'दोनों पक्षों में AC जोड़ने पर (यूक्लिड अभिगृहीत 2): AC + AC = BC + AC।' },
          { en: 'Since BC + AC coincides with AB (Axiom 4), 2AC = AB ⇒ AC = ½ AB.', hi: 'चूँकि BC + AC = AB (अभिगृहीत 4), अतः 2AC = AB ⇒ AC = ½ AB। (इति सिद्धम्)' },
        ],
        finalAnswer: { en: 'Proved: AC = ½ AB.', hi: 'सिद्ध हुआ: AC = ½ AB।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'How many dimensions does a surface have?', hi: 'एक पृष्ठ (Surface) की कितनी विमाएँ होती हैं?' },
        a: { en: 'Two dimensions (length and breadth).', hi: 'दो विमाएँ (लंबाई और चौड़ाई)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'If AC = BD for collinear points A, B, C, D in order, prove that AB = CD.', hi: 'यदि संरेख बिंदुओं A, B, C, D के लिए AC = BD है, तो सिद्ध कीजिए कि AB = CD।' },
        a: {
          en: 'Given AC = BD ⇒ AB + BC = BC + CD. Subtracting BC from both sides (Axiom 3: equals subtracted from equals leave equals), we get AB = CD.',
          hi: 'दिया है AC = BD ⇒ AB + BC = BC + CD। दोनों पक्षों से BC घटाने पर (अभिगृहीत 3) AB = CD प्राप्त होता है।',
        },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Why is Euclid’s Axiom 5 ("The whole is greater than the part") considered a universal truth?', hi: 'यूक्लिड का अभिगृहीत 5 ("पूर्ण अपने भाग से बड़ा होता है") एक सर्वव्यापी सत्य क्यों माना जाता है?' },
        a: {
          en: 'Because for any positive quantity (area, length, money, population, set) in any part of mathematics or daily life, a proper part is always strictly smaller than the whole containing it.',
          hi: 'क्योंकि गणित या दैनिक जीवन की किसी भी धनात्मक राशि (लंबाई, क्षेत्रफल, धन, जनसंख्या) में कोई भी भाग अपने संपूर्ण से सदैव छोटा होता है।',
        },
      },
    ],
    mcqs: [
      {
        id: 'm5-q1',
        question: { en: 'The number of dimensions of a solid is:', hi: 'एक ठोस (Solid) की विमाओं की संख्या होती है:' },
        options: [
          { en: '1', hi: '1' },
          { en: '2', hi: '2' },
          { en: '3', hi: '3' },
          { en: '0', hi: '0' },
        ],
        correctIndex: 2,
        explanation: { en: 'A solid has 3 dimensions: length, breadth, and height.', hi: 'ठोस की 3 विमाएँ होती हैं: लंबाई, चौड़ाई और ऊँचाई।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The boundaries of surfaces are ______.', hi: 'पृष्ठों के किनारे (परिसीमाएँ) ______ होती हैं।' },
        answer: { en: 'curves or straight lines', hi: 'वक्र या सीधी रेखाएँ' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Only one line can pass through a single point.', hi: 'एक बिंदु से होकर केवल एक ही रेखा खींची जा सकती है।' },
        isTrue: false,
        reason: { en: 'Infinitely many lines can pass through a single point.', hi: 'एक बिंदु से होकर अनंत रेखाएँ खींची जा सकती हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2023',
        marks: 2,
        question: { en: 'State any two of Euclid’s axioms.', hi: 'यूक्लिड के कोई दो अभिगृहीत लिखिए।' },
        answer: { en: '(1) Things equal to the same thing are equal to one another. (2) If equals are added to equals, the wholes are equal.', hi: '(1) जो वस्तुएँ एक ही वस्तु के बराबर हों वे परस्पर बराबर होती हैं। (2) बराबरों में बराबर जोड़ने पर पूर्ण बराबर होते हैं।' },
      },
    ],
    mindMap: {
      center: { en: "Euclid's Geometry", hi: 'यूक्लिड की ज्यामिति' },
      branches: [
        { label: { en: '7 Axioms', hi: '7 अभिगृहीत' }, color: 'blue', items: [{ en: 'Equals + Equals = Equals', hi: 'बराबर + बराबर = बराबर' }, { en: 'Whole > Part', hi: 'पूर्ण > भाग' }] },
        { label: { en: '5 Postulates', hi: '5 अभिधारणाएँ' }, color: 'purple', items: [{ en: 'All right angles equal', hi: 'सभी समकोण बराबर' }, { en: 'Parallel line condition', hi: 'समांतर रेखा की शर्त' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 6: LINES AND ANGLES
  // =====================================================
  {
    id: 'math-ch6-lines-and-angles',
    subjectId: 'mathematics',
    chapterNumber: 6,
    subDiscipline: 'Geometry',
    title: { en: 'Lines and Angles', hi: 'रेखाएँ और कोण' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 6 (Ex 6.1 & 6.2): Linear pair axiom, vertically opposite angles theorem, and parallel lines cut by a transversal.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 6 (प्रश्नावली 6.1 व 6.2): रैखिक युग्म अभिगृहीत, शीर्षाभिमुख कोण प्रमेय और तिर्यक रेखा द्वारा बने कोण।',
    },
    exerciseNumbers: ['Ex 6.1', 'Ex 6.2'],
    topics: [
      { en: 'Complementary, Supplementary & Linear Pair', hi: 'पूरक, संपूरक और रैखिक युग्म कोण' },
      { en: 'Vertically Opposite Angles (Theorem 6.1)', hi: 'शीर्षाभिमुख कोण (प्रमेय 6.1)' },
      { en: 'Parallel Lines & Transversal Angles', hi: 'समांतर रेखाएँ और तिर्यक रेखा' },
    ],
    overview: {
      en: 'Master angle pairs formed by intersecting lines and parallel lines cut by a transversal with formal geometric proofs.',
      hi: 'प्रतिच्छेदी रेखाओं तथा तिर्यक रेखा द्वारा समांतर रेखाओं पर बने कोण युग्मों और प्रमेयों का विस्तृत अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Angle Pairs & Parallel Line Rules', hi: 'कोण युग्म और समांतर रेखाओं के नियम' },
        points: [
          { en: 'Linear Pair Axiom: If a ray stands on a line, the sum of two adjacent angles so formed is 180°.', hi: 'रैखिक युग्म अभिगृहीत: यदि एक किरण एक रेखा पर खड़ी हो, तो बने दो आसन्न कोणों का योग 180° होता है।' },
          { en: 'For parallel lines l ∥ m cut by transversal t: Corresponding angles are equal, Alternate interior angles are equal, and Co-interior angles sum to 180°.', hi: 'यदि तिर्यक रेखा t दो समांतर रेखाओं l ∥ m को काटे, तो संगत कोण बराबर, एकांतर अंतःकोण बराबर और एक ही ओर के अंतःकोणों का योग 180° होता है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Reflex Angle', hi: 'प्रतिवर्ती कोण' },
        meaning: { en: 'An angle strictly greater than 180° and less than 360°.', hi: '180° से बड़ा और 360° से छोटा कोण प्रतिवर्ती कोण कहलाता है।' },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Theorem 6.1: Vertically Opposite Angles Are Equal', hi: 'प्रमेय 6.1: दो प्रतिच्छेदी रेखाओं के शीर्षाभिमुख कोण बराबर होते हैं' },
        statement: { en: 'If lines AB and CD intersect at O, then ∠AOC = ∠BOD and ∠AOD = ∠BOC.', hi: 'यदि रेखाएँ AB और CD बिंदु O पर प्रतिच्छेद करें, तो ∠AOC = ∠BOD तथा ∠AOD = ∠BOC।' },
        proofOrBalance: {
          en: 'Ray OA stands on line CD ⇒ ∠AOC + ∠AOD = 180° (Linear Pair). Ray OD stands on line AB ⇒ ∠AOD + ∠BOD = 180°. Comparing both: ∠AOC + ∠AOD = ∠AOD + ∠BOD ⇒ ∠AOC = ∠BOD.',
          hi: 'किरण OA रेखा CD पर खड़ी है ⇒ ∠AOC + ∠AOD = 180°। किरण OD रेखा AB पर खड़ी है ⇒ ∠AOD + ∠BOD = 180°। तुलना करने पर ∠AOC = ∠BOD।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 6.1 Q1',
        question: {
          en: 'Lines AB and CD intersect at O. If ∠AOC + ∠BOE = 70° and ∠BOD = 40°, find ∠BOE and reflex ∠COE.',
          hi: 'रेखाएँ AB और CD बिंदु O पर प्रतिच्छेद करती हैं। यदि ∠AOC + ∠BOE = 70° और ∠BOD = 40° है, तो ∠BOE और प्रतिवर्ती ∠COE ज्ञात कीजिए।',
        },
        steps: [
          { en: '∠AOC = ∠BOD = 40° (vertically opposite angles).', hi: '∠AOC = ∠BOD = 40° (शीर्षाभिमुख कोण)।' },
          { en: 'Given ∠AOC + ∠BOE = 70° ⇒ 40° + ∠BOE = 70° ⇒ ∠BOE = 30°.', hi: 'दिया है ∠AOC + ∠BOE = 70° ⇒ 40° + ∠BOE = 70° ⇒ ∠BOE = 30°।' },
          { en: 'Angles on line AB sum to 180°: ∠AOC + ∠COE + ∠BOE = 180° ⇒ 70° + ∠COE = 180° ⇒ ∠COE = 110°. Reflex ∠COE = 360° − 110° = 250°.', hi: 'रेखा AB पर कोणों का योग = 180° ⇒ ∠COE = 180° − 70° = 110°। प्रतिवर्ती ∠COE = 360° − 110° = 250°।' },
        ],
        finalAnswer: { en: '∠BOE = 30°, Reflex ∠COE = 250°.', hi: '∠BOE = 30°, प्रतिवर्ती ∠COE = 250°।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Find the angle which is equal to its complement.', hi: 'वह कोण ज्ञात कीजिए जो अपने पूरक के बराबर हो।' },
        a: { en: 'x + x = 90° ⇒ 2x = 90° ⇒ x = 45°.', hi: 'x + x = 90° ⇒ 2x = 90° ⇒ x = 45°।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Two supplementary angles are in the ratio 4 : 5. Find both angles.', hi: 'दो संपूरक कोण 4 : 5 के अनुपात में हैं। दोनों कोण ज्ञात कीजिए।' },
        a: { en: '4x + 5x = 180° ⇒ 9x = 180° ⇒ x = 20°. Angles are 80° and 100°.', hi: '4x + 5x = 180° ⇒ 9x = 180° ⇒ x = 20°। कोण 80° और 100° हैं।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Lines PQ ∥ RS and transversal intersects them. Prove that the bisectors of a pair of alternate interior angles are parallel.', hi: 'यदि रेखाएँ PQ ∥ RS को एक तिर्यक रेखा काटे, तो सिद्ध कीजिए कि एकांतर अंतःकोणों के समद्विभाजक समांतर होते हैं।' },
        a: {
          en: 'Since PQ ∥ RS, alternate interior angles are equal (∠1 = ∠2). Taking halves: ½∠1 = ½∠2. These halves form equal alternate interior angles for the two bisector rays, proving the bisectors are parallel.',
          hi: 'चूँकि PQ ∥ RS, एकांतर अंतःकोण बराबर हैं (∠1 = ∠2)। आधा करने पर ½∠1 = ½∠2। ये दोनों समद्विभाजक किरणों के एकांतर अंतःकोण हैं, अतः समद्विभाजक समांतर हैं।',
        },
      },
    ],
    mcqs: [
      {
        id: 'm6-lines-q1',
        question: { en: 'If two interior angles on the same side of a transversal intersecting parallel lines are in the ratio 2 : 3, the greater angle is:', hi: 'समांतर रेखाओं पर तिर्यक रेखा के एक ही ओर के अंतःकोणों का अनुपात 2 : 3 हो, तो बड़ा कोण है:' },
        options: [
          { en: '54°', hi: '54°' },
          { en: '108°', hi: '108°' },
          { en: '120°', hi: '120°' },
          { en: '136°', hi: '136°' },
        ],
        correctIndex: 1,
        explanation: { en: '2x + 3x = 180° ⇒ x = 36° ⇒ greater angle = 3 × 36° = 108°.', hi: '2x + 3x = 180° ⇒ x = 36° ⇒ बड़ा कोण = 3 × 36° = 108°।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Lines parallel to the same line are ______ to each other.', hi: 'वे रेखाएँ जो एक ही रेखा के समांतर होती हैं, परस्पर ______ होती हैं।' },
        answer: { en: 'parallel', hi: 'समांतर' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Sum of two acute angles can never be supplementary.', hi: 'दो न्यून कोणों का योग कभी संपूरक (180°) नहीं हो सकता।' },
        isTrue: true,
        reason: { en: 'Each acute angle is < 90°, so their sum is always < 180°.', hi: 'प्रत्येक न्यून कोण 90° से कम होता है, अतः उनका योग सदैव 180° से कम होगा।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'If AB ∥ CD, ∠APQ = 50° and ∠PRD = 127°, find x = ∠PQR and y = ∠QPR.', hi: 'यदि AB ∥ CD, ∠APQ = 50° और ∠PRD = 127° है, तो x = ∠PQR और y = ∠QPR ज्ञात कीजिए।' },
        answer: { en: 'x = ∠APQ = 50° (alternate interior). 50° + y = 127° ⇒ y = 77°.', hi: 'x = 50° (एकांतर अंतःकोण)। 50° + y = 127° ⇒ y = 77°।' },
      },
    ],
    mindMap: {
      center: { en: 'Lines & Angles', hi: 'रेखाएँ और कोण' },
      branches: [
        { label: { en: 'Intersecting', hi: 'प्रतिच्छेदी' }, color: 'blue', items: [{ en: 'Linear Pair = 180°', hi: 'रैखिक युग्म = 180°' }, { en: 'VOA are Equal', hi: 'शीर्षाभिमुख कोण बराबर' }] },
        { label: { en: 'Parallel Lines', hi: 'समांतर रेखाएँ' }, color: 'green', items: [{ en: 'Corresponding Equal', hi: 'संगत कोण बराबर' }, { en: 'Co-interior = 180°', hi: 'अंतःकोण योग = 180°' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 8: QUADRILATERALS
  // =====================================================
  {
    id: 'math-ch8-quadrilaterals',
    subjectId: 'mathematics',
    chapterNumber: 8,
    subDiscipline: 'Geometry',
    title: { en: 'Quadrilaterals', hi: 'चतुर्भुज' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 8 (Ex 8.1 & 8.2): Properties of parallelograms, rectangles, rhombuses, squares, and the Mid-Point Theorem.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 8 (प्रश्नावली 8.1 व 8.2): समांतर चतुर्भुज के गुण, आयत, समचतुर्भुज, वर्ग और मध्य-बिंदु प्रमेय।',
    },
    exerciseNumbers: ['Ex 8.1', 'Ex 8.2'],
    topics: [
      { en: 'Properties of a Parallelogram', hi: 'समांतर चतुर्भुज के गुण' },
      { en: 'Diagonals of Rhombus, Rectangle & Square', hi: 'समचतुर्भुज, आयत व वर्ग के विकर्ण' },
      { en: 'Mid-Point Theorem & Its Converse', hi: 'मध्य-बिंदु प्रमेय और उसका विलोम' },
    ],
    overview: {
      en: 'Learn angle-sum properties, parallelogram theorems, diagonal characterizations, and the Mid-Point Theorem with full proofs.',
      hi: 'चतुर्भुज के कोण योग, समांतर चतुर्भुज के प्रमेय, विकर्णों के गुणधर्म और मध्य-बिंदु प्रमेय की उपपत्तियाँ।',
    },
    notes: [
      {
        heading: { en: 'Parallelogram Properties & Mid-Point Theorem', hi: 'समांतर चतुर्भुज और मध्य-बिंदु प्रमेय' },
        points: [
          { en: 'In a parallelogram: opposite sides are equal, opposite angles are equal, and diagonals bisect each other.', hi: 'समांतर चतुर्भुज में सम्मुख भुजाएँ बराबर, सम्मुख कोण बराबर और विकर्ण परस्पर समद्विभाजित करते हैं।' },
          { en: 'Rectangle: diagonals are equal and bisect each other. Rhombus: diagonals bisect each other at 90°. Square: diagonals are equal and bisect at 90°.', hi: 'आयत: विकर्ण बराबर व समद्विभाजक। समचतुर्भुज: विकर्ण 90° पर समद्विभाजित करते हैं। वर्ग: विकर्ण बराबर और 90° पर समद्विभाजक।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Parallelogram', hi: 'समांतर चतुर्भुज' },
        meaning: { en: 'A quadrilateral with both pairs of opposite sides parallel.', hi: 'ऐसा चतुर्भुज जिसकी सम्मुख भुजाओं के दोनों युग्म समांतर हों।' },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Theorem 8.9: Mid-Point Theorem', hi: 'प्रमेय 8.9: मध्य-बिंदु प्रमेय' },
        statement: { en: 'The line segment joining the mid-points of two sides of a triangle is parallel to the third side and half of it.', hi: 'किसी त्रिभुज की दो भुजाओं के मध्य-बिंदुओं को मिलाने वाला रेखाखंड तीसरी भुजा के समांतर और उसका आधा होता है।' },
        proofOrBalance: {
          en: 'In △ABC, let E and F be mid-points of AB and AC. Draw CD ∥ BA meeting EF produced at D. △AEF ≅ △CDF (ASA) ⇒ AE = CD = BE and EF = DF. Thus BCDE is a parallelogram ⇒ ED ∥ BC and EF = ½ ED = ½ BC.',
          hi: '△ABC में E व F क्रमशः AB व AC के मध्य-बिंदु हैं। CD ∥ BA खींचें जो EF को आगे बढ़ाने पर D पर मिले। △AEF ≅ △CDF (ASA) ⇒ BCDE एक समांतर चतुर्भुज है ⇒ EF ∥ BC और EF = ½ BC।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 8.1 Q1',
        question: {
          en: 'The angles of a quadrilateral are in the ratio 3 : 5 : 9 : 13. Find all four angles.',
          hi: 'एक चतुर्भुज के कोण 3 : 5 : 9 : 13 के अनुपात में हैं। इसके सभी कोण ज्ञात कीजिए।',
        },
        steps: [
          { en: 'Let angles be 3x, 5x, 9x, 13x. By Angle Sum Property: 3x + 5x + 9x + 13x = 360°.', hi: 'माना कोण 3x, 5x, 9x, 13x हैं। कोण योग गुण से: 3x + 5x + 9x + 13x = 360°।' },
          { en: '30x = 360° ⇒ x = 12°.', hi: '30x = 360° ⇒ x = 12°।' },
          { en: 'Angles = 36°, 60°, 108°, 156°.', hi: 'कोण = 36°, 60°, 108°, 156°।' },
        ],
        finalAnswer: { en: '36°, 60°, 108° and 156°.', hi: '36°, 60°, 108° और 156°।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'What figure is formed by joining the mid-points of sides of any quadrilateral?', hi: 'किसी चतुर्भुज की भुजाओं के मध्य-बिंदुओं को मिलाने से कौन-सी आकृति बनती है?' },
        a: { en: 'A parallelogram (by Mid-Point Theorem).', hi: 'एक समांतर चतुर्भुज (मध्य-बिंदु प्रमेय द्वारा)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'In parallelogram ABCD, ∠A = 75°. Find ∠B, ∠C and ∠D.', hi: 'समांतर चतुर्भुज ABCD में ∠A = 75° है। ∠B, ∠C और ∠D ज्ञात कीजिए।' },
        a: { en: 'Opposite angles equal ⇒ ∠C = 75°. Adjacent angles supplementary ⇒ ∠B = ∠D = 180° − 75° = 105°.', hi: 'सम्मुख कोण बराबर ⇒ ∠C = 75°। आसन्न कोण संपूरक ⇒ ∠B = ∠D = 180° − 75° = 105°।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Show that if the diagonals of a quadrilateral bisect each other at right angles, then it is a rhombus.', hi: 'दर्शाइए कि यदि किसी चतुर्भुज के विकर्ण परस्पर समकोण पर समद्विभाजित करें, तो वह एक समचतुर्भुज होता है।' },
        a: {
          en: 'Since diagonals bisect each other, ABCD is a parallelogram. In △AOB and △COB: OA = OC, OB = OB, ∠AOB = ∠COB = 90° ⇒ △AOB ≅ △COB (SAS) ⇒ AB = BC. Hence all four sides are equal, so ABCD is a rhombus.',
          hi: 'विकर्ण समद्विभाजित करते हैं अतः ABCD समांतर चतुर्भुज है। △AOB व △COB में OA = OC, OB = OB, ∠AOB = ∠COB = 90° ⇒ △AOB ≅ △COB (SAS) ⇒ AB = BC। अतः चारों भुजाएँ बराबर हैं और ABCD समचतुर्भुज है।',
        },
      },
    ],
    mcqs: [
      {
        id: 'm8-q1',
        question: { en: 'Diagonals of a rhombus always:', hi: 'समचतुर्भुज के विकर्ण सदैव:' },
        options: [
          { en: 'Are equal in length', hi: 'लंबाई में बराबर होते हैं' },
          { en: 'Bisect each other at 90°', hi: 'परस्पर 90° पर समद्विभाजित करते हैं' },
          { en: 'Do not intersect', hi: 'प्रतिच्छेद नहीं करते' },
          { en: 'Make 60° with each other', hi: '60° का कोण बनाते हैं' },
        ],
        correctIndex: 1,
        explanation: { en: 'Diagonals of a rhombus are perpendicular bisectors of each other.', hi: 'समचतुर्भुज के विकर्ण एक-दूसरे के लंब समद्विभाजक होते हैं।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'A diagonal of a parallelogram divides it into two ______ triangles.', hi: 'समांतर चतुर्भुज का विकर्ण उसे दो ______ त्रिभुजों में विभाजित करता है।' },
        answer: { en: 'congruent', hi: 'सर्वांगसम' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Every square is a rhombus as well as a rectangle.', hi: 'प्रत्येक वर्ग एक समचतुर्भुज तथा एक आयत दोनों होता है।' },
        isTrue: true,
        reason: { en: 'A square has all sides equal (rhombus) and all angles 90° (rectangle).', hi: 'वर्ग की सभी भुजाएँ बराबर और सभी कोण 90° के होते हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 4,
        question: { en: 'ABCD is a rectangle and P, Q, R, S are mid-points of AB, BC, CD, DA. Prove PQRS is a rhombus.', hi: 'ABCD एक आयत है और P, Q, R, S भुजाओं के मध्य-बिंदु हैं। सिद्ध कीजिए कि PQRS एक समचतुर्भुज है।' },
        answer: { en: 'By Mid-Point Theorem, PQ = SR = ½ AC and QR = PS = ½ BD. Since diagonals of a rectangle are equal (AC = BD), PQ = QR = RS = SP ⇒ PQRS is a rhombus.', hi: 'मध्य-बिंदु प्रमेय से PQ = SR = ½ AC व QR = PS = ½ BD। आयत के विकर्ण AC = BD बराबर होते हैं, अतः चारों भुजाएँ बराबर हैं और PQRS समचतुर्भुज है।' },
      },
    ],
    mindMap: {
      center: { en: 'Quadrilaterals', hi: 'चतुर्भुज' },
      branches: [
        { label: { en: 'Types', hi: 'प्रकार' }, color: 'blue', items: [{ en: 'Parallelogram & Rectangle', hi: 'समांतर चतुर्भुज व आयत' }, { en: 'Rhombus & Square', hi: 'समचतुर्भुज व वर्ग' }] },
        { label: { en: 'Key Theorem', hi: 'प्रमुख प्रमेय' }, color: 'orange', items: [{ en: 'Mid-Point Theorem', hi: 'मध्य-बिंदु प्रमेय' }, { en: 'Angle Sum = 360°', hi: 'कोण योग = 360°' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 10: HERON'S FORMULA
  // =====================================================
  {
    id: 'math-ch10-herons-formula',
    subjectId: 'mathematics',
    chapterNumber: 10,
    subDiscipline: 'Mensuration',
    title: { en: "Heron's Formula", hi: 'हीरोन का सूत्र' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 10 (Ex 10.1): Area of a triangle using sides a, b, c and semi-perimeter s = (a+b+c)/2.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 10 (प्रश्नावली 10.1): भुजाओं a, b, c और अर्ध-परिमाप s = (a+b+c)/2 द्वारा त्रिभुज का क्षेत्रफल।',
    },
    exerciseNumbers: ['Ex 10.1'],
    topics: [
      { en: 'Semi-perimeter s = (a + b + c)/2', hi: 'अर्ध-परिमाप s = (a + b + c)/2' },
      { en: 'Area of Scalene, Isosceles & Equilateral Triangles', hi: 'विषमबाहु, समद्विबाहु व समबाहु त्रिभुज का क्षेत्रफल' },
      { en: 'Costing & Real-Life Triangular Field Problems', hi: 'त्रिभुजाकार मैदान व बाड़/रंगाई के प्रश्न' },
    ],
    overview: {
      en: 'Compute the exact area of any triangle directly from its three side lengths without knowing its altitude.',
      hi: 'बिना ऊँचाई ज्ञात किए केवल तीनों भुजाओं की लंबाई से किसी भी त्रिभुज का सटीक क्षेत्रफल निकालना।',
    },
    notes: [
      {
        heading: { en: "Applying Heron's Formula", hi: 'हीरोन के सूत्र का उपयोग' },
        points: [
          { en: 'For a triangle with sides a, b, c: Semi-perimeter s = (a + b + c)/2 and Area = √[s(s − a)(s − b)(s − c)].', hi: 'भुजाओं a, b, c वाले त्रिभुज का अर्ध-परिमाप s = (a + b + c)/2 तथा क्षेत्रफल = √[s(s − a)(s − b)(s − c)]।' },
          { en: 'For an equilateral triangle of side a: Area = (√3 / 4) a².', hi: 'भुजा a वाले समबाहु त्रिभुज का क्षेत्रफल = (√3 / 4) a² होता है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Semi-perimeter (s)', hi: 'अर्ध-परिमाप (s)' },
        meaning: { en: 'Half of the perimeter of a triangle: s = (a + b + c)/2.', hi: 'त्रिभुज के परिमाप का आधा: s = (a + b + c)/2।' },
      },
    ],
    formulas: [
      {
        label: { en: "Heron's Formula", hi: 'हीरोन का सूत्र' },
        expression: 'Area = √[s(s − a)(s − b)(s − c)],  where s = (a + b + c) / 2',
        explanation: { en: 'Works for every valid triangle when all three side lengths are known.', hi: 'तीनों भुजाएँ ज्ञात होने पर किसी भी त्रिभुज के लिए लागू होता है।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 10.1 Q5',
        question: {
          en: 'Sides of a triangle are in the ratio 12 : 17 : 25 and its perimeter is 540 cm. Find its area.',
          hi: 'एक त्रिभुज की भुजाओं का अनुपात 12 : 17 : 25 है और उसका परिमाप 540 cm है। इस त्रिभुज का क्षेत्रफल ज्ञात कीजिए।',
        },
        steps: [
          { en: 'Let sides be 12x, 17x, 25x ⇒ 54x = 540 ⇒ x = 10 cm. So a = 120 cm, b = 170 cm, c = 250 cm.', hi: 'माना भुजाएँ 12x, 17x, 25x हैं ⇒ 54x = 540 ⇒ x = 10 cm। अतः a = 120, b = 170, c = 250 cm।' },
          { en: 'Semi-perimeter s = 540 / 2 = 270 cm.', hi: 'अर्ध-परिमाप s = 540 / 2 = 270 cm।' },
          { en: 'Area = √[270 × (270 − 120) × (270 − 170) × (270 − 250)] = √[270 × 150 × 100 × 20] = √81000000 = 9000 cm².', hi: 'क्षेत्रफल = √[270 × 150 × 100 × 20] = √81000000 = 9000 cm²।' },
        ],
        finalAnswer: { en: '9000 cm²', hi: '9000 cm²' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Find the area of an equilateral triangle of side 10 cm.', hi: '10 cm भुजा वाले समबाहु त्रिभुज का क्षेत्रफल ज्ञात कीजिए।' },
        a: { en: '(√3 / 4) × 10² = 25√3 cm².', hi: '(√3 / 4) × 10² = 25√3 cm²।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'An isosceles triangle has perimeter 30 cm and each equal side is 12 cm. Find its area.', hi: 'एक समद्विबाहु त्रिभुज का परिमाप 30 cm है और बराबर भुजाएँ 12 cm की हैं। क्षेत्रफल ज्ञात कीजिए।' },
        a: { en: 'Third side c = 30 − 24 = 6 cm, s = 15 cm. Area = √(15 × 3 × 3 × 9) = 9√15 cm².', hi: 'तीसरी भुजा = 6 cm, s = 15 cm। क्षेत्रफल = √(15 × 3 × 3 × 9) = 9√15 cm²।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'The triangular side walls of a flyover have sides 122 m, 22 m and 120 m. Advertisements yield ₹5000 per m² per year. Find the rent for 3 months.', hi: 'एक फ्लाईओवर की त्रिभुजाकार दीवार की भुजाएँ 122 m, 22 m और 120 m हैं। विज्ञापन से ₹5000 प्रति m² प्रति वर्ष आय होती है। 3 महीने का किराया ज्ञात कीजिए।' },
        a: {
          en: 's = (122 + 22 + 120)/2 = 132 m. Area = √(132 × 10 × 110 × 12) = 1320 m². Rent for 3 months = 1320 × 5000 × (3/12) = ₹16,50,000.',
          hi: 's = 132 m। क्षेत्रफल = √(132 × 10 × 110 × 12) = 1320 m²। 3 महीने का किराया = 1320 × 5000 × (3/12) = ₹16,50,000।',
        },
      },
    ],
    mcqs: [
      {
        id: 'm10-q1',
        question: { en: 'Area of a triangle with sides 3 cm, 4 cm, and 5 cm is:', hi: '3 cm, 4 cm और 5 cm भुजाओं वाले त्रिभुज का क्षेत्रफल है:' },
        options: [
          { en: '6 cm²', hi: '6 cm²' },
          { en: '12 cm²', hi: '12 cm²' },
          { en: '10 cm²', hi: '10 cm²' },
          { en: '7.5 cm²', hi: '7.5 cm²' },
        ],
        correctIndex: 0,
        explanation: { en: 's = 6 ⇒ Area = √(6 × 3 × 2 × 1) = √36 = 6 cm².', hi: 's = 6 ⇒ क्षेत्रफल = √(6 × 3 × 2 × 1) = 6 cm²।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'If each side of a triangle is doubled, its area becomes ______ times.', hi: 'यदि त्रिभुज की प्रत्येक भुजा दोगुनी कर दी जाए, तो क्षेत्रफल ______ गुना हो जाता है।' },
        answer: { en: '4', hi: '4' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Heron’s formula requires knowing at least one angle of the triangle.', hi: 'हीरोन के सूत्र के लिए त्रिभुज का कम से कम एक कोण ज्ञात होना आवश्यक है।' },
        isTrue: false,
        reason: { en: 'It uses only the three side lengths a, b, and c.', hi: 'यह केवल तीनों भुजाओं a, b, c का उपयोग करता है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'Find the area of a triangle whose two sides are 18 cm and 10 cm and perimeter is 42 cm.', hi: 'उस त्रिभुज का क्षेत्रफल ज्ञात कीजिए जिसकी दो भुजाएँ 18 cm व 10 cm और परिमाप 42 cm है।' },
        answer: { en: 'Third side = 14 cm, s = 21 cm ⇒ Area = √(21 × 3 × 11 × 7) = 21√11 cm².', hi: 'तीसरी भुजा = 14 cm, s = 21 cm ⇒ क्षेत्रफल = 21√11 cm²।' },
      },
    ],
    mindMap: {
      center: { en: "Heron's Formula", hi: 'हीरोन का सूत्र' },
      branches: [
        { label: { en: 'Formula', hi: 'सूत्र' }, color: 'green', items: [{ en: 's = (a+b+c)/2', hi: 's = (a+b+c)/2' }, { en: '√[s(s−a)(s−b)(s−c)]', hi: '√[s(s−a)(s−b)(s−c)]' }] },
        { label: { en: 'Special Case', hi: 'विशेष स्थिति' }, color: 'blue', items: [{ en: 'Equilateral = (√3/4)a²', hi: 'समबाहु = (√3/4)a²' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 12: STATISTICS
  // =====================================================
  {
    id: 'math-ch12-statistics',
    subjectId: 'mathematics',
    chapterNumber: 12,
    subDiscipline: 'Statistics',
    title: { en: 'Statistics (Bar Graphs, Histograms & Frequency Polygons)', hi: 'सांख्यिकी (दंड आलेख, आयतचित्र एवं बारंबारता बहुभुज)' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE 2025–26 Chapter 12 (Ex 12.1): Graphical representation of data — Bar Graphs, Histograms (uniform & varying widths), and Frequency Polygons.',
      hi: 'एनसीईआरटी/सीबीएसई 2025–26 अध्याय 12 (प्रश्नावली 12.1): आँकड़ों का आलेखीय निरूपण — दंड आलेख, आयतचित्र (समान व असमान चौड़ाई) और बारंबारता बहुभुज।',
    },
    exerciseNumbers: ['Ex 12.1'],
    topics: [
      { en: 'Bar Graphs for Discrete Data', hi: 'असतत आँकड़ों के लिए दंड आलेख' },
      { en: 'Histograms with Equal & Varying Class Widths', hi: 'समान और असमान वर्ग चौड़ाई के आयतचित्र' },
      { en: 'Class Marks & Frequency Polygons', hi: 'वर्ग चिह्न और बारंबारता बहुभुज' },
    ],
    overview: {
      en: 'Represent grouped and ungrouped statistical data visually using Bar Graphs, adjusted-height Histograms, and Frequency Polygons.',
      hi: 'वर्गीकृत और अवर्गीकृत आँकड़ों को दंड आलेख, समायोजित ऊँचाई वाले आयतचित्र और बारंबारता बहुभुज द्वारा दर्शाना।',
    },
    notes: [
      {
        heading: { en: 'Key Statistical Graphs & Formulas', hi: 'प्रमुख सांख्यिकीय आलेख और सूत्र' },
        points: [
          { en: 'Class Mark (Mid-point) = (Upper Class Limit + Lower Class Limit) / 2. Frequency polygons plot (Class Mark, Frequency).', hi: 'वर्ग चिह्न = (ऊपरी वर्ग सीमा + निचली वर्ग सीमा) / 2। बारंबारता बहुभुज में (वर्ग चिह्न, बारंबारता) आलेखित करते हैं।' },
          { en: 'For Histograms with varying class widths: Adjusted Frequency (Rectangle Height) = (Frequency / Class Width) × Minimum Class Width.', hi: 'असमान वर्ग चौड़ाई के आयतचित्र में आयत की समायोजित ऊँचाई = (बारंबारता / वर्ग चौड़ाई) × न्यूनतम वर्ग चौड़ाई।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Histogram', hi: 'आयतचित्र' },
        meaning: { en: 'A continuous grouped frequency graph of adjacent rectangles whose areas are proportional to class frequencies.', hi: 'संतत वर्गीकृत बारंबारता का ऐसा आलेख जिसमें सटे हुए आयतों के क्षेत्रफल बारंबारता के समानुपाती होते हैं।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Class Mark & Adjusted Frequency', hi: 'वर्ग चिह्न व समायोजित बारंबारता' },
        expression: 'Class Mark = (L + U) / 2   |   Adjusted Height = (f / w) × w_min',
        explanation: { en: 'Use adjusted height whenever class intervals have unequal widths.', hi: 'असमान वर्ग अंतराल होने पर समायोजित ऊँचाई का उपयोग करें।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 12.1 Q8',
        question: {
          en: 'In a frequency table, class 10–15 has frequency 6 and class 15–25 has frequency 10 (minimum width = 5). Calculate the adjusted rectangle height for class 15–25.',
          hi: 'एक बारंबारता सारणी में वर्ग 10–15 की बारंबारता 6 और वर्ग 15–25 की बारंबारता 10 है (न्यूनतम चौड़ाई = 5)। वर्ग 15–25 की समायोजित ऊँचाई ज्ञात कीजिए।',
        },
        steps: [
          { en: 'Class width of 15–25 is w = 25 − 15 = 10; minimum width w_min = 5.', hi: 'वर्ग 15–25 की चौड़ाई w = 25 − 15 = 10; न्यूनतम चौड़ाई w_min = 5।' },
          { en: 'Adjusted height = (Frequency / Class Width) × w_min = (10 / 10) × 5 = 5 units.', hi: 'समायोजित ऊँचाई = (10 / 10) × 5 = 5 इकाई।' },
        ],
        finalAnswer: { en: 'Adjusted height = 5 units.', hi: 'समायोजित ऊँचाई = 5 इकाई।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Find the class mark of the class interval 90–120.', hi: 'वर्ग अंतराल 90–120 का वर्ग चिह्न ज्ञात कीजिए।' },
        a: { en: '(90 + 120) / 2 = 105.', hi: '(90 + 120) / 2 = 105।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'State two key differences between a Bar Graph and a Histogram.', hi: 'दंड आलेख और आयतचित्र में दो प्रमुख अंतर बताइए।' },
        a: {
          en: '(1) Bar graphs have gaps between bars for discrete categories; Histograms have no gaps for continuous class intervals. (2) In histograms, area of each rectangle is proportional to frequency.',
          hi: '(1) दंड आलेख में दंडों के बीच अंतराल होता है जबकि आयतचित्र में आयत सटे होते हैं। (2) आयतचित्र में आयत का क्षेत्रफल बारंबारता के समानुपाती होता है।',
        },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Explain step-by-step how to draw a Frequency Polygon without drawing a Histogram.', hi: 'बिना आयतचित्र बनाए बारंबारता बहुभुज खींचने की चरणबद्ध विधि समझाइए।' },
        a: {
          en: '1) Compute class marks x = (L+U)/2 for every class. 2) Add one imagined class of frequency 0 before the first class and one after the last class. 3) Plot points (class mark, frequency) on graph paper and join consecutive points with straight line segments to form a closed polygon.',
          hi: '1) प्रत्येक वर्ग का वर्ग चिह्न निकालें। 2) प्रथम वर्ग से पहले और अंतिम वर्ग के बाद शून्य बारंबारता का एक-एक काल्पनिक वर्ग लें। 3) (वर्ग चिह्न, बारंबारता) बिंदुओं को ग्राफ पर अंकित कर सीधी रेखाओं से मिलाकर बंद बहुभुज बनाएँ।',
        },
      },
    ],
    mcqs: [
      {
        id: 'm12-q1',
        question: { en: 'In a histogram with equal class widths, the height of each rectangle is proportional to its:', hi: 'समान वर्ग चौड़ाई वाले आयतचित्र में प्रत्येक आयत की ऊँचाई किसके समानुपाती होती है?' },
        options: [
          { en: 'Class limit', hi: 'वर्ग सीमा' },
          { en: 'Frequency', hi: 'बारंबारता' },
          { en: 'Class mark', hi: 'वर्ग चिह्न' },
          { en: 'Range', hi: 'परिसर' },
        ],
        correctIndex: 1,
        explanation: { en: 'When widths are equal, height is directly proportional to class frequency.', hi: 'चौड़ाई समान होने पर ऊँचाई सीधे बारंबारता के समानुपाती होती है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'A kink (zigzag) on an axis indicates a ______ in the numerical scale from 0.', hi: 'अक्ष पर निकुंच (किंक) 0 से पैमाने में ______ को दर्शाता है।' },
        answer: { en: 'break', hi: 'विराम (अंतराल)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Frequency polygons are useful for comparing two different data sets on the same axes.', hi: 'एक ही अक्ष पर दो अलग-अलग आँकड़ों की तुलना के लिए बारंबारता बहुभुज उपयोगी है।' },
        isTrue: true,
        reason: { en: 'Multiple frequency polygons can be plotted on the same graph cleanly.', hi: 'एक ही ग्राफ पर दो बारंबारता बहुभुज आसानी से तुलना हेतु बनाए जा सकते हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'The class marks of a distribution are 104, 114, 124, 134. Find class size and class limits of the first class.', hi: 'एक बंटन के वर्ग चिह्न 104, 114, 124, 134 हैं। वर्ग माप और प्रथम वर्ग की सीमाएँ ज्ञात कीजिए।' },
        answer: { en: 'Class size h = 114 − 104 = 10. First class limits = 104 ± (10/2) = 99–109.', hi: 'वर्ग माप h = 10। प्रथम वर्ग सीमाएँ = 104 ± 5 = 99–109।' },
      },
    ],
    mindMap: {
      center: { en: 'Statistics', hi: 'सांख्यिकी' },
      branches: [
        { label: { en: 'Graphs', hi: 'आलेख' }, color: 'purple', items: [{ en: 'Bar Graph', hi: 'दंड आलेख' }, { en: 'Histogram & Polygon', hi: 'आयतचित्र व बहुभुज' }] },
        { label: { en: 'Formulas', hi: 'सूत्र' }, color: 'blue', items: [{ en: 'Class Mark = (L+U)/2', hi: 'वर्ग चिह्न = (L+U)/2' }, { en: 'Adjusted Frequency', hi: 'समायोजित बारंबारता' }] },
      ],
    },
  },
];
