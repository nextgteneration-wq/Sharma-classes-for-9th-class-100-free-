import { SamplePaper } from '../types/curriculum';

export const CORE_SAMPLE_PAPERS: SamplePaper[] = [
  // ==================== MATHEMATICS PAPER 1 ====================
  {
    id: 'sp-math-1',
    subjectId: 'mathematics',
    paperNumber: 1,
    title: { en: 'Mathematics Sample Paper – Set 1 (Annual Exam Pattern)', hi: 'गणित सैंपल पेपर – सेट 1 (वार्षिक परीक्षा पैटर्न)' },
    boardLabel: { en: 'CBSE / NCERT 2025–26 Pattern', hi: 'सीबीएसई / एनसीईआरटी 2025–26 पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'All questions are compulsory. Show clear step-by-step calculations and geometrical reasons.', hi: 'सभी प्रश्न अनिवार्य हैं। प्रत्येक प्रश्न में स्पष्ट चरणबद्ध गणना व ज्यामितीय कारण लिखें।' },
      { en: 'Use π = 22/7 unless stated otherwise.', hi: 'जब तक अन्यथा न कहा जाए, π = 22/7 का प्रयोग करें।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective / Multiple Choice Questions', hi: 'खंड अ — बहुविकल्पीय प्रश्न' },
        instructions: { en: '1 Mark each. Choose the correct option.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'The value of (32)^(2/5) + (−7)⁰ is:', hi: '(32)^(2/5) + (−7)⁰ का मान है:' },
            options: [
              { en: '4', hi: '4' },
              { en: '5', hi: '5' },
              { en: '6', hi: '6' },
              { en: '3', hi: '3' },
            ],
            solutionSteps: [
              { en: 'Write 32 = 2⁵. Thus (32)^(2/5) = (2⁵)^(2/5) = 2² = 4.', hi: '32 = 2⁵ लिखें। अतः (32)^(2/5) = (2⁵)^(2/5) = 2² = 4।' },
              { en: 'Any non-zero number raised to power 0 equals 1: (−7)⁰ = 1.', hi: 'किसी अशून्य संख्या की घात 0 का मान 1 होता है: (−7)⁰ = 1।' },
              { en: 'Adding both: 4 + 1 = 5.', hi: 'योग: 4 + 1 = 5।' },
            ],
            finalAnswer: { en: '(B) 5', hi: '(B) 5' },
          },
          {
            qNo: 'Q2',
            marks: 1,
            question: { en: 'If x = 2 and y = 1 is a solution of 2x + 3y = k, then the value of k is:', hi: 'यदि x = 2 और y = 1 समीकरण 2x + 3y = k का हल है, तो k का मान है:' },
            options: [
              { en: '5', hi: '5' },
              { en: '6', hi: '6' },
              { en: '7', hi: '7' },
              { en: '8', hi: '8' },
            ],
            solutionSteps: [
              { en: 'Substitute x = 2 and y = 1 into 2x + 3y = k.', hi: '2x + 3y = k में x = 2 और y = 1 रखें।' },
              { en: 'k = 2(2) + 3(1) = 4 + 3 = 7.', hi: 'k = 2(2) + 3(1) = 4 + 3 = 7।' },
            ],
            finalAnswer: { en: '(C) 7', hi: '(C) 7' },
          },
          {
            qNo: 'Q3',
            marks: 1,
            question: { en: 'The total surface area of a solid hemisphere of radius 7 cm is:', hi: '7 सेमी त्रिज्या वाले ठोस अर्धगोले का कुल पृष्ठीय क्षेत्रफल है:' },
            options: [
              { en: '308 cm²', hi: '308 cm²' },
              { en: '462 cm²', hi: '462 cm²' },
              { en: '616 cm²', hi: '616 cm²' },
              { en: '154 cm²', hi: '154 cm²' },
            ],
            solutionSteps: [
              { en: 'TSA of solid hemisphere = 3πr² = 3 × (22/7) × 7 × 7 = 3 × 154 = 462 cm².', hi: 'ठोस अर्धगोले का कुल पृष्ठीय क्षेत्रफल = 3πr² = 3 × (22/7) × 7 × 7 = 462 cm²।' },
            ],
            finalAnswer: { en: '(B) 462 cm²', hi: '(B) 462 cm²' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Very Short & Short Answer Questions', hi: 'खंड ब — अति लघु एवं लघु उत्तरीय प्रश्न' },
        instructions: { en: '2 to 3 Marks each. Show all intermediate steps.', hi: 'प्रत्येक 2–3 अंक। सभी चरण स्पष्ट लिखें।' },
        questions: [
          {
            qNo: 'Q4',
            marks: 2,
            question: { en: 'Rationalise the denominator of 5 / (√3 − √5).', hi: '5 / (√3 − √5) के हर का परिमेयीकरण कीजिए।' },
            solutionSteps: [
              { en: 'Multiply numerator and denominator by conjugate (√3 + √5): 5(√3 + √5) / [(√3 − √5)(√3 + √5)].', hi: 'अंश व हर को संयुग्मी (√3 + √5) से गुणा करें: 5(√3 + √5) / [(√3)² − (√5)²]।' },
              { en: 'Denominator = 3 − 5 = −2. Thus expression = −(5/2)(√3 + √5).', hi: 'हर = 3 − 5 = −2। अतः मान = −(5/2)(√3 + √5)।' },
            ],
            finalAnswer: { en: '−(5/2)(√3 + √5)', hi: '−(5/2)(√3 + √5)' },
          },
          {
            qNo: 'Q5',
            marks: 3,
            question: { en: 'Factorise: 27x³ + y³ + z³ − 9xyz using a suitable algebraic identity.', hi: 'उपयुक्त बीजीय सर्वसमिका द्वारा गुणनखंडन कीजिए: 27x³ + y³ + z³ − 9xyz।' },
            solutionSteps: [
              { en: 'Rewrite as (3x)³ + y³ + z³ − 3(3x)(y)(z).', hi: 'इसे (3x)³ + y³ + z³ − 3(3x)(y)(z) के रूप में लिखें।' },
              { en: 'Apply a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca) with a = 3x, b = y, c = z.', hi: 'a = 3x, b = y, c = z लेकर a³ + b³ + c³ − 3abc सर्वसमिका लगाएँ।' },
              { en: '= (3x + y + z)(9x² + y² + z² − 3xy − yz − 3zx).', hi: '= (3x + y + z)(9x² + y² + z² − 3xy − yz − 3zx)।' },
            ],
            finalAnswer: { en: '(3x + y + z)(9x² + y² + z² − 3xy − yz − 3zx)', hi: '(3x + y + z)(9x² + y² + z² − 3xy − yz − 3zx)' },
          },
        ],
      },
      {
        sectionCode: 'Section C',
        title: { en: 'Long Answer & Proof Questions', hi: 'खंड स — दीर्घ उत्तरीय एवं प्रमेय प्रश्न' },
        instructions: { en: '5 Marks each. Write full geometric proof or complete numerical derivation.', hi: 'प्रत्येक प्रश्न 5 अंक का है।' },
        questions: [
          {
            qNo: 'Q6',
            marks: 5,
            question: { en: 'A triangular park has sides 120 m, 80 m, and 50 m. A gardener has to plant grass inside it and put a fence all around leaving a 3 m wide gate. Find (i) area to be planted, (ii) cost of fencing at ₹20 per metre.', hi: 'एक त्रिभुजाकार पार्क की भुजाएँ 120 m, 80 m और 50 m हैं। माली को इसके भीतर घास लगानी है तथा 3 m चौड़ा फाटक छोड़कर चारों ओर बाड़ लगानी है। (i) घास लगाने का क्षेत्रफल, (ii) ₹20/m की दर से बाड़ की लागत ज्ञात कीजिए।' },
            solutionSteps: [
              { en: 'Step 1: Perimeter = 120 + 80 + 50 = 250 m ⇒ Semi-perimeter s = 250 / 2 = 125 m.', hi: 'चरण 1: परिमाप = 120 + 80 + 50 = 250 m ⇒ अर्ध-परिमाप s = 125 m।' },
              { en: 'Step 2: s − a = 5 m, s − b = 45 m, s − c = 75 m.', hi: 'चरण 2: s − a = 5 m, s − b = 45 m, s − c = 75 m।' },
              { en: 'Step 3: By Heron’s Formula, Area = √(125 × 5 × 45 × 75) = √(25×5 × 5 × 9×5 × 25×3) = 5 × 5 × 3 × 5 × √15 = 375√15 m².', hi: 'चरण 3: हीरोन के सूत्र से क्षेत्रफल = √(125 × 5 × 45 × 75) = 375√15 m²।' },
              { en: 'Step 4: Length of fence = 250 − 3 = 247 m. Cost = 247 × ₹20 = ₹4,940.', hi: 'चरण 4: बाड़ की लंबाई = 250 − 3 = 247 m। कुल लागत = 247 × ₹20 = ₹4,940।' },
            ],
            finalAnswer: { en: '(i) Area = 375√15 m², (ii) Fencing Cost = ₹4,940', hi: '(i) क्षेत्रफल = 375√15 m², (ii) बाड़ की लागत = ₹4,940' },
          },
        ],
      },
    ],
  },

  // ==================== MATHEMATICS PAPER 2 ====================
  {
    id: 'sp-math-2',
    subjectId: 'mathematics',
    paperNumber: 2,
    title: { en: 'Mathematics Sample Paper – Set 2 (State Board & High-Scoring)', hi: 'गणित सैंपल पेपर – सेट 2 (राज्य बोर्ड एवं उच्च-अंक अभ्यास)' },
    boardLabel: { en: 'CBSE / UP / RBSE / MP / Bihar Pattern', hi: 'सीबीएसई / यूपी / आरबीएसई / बिहार पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Includes OMR-style MCQs, Circle/Triangle theorems, and 3D Mensuration.', hi: 'इसमें OMR शैली के बहुविकल्पीय, वृत्त/त्रिभुज प्रमेय और 3D क्षेत्रमिति सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective Questions', hi: 'खंड अ — वस्तुनिष्ठ प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'If the volume and surface area of a sphere are numerically equal, its radius is:', hi: 'यदि किसी गोले का आयतन और पृष्ठीय क्षेत्रफल संख्यात्मक रूप से बराबर हों, तो उसकी त्रिज्या है:' },
            options: [
              { en: '2 units', hi: '2 इकाई' },
              { en: '3 units', hi: '3 इकाई' },
              { en: '4 units', hi: '4 इकाई' },
              { en: '6 units', hi: '6 इकाई' },
            ],
            solutionSteps: [
              { en: 'Set (4/3)πr³ = 4πr². Cancel 4πr² from both sides ⇒ r/3 = 1 ⇒ r = 3 units.', hi: '(4/3)πr³ = 4πr² रखने पर 4πr² कट जाता है ⇒ r/3 = 1 ⇒ r = 3 इकाई।' },
            ],
            finalAnswer: { en: '(B) 3 units', hi: '(B) 3 इकाई' },
          },
          {
            qNo: 'Q2',
            marks: 1,
            question: { en: 'The perpendicular distance of point P(−4, 7) from the x-axis is:', hi: 'बिंदु P(−4, 7) की x-अक्ष से लांबिक दूरी है:' },
            options: [
              { en: '−4 units', hi: '−4 इकाई' },
              { en: '4 units', hi: '4 इकाई' },
              { en: '7 units', hi: '7 इकाई' },
              { en: '11 units', hi: '11 इकाई' },
            ],
            solutionSteps: [
              { en: 'Distance from x-axis is |y-coordinate| = |7| = 7 units.', hi: 'x-अक्ष से दूरी = |y-निर्देशांक| = |7| = 7 इकाई।' },
            ],
            finalAnswer: { en: '(C) 7 units', hi: '(C) 7 इकाई' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Short Answer Questions', hi: 'खंड ब — लघु उत्तरीय प्रश्न' },
        instructions: { en: '3 Marks each.', hi: 'प्रत्येक प्रश्न 3 अंक का है।' },
        questions: [
          {
            qNo: 'Q3',
            marks: 3,
            question: { en: 'Express 1.272727... (1.27̄) in the form p/q where p and q are integers and q ≠ 0.', hi: '1.272727... (1.27̄) को p/q के रूप में व्यक्त कीजिए।' },
            solutionSteps: [
              { en: 'Let x = 1.272727... (Eq 1). Multiply by 100 (2 repeating digits): 100x = 127.272727... (Eq 2).', hi: 'माना x = 1.2727... (समी. 1)। 100 से गुणा करने पर 100x = 127.2727... (समी. 2)।' },
              { en: 'Subtract Eq 1 from Eq 2: 99x = 126 ⇒ x = 126/99 = 14/11.', hi: 'समी. (2) − समी. (1) ⇒ 99x = 126 ⇒ x = 126/99 = 14/11।' },
            ],
            finalAnswer: { en: '14/11', hi: '14/11' },
          },
          {
            qNo: 'Q4',
            marks: 3,
            question: { en: 'In a circle of radius 10 cm, a chord is at a distance of 6 cm from the centre. Find the length of the chord.', hi: '10 सेमी त्रिज्या वाले वृत्त में एक जीवा केंद्र से 6 सेमी की दूरी पर है। जीवा की लंबाई ज्ञात कीजिए।' },
            solutionSteps: [
              { en: 'Let half-chord = x. By Pythagoras theorem: x² + 6² = 10² ⇒ x² = 100 − 36 = 64 ⇒ x = 8 cm.', hi: 'माना आधी जीवा = x। पाइथागोरस से x² + 6² = 10² ⇒ x² = 64 ⇒ x = 8 सेमी।' },
              { en: 'Since perpendicular from centre bisects the chord, full chord length = 2 × 8 = 16 cm.', hi: 'केंद्र से लंब जीवा को समद्विभाजित करता है, अतः पूरी जीवा = 2 × 8 = 16 सेमी।' },
            ],
            finalAnswer: { en: '16 cm', hi: '16 सेमी' },
          },
        ],
      },
      {
        sectionCode: 'Section C',
        title: { en: 'Long Answer & Case Study', hi: 'खंड स — दीर्घ उत्तरीय प्रश्न' },
        instructions: { en: '5 Marks.', hi: '5 अंक।' },
        questions: [
          {
            qNo: 'Q5',
            marks: 5,
            question: { en: 'A heap of wheat is in the form of a cone whose diameter is 10.5 m and height is 3 m. Find (i) its volume, and (ii) the area of canvas required to protect it from rain.', hi: 'गेहूँ की एक ढेरी 10.5 m व्यास और 3 m ऊँचाई वाले एक शंकु के आकार की है। (i) इसका आयतन, और (ii) वर्षा से बचाने हेतु आवश्यक कैनवास का क्षेत्रफल ज्ञात कीजिए।' },
            solutionSteps: [
              { en: 'Step 1: Radius r = 10.5 / 2 = 5.25 m = 21/4 m, height h = 3 m.', hi: 'चरण 1: त्रिज्या r = 10.5 / 2 = 5.25 m, ऊँचाई h = 3 m।' },
              { en: 'Step 2: Volume = (1/3)πr²h = (1/3) × (22/7) × 5.25 × 5.25 × 3 = 86.625 m³.', hi: 'चरण 2: आयतन = (1/3) × (22/7) × 5.25 × 5.25 × 3 = 86.625 m³।' },
              { en: 'Step 3: Slant height l = √(5.25² + 3²) = √(27.5625 + 9) = √36.5625 ≈ 6.05 m.', hi: 'चरण 3: तिर्यक ऊँचाई l = √(5.25² + 3²) = √36.5625 ≈ 6.05 m।' },
              { en: 'Step 4: Canvas Area (CSA) = πrl = (22/7) × 5.25 × 6.05 = 16.5 × 6.05 ≈ 99.825 m².', hi: 'चरण 4: कैनवास का क्षेत्रफल = πrl = (22/7) × 5.25 × 6.05 ≈ 99.825 m²।' },
            ],
            finalAnswer: { en: '(i) Volume = 86.625 m³, (ii) Canvas Area ≈ 99.825 m²', hi: '(i) आयतन = 86.625 m³, (ii) कैनवास क्षेत्रफल ≈ 99.825 m²' },
          },
        ],
      },
    ],
  },

  // ==================== SCIENCE PAPER 1 ====================
  {
    id: 'sp-sci-1',
    subjectId: 'science',
    paperNumber: 1,
    title: { en: 'Science Sample Paper – Set 1 (Physics, Chemistry & Biology)', hi: 'विज्ञान सैंपल पेपर – सेट 1 (भौतिकी, रसायन एवं जीव विज्ञान)' },
    boardLabel: { en: 'CBSE / NCERT 2025–26 Pattern', hi: 'सीबीएसई / एनसीईआरटी 2025–26 पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Covers all three branches: Physics numericals, Chemistry equations, and Biology diagrams.', hi: 'भौतिकी आंकिक प्रश्न, रासायनिक समीकरण और जीवविज्ञान अवधारणाएँ सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective MCQs', hi: 'खंड अ — बहुविकल्पीय प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'During evaporation, particles of a liquid absorb energy from surroundings causing:', hi: 'वाष्पीकरण के दौरान द्रव के कण आस-पास से ऊर्जा अवशोषित करते हैं, जिससे होता है:' },
            options: [
              { en: 'Heating', hi: 'तापन' },
              { en: 'Cooling', hi: 'शीतलन (ठंडक)' },
              { en: 'Sublimation', hi: 'ऊर्ध्वपातन' },
              { en: 'Condensation', hi: 'संघनन' },
            ],
            solutionSteps: [
              { en: 'Surface particles absorb latent heat of vaporisation from the surroundings, lowering the surrounding temperature (cooling effect).', hi: 'सतह के कण वाष्पीकरण की गुप्त ऊष्मा आस-पास से लेते हैं जिससे शीतलता उत्पन्न होती है।' },
            ],
            finalAnswer: { en: '(B) Cooling', hi: '(B) शीतलन (ठंडक)' },
          },
          {
            qNo: 'Q2',
            marks: 1,
            question: { en: 'Which tissue transports water and minerals upwards in plants?', hi: 'पौधों में जल और खनिजों का ऊपर की ओर संवहन कौन-सा ऊतक करता है?' },
            options: [
              { en: 'Phloem', hi: 'फ्लोएम' },
              { en: 'Xylem', hi: 'जाइलम' },
              { en: 'Parenchyma', hi: 'पैरेन्काइमा' },
              { en: 'Collenchyma', hi: 'कॉलेन्काइमा' },
            ],
            solutionSteps: [
              { en: 'Xylem vessels and tracheids conduct water and dissolved minerals unidirectionally from roots to leaves.', hi: 'जाइलम वाहिकाएँ और वाहिनिकाएँ जड़ों से पत्तियों तक जल व खनिज ले जाती हैं।' },
            ],
            finalAnswer: { en: '(B) Xylem', hi: '(B) जाइलम' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Short Answer & Numericals', hi: 'खंड ब — लघु उत्तरीय एवं आंकिक प्रश्न' },
        instructions: { en: '3 Marks each.', hi: 'प्रत्येक प्रश्न 3 अंक का है।' },
        questions: [
          {
            qNo: 'Q3',
            marks: 3,
            question: { en: 'A stone is thrown vertically upwards with a velocity of 20 m/s. Calculate (a) maximum height reached, and (b) total time taken to return to the ground. (g = 10 m/s²)', hi: 'एक पत्थर को 20 m/s के वेग से ऊर्ध्वाधर ऊपर फेंका जाता है। (a) अधिकतम ऊँचाई, और (b) पृथ्वी पर वापस लौटने का कुल समय ज्ञात कीजिए। (g = 10 m/s²)' },
            solutionSteps: [
              { en: 'Step 1: Given u = 20 m/s, v = 0 at highest point, a = −g = −10 m/s².', hi: 'चरण 1: दिया है u = 20 m/s, उच्चतम बिंदु पर v = 0, a = −10 m/s²।' },
              { en: 'Step 2 (Max Height): v² − u² = 2gh ⇒ 0 − (20)² = 2(−10)h ⇒ −400 = −20h ⇒ h = 20 m.', hi: 'चरण 2 (ऊँचाई): v² − u² = 2gh ⇒ −400 = −20h ⇒ h = 20 m।' },
              { en: 'Step 3 (Time of Ascent): v = u − gt ⇒ 0 = 20 − 10t ⇒ t = 2 s. Total time (up + down) = 2 + 2 = 4 s.', hi: 'चरण 3 (समय): v = u − gt ⇒ t = 2 सेकंड। कुल समय (ऊपर + नीचे) = 4 सेकंड।' },
            ],
            finalAnswer: { en: '(a) Max Height = 20 m, (b) Total Time = 4 s', hi: '(a) अधिकतम ऊँचाई = 20 m, (b) कुल समय = 4 सेकंड' },
          },
          {
            qNo: 'Q4',
            marks: 3,
            question: { en: 'Write chemical formulae of (a) Magnesium Chloride, (b) Calcium Carbonate, (c) Sodium Oxide, and calculate molecular mass of H₂SO₄ (H=1, S=32, O=16).', hi: '(a) मैग्नीशियम क्लोराइड, (b) कैल्शियम कार्बोनेट, (c) सोडियम ऑक्साइड के सूत्र लिखिए तथा H₂SO₄ का आणविक द्रव्यमान ज्ञात कीजिए।' },
            solutionSteps: [
              { en: '(a) Mg²⁺ & Cl⁻ → MgCl₂; (b) Ca²⁺ & CO₃²⁻ → CaCO₃; (c) Na⁺ & O²⁻ → Na₂O.', hi: '(a) MgCl₂, (b) CaCO₃, (c) Na₂O।' },
              { en: 'Molecular mass of H₂SO₄ = 2(1) + 1(32) + 4(16) = 2 + 32 + 64 = 98 u.', hi: 'H₂SO₄ का आणविक द्रव्यमान = 2(1) + 32 + 4(16) = 98 u।' },
            ],
            finalAnswer: { en: 'MgCl₂, CaCO₃, Na₂O; H₂SO₄ = 98 u', hi: 'MgCl₂, CaCO₃, Na₂O; H₂SO₄ = 98 u' },
          },
        ],
      },
      {
        sectionCode: 'Section C',
        title: { en: 'Long Answer Question', hi: 'खंड स — दीर्घ उत्तरीय प्रश्न' },
        instructions: { en: '5 Marks.', hi: '5 अंक।' },
        questions: [
          {
            qNo: 'Q5',
            marks: 5,
            question: { en: 'Differentiate between Prokaryotic and Eukaryotic cells (3 points) and explain the roles of Mitochondria and Lysosomes.', hi: 'प्रोकैरियोटिक व यूकैरियोटिक कोशिकाओं में 3 अंतर लिखिए तथा माइटोकॉन्ड्रिया व लाइसोसोम के कार्य समझाइए।' },
            solutionSteps: [
              { en: '1. Nucleus: Prokaryotic cells lack a nuclear membrane (nucleoid region); Eukaryotic cells have a well-defined membrane-bound nucleus.', hi: '1. केंद्रक: प्रोकैरियोटिक में केंद्रक झिल्ली अनुपस्थित (केंद्रकाय); यूकैरियोटिक में सुस्पष्ट झिल्लीयुक्त केंद्रक होता है।' },
              { en: '2. Organelles: Membrane-bound organelles absent in prokaryotes; present in eukaryotes (ER, Golgi, mitochondria).', hi: '2. कोशिकांग: प्रोकैरियोटिक में झिल्लीयुक्त कोशिकांग अनुपस्थित; यूकैरियोटिक में उपस्थित।' },
              { en: '3. Size & Chromosomes: Prokaryotes are small (1–10 µm, single chromosome); Eukaryotes are larger (5–100 µm, multiple chromosomes).', hi: '3. आकार व गुणसूत्र: प्रोकैरियोटिक छोटे (एकल गुणसूत्र); यूकैरियोटिक बड़े (एक से अधिक गुणसूत्र)।' },
              { en: '4. Mitochondria produce ATP energy via respiration; Lysosomes digest cellular waste and foreign microbes using hydrolytic enzymes.', hi: '4. माइटोकॉन्ड्रिया ATP के रूप में ऊर्जा देते हैं; लाइसोसोम पाचक एंजाइमों से कोशिका की सफाई करते हैं।' },
            ],
            finalAnswer: { en: 'Complete cellular differentiation and organelle functions stated above.', hi: 'प्रोकैरियोटिक-यूकैरियोटिक अंतर एवं कोशिकांग कार्य पूर्ण रूप से स्पष्ट किए गए।' },
          },
        ],
      },
    ],
  },

  // ==================== SCIENCE PAPER 2 ====================
  {
    id: 'sp-sci-2',
    subjectId: 'science',
    paperNumber: 2,
    title: { en: 'Science Sample Paper – Set 2 (Board Exam Practice)', hi: 'विज्ञान सैंपल पेपर – सेट 2 (बोर्ड परीक्षा अभ्यास)' },
    boardLabel: { en: 'CBSE / UP / RBSE / MP / Maha Pattern', hi: 'सीबीएसई / यूपी / आरबीएसई / एमपी / महाराष्ट्र पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Focuses on Force & Work-Energy numericals, Bohr Atom, Sound waves, and Food Resources.', hi: 'बल, कार्य-ऊर्जा आंकिक, बोर परमाणु मॉडल, ध्वनि व खाद्य संसाधन पर आधारित।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective Questions', hi: 'खंड अ — वस्तुनिष्ठ प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'Which of the following shows the Tyndall Effect?', hi: 'निम्नलिखित में से कौन टिंडल प्रभाव (Tyndall Effect) दर्शाता है?' },
            options: [
              { en: 'Salt solution', hi: 'नमक का विलयन' },
              { en: 'Copper sulphate solution', hi: 'कॉपर सल्फेट विलयन' },
              { en: 'Milk', hi: 'दूध' },
              { en: 'Sugar solution', hi: 'चीनी का विलयन' },
            ],
            solutionSteps: [
              { en: 'Milk is a colloid whose dispersed particles scatter a beam of visible light, showing the Tyndall effect.', hi: 'दूध एक कोलॉइड है जिसके कण प्रकाश की किरण को फैलाते हैं (टिंडल प्रभाव)।' },
            ],
            finalAnswer: { en: '(C) Milk', hi: '(C) दूध' },
          },
          {
            qNo: 'Q2',
            marks: 1,
            question: { en: 'The SI unit of Power is:', hi: 'शक्ति (Power) का SI मात्रक है:' },
            options: [
              { en: 'Joule', hi: 'जूल' },
              { en: 'Newton', hi: 'न्यूटन' },
              { en: 'Watt', hi: 'वाट' },
              { en: 'Pascal', hi: 'पास्कल' },
            ],
            solutionSteps: [
              { en: 'Power P = Work / Time = Joule / Second = Watt (W).', hi: 'शक्ति = कार्य / समय = जूल / सेकंड = वाट (W)।' },
            ],
            finalAnswer: { en: '(C) Watt', hi: '(C) वाट' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Short Answer & Numericals', hi: 'खंड ब — लघु उत्तरीय एवं आंकिक प्रश्न' },
        instructions: { en: '3 Marks each.', hi: 'प्रत्येक 3 अंक।' },
        questions: [
          {
            qNo: 'Q3',
            marks: 3,
            question: { en: 'An electric bulb of 60 W is used for 6 hours per day. Calculate the "units" (kWh) of electrical energy consumed in 30 days.', hi: '60 W का एक विद्युत बल्ब प्रतिदिन 6 घंटे उपयोग किया जाता है। 30 दिनों में व्यय हुई विद्युत ऊर्जा की ‘यूनिट’ (kWh) ज्ञात कीजिए।' },
            solutionSteps: [
              { en: 'Step 1: Power P = 60 W = 60 / 1000 = 0.06 kW.', hi: 'चरण 1: शक्ति P = 60 W = 0.06 kW।' },
              { en: 'Step 2: Total time in 30 days = 6 × 30 = 180 hours.', hi: 'चरण 2: 30 दिनों का कुल समय = 6 × 30 = 180 घंटे।' },
              { en: 'Step 3: Energy E = P × t = 0.06 × 180 = 10.8 kWh = 10.8 units.', hi: 'चरण 3: ऊर्जा E = P × t = 0.06 × 180 = 10.8 kWh (10.8 यूनिट)।' },
            ],
            finalAnswer: { en: '10.8 units (kWh)', hi: '10.8 यूनिट (kWh)' },
          },
          {
            qNo: 'Q4',
            marks: 3,
            question: { en: 'What are Kharif and Rabi crops? Give two examples of each and explain Crop Rotation.', hi: 'खरीफ और रबी फसलें क्या हैं? प्रत्येक के दो उदाहरण दीजिए तथा फसल चक्र को समझाइए।' },
            solutionSteps: [
              { en: 'Kharif crops (rainy season, June–Oct): Paddy, Soybean, Maize. Rabi crops (winter, Nov–April): Wheat, Gram, Mustard.', hi: 'खरीफ फसलें (वर्षा ऋतु, जून–अक्टूबर): धान, मक्का, सोयाबीन। रबी फसलें (शीत ऋतु, नवंबर–अप्रैल): गेहूँ, चना, सरसों।' },
              { en: 'Crop Rotation: Growing different crops sequentially on the same plot (e.g., cereal followed by nitrogen-fixing legume) restores soil fertility naturally.', hi: 'फसल चक्र: एक ही खेत में क्रमबद्ध रूप से विभिन्न फसलें (जैसे अनाज के बाद दलहन) उगाने से मिट्टी की उर्वरता बनी रहती है।' },
            ],
            finalAnswer: { en: 'Kharif (June–Oct) vs Rabi (Nov–April) + Crop Rotation maintains soil nutrients.', hi: 'खरीफ व रबी फसलों का वर्गीकरण एवं फसल चक्र द्वारा मृदा पोषण संरक्षण।' },
          },
        ],
      },
      {
        sectionCode: 'Section C',
        title: { en: 'Long Answer Question', hi: 'खंड स — दीर्घ उत्तरीय प्रश्न' },
        instructions: { en: '5 Marks.', hi: '5 अंक।' },
        questions: [
          {
            qNo: 'Q5',
            marks: 5,
            question: { en: 'State Newton’s Second Law of Motion and derive F = ma. A force acts on a 5 kg object for 2 s, increasing its velocity from 3 m/s to 7 m/s. Find the magnitude of the applied force.', hi: 'न्यूटन का द्वितीय गति नियम लिखकर F = ma व्युत्पन्न कीजिए। 5 kg की वस्तु पर 2 सेकंड तक बल लगाने से उसका वेग 3 m/s से 7 m/s हो जाता है। लगाए गए बल का परिमाण ज्ञात कीजिए।' },
            solutionSteps: [
              { en: 'Statement: Rate of change of momentum is directly proportional to applied unbalanced force in the direction of force.', hi: 'नियम: संवेग परिवर्तन की दर लगाए गए असंतुलित बल के समानुपाती और बल की दिशा में होती है।' },
              { en: 'Derivation: F ∝ (mv − mu)/t = m(v − u)/t = ma ⇒ F = kma (in SI units k = 1) ⇒ F = ma.', hi: 'व्युत्पत्ति: F ∝ (mv − mu)/t = ma ⇒ SI मात्रक में k = 1 लेने पर F = ma।' },
              { en: 'Numerical: m = 5 kg, u = 3 m/s, v = 7 m/s, t = 2 s. Acceleration a = (7 − 3)/2 = 2 m/s². Force F = ma = 5 × 2 = 10 N.', hi: 'आंकिक हल: a = (7 − 3)/2 = 2 m/s²। बल F = ma = 5 × 2 = 10 न्यूटन।' },
            ],
            finalAnswer: { en: 'F = ma; Applied Force = 10 N', hi: 'F = ma; लगाया गया बल = 10 N' },
          },
        ],
      },
    ],
  },

  // ==================== SOCIAL SCIENCE PAPER 1 ====================
  {
    id: 'sp-sst-1',
    subjectId: 'social-science',
    paperNumber: 1,
    title: { en: 'Social Science Sample Paper – Set 1 (History, Geo, Civics, Eco)', hi: 'सामाजिक विज्ञान सैंपल पेपर – सेट 1 (इतिहास, भूगोल, नागरिक शास्त्र, अर्थशास्त्र)' },
    boardLabel: { en: 'CBSE / NCERT 2025–26 Pattern', hi: 'सीबीएसई / एनसीईआरटी 2025–26 पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Covers History, Geography, Political Science, Economics, and Map-based questions.', hi: 'इतिहास, भूगोल, राजनीति विज्ञान, अर्थशास्त्र और मानचित्र कार्य सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective MCQs', hi: 'खंड अ — बहुविकल्पीय प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'The Tropic of Cancer (23°30′N) does NOT pass through which Indian state?', hi: 'कर्क रेखा (23°30′N) भारत के किस राज्य से नहीं गुजरती है?' },
            options: [
              { en: 'Rajasthan', hi: 'राजस्थान' },
              { en: 'Odisha', hi: 'ओडिशा' },
              { en: 'Chhattisgarh', hi: 'छत्तीसगढ़' },
              { en: 'Tripura', hi: 'त्रिपुरा' },
            ],
            solutionSteps: [
              { en: 'Tropic of Cancer passes through 8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram—NOT Odisha.', hi: 'कर्क रेखा गुजरात, राजस्थान, म.प्र., छत्तीसगढ़, झारखंड, प. बंगाल, त्रिपुरा व मिज़ोरम (8 राज्यों) से गुजरती है, ओडिशा से नहीं।' },
            ],
            finalAnswer: { en: '(B) Odisha', hi: '(B) ओडिशा' },
          },
          {
            qNo: 'Q2',
            marks: 1,
            question: { en: 'Who led the Bolshevik Party during the October 1917 Russian Revolution?', hi: 'अक्टूबर 1917 की रूसी क्रांति में बोल्शेविक पार्टी का नेतृत्व किसने किया था?' },
            options: [
              { en: 'Vladimir Lenin', hi: 'व्लादिमीर लेनिन' },
              { en: 'Tsar Nicholas II', hi: 'ज़ार निकोलस द्वितीय' },
              { en: 'Louis XVI', hi: 'लुई सोलहवाँ' },
              { en: 'Adolf Hitler', hi: 'एडोल्फ हिटलर' },
            ],
            solutionSteps: [
              { en: 'Vladimir Lenin presented the "April Theses" and led the Bolsheviks to power in October 1917.', hi: 'व्लादिमीर लेनिन ने ‘अप्रैल थीसिस’ प्रस्तुत की और अक्टूबर 1917 में बोल्शेविक क्रांति का नेतृत्व किया।' },
            ],
            finalAnswer: { en: '(A) Vladimir Lenin', hi: '(A) व्लादिमीर लेनिन' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Short Answer Questions', hi: 'खंड ब — लघु उत्तरीय प्रश्न' },
        instructions: { en: '3 Marks each.', hi: 'प्रत्येक प्रश्न 3 अंक।' },
        questions: [
          {
            qNo: 'Q3',
            marks: 3,
            question: { en: 'Why is Democracy considered a better form of government than dictatorship? Give three arguments.', hi: 'लोकतंत्र को तानाशाही से बेहतर शासन प्रणाली क्यों माना जाता है? तीन तर्क दीजिए।' },
            solutionSteps: [
              { en: '1. Accountable Government: Democratic rulers respond to people’s needs (e.g., preventing famines through free press).', hi: '1. उत्तरदायी शासन: लोकतांत्रिक सरकार जनता की आवश्यकताओं के प्रति जवाबदेह होती है।' },
              { en: '2. Better Decision-Making: Consultation and debate reduce rash, irresponsible decisions.', hi: '2. बेहतर निर्णय: व्यापक चर्चा व बहस से गलत निर्णयों की संभावना घटती है।' },
              { en: '3. Dignity of Citizens & Error Correction: Guarantees political equality and allows peaceful removal of rulers via elections.', hi: '3. नागरिकों का सम्मान व गलती सुधारने का अवसर: चुनावों द्वारा शांतिपूर्वक शासन बदलना संभव है।' },
            ],
            finalAnswer: { en: 'Accountability, consultative decisions, and citizen dignity make democracy superior.', hi: 'जवाबदेही, बेहतर निर्णय-प्रक्रिया और नागरिक सम्मान लोकतंत्र को सर्वश्रेष्ठ बनाते हैं।' },
          },
        ],
      },
      {
        sectionCode: 'Section C',
        title: { en: 'Long Answer & Map Question', hi: 'खंड स — दीर्घ उत्तरीय एवं मानचित्र प्रश्न' },
        instructions: { en: '5 Marks.', hi: '5 अंक।' },
        questions: [
          {
            qNo: 'Q4',
            marks: 5,
            question: { en: 'Explain five major causes of poverty in India and name two flagship poverty alleviation schemes.', hi: 'भारत में निर्धनता के पाँच प्रमुख कारण स्पष्ट कीजिए तथा दो प्रमुख निर्धनता निवारण योजनाओं के नाम लिखिए।' },
            solutionSteps: [
              { en: 'Causes: (1) Historical colonial ruin of traditional Indian handicrafts, (2) Rapid population growth lowering per capita income, (3) Unequal land distribution & small landholdings, (4) Limited industrial/non-farm jobs causing disguised unemployment, (5) High indebtedness among small farmers.', hi: 'कारण: (1) औपनिवेशिक काल में हस्तशिल्प का विनाश, (2) तीव्र जनसंख्या वृद्धि, (3) भूमि व संसाधनों का असमान वितरण, (4) रोजगार के सीमित अवसर व प्रच्छन्न बेरोजगारी, (5) छोटे किसानों पर भारी ऋण बोझ।' },
              { en: 'Schemes: MGNREGA (2005 — 100 days guaranteed wage employment) and Antyodaya Anna Yojana (AAY — subsidized food grains to poorest families).', hi: 'योजनाएँ: मनरेगा (MGNREGA 2005 — 100 दिन रोजगार गारंटी) और अंत्योदय अन्न योजना (AAY)।' },
            ],
            finalAnswer: { en: '5 structural causes + MGNREGA & AAY schemes explained.', hi: 'निर्धनता के 5 कारण एवं मनरेगा व अंत्योदय अन्न योजना।' },
          },
        ],
      },
    ],
  },

  // ==================== SOCIAL SCIENCE PAPER 2 ====================
  {
    id: 'sp-sst-2',
    subjectId: 'social-science',
    paperNumber: 2,
    title: { en: 'Social Science Sample Paper – Set 2 (Board Exam Practice)', hi: 'सामाजिक विज्ञान सैंपल पेपर – सेट 2 (बोर्ड परीक्षा अभ्यास)' },
    boardLabel: { en: 'CBSE / UP / RBSE / MP / Bihar Pattern', hi: 'सीबीएसई / यूपी / आरबीएसई / एमपी / बिहार पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Covers Nazism, Indian Monsoon Climate, Working of Institutions, and Food Security/Human Capital.', hi: 'नात्सीवाद, भारतीय मानसून जलवायु, संस्थाओं का कामकाज व मानव पूँजी पर आधारित।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective Questions', hi: 'खंड अ — वस्तुनिष्ठ प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'Which place in India receives the highest average annual rainfall in the world?', hi: 'विश्व में सर्वाधिक औसत वार्षिक वर्षा भारत के किस स्थान पर होती है?' },
            options: [
              { en: 'Silchar', hi: 'सिलचर' },
              { en: 'Mawsynram', hi: 'मासिनराम' },
              { en: 'Leh', hi: 'लेह' },
              { en: 'Jaisalmer', hi: 'जैसलमेर' },
            ],
            solutionSteps: [
              { en: 'Mawsynram in the Khasi Hills of Meghalaya receives the highest rainfall globally due to funnel-shaped mountain trapping Bay of Bengal monsoon winds.', hi: 'मेघालय की खासी पहाड़ियों में स्थित मासिनराम में बंगाल की खाड़ी की मानसूनी पवनों के कारण विश्व की सर्वाधिक वर्षा होती है।' },
            ],
            finalAnswer: { en: '(B) Mawsynram', hi: '(B) मासिनराम' },
          },
          {
            qNo: 'Q2',
            marks: 1,
            question: { en: 'Who is the head of the Indian Government and chairs the Cabinet?', hi: 'भारत सरकार का प्रमुख और मंत्रिमंडल का अध्यक्ष कौन होता है?' },
            options: [
              { en: 'President', hi: 'राष्ट्रपति' },
              { en: 'Prime Minister', hi: 'प्रधानमंत्री' },
              { en: 'Chief Justice', hi: 'मुख्य न्यायाधीश' },
              { en: 'Speaker of Lok Sabha', hi: 'लोकसभा अध्यक्ष' },
            ],
            solutionSteps: [
              { en: 'The President is Head of State, while the Prime Minister is the Head of Government exercising real executive powers.', hi: 'राष्ट्रपति राष्ट्राध्यक्ष होते हैं, जबकि प्रधानमंत्री सरकार के प्रमुख और वास्तविक कार्यपालिका प्रधान होते हैं।' },
            ],
            finalAnswer: { en: '(B) Prime Minister', hi: '(B) प्रधानमंत्री' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Short Answer Questions', hi: 'खंड ब — लघु उत्तरीय प्रश्न' },
        instructions: { en: '3 Marks each.', hi: 'प्रत्येक प्रश्न 3 अंक।' },
        questions: [
          {
            qNo: 'Q3',
            marks: 3,
            question: { en: 'Explain three key differences between Weather and Climate.', hi: 'मौसम (Weather) और जलवायु (Climate) में तीन प्रमुख अंतर स्पष्ट कीजिए।' },
            solutionSteps: [
              { en: '1. Time Span: Weather is the atmospheric state at a given point of time (hourly/daily); Climate is the sum total of weather patterns over a long period (>30 years).', hi: '1. समयावधि: मौसम किसी विशेष समय की वायुमंडलीय अवस्था है; जलवायु 30+ वर्षों के औसत मौसम का योग है।' },
              { en: '2. Area: Weather applies to a small local area; Climate covers a vast region or country.', hi: '2. क्षेत्र: मौसम छोटे क्षेत्र हेतु; जलवायु विशाल क्षेत्र हेतु होती है।' },
              { en: '3. Variability: Weather changes frequently within a day; Climate remains relatively stable.', hi: '3. परिवर्तनशीलता: मौसम दिन में कई बार बदल सकता है; जलवायु अपेक्षाकृत स्थायी होती है।' },
            ],
            finalAnswer: { en: 'Distinguished by duration, geographic scale, and stability.', hi: 'समयावधि, भौगोलिक विस्तार व स्थायित्व के आधार पर अंतर।' },
          },
        ],
      },
      {
        sectionCode: 'Section C',
        title: { en: 'Long Answer Question', hi: 'खंड स — दीर्घ उत्तरीय प्रश्न' },
        instructions: { en: '5 Marks.', hi: '5 अंक।' },
        questions: [
          {
            qNo: 'Q4',
            marks: 5,
            question: { en: 'Why is the Lok Sabha considered more powerful than the Rajya Sabha in the Indian Parliament? Explain three reasons, and state the role of an Independent Judiciary.', hi: 'भारतीय संसद में लोकसभा को राज्यसभा से अधिक शक्तिशाली क्यों माना जाता है? तीन कारण दीजिए तथा स्वतंत्र न्यायपालिका की भूमिका बताइए।' },
            solutionSteps: [
              { en: '1. Joint Session Majority: In any deadlock on an ordinary bill, Lok Sabha’s larger membership (543 vs 245) prevails.', hi: '1. संयुक्त अधिवेशन: साधारण विधेयक पर मतभेद होने पर अधिक सदस्य संख्या के कारण लोकसभा का निर्णय प्रभावी होता है।' },
              { en: '2. Money Bills: Money bills and the Union Budget can only be introduced in Lok Sabha; Rajya Sabha can delay them by max 14 days.', hi: '2. धन विधेयक: धन विधेयक केवल लोकसभा में प्रस्तुत होता है; राज्यसभा इसे अधिकतम 14 दिन ही रोक सकती है।' },
              { en: '3. Control over Council of Ministers: The PM and Cabinet stay in office only as long as they enjoy majority support in the Lok Sabha.', hi: '3. मंत्रिपरिषद पर नियंत्रण: प्रधानमंत्री व मंत्रिपरिषद केवल लोकसभा के प्रति उत्तरदायी होते हैं।' },
              { en: '4. Independent Judiciary: Supreme Court & High Courts protect Fundamental Rights and exercise Judicial Review to strike down unconstitutional laws.', hi: '4. स्वतंत्र न्यायपालिका: मौलिक अधिकारों की रक्षा और असंवैधानिक कानूनों की न्यायिक समीक्षा करती है।' },
            ],
            finalAnswer: { en: 'Lok Sabha leads on Money Bills, Joint Sessions & Cabinet confidence; Judiciary safeguards the Constitution.', hi: 'धन विधेयक, बहुमत व मंत्रिपरिषद नियंत्रण में लोकसभा सर्वोच्च है; न्यायपालिका संविधान की रक्षक है।' },
          },
        ],
      },
    ],
  },

  // ==================== ENGLISH PAPER 1 ====================
  {
    id: 'sp-eng-1',
    subjectId: 'english',
    paperNumber: 1,
    title: { en: 'English Sample Paper – Set 1 (Reading, Grammar, Writing & Literature)', hi: 'अंग्रेज़ी सैंपल पेपर – सेट 1 (पठन, व्याकरण, लेखन व साहित्य)' },
    boardLabel: { en: 'CBSE / NCERT Beehive & Moments Pattern', hi: 'सीबीएसई / एनसीईआरटी बीहाइव व मोमेंट्स पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Contains Grammar Transformation, Formal Writing, and Beehive/Moments Literature Q&A.', hi: 'व्याकरण, औपचारिक लेखन और बीहाइव-मोमेंट्स साहित्य के पूर्ण हल प्रश्न सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Grammar MCQs & Editing', hi: 'खंड अ — व्याकरण बहुविकल्पीय' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'Choose the correct verb: Neither Riya nor her friends ________ attending the camp today.', hi: 'सही क्रिया चुनिए: Neither Riya nor her friends ________ attending the camp today.' },
            options: [
              { en: 'is', hi: 'is' },
              { en: 'are', hi: 'are' },
              { en: 'was', hi: 'was' },
              { en: 'has', hi: 'has' },
            ],
            solutionSteps: [
              { en: 'With "neither...nor", the verb agrees with the nearer subject ("her friends" = plural) and "today" takes present tense → "are".', hi: '"neither...nor" में क्रिया निकटतम कर्ता ("her friends" — बहुवचन) के अनुसार लगती है → "are"।' },
            ],
            finalAnswer: { en: '(B) are', hi: '(B) are' },
          },
          {
            qNo: 'Q2',
            marks: 1,
            question: { en: 'Convert into Indirect Speech: He said to me, "Do you like classical music?"', hi: 'Indirect Speech में बदलिए: He said to me, "Do you like classical music?"' },
            options: [
              { en: 'He asked me if I liked classical music.', hi: 'He asked me if I liked classical music.' },
              { en: 'He told me that I like classical music.', hi: 'He told me that I like classical music.' },
              { en: 'He asked me do I like classical music.', hi: 'He asked me do I like classical music.' },
              { en: 'He asked me if I had liked classical music.', hi: 'He asked me if I had liked classical music.' },
            ],
            solutionSteps: [
              { en: 'Yes/No question uses "asked ... if/whether" and shifts Present Simple ("like") to Past Simple ("liked").', hi: 'प्रश्नवाचक वाक्य में "asked ... if" लगता है तथा Present Simple को Past Simple ("liked") में बदला जाता है।' },
            ],
            finalAnswer: { en: '(A) He asked me if I liked classical music.', hi: '(A) He asked me if I liked classical music.' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Writing Skills', hi: 'खंड ब — लेखन कौशल' },
        instructions: { en: '5 Marks.', hi: '5 अंक।' },
        questions: [
          {
            qNo: 'Q3',
            marks: 5,
            question: { en: 'Write a Descriptive Paragraph (100–120 words) on "A Visit to a Science Museum".', hi: '"A Visit to a Science Museum" विषय पर 100–120 शब्दों का वर्णनात्मक अनुच्छेद लिखिए।' },
            solutionSteps: [
              { en: 'Last Saturday, our Class 9 batch visited the National Science Centre with our Physics teacher. The bright, circular entrance hall welcomed us with a giant suspended Foucault pendulum demonstrating Earth’s rotation. Inside the Optics and Space galleries, we experimented with concave mirrors, magnetic levitation tracks, and a 3D planetarium dome showing constellations. My favourite exhibit was the interactive human body theatre explaining heartbeat mechanics. Unlike textbook diagrams alone, touching real working models made abstract principles unforgettable. We returned to school inspired with fresh ideas for our annual science exhibition.', hi: 'Last Saturday, our Class 9 batch visited the National Science Centre with our Physics teacher. The bright, circular entrance hall welcomed us with a giant suspended Foucault pendulum demonstrating Earth’s rotation. Inside the Optics and Space galleries, we experimented with concave mirrors, magnetic levitation tracks, and a 3D planetarium dome showing constellations. My favourite exhibit was the interactive human body theatre explaining heartbeat mechanics. Unlike textbook diagrams alone, touching real working models made abstract principles unforgettable. We returned to school inspired with fresh ideas for our annual science exhibition.' },
            ],
            finalAnswer: { en: 'Complete 105-word descriptive paragraph with vivid sensory detail and reflection.', hi: '105 शब्दों का पूर्ण व सजीव वर्णनात्मक अनुच्छेद।' },
          },
        ],
      },
      {
        sectionCode: 'Section C',
        title: { en: 'Literature (Beehive & Moments)', hi: 'खंड स — साहित्य प्रश्नोत्तर' },
        instructions: { en: '4 Marks.', hi: '4 अंक।' },
        questions: [
          {
            qNo: 'Q4',
            marks: 4,
            question: { en: 'How did Evelyn Glennie overcome her profound deafness to become a world-renowned percussionist? ("The Sound of Music")', hi: 'एवलिन ग्लेनी ने अपने बहरेपन को पार कर विश्व-प्रसिद्ध तालवादक कैसे बनीं?' },
            solutionSteps: [
              { en: '1. Determined not to give up music despite losing her hearing by age 11, Evelyn found a mentor in percussionist Ron Forbes.', hi: '1. 11 वर्ष की आयु में श्रवण शक्ति खोने के बाद भी उन्होंने हार नहीं मानी और रॉन फोर्ब्स से मार्गदर्शन लिया।' },
              { en: '2. Ron Forbes tuned two drums to different notes and taught her to "sense" music through vibrations across her body—higher notes from waist up, lower notes from waist down.', hi: '2. रॉन फोर्ब्स ने उन्हें कानों के बजाय पूरे शरीर में कंपन द्वारा संगीत महसूस करना सिखाया।' },
              { en: '3. Through sheer hard work, she topped the Royal Academy of Music audition and mastered over 1,000 percussion instruments.', hi: '3. कठिन परिश्रम से उन्होंने रॉयल एकेडमी ऑफ म्यूजिक में सर्वोच्च अंक पाए और 1000+ वाद्ययंत्रों में निपुणता हासिल की।' },
            ],
            finalAnswer: { en: 'By sensing musical vibrations through her body with Ron Forbes’ guidance and relentless practice.', hi: 'शरीर में कंपन द्वारा संगीत की अनुभूति और अथक परिश्रम से।' },
          },
        ],
      },
    ],
  },

  // ==================== ENGLISH PAPER 2 ====================
  {
    id: 'sp-eng-2',
    subjectId: 'english',
    paperNumber: 2,
    title: { en: 'English Sample Paper – Set 2 (Poetry, Grammar & Story Writing)', hi: 'अंग्रेज़ी सैंपल पेपर – सेट 2 (कविता, व्याकरण व कहानी लेखन)' },
    boardLabel: { en: 'CBSE / State Board Pattern', hi: 'सीबीएसई / राज्य बोर्ड पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Includes Modals, Determiners, Story Writing, and Poetry/Prose long answers.', hi: 'मॉडल्स, डिटरमिनर्स, कहानी लेखन और कविता-गद्य के दीर्घ प्रश्न सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Grammar Objective', hi: 'खंड अ — व्याकरण वस्तुनिष्ठ' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'Fill in the blank: There is ________ milk left in the jug, enough for one cup of tea.', hi: 'रिक्त स्थान भरिए: There is ________ milk left in the jug, enough for one cup of tea.' },
            options: [
              { en: 'little', hi: 'little' },
              { en: 'a little', hi: 'a little' },
              { en: 'few', hi: 'few' },
              { en: 'many', hi: 'many' },
            ],
            solutionSteps: [
              { en: 'Milk is uncountable; "a little" means a small positive quantity (enough for one cup), whereas "little" implies almost none.', hi: 'दूध अगणनीय (uncountable) है और पर्याप्त थोड़ी मात्रा हेतु "a little" का प्रयोग होता है।' },
            ],
            finalAnswer: { en: '(B) a little', hi: '(B) a little' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Creative Story Writing', hi: 'खंड ब — कहानी लेखन' },
        instructions: { en: '5 Marks.', hi: '5 अंक।' },
        questions: [
          {
            qNo: 'Q2',
            marks: 5,
            question: { en: 'Write a short story (100–120 words) starting with: "On a rainy evening, I found a soggy leather wallet lying near the bus stop..."', hi: 'निम्न प्रारंभ से 100–120 शब्दों की लघु कहानी लिखिए: "On a rainy evening, I found a soggy leather wallet lying near the bus stop..."' },
            solutionSteps: [
              { en: 'Title: Honesty Never Goes Unnoticed\nOn a rainy evening, I found a soggy leather wallet lying near the bus stop as I hurried home from coaching. Opening it carefully under a shop awning, I saw ₹2,000, a hospital appointment slip, and an elderly man’s ID card with a phone number. Realising he might need the money urgently for medicine, I requested the shopkeeper to dial the number. Within ten minutes, Mr. Verma arrived breathless and relieved. He insisted on giving me a reward, which I politely declined. Smiling warmly, he blessed me and later wrote a letter praising my honesty to our school Principal.', hi: 'Title: Honesty Never Goes Unnoticed\nOn a rainy evening, I found a soggy leather wallet lying near the bus stop as I hurried home from coaching. Opening it carefully under a shop awning, I saw ₹2,000, a hospital appointment slip, and an elderly man’s ID card with a phone number. Realising he might need the money urgently for medicine, I requested the shopkeeper to dial the number. Within ten minutes, Mr. Verma arrived breathless and relieved. He insisted on giving me a reward, which I politely declined. Smiling warmly, he blessed me and later wrote a letter praising my honesty to our school Principal.' },
            ],
            finalAnswer: { en: 'Complete story with title, rising action, resolution, and clear moral.', hi: 'शीर्षक, स्पष्ट घटनाक्रम और नैतिक संदेश सहित पूर्ण कहानी।' },
          },
        ],
      },
      {
        sectionCode: 'Section C',
        title: { en: 'Literature Analysis', hi: 'खंड स — साहित्य व्याख्या' },
        instructions: { en: '4 Marks.', hi: '4 अंक।' },
        questions: [
          {
            qNo: 'Q3',
            marks: 4,
            question: { en: 'What message does Subramania Bharati convey in the poem "Wind"? How can we make the wind our friend?', hi: 'सुब्रमण्य भारती की कविता "Wind" क्या संदेश देती है? हम पवन को अपना मित्र कैसे बना सकते हैं?' },
            solutionSteps: [
              { en: '1. Symbolism: The fierce wind symbolizes life’s hardships, adversities, and challenges.', hi: '1. प्रतीक: प्रचंड पवन जीवन की कठिनाइयों व चुनौतियों का प्रतीक है।' },
              { en: '2. Message: Nature crushes the weak and crumbling (weak fires blow out), but strengthens the resilient (strong fires roar and flourish).', hi: '2. संदेश: कठिनाइयाँ कमजोर लोगों को तोड़ देती हैं किंतु दृढ़ निश्चयी लोगों को और अधिक मजबूत बनाती हैं।' },
              { en: '3. Making Wind a Friend: Build strong homes, firm bodies, and steadfast hearts so adversities turn into opportunities.', hi: '3. मित्रता: यदि हम शारीरिक व मानसिक रूप से मजबूत बनें, तो चुनौतियाँ हमारी मित्र बन जाती हैं।' },
            ],
            finalAnswer: { en: 'Build inner strength and resilience so life’s challenges empower rather than defeat us.', hi: 'आंतरिक दृढ़ता व साहस विकसित कर चुनौतियों को सफलता में बदलना।' },
          },
        ],
      },
    ],
  },
];
