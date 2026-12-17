import { Chapter } from '../types/curriculum';

export const MATH_CHAPTERS: Chapter[] = [
  {
    id: 'math-ch1-number-systems',
    subjectId: 'mathematics',
    chapterNumber: 1,
    subDiscipline: 'Number System',
    title: { en: 'Number Systems', hi: 'संख्या पद्धति' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE 2025–26: Ex 1.1–1.5 included (Successive Magnification ex-1.4 removed in rationalised NCERT; kept as reference for State Boards).',
      hi: 'एनसीईआरटी/सीबीएसई 2025–26: प्रश्नावली 1.1–1.5 सम्मिलित (उत्तरोत्तर आवर्धन युक्तिसंगत एनसीईआरटी में हटाया गया, राज्य बोर्डों हेतु संदर्भ)।',
    },
    exerciseNumbers: ['Ex 1.1', 'Ex 1.2', 'Ex 1.3', 'Ex 1.4', 'Ex 1.5'],
    topics: [
      { en: 'Rational & Irrational Numbers', hi: 'परिमेय एवं अपरिमेय संख्याएँ' },
      { en: 'Decimal Expansions', hi: 'दशमलव प्रसार' },
      { en: 'Rationalising the Denominator', hi: 'हर का परिमेयीकरण' },
      { en: 'Laws of Exponents for Real Numbers', hi: 'वास्तविक संख्याओं के लिए घातांक नियम' },
    ],
    overview: {
      en: 'Builds the complete real number line by uniting natural numbers, whole numbers, integers, rational numbers (p/q, q ≠ 0), and irrational numbers (like √2, √3, π). Students learn decimal expansions, operations on radicals, rationalisation, and laws of fractional exponents.',
      hi: 'यह अध्याय प्राकृत संख्याओं, पूर्ण संख्याओं, पूर्णांकों, परिमेय संख्याओं (p/q, q ≠ 0) और अपरिमेय संख्याओं (जैसे √2, √3, π) को मिलाकर संपूर्ण वास्तविक संख्या रेखा को स्पष्ट करता है। इसमें दशमलव प्रसार, हर का परिमेयीकरण और घातांक नियम शामिल हैं।',
    },
    notes: [
      {
        heading: { en: 'Classification of Real Numbers', hi: 'वास्तविक संख्याओं का वर्गीकरण' },
        points: [
          {
            en: 'Rational numbers can be written as p/q where p and q are integers and q ≠ 0. Between any two rational numbers there exist infinitely many rational numbers.',
            hi: 'परिमेय संख्याओं को p/q के रूप में लिखा जा सकता है जहाँ p व q पूर्णांक हैं और q ≠ 0 है। किन्हीं दो परिमेय संख्याओं के बीच अनंत परिमेय संख्याएँ होती हैं।',
          },
          {
            en: 'Irrational numbers cannot be written as p/q. Their decimal expansion is non-terminating and non-recurring (e.g., √2 = 1.414213..., π = 3.14159...).',
            hi: 'अपरिमेय संख्याओं को p/q के रूप में नहीं लिखा जा सकता। इनका दशमलव प्रसार अनवसानी अनावर्ती होता है (जैसे √2 = 1.414213..., π = 3.14159...)।',
          },
          {
            en: 'Every real number is represented by a unique point on the number line, and every point on the number line represents a unique real number.',
            hi: 'प्रत्येक वास्तविक संख्या संख्या रेखा पर एक अद्वितीय बिंदु से निरूपित होती है और संख्या रेखा का प्रत्येक बिंदु एक अद्वितीय वास्तविक संख्या को दर्शाता है।',
          },
        ],
      },
      {
        heading: { en: 'Operations & Rationalisation', hi: 'संक्रियाएँ एवं हर का परिमेयीकरण' },
        points: [
          {
            en: 'Sum or difference of a rational number and an irrational number is always irrational (e.g., 2 + √3 is irrational).',
            hi: 'एक परिमेय और एक अपरिमेय संख्या का योग या अंतर सदैव अपरिमेय होता है (जैसे 2 + √3 अपरिमेय है)।',
          },
          {
            en: 'To rationalise 1/(√a + √b), multiply numerator and denominator by its conjugate (√a − √b) so the denominator becomes (a − b).',
            hi: '1/(√a + √b) का हर परिमेयीकरण करने के लिए अंश व हर को इसके संयुग्मी (√a − √b) से गुणा किया जाता है, जिससे हर (a − b) बन जाता है।',
          },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Rational Number', hi: 'परिमेय संख्या' },
        meaning: {
          en: 'A number expressible in the form p/q where p, q ∈ Z and q ≠ 0. Its decimal form either terminates or repeats periodically.',
          hi: 'वह संख्या जिसे p/q के रूप में लिखा जा सके जहाँ p, q पूर्णांक हैं और q ≠ 0। इसका दशमलव प्रसार सांत या अनवसानी आवर्ती होता है।',
        },
      },
      {
        term: { en: 'Irrational Number', hi: 'अपरिमेय संख्या' },
        meaning: {
          en: 'A real number that cannot be written as a ratio of two integers; its decimal expansion is non-terminating and non-repeating.',
          hi: 'ऐसी वास्तविक संख्या जिसे दो पूर्णांकों के अनुपात के रूप में नहीं लिखा जा सकता; इसका दशमलव प्रसार अनवसानी अनावर्ती होता है।',
        },
      },
      {
        term: { en: 'Rationalising Factor', hi: 'परिमेयीकरण गुणक' },
        meaning: {
          en: 'An expression that, when multiplied by an irrational denominator, converts it into a rational number.',
          hi: 'वह व्यंजक जिससे किसी अपरिमेय हर को गुणा करने पर वह परिमेय संख्या में बदल जाता है।',
        },
      },
    ],
    formulas: [
      {
        label: { en: 'Product Law of Exponents', hi: 'घातांक का गुणन नियम' },
        expression: 'a^m × a^n = a^(m + n)',
        explanation: {
          en: 'When bases are equal and positive real numbers, add the powers during multiplication.',
          hi: 'समान धनात्मक आधार होने पर गुणा करते समय घातें जुड़ जाती हैं।',
        },
      },
      {
        label: { en: 'Quotient Law of Exponents', hi: 'घातांक का भाग नियम' },
        expression: 'a^m ÷ a^n = a^(m − n)',
        explanation: {
          en: 'Subtract the denominator exponent from the numerator exponent for identical bases.',
          hi: 'समान आधार पर भाग करने पर अंश की घात से हर की घात घटाई जाती है।',
        },
      },
      {
        label: { en: 'Power of a Power & Radical Identity', hi: 'घात की घात एवं करणी सर्वसमिका' },
        expression: '(a^m)^n = a^(mn),   (√a + √b)(√a − √b) = a − b',
        explanation: {
          en: 'Multiply nested exponents; use difference of squares to eliminate square roots from denominators.',
          hi: 'घात के ऊपर घात होने पर घातों का गुणा होता है; वर्गों के अंतर से हर का वर्गमूल हटाया जाता है।',
        },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Geometric Location of √2 on the Number Line', hi: 'संख्या रेखा पर √2 का ज्यामितीय निरूपण' },
        statement: {
          en: 'Construct a unit square OABC of side 1 unit on the number line starting at O(0). The diagonal OB has length √2.',
          hi: 'संख्या रेखा पर O(0) से 1 इकाई भुजा का वर्ग OABC बनाइए। इसके विकर्ण OB की लंबाई √2 होती है।',
        },
        proofOrBalance: {
          en: 'By Pythagoras Theorem in right △OAB: OB² = OA² + AB² = 1² + 1² = 2 ⇒ OB = √2. Draw an arc with centre O and radius OB cutting the number line at P; point P represents √2.',
          hi: 'समकोण △OAB में पाइथागोरस प्रमेय से: OB² = OA² + AB² = 1² + 1² = 2 ⇒ OB = √2। केंद्र O और त्रिज्या OB से चाप खींचने पर संख्या रेखा का कटान बिंदु P, √2 को दर्शाता है।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 1.3 Q3(i)',
        question: { en: 'Express 0.6666... (0.6̄) in the form p/q where p and q are integers and q ≠ 0.', hi: '0.6666... (0.6̄) को p/q के रूप में व्यक्त कीजिए, जहाँ p और q पूर्णांक हैं तथा q ≠ 0 है।' },
        steps: [
          { en: 'Step 1: Let x = 0.6666... — Equation (1)', hi: 'चरण 1: माना x = 0.6666... — समीकरण (1)' },
          { en: 'Step 2: Since 1 digit repeats, multiply both sides by 10: 10x = 6.6666... — Equation (2)', hi: 'चरण 2: चूँकि 1 अंक की पुनरावृत्ति हो रही है, दोनों पक्षों को 10 से गुणा करने पर: 10x = 6.6666... — समीकरण (2)' },
          { en: 'Step 3: Subtract Equation (1) from Equation (2): 10x − x = 6.6666... − 0.6666... ⇒ 9x = 6', hi: 'चरण 3: समीकरण (2) में से समीकरण (1) घटाने पर: 10x − x = 6.6666... − 0.6666... ⇒ 9x = 6' },
          { en: 'Step 4: Solve for x: x = 6/9 = 2/3 (lowest form).', hi: 'चरण 4: x का मान निकालने पर: x = 6/9 = 2/3 (सरलतम रूप)।' },
        ],
        finalAnswer: { en: '0.6̄ = 2/3', hi: '0.6̄ = 2/3' },
      },
      {
        exerciseRef: 'Ex 1.4 Q5(ii)',
        question: { en: 'Rationalise the denominator of 1 / (√7 − √6).', hi: '1 / (√7 − √6) के हर का परिमेयीकरण कीजिए।' },
        steps: [
          { en: 'Step 1: Identify the conjugate of (√7 − √6), which is (√7 + √6).', hi: 'चरण 1: (√7 − √6) का संयुग्मी (√7 + √6) है।' },
          { en: 'Step 2: Multiply numerator and denominator by (√7 + √6): [1 × (√7 + √6)] / [(√7 − √6)(√7 + √6)]', hi: 'चरण 2: अंश व हर को (√7 + √6) से गुणा करने पर: [1 × (√7 + √6)] / [(√7 − √6)(√7 + √6)]' },
          { en: 'Step 3: Apply (a − b)(a + b) = a² − b² in denominator: (√7)² − (√6)² = 7 − 6 = 1.', hi: 'चरण 3: हर में (a − b)(a + b) = a² − b² लगाने पर: (√7)² − (√6)² = 7 − 6 = 1।' },
        ],
        finalAnswer: { en: '√7 + √6', hi: '√7 + √6' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Is zero a rational number? Give reason.', hi: 'क्या शून्य एक परिमेय संख्या है? कारण दीजिए।' },
        a: { en: 'Yes, zero is a rational number because it can be written as 0/1, 0/2, etc., where p = 0, q = 1 (integers) and q ≠ 0.', hi: 'हाँ, शून्य एक परिमेय संख्या है क्योंकि इसे 0/1, 0/2 आदि के रूप में लिखा जा सकता है जहाँ p = 0, q = 1 पूर्णांक हैं और q ≠ 0 है।' },
        examTag: 'CBSE / UP Board',
      },
      {
        q: { en: 'Find the value of (125)^(1/3).', hi: '(125)^(1/3) का मान ज्ञात कीजिए।' },
        a: { en: '125 = 5³. Therefore (5³)^(1/3) = 5^(3 × 1/3) = 5¹ = 5.', hi: '125 = 5³। अतः (5³)^(1/3) = 5^(3 × 1/3) = 5¹ = 5।' },
        examTag: 'NCERT Ex 1.5',
      },
    ],
    saQuestions: [
      {
        q: { en: 'Find five rational numbers between 3/5 and 4/5.', hi: '3/5 और 4/5 के बीच पाँच परिमेय संख्याएँ ज्ञात कीजिए।' },
        a: {
          en: 'Multiply numerator and denominator of both fractions by (5 + 1) = 6: 3/5 = 18/30 and 4/5 = 24/30. Five rational numbers between them are 19/30, 20/30, 21/30, 22/30, and 23/30.',
          hi: 'दोनों भिन्नों के अंश व हर को (5 + 1) = 6 से गुणा करें: 3/5 = 18/30 और 4/5 = 24/30। इनके बीच पाँच परिमेय संख्याएँ 19/30, 20/30, 21/30, 22/30 और 23/30 हैं।',
        },
        examTag: 'Ex 1.1 Q3',
      },
    ],
    laQuestions: [
      {
        q: { en: 'Simplify: (√5 + √2)² + 1/(√5 − √2) and find rational numbers a, b if (3 + √2)/(3 − √2) = a + b√2.', hi: 'सरल कीजिए: (√5 + √2)² + 1/(√5 − √2) तथा यदि (3 + √2)/(3 − √2) = a + b√2 हो, तो परिमेय संख्याएँ a व b ज्ञात कीजिए।' },
        a: {
          en: 'Part 1: (√5 + √2)² = 5 + 2 + 2√10 = 7 + 2√10. Also 1/(√5 − √2) = (√5 + √2)/(5 − 2) = (√5 + √2)/3. Total = 7 + 2√10 + (√5 + √2)/3.\nPart 2: Rationalise (3 + √2)/(3 − √2) by multiplying by (3 + √2)/(3 + √2) = (9 + 2 + 6√2)/(9 − 2) = (11 + 6√2)/7 = 11/7 + (6/7)√2. Comparing gives a = 11/7 and b = 6/7.',
          hi: 'भाग 1: (√5 + √2)² = 5 + 2 + 2√10 = 7 + 2√10 तथा 1/(√5 − √2) = (√5 + √2)/3। कुल मान = 7 + 2√10 + (√5 + √2)/3।\nभाग 2: (3 + √2)/(3 − √2) के अंश व हर को (3 + √2) से गुणा करने पर (9 + 2 + 6√2)/(9 − 2) = 11/7 + (6/7)√2 प्राप्त होता है। तुलना करने पर a = 11/7 और b = 6/7।',
        },
        examTag: '4 Marks Exam Special',
      },
    ],
    mcqs: [
      {
        id: 'm1-q1',
        question: { en: 'Which of the following is an irrational number?', hi: 'निम्नलिखित में से कौन-सी एक अपरिमेय संख्या है?' },
        options: [
          { en: '√16', hi: '√16' },
          { en: '√(12/3)', hi: '√(12/3)' },
          { en: '√7', hi: '√7' },
          { en: '0.3333...', hi: '0.3333...' },
        ],
        correctIndex: 2,
        explanation: {
          en: '√16 = 4, √(12/3) = √4 = 2, and 0.333... = 1/3 are all rational. √7 cannot be expressed as p/q, so it is irrational.',
          hi: '√16 = 4, √(12/3) = 2 और 0.333... = 1/3 परिमेय हैं। केवल √7 अपरिमेय संख्या है।',
        },
      },
      {
        id: 'm1-q2',
        question: { en: 'The value of (16)^(3/4) is:', hi: '(16)^(3/4) का मान है:' },
        options: [
          { en: '4', hi: '4' },
          { en: '8', hi: '8' },
          { en: '12', hi: '12' },
          { en: '2', hi: '2' },
        ],
        correctIndex: 1,
        explanation: {
          en: '16 = 2⁴, so (2⁴)^(3/4) = 2^(4 × 3/4) = 2³ = 8.',
          hi: '16 = 2⁴, अतः (2⁴)^(3/4) = 2³ = 8।',
        },
      },
      {
        id: 'm1-q3',
        question: { en: 'The decimal expansion of a rational number is always:', hi: 'किसी परिमेय संख्या का दशमलव प्रसार सदैव होता है:' },
        options: [
          { en: 'Terminating only', hi: 'केवल सांत' },
          { en: 'Non-terminating non-recurring', hi: 'अनवसानी अनावर्ती' },
          { en: 'Terminating or non-terminating recurring', hi: 'सांत अथवा अनवसानी आवर्ती' },
          { en: 'Always an integer', hi: 'सदैव एक पूर्णांक' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Every rational number p/q either terminates (when q has only factors 2 and 5) or repeats a block of digits.',
          hi: 'प्रत्येक परिमेय संख्या का दशमलव प्रसार या तो सांत होता है या अनवसानी आवर्ती।',
        },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Between any two distinct rational numbers, there are ________ rational numbers.', hi: 'किन्हीं दो भिन्न परिमेय संख्याओं के बीच ________ परिमेय संख्याएँ होती हैं।' },
        answer: { en: 'infinitely many', hi: 'अपरिमित रूप से अनेक (अनंत)' },
      },
      {
        sentence: { en: 'The rationalising factor of (√5 + √3) is ________.', hi: '(√5 + √3) का परिमेयीकरण गुणक ________ है।' },
        answer: { en: '√5 − √3', hi: '√5 − √3' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Every whole number is a natural number.', hi: 'प्रत्येक पूर्ण संख्या एक प्राकृत संख्या होती है।' },
        isTrue: false,
        reason: { en: 'False — 0 is a whole number, but 0 is not a natural number.', hi: 'असत्य — 0 एक पूर्ण संख्या है, लेकिन प्राकृत संख्या नहीं है।' },
      },
      {
        statement: { en: 'Every irrational number is a real number.', hi: 'प्रत्येक अपरिमेय संख्या एक वास्तविक संख्या होती है।' },
        isTrue: true,
        reason: { en: 'True — Real numbers consist of all rational and irrational numbers combined.', hi: 'सत्य — वास्तविक संख्याओं का संग्रह सभी परिमेय और अपरिमेय संख्याओं से बनता है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE Annual 2024 / UP Board 2024',
        marks: 3,
        question: { en: 'If x = 3 + 2√2, find the value of x + 1/x.', hi: 'यदि x = 3 + 2√2 है, तो x + 1/x का मान ज्ञात कीजिए।' },
        answer: {
          en: '1/x = 1/(3 + 2√2) × (3 − 2√2)/(3 − 2√2) = (3 − 2√2)/(9 − 8) = 3 − 2√2. Therefore, x + 1/x = (3 + 2√2) + (3 − 2√2) = 6.',
          hi: '1/x = (3 − 2√2)/(9 − 8) = 3 − 2√2। अतः x + 1/x = (3 + 2√2) + (3 − 2√2) = 6।',
        },
      },
    ],
    visualAidId: 'math-number-line',
    mindMap: {
      center: { en: 'Real Numbers (R)', hi: 'वास्तविक संख्याएँ (R)' },
      branches: [
        {
          label: { en: 'Rational (Q)', hi: 'परिमेय (Q)' },
          color: 'blue',
          items: [
            { en: 'Natural (N): 1, 2, 3...', hi: 'प्राकृत (N): 1, 2, 3...' },
            { en: 'Whole (W): 0, 1, 2...', hi: 'पूर्ण (W): 0, 1, 2...' },
            { en: 'Integers (Z): ...−1, 0, 1...', hi: 'पूर्णांक (Z): ...−1, 0, 1...' },
          ],
        },
        {
          label: { en: 'Irrational', hi: 'अपरिमेय' },
          color: 'purple',
          items: [
            { en: 'Non-terminating, non-repeating', hi: 'अनवसानी अनावर्ती' },
            { en: 'Examples: √2, √3, π', hi: 'उदाहरण: √2, √3, π' },
          ],
        },
        {
          label: { en: 'Exponents', hi: 'घातांक नियम' },
          color: 'green',
          items: [
            { en: 'a^m · a^n = a^(m+n)', hi: 'a^m · a^n = a^(m+n)' },
            { en: '(a^m)^n = a^(mn)', hi: '(a^m)^n = a^(mn)' },
          ],
        },
        {
          label: { en: 'Rationalisation', hi: 'परिमेयीकरण' },
          color: 'orange',
          items: [
            { en: 'Multiply by conjugate', hi: 'संयुग्मी से गुणा' },
            { en: '(√a+√b)(√a−√b) = a−b', hi: '(√a+√b)(√a−√b) = a−b' },
          ],
        },
      ],
    },
  },
  {
    id: 'math-ch2-polynomials',
    subjectId: 'mathematics',
    chapterNumber: 2,
    subDiscipline: 'Algebra',
    title: { en: 'Polynomials', hi: 'बहुपद' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE 2025–26: Ex 2.1–2.4 included (Long division Remainder Theorem exercise reduced in CBSE; Factor Theorem & all 8 algebraic identities remain core).',
      hi: 'एनसीईआरटी/सीबीएसई 2025–26: प्रश्नावली 2.1–2.4 सम्मिलित (गुणनखंड प्रमेय और सभी 8 बीजीय सर्वसमिकाएँ मुख्य पाठ्यक्रम में हैं)।',
    },
    exerciseNumbers: ['Ex 2.1', 'Ex 2.2', 'Ex 2.3', 'Ex 2.4'],
    topics: [
      { en: 'Degree & Classification of Polynomials', hi: 'बहुपद की घात व वर्गीकरण' },
      { en: 'Zeroes of a Polynomial', hi: 'बहुपद के शून्यक' },
      { en: 'Factor Theorem & Splitting Middle Term', hi: 'गुणनखंड प्रमेय व मध्य पद विभक्त करना' },
      { en: '8 Algebraic Identities', hi: '8 बीजीय सर्वसमिकाएँ' },
    ],
    overview: {
      en: 'Introduces polynomials in one variable, zeroes of a polynomial, Factor Theorem, factorisation of quadratic & cubic expressions, and the 8 standard algebraic identities essential for Class 9 and 10 algebra.',
      hi: 'एक चर वाले बहुपद, बहुपद के शून्यक, गुणनखंड प्रमेय, द्विघात व त्रिघात बहुपदों का गुणनखंडन और 8 प्रमुख बीजीय सर्वसमिकाओं का पूर्ण अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Structure & Zeroes of Polynomials', hi: 'बहुपद की संरचना एवं शून्यक' },
        points: [
          { en: 'An algebraic expression is a polynomial only if every exponent of the variable is a whole number (0, 1, 2, ...). Thus √x + 2 or 1/x are NOT polynomials.', hi: 'कोई बीजीय व्यंजक तभी बहुपद होता है जब चर की प्रत्येक घात एक पूर्ण संख्या (0, 1, 2, ...) हो। अतः √x + 2 या 1/x बहुपद नहीं हैं।' },
          { en: 'A real number c is called a zero of polynomial p(x) if p(c) = 0. A linear polynomial ax + b has exactly one zero: x = −b/a.', hi: 'वास्तविक संख्या c बहुपद p(x) का शून्यक कहलाती है यदि p(c) = 0 हो। रैखिक बहुपद ax + b का केवल एक शून्यक x = −b/a होता है।' },
        ],
      },
      {
        heading: { en: 'Factor Theorem', hi: 'गुणनखंड प्रमेय' },
        points: [
          { en: 'If p(x) is a polynomial of degree ≥ 1 and a is any real number, then (x − a) is a factor of p(x) if and only if p(a) = 0.', hi: 'यदि p(x) घात n ≥ 1 वाला बहुपद है और a कोई वास्तविक संख्या है, तो (x − a), p(x) का गुणनखंड होता है यदि और केवल यदि p(a) = 0 हो।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Degree of a Polynomial', hi: 'बहुपद की घात' },
        meaning: { en: 'The highest power of the variable in a non-zero polynomial. Degree of a non-zero constant is 0; degree of zero polynomial is not defined.', hi: 'किसी अशून्य बहुपद में चर की उच्चतम घात को बहुपद की घात कहते हैं। अशून्य अचर बहुपद की घात 0 होती है।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Square of Trinomial', hi: 'त्रिपद का वर्ग' },
        expression: '(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx',
        explanation: { en: 'Expands sum of three terms into sum of squares plus twice each pairwise product.', hi: 'तीन पदों के योग का वर्ग उनके वर्गों के योग तथा दो-दो पदों के दुगुने गुणनफल के बराबर होता है।' },
      },
      {
        label: { en: 'Cubic Identities', hi: 'घन सर्वसमिकाएँ' },
        expression: '(x ± y)³ = x³ ± y³ ± 3xy(x ± y)   |   x³ + y³ + z³ − 3xyz = (x+y+z)(x²+y²+z²−xy−yz−zx)',
        explanation: { en: 'Special case: If x + y + z = 0, then x³ + y³ + z³ = 3xyz.', hi: 'विशेष स्थिति: यदि x + y + z = 0 हो, तो x³ + y³ + z³ = 3xyz होता है।' },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Factor Theorem Proof', hi: 'गुणनखंड प्रमेय की उपपत्ति' },
        statement: { en: '(x − a) is a factor of p(x) ⇔ p(a) = 0.', hi: '(x − a), p(x) का गुणनखंड है ⇔ p(a) = 0।' },
        proofOrBalance: {
          en: 'By Division Algorithm, p(x) = (x − a)q(x) + p(a). (i) If p(a) = 0, then p(x) = (x − a)q(x), so (x − a) divides p(x). (ii) Conversely, if (x − a) is a factor, p(x) = (x − a)g(x), substituting x = a gives p(a) = 0·g(a) = 0.',
          hi: 'विभाजन प्रमेयिका से p(x) = (x − a)q(x) + p(a)। (i) यदि p(a) = 0 है तो p(x) = (x − a)q(x), अतः (x − a) गुणनखंड है। (ii) विलोमतः यदि (x − a) गुणनखंड है, तो x = a रखने पर p(a) = 0 प्राप्त होता है।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 2.3 Q4(i)',
        question: { en: 'Factorise 12x² − 7x + 1 by splitting the middle term.', hi: 'मध्य पद को विभक्त करके 12x² − 7x + 1 का गुणनखंडन कीजिए।' },
        steps: [
          { en: 'Step 1: Compare with ax² + bx + c: a = 12, b = −7, c = 1. Product a×c = 12.', hi: 'चरण 1: ax² + bx + c से तुलना करने पर a = 12, b = −7, c = 1 तथा गुणनफल a×c = 12।' },
          { en: 'Step 2: Find two numbers whose sum is −7 and product is +12: −4 and −3.', hi: 'चरण 2: ऐसी दो संख्याएँ जिनका योग −7 और गुणनफल +12 हो: −4 और −3।' },
          { en: 'Step 3: Rewrite: 12x² − 4x − 3x + 1 = 4x(3x − 1) − 1(3x − 1) = (3x − 1)(4x − 1).', hi: 'चरण 3: 12x² − 4x − 3x + 1 = 4x(3x − 1) − 1(3x − 1) = (3x − 1)(4x − 1)।' },
        ],
        finalAnswer: { en: '(3x − 1)(4x − 1)', hi: '(3x − 1)(4x − 1)' },
      },
      {
        exerciseRef: 'Ex 2.4 Q14(i)',
        question: { en: 'Without actually calculating the cubes, find the value of (−12)³ + (7)³ + (5)³.', hi: 'वास्तव में घनों का परिकलन किए बिना (−12)³ + (7)³ + (5)³ का मान ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: Let x = −12, y = 7, z = 5.', hi: 'चरण 1: माना x = −12, y = 7, z = 5।' },
          { en: 'Step 2: Check x + y + z = −12 + 7 + 5 = 0.', hi: 'चरण 2: x + y + z = −12 + 7 + 5 = 0 की जाँच करें।' },
          { en: 'Step 3: Since x + y + z = 0, use identity x³ + y³ + z³ = 3xyz = 3(−12)(7)(5) = −1260.', hi: 'चरण 3: चूँकि x + y + z = 0 है, सर्वसमिका x³ + y³ + z³ = 3xyz = 3(−12)(7)(5) = −1260।' },
        ],
        finalAnswer: { en: '−1260', hi: '−1260' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Find the zero of p(x) = 2x + 5.', hi: 'बहुपद p(x) = 2x + 5 का शून्यक ज्ञात कीजिए।' },
        a: { en: 'Set 2x + 5 = 0 ⇒ 2x = −5 ⇒ x = −5/2.', hi: '2x + 5 = 0 रखने पर 2x = −5 ⇒ x = −5/2।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Find the value of k if (x − 1) is a factor of p(x) = kx² − √2x + 1.', hi: 'k का मान ज्ञात कीजिए यदि (x − 1), p(x) = kx² − √2x + 1 का एक गुणनखंड है।' },
        a: { en: 'By Factor Theorem, p(1) = 0 ⇒ k(1)² − √2(1) + 1 = 0 ⇒ k = √2 − 1.', hi: 'गुणनखंड प्रमेय से p(1) = 0 ⇒ k(1)² − √2(1) + 1 = 0 ⇒ k = √2 − 1।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Factorise the cubic polynomial x³ − 2x² − x + 2 completely.', hi: 'त्रिघात बहुपद x³ − 2x² − x + 2 का पूर्ण गुणनखंडन कीजिए।' },
        a: {
          en: 'Test factors of constant term 2 (±1, ±2). For x = 1: p(1) = 1 − 2 − 1 + 2 = 0 ⇒ (x − 1) is a factor. Group terms: x²(x − 2) − 1(x − 2) = (x − 2)(x² − 1) = (x − 2)(x − 1)(x + 1).',
          hi: 'अचर पद 2 के गुणनखंड (±1, ±2) की जाँच करें। समूह बनाने पर x²(x − 2) − 1(x − 2) = (x − 2)(x² − 1) = (x − 2)(x − 1)(x + 1)।',
        },
      },
    ],
    mcqs: [
      {
        id: 'm2-q1',
        question: { en: 'The degree of the constant polynomial 7 is:', hi: 'अचर बहुपद 7 की घात है:' },
        options: [
          { en: '1', hi: '1' },
          { en: '0', hi: '0' },
          { en: '7', hi: '7' },
          { en: 'Not defined', hi: 'परिभाषित नहीं' },
        ],
        correctIndex: 1,
        explanation: { en: '7 can be written as 7x⁰, so its degree is 0.', hi: '7 को 7x⁰ लिखा जा सकता है, अतः इसकी घात 0 है।' },
      },
      {
        id: 'm2-q2',
        question: { en: 'If x + y + z = 0, then x³ + y³ + z³ equals:', hi: 'यदि x + y + z = 0 है, तो x³ + y³ + z³ बराबर होगा:' },
        options: [
          { en: '0', hi: '0' },
          { en: 'xyz', hi: 'xyz' },
          { en: '3xyz', hi: '3xyz' },
          { en: '−3xyz', hi: '−3xyz' },
        ],
        correctIndex: 2,
        explanation: { en: 'From x³ + y³ + z³ − 3xyz = (x+y+z)(x²+y²+z²−xy−yz−zx), putting x+y+z = 0 gives x³ + y³ + z³ = 3xyz.', hi: 'सर्वसमिका में x+y+z = 0 रखने पर x³ + y³ + z³ = 3xyz प्राप्त होता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'A polynomial of degree 3 is called a ________ polynomial.', hi: 'घात 3 वाले बहुपद को ________ बहुपद कहते हैं।' },
        answer: { en: 'cubic', hi: 'त्रिघात' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'x + 1/x is a polynomial of degree 1.', hi: 'x + 1/x घात 1 का एक बहुपद है।' },
        isTrue: false,
        reason: { en: 'False — 1/x = x⁻¹ has a negative exponent, which is not a whole number.', hi: 'असत्य — 1/x = x⁻¹ की घात ऋणात्मक है जो पूर्ण संख्या नहीं है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / RBSE 2024',
        marks: 3,
        question: { en: 'Evaluate 104 × 96 using an algebraic identity.', hi: 'बीजीय सर्वसमिका का उपयोग करके 104 × 96 का मान ज्ञात कीजिए।' },
        answer: { en: '104 × 96 = (100 + 4)(100 − 4) = 100² − 4² = 10000 − 16 = 9984.', hi: '104 × 96 = (100 + 4)(100 − 4) = 100² − 4² = 10000 − 16 = 9984।' },
      },
    ],
    mindMap: {
      center: { en: 'Polynomials', hi: 'बहुपद' },
      branches: [
        { label: { en: 'By Degree', hi: 'घात के आधार पर' }, color: 'blue', items: [{ en: 'Linear (1), Quadratic (2), Cubic (3)', hi: 'रैखिक (1), द्विघात (2), त्रिघात (3)' }] },
        { label: { en: 'By Terms', hi: 'पदों के आधार पर' }, color: 'green', items: [{ en: 'Monomial, Binomial, Trinomial', hi: 'एकपदी, द्विपदी, त्रिपदी' }] },
        { label: { en: 'Factorisation', hi: 'गुणनखंडन' }, color: 'orange', items: [{ en: 'Middle-term split & Factor Theorem', hi: 'मध्य पद विभक्त व गुणनखंड प्रमेय' }] },
        { label: { en: 'Identities', hi: 'सर्वसमिकाएँ' }, color: 'purple', items: [{ en: '(a±b)², a²−b², (a±b)³, a³+b³+c³−3abc', hi: '(a±b)², a²−b², (a±b)³, a³+b³+c³−3abc' }] },
      ],
    },
  },
  {
    id: 'math-ch7-triangles',
    subjectId: 'mathematics',
    chapterNumber: 7,
    subDiscipline: 'Geometry',
    title: { en: 'Triangles (Congruence & Proofs)', hi: 'त्रिभुज (सर्वांगसमता एवं प्रमेय)' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'Covers CBSE/NCERT Ex 7.1–7.3 (SAS, ASA, AAS, SSS, RHS congruence & Isosceles Triangle properties). Inequalities in a Triangle (Ex 7.4) retained for Maharashtra/Bihar State Boards.',
      hi: 'सीबीएसई/एनसीईआरटी प्रश्नावली 7.1–7.3 (SAS, ASA, AAS, SSS, RHS सर्वांगसमता और समद्विबाहु त्रिभुज प्रमेय)। त्रिभुज की असमिकाएँ राज्य बोर्डों हेतु।',
    },
    exerciseNumbers: ['Ex 7.1', 'Ex 7.2', 'Ex 7.3', 'Theorem 7.1', 'Theorem 7.2'],
    topics: [
      { en: '5 Congruence Criteria (SAS, ASA, AAS, SSS, RHS)', hi: 'सर्वांगसमता के 5 नियम (SAS, ASA, AAS, SSS, RHS)' },
      { en: 'CPCT Rule', hi: 'CPCT नियम' },
      { en: 'Isosceles Triangle Theorems', hi: 'समद्विबाहु त्रिभुज प्रमेय' },
    ],
    overview: {
      en: 'Explores when two triangles are congruent (identical in shape and size), proving geometric properties using SAS, ASA, AAS, SSS, RHS criteria and CPCT (Corresponding Parts of Congruent Triangles).',
      hi: 'दो त्रिभुजों की सर्वांगसमता (समान आकार व माप) की शर्तों — SAS, ASA, AAS, SSS, RHS और CPCT द्वारा ज्यामितीय प्रमेयों की उपपत्ति।',
    },
    notes: [
      {
        heading: { en: 'Congruence Rules Summary', hi: 'सर्वांगसमता नियमों का सारांश' },
        points: [
          { en: 'SAS (Side-Angle-Side): Two sides and the INCLUDED angle of one triangle equal the corresponding parts of the other.', hi: 'SAS (भुजा-कोण-भुजा): दो भुजाएँ और उनके अंतर्गत कोण बराबर हों।' },
          { en: 'ASA & AAS: Any two pairs of angles and one pair of corresponding sides are equal.', hi: 'ASA व AAS: कोई दो कोण और एक संगत भुजा बराबर हों।' },
          { en: 'SSS & RHS: All three sides equal (SSS), or in right triangles, Hypotenuse and one Side equal (RHS). Note: AAA and SSA do NOT guarantee congruence.', hi: 'SSS व RHS: तीनों भुजाएँ बराबर (SSS), या समकोण त्रिभुज में कर्ण व एक भुजा बराबर (RHS)। ध्यान दें: AAA और SSA सर्वांगसमता के नियम नहीं हैं।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'CPCT', hi: 'CPCT (सर्वांगसम त्रिभुजों के संगत भाग)' },
        meaning: { en: 'Corresponding Parts of Congruent Triangles are always equal in measure.', hi: 'सर्वांगसम त्रिभुजों के सभी संगत कोण और संगत भुजाएँ सदैव बराबर होती हैं।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Isosceles Triangle Property', hi: 'समद्विबाहु त्रिभुज गुण' },
        expression: 'AB = AC  ⇔  ∠C = ∠B',
        explanation: { en: 'Angles opposite to equal sides of an isosceles triangle are equal, and vice versa.', hi: 'समद्विबाहु त्रिभुज की बराबर भुजाओं के सम्मुख कोण बराबर होते हैं, और इसका विलोम भी सत्य है।' },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Theorem 7.2: Angles opposite to equal sides of an isosceles triangle are equal', hi: 'प्रमेय 7.2: समद्विबाहु त्रिभुज की बराबर भुजाओं के सम्मुख कोण बराबर होते हैं' },
        statement: { en: 'Given: △ABC with AB = AC. To Prove: ∠B = ∠C.', hi: 'दिया है: △ABC जिसमें AB = AC। सिद्ध करना है: ∠B = ∠C।' },
        proofOrBalance: {
          en: 'Construction: Draw the angle bisector AD of ∠A meeting BC at D. Proof: In △BAD and △CAD, (1) AB = AC (Given), (2) ∠BAD = ∠CAD (Construction), (3) AD = AD (Common). Hence △BAD ≅ △CAD by SAS rule. Therefore, ∠B = ∠C by CPCT. Q.E.D.',
          hi: 'रचना: ∠A का समद्विभाजक AD खींचिए जो BC को D पर मिलता है। उपपत्ति: △BAD और △CAD में, (1) AB = AC (दिया है), (2) ∠BAD = ∠CAD (रचना से), (3) AD = AD (उभयनिष्ठ)। अतः SAS नियम से △BAD ≅ △CAD। इसलिए CPCT से ∠B = ∠C। इति सिद्धम्।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 7.1 Q1',
        question: { en: 'In quadrilateral ACBD, AC = AD and AB bisects ∠A. Show that △ABC ≅ △ABD. What can you say about BC and BD?', hi: 'चतुर्भुज ACBD में AC = AD है और AB कोण A को समद्विभाजित करता है। दर्शाइए कि △ABC ≅ △ABD है। BC और BD के बारे में आप क्या कह सकते हैं?' },
        steps: [
          { en: 'Step 1: In △ABC and △ABD: AC = AD (Given).', hi: 'चरण 1: △ABC और △ABD में: AC = AD (दिया है)।' },
          { en: 'Step 2: ∠CAB = ∠DAB (since AB bisects ∠A).', hi: 'चरण 2: ∠CAB = ∠DAB (क्योंकि AB, ∠A का समद्विभाजक है)।' },
          { en: 'Step 3: AB = AB (Common side).', hi: 'चरण 3: AB = AB (उभयनिष्ठ भुजा)।' },
          { en: 'Step 4: Therefore △ABC ≅ △ABD by SAS congruence criterion. By CPCT, BC = BD.', hi: 'चरण 4: अतः SAS सर्वांगसमता नियम से △ABC ≅ △ABD। CPCT द्वारा BC = BD।' },
        ],
        finalAnswer: { en: '△ABC ≅ △ABD (SAS) and BC = BD (CPCT)', hi: '△ABC ≅ △ABD (SAS) तथा BC = BD (CPCT)' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Can two triangles with equal corresponding angles (AAA) always be congruent?', hi: 'क्या समान संगत कोणों (AAA) वाले दो त्रिभुज सदैव सर्वांगसम होते हैं?' },
        a: { en: 'No, AAA only proves similarity (same shape), not congruence (same size).', hi: 'नहीं, AAA केवल समरूपता (समान आकार) दर्शाता है, सर्वांगसमता (समान माप) नहीं।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Show that each angle of an equilateral triangle is 60°.', hi: 'दर्शाइए कि किसी समबाहु त्रिभुज का प्रत्येक कोण 60° होता है।' },
        a: { en: 'In equilateral △ABC, AB = BC = CA. Since AB = AC ⇒ ∠C = ∠B, and BC = BA ⇒ ∠A = ∠C. So ∠A = ∠B = ∠C = x. By angle sum property, 3x = 180° ⇒ x = 60°.', hi: 'समबाहु △ABC में AB = BC = CA है। बराबर भुजाओं के सम्मुख कोण बराबर होने से ∠A = ∠B = ∠C = x। कोण योग गुण से 3x = 180° ⇒ x = 60°।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'AD is an altitude of an isosceles triangle ABC in which AB = AC. Show that (i) AD bisects BC, (ii) AD bisects ∠A.', hi: 'AD एक समद्विबाहु त्रिभुज ABC का शीर्षलंब है जिसमें AB = AC है। दर्शाइए कि (i) AD रेखाखंड BC को समद्विभाजित करता है, (ii) AD कोण A को समद्विभाजित करता है।' },
        a: { en: 'In right triangles △ABD and △ACD: ∠ADB = ∠ADC = 90° (AD is altitude), Hypotenuse AB = AC (Given), Side AD = AD (Common). By RHS congruence, △ABD ≅ △ACD. Hence (i) BD = CD (CPCT) ⇒ AD bisects BC, and (ii) ∠BAD = ∠CAD (CPCT) ⇒ AD bisects ∠A.', hi: 'समकोण △ABD व △ACD में ∠ADB = ∠ADC = 90°, कर्ण AB = AC (दिया है), AD = AD (उभयनिष्ठ)। RHS नियम से △ABD ≅ △ACD। अतः CPCT से (i) BD = CD और (ii) ∠BAD = ∠CAD।' },
      },
    ],
    mcqs: [
      {
        id: 'm7-q1',
        question: { en: 'Which of the following is NOT a criterion for congruence of triangles?', hi: 'निम्नलिखित में से कौन त्रिभुजों की सर्वांगसमता की कसौटी नहीं है?' },
        options: [
          { en: 'SAS', hi: 'SAS' },
          { en: 'ASA', hi: 'ASA' },
          { en: 'SSA', hi: 'SSA' },
          { en: 'SSS', hi: 'SSS' },
        ],
        correctIndex: 2,
        explanation: { en: 'SSA is not a valid congruence criterion because the angle must be INCLUDED between the two sides (SAS).', hi: 'SSA मान्य कसौटी नहीं है क्योंकि कोण दोनों भुजाओं के अंतर्गत (SAS) होना आवश्यक है।' },
      },
      {
        id: 'm7-q2',
        question: { en: 'In △ABC, AB = AC and ∠B = 50°. Then ∠C is equal to:', hi: '△ABC में AB = AC और ∠B = 50° है, तो ∠C बराबर होगा:' },
        options: [
          { en: '40°', hi: '40°' },
          { en: '50°', hi: '50°' },
          { en: '80°', hi: '80°' },
          { en: '130°', hi: '130°' },
        ],
        correctIndex: 1,
        explanation: { en: 'Angles opposite to equal sides AB and AC are equal, so ∠C = ∠B = 50°.', hi: 'बराबर भुजाओं के सम्मुख कोण बराबर होते हैं, अतः ∠C = ∠B = 50°।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'In right triangles, congruence using Hypotenuse and one side is called the ________ rule.', hi: 'समकोण त्रिभुजों में कर्ण व एक भुजा से सर्वांगसमता को ________ नियम कहते हैं।' },
        answer: { en: 'RHS', hi: 'RHS' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Two circles of the same radius are always congruent.', hi: 'समान त्रिज्या वाले दो वृत्त सदैव सर्वांगसम होते हैं।' },
        isTrue: true,
        reason: { en: 'True — Identical radius means identical shape and size.', hi: 'सत्य — समान त्रिज्या होने पर आकार और माप दोनों समान होते हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / MP Board 2024',
        marks: 4,
        question: { en: 'In △ABC, if ∠A = 80° and AB = AC, find ∠B and ∠C.', hi: '△ABC में यदि ∠A = 80° और AB = AC है, तो ∠B और ∠C ज्ञात कीजिए।' },
        answer: { en: 'Since AB = AC, ∠B = ∠C = x. By angle sum property: 80° + x + x = 180° ⇒ 2x = 100° ⇒ x = 50°. Thus ∠B = 50° and ∠C = 50°.', hi: 'चूँकि AB = AC, ∠B = ∠C = x। कोण योग गुण से 80° + 2x = 180° ⇒ x = 50°। अतः ∠B = 50° और ∠C = 50°।' },
      },
    ],
    visualAidId: 'math-triangle-congruence',
    mindMap: {
      center: { en: 'Triangles', hi: 'त्रिभुज' },
      branches: [
        { label: { en: '5 Criteria', hi: '5 कसौटियाँ' }, color: 'blue', items: [{ en: 'SAS, ASA, AAS, SSS, RHS', hi: 'SAS, ASA, AAS, SSS, RHS' }] },
        { label: { en: 'Not Valid', hi: 'अमान्य' }, color: 'orange', items: [{ en: 'AAA (similar) & SSA', hi: 'AAA (समरूप) एवं SSA' }] },
        { label: { en: 'Isosceles', hi: 'समद्विबाहु' }, color: 'green', items: [{ en: 'Equal sides ⇔ Equal opposite angles', hi: 'समान भुजाएँ ⇔ समान सम्मुख कोण' }] },
        { label: { en: 'Consequence', hi: 'परिणाम' }, color: 'purple', items: [{ en: 'CPCT proves equal parts', hi: 'CPCT से संगत भाग बराबर' }] },
      ],
    },
  },
  {
    id: 'math-ch9-circles',
    subjectId: 'mathematics',
    chapterNumber: 9,
    subDiscipline: 'Geometry',
    title: { en: 'Circles', hi: 'वृत्त' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'Chapter 9 in rationalised NCERT 2025–26 (previously Ch 10). Covers chord properties, central vs inscribed angles, and cyclic quadrilaterals.',
      hi: 'युक्तिसंगत एनसीईआरटी 2025–26 में अध्याय 9 (पूर्व में अध्याय 10)। जीवा गुण, केंद्र व परिधि कोण एवं चक्रीय चतुर्भुज।',
    },
    exerciseNumbers: ['Ex 9.1', 'Ex 9.2', 'Ex 9.3', 'Theorem 9.7'],
    topics: [
      { en: 'Chords & Perpendicular from Centre', hi: 'जीवाएँ व केंद्र से लंब' },
      { en: 'Angle Subtended by an Arc at Centre', hi: 'चाप द्वारा केंद्र पर अंतरित कोण' },
      { en: 'Cyclic Quadrilaterals', hi: 'चक्रीय चतुर्भुज' },
    ],
    overview: {
      en: 'Establishes core theorems connecting chords, perpendicular bisectors from the centre, central angles being double inscribed angles, angles in the same segment, and opposite angles of a cyclic quadrilateral summing to 180°.',
      hi: 'वृत्त की जीवाओं, केंद्र से लंब, केंद्र पर बना कोण परिधि के कोण का दोगुना होने, एक ही वृत्तखंड के कोण तथा चक्रीय चतुर्भुज के सम्मुख कोणों का योग 180° होने की प्रमेयों का अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Key Circle Theorems', hi: 'वृत्त की प्रमुख प्रमेय' },
        points: [
          { en: 'The perpendicular from the centre of a circle to a chord bisects the chord.', hi: 'एक वृत्त के केंद्र से एक जीवा पर डाला गया लंब जीवा को समद्विभाजित करता है।' },
          { en: 'The angle subtended by an arc at the centre is DOUBLE the angle subtended by it at any point on the remaining part of the circle.', hi: 'एक चाप द्वारा केंद्र पर अंतरित कोण वृत्त के शेष भाग के किसी बिंदु पर अंतरित कोण का दोगुना होता है।' },
          { en: 'Angle in a semicircle is a right angle (90°). The sum of either pair of opposite angles of a cyclic quadrilateral is 180°.', hi: 'अर्धवृत्त में बना कोण समकोण (90°) होता है। चक्रीय चतुर्भुज के सम्मुख कोणों के प्रत्येक युग्म का योग 180° होता है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Cyclic Quadrilateral', hi: 'चक्रीय चतुर्भुज' },
        meaning: { en: 'A quadrilateral whose all four vertices lie on a single circle.', hi: 'वह चतुर्भुज जिसके चारों शीर्ष एक ही वृत्त पर स्थित हों।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Central & Cyclic Angle Relations', hi: 'केंद्रीय एवं चक्रीय कोण संबंध' },
        expression: '∠POQ = 2∠PAQ   |   ∠A + ∠C = 180°',
        explanation: { en: 'Central angle is twice the circumferential angle; opposite angles of cyclic quad are supplementary.', hi: 'केंद्र का कोण परिधि के कोण का दुगुना होता है; चक्रीय चतुर्भुज के सम्मुख कोण संपूरक होते हैं।' },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Theorem 9.7: Angle at Centre = 2 × Angle at Circumference', hi: 'प्रमेय 9.7: केंद्र पर अंतरित कोण = 2 × शेष परिधि पर अंतरित कोण' },
        statement: { en: 'For arc PQ with centre O and point A on the remaining arc, ∠POQ = 2∠PAQ.', hi: 'चाप PQ के लिए केंद्र O और शेष चाप पर बिंदु A हेतु, ∠POQ = 2∠PAQ।' },
        proofOrBalance: {
          en: 'Join AO and extend to B. Since OA = OP (radii), ∠OAP = ∠OPA. By exterior angle theorem in △OAP, ∠BOP = 2∠OAP. Similarly in △OAQ, ∠BOQ = 2∠OAQ. Adding gives ∠POQ = 2(∠OAP + ∠OAQ) = 2∠PAQ.',
          hi: 'AO को मिलाकर B तक बढ़ाएँ। चूँकि OA = OP (त्रिज्याएँ), ∠OAP = ∠OPA। △OAP में बहिष्कोण प्रमेय से ∠BOP = 2∠OAP। इसी प्रकार ∠BOQ = 2∠OAQ। जोड़ने पर ∠POQ = 2∠PAQ।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 9.3 Q1',
        question: { en: 'A, B, C are points on a circle with centre O such that ∠BOC = 30° and ∠AOB = 60°. If D is a point on the circle other than arc ABC, find ∠ADC.', hi: 'केंद्र O वाले वृत्त पर A, B, C इस प्रकार हैं कि ∠BOC = 30° और ∠AOB = 60° है। यदि चाप ABC के अतिरिक्त वृत्त पर एक बिंदु D है, तो ∠ADC ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: Find total central angle ∠AOC = ∠AOB + ∠BOC = 60° + 30° = 90°.', hi: 'चरण 1: कुल केंद्रीय कोण ∠AOC = ∠AOB + ∠BOC = 60° + 30° = 90°।' },
          { en: 'Step 2: By Theorem 9.7, ∠ADC = (1/2) ∠AOC = (1/2) × 90° = 45°.', hi: 'चरण 2: प्रमेय 9.7 के अनुसार ∠ADC = (1/2) ∠AOC = (1/2) × 90° = 45°।' },
        ],
        finalAnswer: { en: '∠ADC = 45°', hi: '∠ADC = 45°' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'What is the longest chord of a circle called?', hi: 'वृत्त की सबसे बड़ी जीवा क्या कहलाती है?' },
        a: { en: 'The diameter is the longest chord of a circle.', hi: 'व्यास (Diameter) वृत्त की सबसे बड़ी जीवा होती है।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'A chord of length 8 cm is at a distance of 3 cm from the centre of a circle. Find the radius of the circle.', hi: '8 सेमी लंबी एक जीवा वृत्त के केंद्र से 3 सेमी की दूरी पर है। वृत्त की त्रिज्या ज्ञात कीजिए।' },
        a: { en: 'Perpendicular from centre bisects the chord: half-chord = 8/2 = 4 cm. By Pythagoras theorem: r² = 4² + 3² = 16 + 9 = 25 ⇒ r = 5 cm.', hi: 'केंद्र से लंब जीवा को समद्विभाजित करता है, अतः आधी जीवा = 4 सेमी। पाइथागोरस प्रमेय से r² = 4² + 3² = 25 ⇒ r = 5 सेमी।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Prove that a cyclic parallelogram is always a rectangle.', hi: 'सिद्ध कीजिए कि चक्रीय समांतर चतुर्भुज एक आयत होता है।' },
        a: { en: 'Let ABCD be a cyclic parallelogram. Opposite angles of a parallelogram are equal: ∠A = ∠C. Since ABCD is cyclic, ∠A + ∠C = 180°. Therefore 2∠A = 180° ⇒ ∠A = 90°. A parallelogram with one angle 90° is a rectangle.', hi: 'माना ABCD एक चक्रीय समांतर चतुर्भुज है। समांतर चतुर्भुज के सम्मुख कोण बराबर होते हैं (∠A = ∠C) और चक्रीय होने के कारण ∠A + ∠C = 180°। अतः 2∠A = 180° ⇒ ∠A = 90°। इसलिए ABCD एक आयत है।' },
      },
    ],
    mcqs: [
      {
        id: 'm9-q1',
        question: { en: 'If ABCD is a cyclic quadrilateral with ∠A = 75°, then ∠C is:', hi: 'यदि ABCD एक चक्रीय चतुर्भुज है और ∠A = 75° है, तो ∠C होगा:' },
        options: [
          { en: '75°', hi: '75°' },
          { en: '95°', hi: '95°' },
          { en: '105°', hi: '105°' },
          { en: '115°', hi: '115°' },
        ],
        correctIndex: 2,
        explanation: { en: 'Opposite angles of a cyclic quadrilateral add to 180°: ∠C = 180° − 75° = 105°.', hi: 'चक्रीय चतुर्भुज के सम्मुख कोणों का योग 180° होता है: ∠C = 180° − 75° = 105°।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Angle subtended by a diameter at any point on the circle is ________.', hi: 'व्यास द्वारा वृत्त के किसी बिंदु पर अंतरित कोण ________ होता है।' },
        answer: { en: '90° (a right angle)', hi: '90° (समकोण)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Equal chords of a circle are equidistant from the centre.', hi: 'वृत्त की बराबर जीवाएँ केंद्र से समान दूरी पर होती हैं।' },
        isTrue: true,
        reason: { en: 'True — This is a fundamental theorem of circles (Theorem 9.5).', hi: 'सत्य — यह वृत्त की एक आधारभूत प्रमेय है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'In a circle, chord AB equals the radius. Find the angle subtended by the chord at a point on the major arc.', hi: 'एक वृत्त की जीवा AB त्रिज्या के बराबर है। दीर्घ चाप के किसी बिंदु पर इस जीवा द्वारा अंतरित कोण ज्ञात कीजिए।' },
        answer: { en: '△OAB is equilateral (OA = OB = AB = r), so ∠AOB = 60°. Angle at major arc = (1/2) × 60° = 30°.', hi: '△OAB समबाहु है, अतः ∠AOB = 60°। दीर्घ चाप पर बना कोण = 60°/2 = 30°।' },
      },
    ],
    visualAidId: 'math-circle-theorems',
    mindMap: {
      center: { en: 'Circles', hi: 'वृत्त' },
      branches: [
        { label: { en: 'Chords', hi: 'जीवाएँ' }, color: 'blue', items: [{ en: 'Perpendicular from centre bisects chord', hi: 'केंद्र से लंब जीवा को समद्विभाजित करता है' }] },
        { label: { en: 'Arcs & Angles', hi: 'चाप व कोण' }, color: 'purple', items: [{ en: 'Central = 2 × Inscribed', hi: 'केंद्रीय कोण = 2 × परिधि कोण' }] },
        { label: { en: 'Semicircle', hi: 'अर्धवृत्त' }, color: 'green', items: [{ en: 'Angle in semicircle = 90°', hi: 'अर्धवृत्त का कोण = 90°' }] },
        { label: { en: 'Cyclic Quad', hi: 'चक्रीय चतुर्भुज' }, color: 'orange', items: [{ en: 'Opposite angles sum to 180°', hi: 'सम्मुख कोणों का योग 180°' }] },
      ],
    },
  },
  {
    id: 'math-ch11-surface-areas-volumes',
    subjectId: 'mathematics',
    chapterNumber: 11,
    subDiscipline: 'Mensuration',
    title: { en: 'Surface Areas and Volumes', hi: 'पृष्ठीय क्षेत्रफल और आयतन' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'CBSE/NCERT 2025–26 focuses on Right Circular Cone, Sphere, and Hemisphere (Ex 11.1–11.4). Cylinder & Cuboid formulas are included below for Maharashtra, Bihar & UP State Board practice.',
      hi: 'सीबीएसई/एनसीईआरटी 2025–26 में शंकु, गोला और अर्धगोला मुख्य हैं (प्रश्नावली 11.1–11.4)। राज्य बोर्डों हेतु बेलन व घनाभ सूत्र भी सम्मिलित हैं।',
    },
    exerciseNumbers: ['Ex 11.1', 'Ex 11.2', 'Ex 11.3', 'Ex 11.4'],
    topics: [
      { en: 'Right Circular Cone (CSA, TSA, Volume)', hi: 'लंब वृत्तीय शंकु (वक्र, कुल पृष्ठीय क्षेत्रफल व आयतन)' },
      { en: 'Sphere & Hemisphere', hi: 'गोला एवं अर्धगोला' },
      { en: 'Cylinder & Cuboid (State Boards)', hi: 'बेलन व घनाभ (राज्य बोर्ड)' },
    ],
    overview: {
      en: 'Covers 3D mensuration of cones, spheres, hemispheres, and cylinders with slant height relationships, real-world canvas/capacity numericals, and visual 3D cross-sections.',
      hi: 'शंकु, गोला, अर्धगोला और बेलन के त्रिविमीय पृष्ठीय क्षेत्रफल, आयतन, तिर्यक ऊँचाई संबंध तथा व्यावहारिक आंकिक प्रश्नों का विस्तृत अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Cone & Sphere Essentials', hi: 'शंकु और गोले के मुख्य बिंदु' },
        points: [
          { en: 'In a right circular cone of radius r, height h, and slant height l: l² = r² + h².', hi: 'त्रिज्या r, ऊँचाई h और तिर्यक ऊँचाई l वाले शंकु में: l² = r² + h²।' },
          { en: 'A solid hemisphere has curved surface area 2πr² plus a flat circular base πr², making its Total Surface Area = 3πr².', hi: 'ठोस अर्धगोले का वक्र पृष्ठीय क्षेत्रफल 2πr² और समतल वृत्ताकार आधार πr² मिलाकर कुल पृष्ठीय क्षेत्रफल = 3πr² होता है।' },
          { en: 'Volume conversion: 1 m³ = 1000 litres and 1000 cm³ = 1 litre.', hi: 'आयतन रूपांतरण: 1 m³ = 1000 लीटर तथा 1000 cm³ = 1 लीटर।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Slant Height (l)', hi: 'तिर्यक ऊँचाई (l)' },
        meaning: { en: 'Distance from the apex of a right circular cone to any point on the circular base edge: l = √(r² + h²).', hi: 'लंब वृत्तीय शंकु के शीर्ष से वृत्ताकार आधार की परिधि तक की दूरी: l = √(r² + h²)।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Right Circular Cone', hi: 'लंब वृत्तीय शंकु' },
        expression: 'CSA = πrl  |  TSA = πr(l + r)  |  Volume = (1/3)πr²h',
        explanation: { en: 'Here l = √(r² + h²). Volume of a cone is exactly one-third the volume of a cylinder of the same base and height.', hi: 'जहाँ l = √(r² + h²)। शंकु का आयतन समान आधार व ऊँचाई वाले बेलन के आयतन का एक-तिहाई होता है।' },
      },
      {
        label: { en: 'Sphere & Hemisphere', hi: 'गोला एवं अर्धगोला' },
        expression: 'Sphere SA = 4πr², V = (4/3)πr³  |  Hemisphere TSA = 3πr², V = (2/3)πr³',
        explanation: { en: 'A sphere has only curved surface area; a solid hemisphere includes its circular base.', hi: 'गोले में केवल वक्र पृष्ठ होता है; ठोस अर्धगोले में वृत्ताकार आधार भी जुड़ता है।' },
      },
      {
        label: { en: 'Right Circular Cylinder (State Board)', hi: 'लंब वृत्तीय बेलन (राज्य बोर्ड)' },
        expression: 'CSA = 2πrh  |  TSA = 2πr(h + r)  |  Volume = πr²h',
        explanation: { en: 'Essential for Maharashtra, Bihar, and UP Board full mensuration papers.', hi: 'महाराष्ट्र, बिहार व यूपी बोर्ड के क्षेत्रमिति प्रश्नों के लिए उपयोगी।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 11.1 Q3',
        question: { en: 'Curved surface area of a cone is 308 cm² and its slant height is 14 cm. Find (i) radius of the base and (ii) total surface area of the cone.', hi: 'एक शंकु का वक्र पृष्ठीय क्षेत्रफल 308 cm² है और इसकी तिर्यक ऊँचाई 14 cm है। ज्ञात कीजिए: (i) आधार की त्रिज्या और (ii) शंकु का कुल पृष्ठीय क्षेत्रफल।' },
        steps: [
          { en: 'Step 1: Given CSA = 308 cm², l = 14 cm, π = 22/7.', hi: 'चरण 1: दिया है CSA = 308 cm², l = 14 cm, π = 22/7।' },
          { en: 'Step 2: CSA = πrl ⇒ 308 = (22/7) × r × 14 ⇒ 308 = 44r ⇒ r = 308/44 = 7 cm.', hi: 'चरण 2: CSA = πrl ⇒ 308 = (22/7) × r × 14 ⇒ 44r = 308 ⇒ r = 7 cm।' },
          { en: 'Step 3: TSA = πr(l + r) = (22/7) × 7 × (14 + 7) = 22 × 21 = 462 cm².', hi: 'चरण 3: TSA = πr(l + r) = (22/7) × 7 × (14 + 7) = 22 × 21 = 462 cm²।' },
        ],
        finalAnswer: { en: '(i) r = 7 cm, (ii) TSA = 462 cm²', hi: '(i) r = 7 cm, (ii) TSA = 462 cm²' },
      },
      {
        exerciseRef: 'Ex 11.4 Q4',
        question: { en: 'The diameter of the moon is approximately one-fourth of the diameter of the earth. What fraction of the volume of the earth is the volume of the moon?', hi: 'चंद्रमा का व्यास पृथ्वी के व्यास का लगभग एक-चौथाई है। चंद्रमा का आयतन पृथ्वी के आयतन की कौन-सी भिन्न है?' },
        steps: [
          { en: 'Step 1: Let radius of earth = R, then radius of moon r = R/4.', hi: 'चरण 1: माना पृथ्वी की त्रिज्या = R, तब चंद्रमा की त्रिज्या r = R/4।' },
          { en: 'Step 2: Ratio V(moon)/V(earth) = [(4/3)π(R/4)³] / [(4/3)πR³] = (1/4)³ = 1/64.', hi: 'चरण 2: अनुपात V(चंद्रमा)/V(पृथ्वी) = [(4/3)π(R/4)³] / [(4/3)πR³] = 1/64।' },
        ],
        finalAnswer: { en: 'Volume of moon = 1/64 of volume of earth', hi: 'चंद्रमा का आयतन = पृथ्वी के आयतन का 1/64 भाग' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Find the total surface area of a hemisphere of radius 10 cm (use π = 3.14).', hi: '10 cm त्रिज्या वाले एक अर्धगोले का कुल पृष्ठीय क्षेत्रफल ज्ञात कीजिए (π = 3.14)।' },
        a: { en: 'TSA = 3πr² = 3 × 3.14 × 10 × 10 = 942 cm².', hi: 'TSA = 3πr² = 3 × 3.14 × 10 × 10 = 942 cm²।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Find the capacity in litres of a conical vessel with radius 7 cm and slant height 25 cm.', hi: 'त्रिज्या 7 cm और तिर्यक ऊँचाई 25 cm वाले शंक्वाकार बर्तन की लीटर में धारिता ज्ञात कीजिए।' },
        a: { en: 'Height h = √(25² − 7²) = √(625 − 49) = √576 = 24 cm. Volume = (1/3) × (22/7) × 7 × 7 × 24 = 1232 cm³ = 1.232 litres.', hi: 'ऊँचाई h = √(25² − 7²) = 24 cm। आयतन = (1/3) × (22/7) × 7 × 7 × 24 = 1232 cm³ = 1.232 लीटर।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'A conical tent is 10 m high and the radius of its base is 24 m. Find (i) slant height of the tent, (ii) cost of the canvas required if 1 m² canvas costs ₹70.', hi: 'एक शंकु के आकार के तंबू की ऊँचाई 10 m और आधार की त्रिज्या 24 m है। (i) तंबू की तिर्यक ऊँचाई और (ii) ₹70 प्रति m² की दर से कैनवास की लागत ज्ञात कीजिए।' },
        a: { en: '(i) l = √(r² + h²) = √(24² + 10²) = √(576 + 100) = √676 = 26 m. (ii) CSA = πrl = (22/7) × 24 × 26 m². Cost = (22/7) × 24 × 26 × 70 = 22 × 24 × 26 × 10 = ₹1,37,280.', hi: '(i) l = √(24² + 10²) = 26 m। (ii) CSA = (22/7) × 24 × 26 m²। कुल लागत = (22/7) × 24 × 26 × 70 = ₹1,37,280।' },
      },
    ],
    mcqs: [
      {
        id: 'm11-q1',
        question: { en: 'If the radius of a sphere is doubled, its surface area becomes:', hi: 'यदि किसी गोले की त्रिज्या दोगुनी कर दी जाए, तो उसका पृष्ठीय क्षेत्रफल हो जाता है:' },
        options: [
          { en: '2 times', hi: '2 गुना' },
          { en: '4 times', hi: '4 गुना' },
          { en: '6 times', hi: '6 गुना' },
          { en: '8 times', hi: '8 गुना' },
        ],
        correctIndex: 1,
        explanation: { en: 'Surface area = 4πr². Replacing r with 2r gives 4π(2r)² = 4 × (4πr²), i.e., 4 times.', hi: 'पृष्ठीय क्षेत्रफल = 4πr²। r के स्थान पर 2r रखने पर 4π(4r²) = 4 गुना हो जाता है।' },
      },
      {
        id: 'm11-q2',
        question: { en: 'The volume of a cone of radius r and height h is:', hi: 'त्रिज्या r तथा ऊँचाई h वाले शंकु का आयतन है:' },
        options: [
          { en: 'πr²h', hi: 'πr²h' },
          { en: '(1/2)πr²h', hi: '(1/2)πr²h' },
          { en: '(1/3)πr²h', hi: '(1/3)πr²h' },
          { en: '(2/3)πr²h', hi: '(2/3)πr²h' },
        ],
        correctIndex: 2,
        explanation: { en: 'Volume of a right circular cone is (1/3) × base area × height = (1/3)πr²h.', hi: 'शंकु का आयतन = (1/3)πr²h होता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The total surface area of a solid hemisphere of radius r is ________.', hi: 'त्रिज्या r वाले ठोस अर्धगोले का कुल पृष्ठीय क्षेत्रफल ________ होता है।' },
        answer: { en: '3πr²', hi: '3πr²' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'In a cone, slant height l is always greater than the vertical height h.', hi: 'शंकु में तिर्यक ऊँचाई l सदैव लंबवत ऊँचाई h से बड़ी होती है।' },
        isTrue: true,
        reason: { en: 'True — Slant height l is the hypotenuse of the right triangle formed by r and h.', hi: 'सत्य — तिर्यक ऊँचाई l समकोण त्रिभुज का कर्ण होती है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / UP Board 2024',
        marks: 4,
        question: { en: 'A hemispherical dome of a building needs to be whitewashed at ₹20 per m². If circumference of base is 17.6 m, find cost of whitewashing.', hi: 'एक अर्धगोलाकार गुंबद के आधार की परिधि 17.6 m है। ₹20 प्रति m² की दर से इसकी सफेदी का व्यय ज्ञात कीजिए।' },
        answer: { en: '2πr = 17.6 ⇒ r = (17.6 × 7)/(2 × 22) = 2.8 m. CSA = 2πr² = 2 × (22/7) × 2.8 × 2.8 = 49.28 m². Cost = 49.28 × 20 = ₹985.60.', hi: '2πr = 17.6 ⇒ r = 2.8 m। CSA = 2πr² = 49.28 m²। कुल व्यय = 49.28 × 20 = ₹985.60।' },
      },
    ],
    visualAidId: 'math-geometry-solids',
    mindMap: {
      center: { en: '3D Solids', hi: 'त्रिविमीय ठोस' },
      branches: [
        { label: { en: 'Cone', hi: 'शंकु' }, color: 'orange', items: [{ en: 'l = √(r²+h²)', hi: 'l = √(r²+h²)' }, { en: 'CSA = πrl, V = ⅓πr²h', hi: 'CSA = πrl, V = ⅓πr²h' }] },
        { label: { en: 'Sphere', hi: 'गोला' }, color: 'blue', items: [{ en: 'SA = 4πr²', hi: 'SA = 4πr²' }, { en: 'V = (4/3)πr³', hi: 'V = (4/3)πr³' }] },
        { label: { en: 'Hemisphere', hi: 'अर्धगोला' }, color: 'purple', items: [{ en: 'CSA = 2πr², TSA = 3πr²', hi: 'CSA = 2πr², TSA = 3πr²' }, { en: 'V = (2/3)πr³', hi: 'V = (2/3)πr³' }] },
        { label: { en: 'Cylinder', hi: 'बेलन' }, color: 'green', items: [{ en: 'CSA = 2πrh, V = πr²h', hi: 'CSA = 2πrh, V = πr²h' }] },
      ],
    },
  },
  {
    id: 'math-ch6-lines-angles-heron-stats',
    subjectId: 'mathematics',
    chapterNumber: 6,
    subDiscipline: 'Geometry & Statistics',
    title: { en: 'Lines, Angles, Heron’s Formula & Statistics Pack', hi: 'रेखाएँ और कोण, हीरोन का सूत्र एवं सांख्यिकी' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'Covers CBSE/NCERT Chapters 3, 4, 6, 8, 10 & 12 key concepts: Coordinate quadrants, Linear equations ax+by+c=0, Parallel lines & transversals, Heron’s Formula (Ex 10.1), and Histograms/Frequency Polygons (Ex 12.1).',
      hi: 'एनसीईआरटी अध्याय 3, 4, 6, 8, 10 व 12 के प्रमुख विषय: निर्देशांक चतुर्थांश, रैखिक समीकरण, समांतर रेखाएँ व तिर्यक रेखा, हीरोन का सूत्र (Ex 10.1) और आयतचित्र/बारंबारता बहुभुज (Ex 12.1)।',
    },
    exerciseNumbers: ['Ex 3.2', 'Ex 4.2', 'Ex 6.1', 'Ex 6.2', 'Ex 10.1', 'Ex 12.1'],
    topics: [
      { en: 'Linear Pair & Vertically Opposite Angles', hi: 'रैखिक युग्म व शीर्षाभिमुख कोण' },
      { en: 'Parallel Lines & Transversal', hi: 'समांतर रेखाएँ एवं तिर्यक रेखा' },
      { en: 'Heron’s Formula for Triangle Area', hi: 'त्रिभुज के क्षेत्रफल का हीरोन सूत्र' },
      { en: 'Histograms & Frequency Polygons', hi: 'आयतचित्र एवं बारंबारता बहुभुज' },
    ],
    overview: {
      en: 'Unites core Class 9 scoring chapters: Linear Pair Axiom, Vertically Opposite Angles Theorem, Alternate Interior Angles, Heron’s Formula √(s(s−a)(s−b)(s−c)), and Graphical Representation of Data.',
      hi: 'कक्षा 9 के उच्च-अंक अध्यायों का संग्रह: रैखिक युग्म अभिगृहीत, शीर्षाभिमुख कोण प्रमेय, एकांतर अंतः कोण, हीरोन का सूत्र √(s(s−a)(s−b)(s−c)) तथा आँकड़ों का आलेखीय निरूपण।',
    },
    notes: [
      {
        heading: { en: 'Angles, Heron’s Formula & Statistics', hi: 'कोण, हीरोन सूत्र एवं सांख्यिकी' },
        points: [
          { en: 'Linear Pair Axiom: If a ray stands on a line, the sum of two adjacent angles so formed is 180°.', hi: 'रैखिक युग्म अभिगृहीत: यदि एक किरण एक रेखा पर खड़ी हो, तो बने दोनों आसन्न कोणों का योग 180° होता है।' },
          { en: 'Heron’s Formula: For triangle sides a, b, c with semi-perimeter s = (a+b+c)/2, Area = √[s(s−a)(s−b)(s−c)].', hi: 'हीरोन का सूत्र: भुजाएँ a, b, c और अर्ध-परिमाप s = (a+b+c)/2 होने पर क्षेत्रफल = √[s(s−a)(s−b)(s−c)]।' },
          { en: 'Adjusted Frequency for unequal class-width histograms = (Frequency / Class Width) × Minimum Class Width.', hi: 'असमान वर्ग चौड़ाई वाले आयतचित्र में समायोजित बारंबारता = (बारंबारता / वर्ग चौड़ाई) × न्यूनतम वर्ग चौड़ाई।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Class Mark', hi: 'वर्ग चिह्न' },
        meaning: { en: 'Mid-point of a class interval: (Upper Limit + Lower Limit) / 2. Used to plot Frequency Polygons.', hi: 'किसी वर्ग अंतराल का मध्य बिंदु: (उच्च सीमा + निम्न सीमा) / 2। इसका उपयोग बारंबारता बहुभुज बनाने में होता है।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Heron’s Formula & Equilateral Area', hi: 'हीरोन सूत्र व समबाहु त्रिभुज क्षेत्रफल' },
        expression: 'Area = √[s(s−a)(s−b)(s−c)],  s = (a+b+c)/2  |  Equilateral Area = (√3/4)a²',
        explanation: { en: 'Works for any triangle when all three sides are known without needing the altitude.', hi: 'बिना ऊँचाई ज्ञात किए केवल तीनों भुजाओं से किसी भी त्रिभुज का क्षेत्रफल निकाला जा सकता है।' },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Theorem 6.1: Vertically Opposite Angles Are Equal', hi: 'प्रमेय 6.1: दो प्रतिच्छेदी रेखाओं के शीर्षाभिमुख कोण बराबर होते हैं' },
        statement: { en: 'If lines AB and CD intersect at O, then ∠AOC = ∠BOD and ∠AOD = ∠BOC.', hi: 'यदि रेखाएँ AB व CD बिंदु O पर प्रतिच्छेद करती हैं, तो ∠AOC = ∠BOD तथा ∠AOD = ∠BOC।' },
        proofOrBalance: {
          en: 'Ray OA stands on line CD ⇒ ∠AOC + ∠AOD = 180° (Linear Pair). Ray OD stands on line AB ⇒ ∠AOD + ∠BOD = 180°. Equating both gives ∠AOC + ∠AOD = ∠AOD + ∠BOD ⇒ ∠AOC = ∠BOD.',
          hi: 'रेखा CD पर किरण OA खड़ी है ⇒ ∠AOC + ∠AOD = 180°। रेखा AB पर किरण OD खड़ी है ⇒ ∠AOD + ∠BOD = 180°। दोनों को बराबर करने पर ∠AOC = ∠BOD।',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Ex 10.1 Q1',
        question: { en: 'A traffic signal board is an equilateral triangle with side "a". Find its area using Heron’s formula. If its perimeter is 180 cm, what is its area?', hi: 'एक यातायात संकेत बोर्ड समबाहु त्रिभुज के आकार का है जिसकी भुजा "a" है। हीरोन के सूत्र से इसका क्षेत्रफल ज्ञात कीजिए। यदि परिमाप 180 cm है, तो क्षेत्रफल क्या होगा?' },
        steps: [
          { en: 'Step 1: Semi-perimeter s = (a + a + a)/2 = 3a/2. Each (s − side) = 3a/2 − a = a/2.', hi: 'चरण 1: अर्ध-परिमाप s = 3a/2 तथा प्रत्येक (s − भुजा) = a/2।' },
          { en: 'Step 2: Area = √[(3a/2)(a/2)(a/2)(a/2)] = (√3/4)a².', hi: 'चरण 2: क्षेत्रफल = √[(3a/2)(a/2)(a/2)(a/2)] = (√3/4)a²।' },
          { en: 'Step 3: Perimeter 3a = 180 cm ⇒ a = 60 cm. Area = (√3/4) × 60 × 60 = 900√3 cm².', hi: 'चरण 3: परिमाप 3a = 180 cm ⇒ a = 60 cm। क्षेत्रफल = (√3/4) × 3600 = 900√3 cm²।' },
        ],
        finalAnswer: { en: '900√3 cm²', hi: '900√3 cm²' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'In which quadrant does the point (−3, 5) lie?', hi: 'बिंदु (−3, 5) किस चतुर्थांश में स्थित है?' },
        a: { en: 'Quadrant II (because x < 0 and y > 0).', hi: 'द्वितीय चतुर्थांश (क्योंकि x < 0 तथा y > 0 है)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Find the area of a triangle whose sides are 13 cm, 14 cm, and 15 cm.', hi: '13 cm, 14 cm और 15 cm भुजाओं वाले त्रिभुज का क्षेत्रफल ज्ञात कीजिए।' },
        a: { en: 's = (13+14+15)/2 = 21 cm. Area = √[21 × (21−13) × (21−14) × (21−15)] = √(21 × 8 × 7 × 6) = √7056 = 84 cm².', hi: 's = 21 cm। क्षेत्रफल = √(21 × 8 × 7 × 6) = √7056 = 84 cm²।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'The sides of a triangular plot are in the ratio 3 : 5 : 7 and its perimeter is 300 m. Find its area.', hi: 'एक त्रिभुजाकार भूखंड की भुजाओं का अनुपात 3 : 5 : 7 है और उसका परिमाप 300 m है। इस भूखंड का क्षेत्रफल ज्ञात कीजिए।' },
        a: { en: 'Let sides be 3x, 5x, 7x. 3x + 5x + 7x = 300 ⇒ 15x = 300 ⇒ x = 20. Sides are 60 m, 100 m, 140 m. s = 150 m. Area = √(150 × 90 × 50 × 10) = √(6750000) = 1500√3 m².', hi: 'माना भुजाएँ 3x, 5x, 7x हैं। 15x = 300 ⇒ x = 20। भुजाएँ 60 m, 100 m, 140 m और s = 150 m। क्षेत्रफल = √(150 × 90 × 50 × 10) = 1500√3 m²।' },
      },
    ],
    mcqs: [
      {
        id: 'm6-q1',
        question: { en: 'The class mark of the interval 90–120 is:', hi: 'वर्ग अंतराल 90–120 का वर्ग चिह्न है:' },
        options: [
          { en: '90', hi: '90' },
          { en: '105', hi: '105' },
          { en: '115', hi: '115' },
          { en: '120', hi: '120' },
        ],
        correctIndex: 1,
        explanation: { en: 'Class mark = (90 + 120) / 2 = 210 / 2 = 105.', hi: 'वर्ग चिह्न = (90 + 120) / 2 = 105।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Co-interior angles on the same side of a transversal cutting parallel lines sum to ________.', hi: 'समांतर रेखाओं को काटने वाली तिर्यक रेखा के एक ही ओर के अंतः कोणों का योग ________ होता है।' },
        answer: { en: '180°', hi: '180°' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'The linear equation 2x + 3y = 6 has infinitely many solutions.', hi: 'रैखिक समीकरण 2x + 3y = 6 के अपरिमित रूप से अनेक हल हैं।' },
        isTrue: true,
        reason: { en: 'True — Every point (x, y) on the straight line satisfies the equation.', hi: 'सत्य — सरल रेखा का प्रत्येक बिंदु समीकरण को संतुष्ट करता है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / Bihar Board 2024',
        marks: 3,
        question: { en: 'Find the angle which is four times its complement.', hi: 'वह कोण ज्ञात कीजिए जो अपने पूरक कोण का चार गुना है।' },
        answer: { en: 'Let angle = x, complement = 90° − x. x = 4(90° − x) ⇒ 5x = 360° ⇒ x = 72°.', hi: 'माना कोण = x, पूरक = 90° − x। x = 4(90° − x) ⇒ 5x = 360° ⇒ x = 72°।' },
      },
    ],
    mindMap: {
      center: { en: 'Geometry & Data', hi: 'ज्यामिति व आँकड़े' },
      branches: [
        { label: { en: 'Parallel Lines', hi: 'समांतर रेखाएँ' }, color: 'blue', items: [{ en: 'Corresponding & Alternate Interior equal', hi: 'संगत व एकांतर अंतः कोण बराबर' }] },
        { label: { en: 'Coordinate', hi: 'निर्देशांक' }, color: 'green', items: [{ en: 'Q1(+,+), Q2(−,+), Q3(−,−), Q4(+,−)', hi: 'Q1(+,+), Q2(−,+), Q3(−,−), Q4(+,−)' }] },
        { label: { en: 'Heron’s Formula', hi: 'हीरोन सूत्र' }, color: 'orange', items: [{ en: '√[s(s−a)(s−b)(s−c)]', hi: '√[s(s−a)(s−b)(s−c)]' }] },
        { label: { en: 'Statistics', hi: 'सांख्यिकी' }, color: 'purple', items: [{ en: 'Bar Graph, Histogram, Freq. Polygon', hi: 'दंड आलेख, आयतचित्र, बारंबारता बहुभुज' }] },
      ],
    },
  },
];
