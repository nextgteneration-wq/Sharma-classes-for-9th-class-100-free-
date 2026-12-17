import { Chapter } from '../types/curriculum';

export const SCIENCE_EXTRA_CHAPTERS: Chapter[] = [
  // =====================================================
  // CHAPTER 1: MATTER IN OUR SURROUNDINGS (Chemistry)
  // =====================================================
  {
    id: 'sci-ch1-matter-surroundings',
    subjectId: 'science',
    chapterNumber: 1,
    subDiscipline: 'Chemistry',
    title: { en: 'Matter in Our Surroundings', hi: 'हमारे आस-पास के पदार्थ' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 1 Chemistry: Particle nature of matter, Solid/Liquid/Gas properties, Latent Heat, Sublimation, and Evaporation cooling.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 1 रसायन: पदार्थ के कणों के गुण, ठोस/द्रव/गैस, गुप्त ऊष्मा, ऊर्ध्वपातन और वाष्पीकरण से शीतलता।',
    },
    exerciseNumbers: ['Intext Q1–Q10', 'Back Ex Q1–Q9'],
    topics: [
      { en: 'Characteristics of Particles of Matter', hi: 'पदार्थ के कणों के अभिलाक्षणिक गुण' },
      { en: 'States of Matter & Interconversion', hi: 'पदार्थ की अवस्थाएँ और अवस्था परिवर्तन' },
      { en: 'Evaporation & Factors Affecting It', hi: 'वाष्पीकरण और उसे प्रभावित करने वाले कारक' },
    ],
    overview: {
      en: 'Explore how particulate motion, intermolecular forces, temperature, and pressure govern solids, liquids, gases, and evaporative cooling.',
      hi: 'कणों की गति, अंतरा-आण्विक बल, ताप और दाब द्वारा ठोस, द्रव, गैस तथा वाष्पीकरण की प्रक्रिया को समझें।',
    },
    notes: [
      {
        heading: { en: 'States of Matter, Kelvin Scale & Evaporation', hi: 'पदार्थ की अवस्थाएँ, केल्विन पैमाना व वाष्पीकरण' },
        points: [
          { en: 'Kelvin conversion: T(K) = T(°C) + 273.15 (approx. +273). Melting point of ice = 273 K; boiling point of water = 373 K.', hi: 'केल्विन रूपांतरण: T(K) = T(°C) + 273। बर्फ का गलनांक = 273 K; जल का क्वथनांक = 373 K।' },
          { en: 'Evaporation is a surface phenomenon that causes cooling because surface particles absorb latent heat from surroundings. Rate increases with surface area, temperature, wind speed, and low humidity.', hi: 'वाष्पीकरण एक सतही परिघटना है जो शीतलता उत्पन्न करती है। सतह का क्षेत्रफल, तापमान व वायु की गति बढ़ने तथा आर्द्रता घटने पर वाष्पीकरण तेज़ होता है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Latent Heat of Fusion', hi: 'संगलन की प्रसुप्त (गुप्त) ऊष्मा' },
        meaning: { en: 'Heat energy required to change 1 kg of solid into liquid at atmospheric pressure at its melting point without temperature rise.', hi: 'वायुमंडलीय दाब पर 1 kg ठोस को उसके गलनांक पर द्रव में बदलने के लिए आवश्यक ऊष्मा।' },
      },
      {
        term: { en: 'Sublimation', hi: 'ऊर्ध्वपातन' },
        meaning: { en: 'Direct change of state from solid to gas without passing through liquid state (e.g., camphor, ammonium chloride, dry ice).', hi: 'द्रव अवस्था में आए बिना ठोस से सीधे गैस में परिवर्तन (जैसे कपूर, नौसादर, शुष्क बर्फ)।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Celsius to Kelvin', hi: 'सेल्सियस से केल्विन' },
        expression: 'K = °C + 273   |   °C = K − 273',
        explanation: { en: 'SI unit of temperature is Kelvin (K).', hi: 'तापमान का SI मात्रक केल्विन (K) है।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Back Ex Q1 & Q2',
        question: { en: 'Convert (a) 300 K and 573 K to Celsius; (b) 25°C and 373°C to Kelvin.', hi: '(a) 300 K तथा 573 K को सेल्सियस में और (b) 25°C तथा 373°C को केल्विन में बदलिए।' },
        steps: [
          { en: '(a) 300 − 273 = 27°C; 573 − 273 = 300°C.', hi: '(a) 300 − 273 = 27°C; 573 − 273 = 300°C।' },
          { en: '(b) 25 + 273 = 298 K; 373 + 273 = 646 K.', hi: '(b) 25 + 273 = 298 K; 373 + 273 = 646 K।' },
        ],
        finalAnswer: { en: '(a) 27°C, 300°C; (b) 298 K, 646 K.', hi: '(a) 27°C, 300°C; (b) 298 K, 646 K।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Why is solid CO₂ called dry ice?', hi: 'ठोस CO₂ को शुष्क बर्फ (Dry Ice) क्यों कहते हैं?' },
        a: { en: 'Because at 1 atm pressure it sublimes directly into CO₂ gas without melting into liquid.', hi: 'क्योंकि 1 वायुमंडलीय दाब पर यह बिना द्रव में बदले सीधे गैस में परिवर्तित हो जाती है।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Why does a desert cooler cool better on a hot dry day?', hi: 'गर्म, शुष्क दिन में कूलर अधिक ठंडा क्यों करता है?' },
        a: { en: 'High temperature and low humidity accelerate evaporation of water in the cooler pads, absorbing more heat from the air and producing stronger cooling.', hi: 'अधिक तापमान और कम आर्द्रता के कारण पानी का वाष्पीकरण तेज़ी से होता है, जिससे अधिक ऊष्मा अवशोषित होकर ठंडक बढ़ती है।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Why does steam at 100°C cause more severe burns than boiling water at 100°C? Also explain why cotton clothes are preferred in summer.', hi: '100°C पर भाप, उबलते पानी की तुलना में अधिक गंभीर जलन क्यों पैदा करती है? गर्मियों में सूती कपड़े क्यों पहनने चाहिए?' },
        a: {
          en: 'Steam at 100°C contains extra energy equal to the latent heat of vaporisation (22.5 × 10⁵ J/kg) compared to water at 100°C. Cotton absorbs sweat well and exposes it to air for fast evaporation, drawing latent heat from our skin to keep the body cool.',
          hi: '100°C पर भाप में उबलते जल की अपेक्षा वाष्पीकरण की गुप्त ऊष्मा के बराबर अतिरिक्त ऊर्जा होती है। सूती कपड़े पसीने को अच्छी तरह सोखकर वायुमंडल में वाष्पीकृत कर देते हैं जिससे शरीर को शीतलता मिलती है।',
        },
      },
    ],
    mcqs: [
      {
        id: 's1-q1',
        question: { en: 'Which process converts camphor directly from solid to vapour?', hi: 'कपूर को ठोस से सीधे वाष्प में बदलने की प्रक्रिया क्या कहलाती है?' },
        options: [
          { en: 'Condensation', hi: 'संघनन' },
          { en: 'Sublimation', hi: 'ऊर्ध्वपातन' },
          { en: 'Fusion', hi: 'संगलन' },
          { en: 'Freezing', hi: 'हिमीकरण' },
        ],
        correctIndex: 1,
        explanation: { en: 'Camphor sublimes directly from solid to gas.', hi: 'कपूर ठोस से सीधे गैस में ऊर्ध्वपातित होता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Evaporation causes ______.', hi: 'वाष्पीकरण से ______ उत्पन्न होती है।' },
        answer: { en: 'cooling', hi: 'शीतलता' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Boiling is a bulk phenomenon while evaporation is a surface phenomenon.', hi: 'क्वथन एक समष्टि परिघटना है जबकि वाष्पीकरण एक सतही परिघटना है।' },
        isTrue: true,
        reason: { en: 'In boiling, particles from the entire liquid bulk turn to vapour.', hi: 'क्वथन में पूरे द्रव के कण वाष्प बनते हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'Why does the temperature remain constant during the melting of ice even though heat is supplied continuously?', hi: 'लगातार ऊष्मा देने के बावजूद बर्फ पिघलते समय तापमान स्थिर क्यों रहता है?' },
        answer: { en: 'The supplied heat is used as latent heat of fusion to overcome intermolecular forces of attraction between ice particles rather than raising kinetic energy.', hi: 'दी गई ऊष्मा कणों के बीच के आकर्षण बल को तोड़ने (संगलन की गुप्त ऊष्मा) में खर्च हो जाती है।' },
      },
    ],
    mindMap: {
      center: { en: 'Matter in Surroundings', hi: 'हमारे आस-पास के पदार्थ' },
      branches: [
        { label: { en: '3 States', hi: '3 अवस्थाएँ' }, color: 'blue', items: [{ en: 'Solid, Liquid, Gas', hi: 'ठोस, द्रव, गैस' }, { en: 'Sublimation & Melting', hi: 'ऊर्ध्वपातन व संगलन' }] },
        { label: { en: 'Evaporation', hi: 'वाष्पीकरण' }, color: 'green', items: [{ en: 'Cooling Effect', hi: 'शीतलता प्रभाव' }, { en: 'Temp, Wind, Area, Humidity', hi: 'ताप, वायु, सतह, आर्द्रता' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 2: IS MATTER AROUND US PURE? (Chemistry)
  // =====================================================
  {
    id: 'sci-ch2-matter-pure',
    subjectId: 'science',
    chapterNumber: 2,
    subDiscipline: 'Chemistry',
    title: { en: 'Is Matter Around Us Pure?', hi: 'क्या हमारे आस-पास के पदार्थ शुद्ध हैं?' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 2 Chemistry: Pure substances (Elements & Compounds) vs Mixtures, True Solutions, Colloids (Tyndall Effect), Suspensions, Physical & Chemical Changes.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 2 रसायन: शुद्ध पदार्थ (तत्व व यौगिक), मिश्रण, विलयन, कोलाइड (टिंडल प्रभाव), निलंबन तथा भौतिक व रासायनिक परिवर्तन।',
    },
    exerciseNumbers: ['Intext Q1–Q8', 'Back Ex Q1–Q11'],
    topics: [
      { en: 'True Solution, Colloid & Suspension', hi: 'विलयन, कोलाइड और निलंबन' },
      { en: 'Concentration (Mass/Mass %)', hi: 'विलयन की सांद्रता (द्रव्यमान प्रतिशत)' },
      { en: 'Physical vs Chemical Changes; Elements vs Compounds', hi: 'भौतिक व रासायनिक परिवर्तन; तत्व व यौगिक' },
    ],
    overview: {
      en: 'Distinguish pure elements and compounds from homogeneous and heterogeneous mixtures, calculate solution concentration, and understand Tyndall effect.',
      hi: 'तत्व, यौगिक, समांगी व विषमांगी मिश्रण में अंतर समझें, विलयन की सांद्रता निकालें और टिंडल प्रभाव का अध्ययन करें।',
    },
    notes: [
      {
        heading: { en: 'Solutions, Colloids & Mixtures vs Compounds', hi: 'विलयन, कोलाइड तथा मिश्रण बनाम यौगिक' },
        points: [
          { en: 'True Solution: homogeneous, particles < 1 nm, no Tyndall effect. Colloid (e.g. milk, fog): heterogeneous, shows Tyndall effect, stable. Suspension (chalk in water): visible particles, settles on standing.', hi: 'विलयन: समांगी, कण < 1 nm, टिंडल प्रभाव नहीं। कोलाइड (दूध, कोहरा): विषमांगी, टिंडल प्रभाव दर्शाता है। निलंबन (चॉक व जल): कण नीचे बैठ जाते हैं।' },
          { en: 'Compounds have fixed composition by mass and properties totally different from constituent elements (e.g., H₂O). Mixtures retain individual properties.', hi: 'यौगिकों में तत्वों का अनुपात निश्चित होता है और गुण भिन्न होते हैं, जबकि मिश्रण में घटकों के गुण बने रहते हैं।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Tyndall Effect', hi: 'टिंडल प्रभाव' },
        meaning: { en: 'Scattering of a beam of light by colloidal particles making the path of light visible (e.g., sunlight through forest canopy).', hi: 'कोलाइड कणों द्वारा प्रकाश की किरण का प्रकीर्णन जिससे प्रकाश का मार्ग दिखाई देता है।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Mass by Mass Percentage', hi: 'द्रव्यमान प्रतिशत सांद्रता' },
        expression: 'Mass % = [Mass of Solute / Mass of Solution] × 100',
        explanation: { en: 'Mass of Solution = Mass of Solute + Mass of Solvent.', hi: 'विलयन का द्रव्यमान = विलेय का द्रव्यमान + विलायक का द्रव्यमान।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Example 2.1',
        question: { en: 'A solution contains 40 g of common salt in 320 g of water. Calculate the concentration in terms of mass by mass percentage.', hi: 'एक विलयन के 320 g विलायक जल में 40 g साधारण नमक विलेय है। विलयन की सांद्रता का परिकलन कीजिए।' },
        steps: [
          { en: 'Mass of solute (salt) = 40 g; Mass of solvent (water) = 320 g.', hi: 'विलेय (नमक) का द्रव्यमान = 40 g; विलायक (जल) = 320 g।' },
          { en: 'Mass of solution = 40 + 320 = 360 g.', hi: 'विलयन का द्रव्यमान = 40 + 320 = 360 g।' },
          { en: 'Mass % = (40 / 360) × 100 = 11.1%.', hi: 'द्रव्यमान प्रतिशत = (40 / 360) × 100 = 11.1%।' },
        ],
        finalAnswer: { en: '11.1%', hi: '11.1%' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Give two examples of metalloids.', hi: 'उपधातुओं के दो उदाहरण दीजिए।' },
        a: { en: 'Boron, Silicon, and Germanium.', hi: 'बोरॉन, सिलिकॉन और जर्मेनियम।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Classify as physical or chemical change: (a) Rusting of iron (b) Melting of butter (c) Burning of paper (d) Dissolving salt in water.', hi: 'भौतिक या रासायनिक परिवर्तन में वर्गीकृत करें: (a) लोहे में जंग लगना (b) मक्खन पिघलना (c) कागज़ जलना (d) नमक का जल में घुलना।' },
        a: { en: 'Chemical changes: (a) Rusting of iron, (c) Burning of paper. Physical changes: (b) Melting of butter, (d) Dissolving salt.', hi: 'रासायनिक: (a) जंग लगना, (c) कागज़ जलना। भौतिक: (b) मक्खन पिघलना, (d) नमक घुलना।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Compare True Solutions, Colloids, and Suspensions on particle size, visibility, stability, filtration, and Tyndall effect.', hi: 'वास्तविक विलयन, कोलाइड और निलंबन की तुलना कण आकार, स्थिरता, छानन और टिंडल प्रभाव के आधार पर कीजिए।' },
        a: {
          en: 'True Solution: <1 nm, invisible, stable, passes filter paper, no Tyndall effect. Colloid: 1–1000 nm, stable, passes filter paper, shows Tyndall effect. Suspension: >1000 nm, visible to naked eye, unstable (settles), trapped by filter paper, shows Tyndall effect until settled.',
          hi: 'विलयन: <1 nm, स्थिर, टिंडल प्रभाव नहीं। कोलाइड: 1–1000 nm, स्थिर, फिल्टर पेपर से पार, टिंडल प्रभाव दर्शाता है। निलंबन: >1000 nm, अस्थायी (कण बैठ जाते हैं), फिल्टर पेपर पर रुक जाता है।',
        },
      },
    ],
    mcqs: [
      {
        id: 's2-q1',
        question: { en: 'Which of the following will show the Tyndall effect?', hi: 'निम्नलिखित में से कौन टिंडल प्रभाव प्रदर्शित करेगा?' },
        options: [
          { en: 'Salt solution', hi: 'नमक का घोल' },
          { en: 'Milk', hi: 'दूध' },
          { en: 'Copper sulphate solution', hi: 'कॉपर सल्फेट विलयन' },
          { en: 'Sugar solution', hi: 'चीनी का घोल' },
        ],
        correctIndex: 1,
        explanation: { en: 'Milk is a colloid (emulsion) and scatters light.', hi: 'दूध एक कोलाइड (पायस) है जो प्रकाश का प्रकीर्णन करता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Brass is a homogeneous alloy of copper and ______.', hi: 'पीतल ताँबे और ______ की एक समांगी मिश्रधातु है।' },
        answer: { en: 'zinc', hi: 'जस्ता (जिंक)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'A saturated solution can dissolve more solute at the same temperature.', hi: 'संतृप्त विलयन उसी तापमान पर और अधिक विलेय घोल सकता है।' },
        isTrue: false,
        reason: { en: 'At a given temperature, a saturated solution holds the maximum possible solute.', hi: 'दिए गए तापमान पर संतृप्त विलयन में और विलेय नहीं घुल सकता।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'State three differences between a mixture and a compound.', hi: 'मिश्रण और यौगिक में तीन अंतर लिखिए।' },
        answer: { en: '(1) Variable vs fixed composition. (2) Constituents retain properties vs new substance formed. (3) Separated by physical vs chemical methods.', hi: '(1) अनिश्चित बनाम निश्चित अनुपात। (2) घटकों के गुण बने रहते हैं बनाम नया पदार्थ बनता है। (3) भौतिक बनाम रासायनिक विधि से पृथक्करण।' },
      },
    ],
    mindMap: {
      center: { en: 'Pure Matter & Mixtures', hi: 'शुद्ध पदार्थ व मिश्रण' },
      branches: [
        { label: { en: 'Pure Substances', hi: 'शुद्ध पदार्थ' }, color: 'blue', items: [{ en: 'Elements (Metal/Non-metal)', hi: 'तत्व (धातु/अधातु)' }, { en: 'Compounds (Fixed Ratio)', hi: 'यौगिक (निश्चित अनुपात)' }] },
        { label: { en: 'Mixtures', hi: 'मिश्रण' }, color: 'orange', items: [{ en: 'Solution, Colloid, Suspension', hi: 'विलयन, कोलाइड, निलंबन' }, { en: 'Tyndall Effect', hi: 'टिंडल प्रभाव' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 3: ATOMS AND MOLECULES (Chemistry)
  // =====================================================
  {
    id: 'sci-ch3-atoms-molecules',
    subjectId: 'science',
    chapterNumber: 3,
    subDiscipline: 'Chemistry',
    title: { en: 'Atoms and Molecules', hi: 'परमाणु एवं अणु' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 3 Chemistry: Laws of Chemical Combination, Dalton’s Atomic Theory, Ions, Writing Chemical Formulae, and Molecular Mass.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 3 रसायन: रासायनिक संयोजन के नियम, डाल्टन का सिद्धांत, आयन, रासायनिक सूत्र लेखन और आण्विक द्रव्यमान।',
    },
    exerciseNumbers: ['Intext Q1–Q10', 'Back Ex Q1–Q11'],
    topics: [
      { en: 'Law of Conservation of Mass & Constant Proportions', hi: 'द्रव्यमान संरक्षण व स्थिर अनुपात का नियम' },
      { en: 'Dalton’s Atomic Theory & Atomicity', hi: 'डाल्टन का परमाणु सिद्धांत और परमाणुकता' },
      { en: 'Crisscross Chemical Formulae & Molecular Mass', hi: 'रासायनिक सूत्र और आण्विक द्रव्यमान' },
    ],
    overview: {
      en: 'Master the laws of chemical combination, write chemical formulae using ion valencies, and compute molecular and formula unit masses.',
      hi: 'रासायनिक संयोजन के नियम, आयन संयोजकता द्वारा रासायनिक सूत्र लेखन और आण्विक द्रव्यमान की गणना सीखें।',
    },
    notes: [
      {
        heading: { en: 'Laws of Chemical Combination & Chemical Formulae', hi: 'रासायनिक संयोजन के नियम और सूत्र लेखन' },
        points: [
          { en: 'Law of Conservation of Mass (Lavoisier): Mass can neither be created nor destroyed in a chemical reaction.', hi: 'द्रव्यमान संरक्षण का नियम: किसी रासायनिक अभिक्रिया में द्रव्यमान का न तो सृजन होता है और न ही विनाश।' },
          { en: 'Law of Constant Proportions (Proust): In a pure compound, elements are always present in definite proportions by mass (e.g., H : O in H₂O is 1 : 8).', hi: 'स्थिर अनुपात का नियम: किसी यौगिक में तत्व सदैव निश्चित द्रव्यमान अनुपात में होते हैं (जैसे जल में H : O = 1 : 8)।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Polyatomic Ion', hi: 'बहुपरमाणुक आयन' },
        meaning: { en: 'A group of atoms carrying a net electric charge, e.g., NH₄⁺, OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻.', hi: 'परमाणुओं का समूह जिस पर नेट आवेश होता है, जैसे NH₄⁺, OH⁻, CO₃²⁻, SO₄²⁻।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Molecular Mass', hi: 'आण्विक द्रव्यमान' },
        expression: 'Molecular Mass = Sum of atomic masses of all atoms in molecule (u)',
        explanation: { en: 'Atomic masses: H=1u, C=12u, N=14u, O=16u, Na=23u, S=32u, Cl=35.5u, Ca=40u.', hi: 'परमाणु द्रव्यमान: H=1u, C=12u, N=14u, O=16u, Na=23u, S=32u, Cl=35.5u, Ca=40u।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Back Ex Q4 & Q6',
        question: { en: 'Write chemical formulae of (a) Aluminium oxide (b) Calcium hydroxide. Calculate molecular mass of HNO₃ and CaCl₂.', hi: '(a) ऐलुमिनियम ऑक्साइड (b) कैल्सियम हाइड्रॉक्साइड के रासायनिक सूत्र लिखिए। HNO₃ तथा CaCl₂ का आण्विक द्रव्यमान निकालिए।' },
        steps: [
          { en: 'Al³⁺ & O²⁻ crisscross ⇒ Al₂O₃. Ca²⁺ & OH⁻ crisscross ⇒ Ca(OH)₂.', hi: 'Al³⁺ व O²⁻ से Al₂O₃। Ca²⁺ व OH⁻ से Ca(OH)₂।' },
          { en: 'HNO₃ = 1 + 14 + (3 × 16) = 63 u.', hi: 'HNO₃ = 1 + 14 + 48 = 63 u।' },
          { en: 'CaCl₂ = 40 + (2 × 35.5) = 40 + 71 = 111 u.', hi: 'CaCl₂ = 40 + 71 = 111 u।' },
        ],
        finalAnswer: { en: 'Al₂O₃, Ca(OH)₂; HNO₃ = 63 u, CaCl₂ = 111 u.', hi: 'Al₂O₃, Ca(OH)₂; HNO₃ = 63 u, CaCl₂ = 111 u।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'What is the atomicity of Ozone (O₃) and Phosphorus (P₄)?', hi: 'ओज़ोन (O₃) और फॉस्फोरस (P₄) की परमाणुकता क्या है?' },
        a: { en: 'O₃ is triatomic (3); P₄ is tetra-atomic (4).', hi: 'O₃ की 3 (त्रिपरमाणुक) और P₄ की 4 (चतुःपरमाणुक)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'In a reaction, 5.3 g of sodium carbonate reacted with 6 g of acetic acid producing 2.2 g CO₂, 0.9 g water, and 8.2 g sodium acetate. Verify conservation of mass.', hi: '5.3 g सोडियम कार्बोनेट तथा 6 g एसीटिक अम्ल की अभिक्रिया से 2.2 g CO₂, 0.9 g जल व 8.2 g सोडियम एसीटेट बने। द्रव्यमान संरक्षण सत्यापित करें।' },
        a: { en: 'Total reactants = 5.3 + 6 = 11.3 g. Total products = 2.2 + 0.9 + 8.2 = 11.3 g. Mass conserved!', hi: 'कुल अभिकारक = 11.3 g, कुल उत्पाद = 11.3 g। द्रव्यमान संरक्षण नियम सिद्ध हुआ।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'State the six postulates of Dalton’s Atomic Theory and explain which postulate explains the Law of Constant Proportions.', hi: 'डाल्टन के परमाणु सिद्धांत के मुख्य बिंदु लिखिए और बताइए कि कौन-सा बिंदु स्थिर अनुपात के नियम की व्याख्या करता है।' },
        a: {
          en: 'All matter is made of tiny indivisible atoms; atoms cannot be created/destroyed; atoms of a given element are identical in mass and properties; atoms of different elements differ; atoms combine in simple whole-number ratios; relative number and kind of atoms are constant in a given compound (explains Law of Constant Proportions).',
          hi: 'सभी द्रव्य अविभाज्य परमाणुओं से बने हैं; परमाणु न बनाए जा सकते हैं न नष्ट; एक तत्व के परमाणु समान होते हैं; भिन्न तत्वों के परमाणु पूर्णांक अनुपात में संयोग करते हैं; किसी यौगिक में परमाणुओं की सापेक्ष संख्या व प्रकार निश्चित होते हैं (स्थिर अनुपात नियम)।',
        },
      },
    ],
    mcqs: [
      {
        id: 's3-atoms-q1',
        question: { en: 'The chemical formula of Ammonium Sulphate is:', hi: 'अमोनियम सल्फेट का रासायनिक सूत्र है:' },
        options: [
          { en: 'NH₄SO₄', hi: 'NH₄SO₄' },
          { en: '(NH₄)₂SO₄', hi: '(NH₄)₂SO₄' },
          { en: 'NH₄(SO₄)₂', hi: 'NH₄(SO₄)₂' },
          { en: '(NH₃)₂SO₄', hi: '(NH₃)₂SO₄' },
        ],
        correctIndex: 1,
        explanation: { en: 'NH₄⁺ (valency 1) and SO₄²⁻ (valency 2) combine as (NH₄)₂SO₄.', hi: 'NH₄⁺ (संयोजकता 1) और SO₄²⁻ (संयोजकता 2) से (NH₄)₂SO₄ बनता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The Latin name of Sodium is ______ (symbol Na).', hi: 'सोडियम का लैटिन नाम ______ (प्रतीक Na) है।' },
        answer: { en: 'Natrium', hi: 'नैट्रियम (Natrium)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Ratio by mass of hydrogen to oxygen in water is 1 : 8.', hi: 'जल में हाइड्रोजन व ऑक्सीजन का द्रव्यमान अनुपात 1 : 8 होता है।' },
        isTrue: true,
        reason: { en: 'H₂O has 2 u of H and 16 u of O ⇒ 2 : 16 = 1 : 8.', hi: 'H₂O में H = 2u और O = 16u ⇒ 2 : 16 = 1 : 8।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'Write chemical names of (i) Al₂(SO₄)₃ (ii) K₂SO₄ (iii) CaCO₃.', hi: '(i) Al₂(SO₄)₃ (ii) K₂SO₄ (iii) CaCO₃ के रासायनिक नाम लिखिए।' },
        answer: { en: '(i) Aluminium sulphate (ii) Potassium sulphate (iii) Calcium carbonate.', hi: '(i) ऐलुमिनियम सल्फेट (ii) पोटैशियम सल्फेट (iii) कैल्सियम कार्बोनेट।' },
      },
    ],
    mindMap: {
      center: { en: 'Atoms & Molecules', hi: 'परमाणु एवं अणु' },
      branches: [
        { label: { en: 'Laws', hi: 'नियम' }, color: 'blue', items: [{ en: 'Conservation of Mass', hi: 'द्रव्यमान संरक्षण' }, { en: 'Constant Proportions', hi: 'स्थिर अनुपात' }] },
        { label: { en: 'Formulae', hi: 'सूत्र' }, color: 'green', items: [{ en: 'Ions & Valency', hi: 'आयन व संयोजकता' }, { en: 'Molecular Mass (u)', hi: 'आण्विक द्रव्यमान (u)' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 4: STRUCTURE OF THE ATOM (Chemistry)
  // =====================================================
  {
    id: 'sci-ch4-structure-atom',
    subjectId: 'science',
    chapterNumber: 4,
    subDiscipline: 'Chemistry',
    title: { en: 'Structure of the Atom', hi: 'परमाणु की संरचना' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 4 Chemistry: Electron, Proton, Neutron, Thomson/Rutherford/Bohr models, Electronic Configuration (2n²), Valency, Isotopes & Isobars.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 4 रसायन: इलेक्ट्रॉन, प्रोटॉन, न्यूट्रॉन, थॉमसन/रदरफोर्ड/बोर मॉडल, इलेक्ट्रॉनिक विन्यास (2n²), संयोजकता, समस्थानिक व समभारिक।',
    },
    exerciseNumbers: ['Intext Q1–Q12', 'Back Ex Q1–Q19'],
    topics: [
      { en: 'Thomson, Rutherford & Bohr Models', hi: 'थॉमसन, रदरफोर्ड एवं बोर के परमाणु मॉडल' },
      { en: 'Bohr–Bury Rules (2n²) & Valency', hi: 'बोर-बरी नियम (2n²) और संयोजकता' },
      { en: 'Atomic Number, Mass Number, Isotopes & Isobars', hi: 'परमाणु संख्या, द्रव्यमान संख्या, समस्थानिक व समभारिक' },
    ],
    overview: {
      en: 'Discover subatomic particles, Rutherford’s gold foil experiment, Bohr’s discrete energy shells, valency, and isotope applications.',
      hi: 'अवपरमाणुक कणों, रदरफोर्ड के स्वर्ण-पत्र प्रयोग, बोर के ऊर्जा कक्षों, संयोजकता और समस्थानिकों के अनुप्रयोगों को समझें।',
    },
    visualAidId: 'science-atom-bohr',
    notes: [
      {
        heading: { en: 'Bohr Model, Shell Filling & Isotopes', hi: 'बोर मॉडल, कक्ष वितरण और समस्थानिक' },
        points: [
          { en: 'Subatomic particles: Electron (e⁻, −1, J.J. Thomson), Proton (p⁺, +1, E. Goldstein), Neutron (n⁰, 0, J. Chadwick).', hi: 'कण: इलेक्ट्रॉन (e⁻, थॉमसन), प्रोटॉन (p⁺, गोल्डस्टीन), न्यूट्रॉन (n⁰, चैडविक)।' },
          { en: 'Maximum electrons in shell n = 2n² (K=2, L=8, M=18, N=32). Outermost shell holds maximum 8 electrons (octet rule).', hi: 'कक्ष n में अधिकतम इलेक्ट्रॉन = 2n² (K=2, L=8, M=18, N=32)। बाह्यतम कक्ष में अधिकतम 8 इलेक्ट्रॉन हो सकते हैं।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Isotopes vs Isobars', hi: 'समस्थानिक बनाम समभारिक' },
        meaning: { en: 'Isotopes: Same atomic number Z, different mass number A (e.g., ¹²₆C & ¹⁴₆C). Isobars: Same mass number A, different Z (e.g., ⁴⁰₁₈Ar & ⁴⁰₂₀Ca).', hi: 'समस्थानिक: समान परमाणु संख्या, भिन्न द्रव्यमान संख्या (¹²₆C, ¹⁴₆C)। समभारिक: समान द्रव्यमान संख्या, भिन्न परमाणु संख्या (⁴⁰₁₈Ar, ⁴⁰₂₀Ca)।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Mass Number & Neutrons', hi: 'द्रव्यमान संख्या व न्यूट्रॉन' },
        expression: 'A = Z + n   |   Max e⁻ in shell n = 2n²',
        explanation: { en: 'Z = number of protons; n = number of neutrons.', hi: 'Z = प्रोटॉनों की संख्या; n = न्यूट्रॉनों की संख्या।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Back Ex Q11',
        question: { en: 'Chlorine occurs as two isotopes ³⁵₁₇Cl (75%) and ³⁷₁₇Cl (25%). Calculate the average atomic mass of chlorine.', hi: 'क्लोरीन दो समस्थानिकों ³⁵₁₇Cl (75%) तथा ³⁷₁₇Cl (25%) में पाया जाता है। क्लोरीन का औसत परमाणु द्रव्यमान निकालिए।' },
        steps: [
          { en: 'Average atomic mass = (35 × 75/100) + (37 × 25/100).', hi: 'औसत परमाणु द्रव्यमान = (35 × 75/100) + (37 × 25/100)।' },
          { en: '= 26.25 + 9.25 = 35.5 u.', hi: '= 26.25 + 9.25 = 35.5 u।' },
        ],
        finalAnswer: { en: '35.5 u', hi: '35.5 u' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Write the electronic configuration and valency of Chlorine (Z = 17).', hi: 'क्लोरीन (Z = 17) का इलेक्ट्रॉनिक विन्यास और संयोजकता लिखिए।' },
        a: { en: 'Configuration: 2, 8, 7. Valency = 8 − 7 = 1.', hi: 'विन्यास: 2, 8, 7। संयोजकता = 8 − 7 = 1।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Mention three practical uses of isotopes.', hi: 'समस्थानिकों के तीन व्यावहारिक उपयोग बताइए।' },
        a: { en: '(1) Uranium-235 as nuclear reactor fuel. (2) Cobalt-60 in cancer treatment. (3) Iodine-131 in goitre treatment.', hi: '(1) यूरेनियम-235 परमाणु भट्टी में ईंधन। (2) कोबाल्ट-60 कैंसर उपचार में। (3) आयोडीन-131 घेंघा रोग के उपचार में।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Describe Rutherford’s alpha-particle scattering experiment observations, conclusions, and major drawback. How did Bohr overcome it?', hi: 'रदरफोर्ड के अल्फा-कण प्रकीर्णन प्रयोग के प्रेक्षण, निष्कर्ष व प्रमुख कमी बताइए। बोर ने इसे कैसे सुधारा?' },
        a: {
          en: 'Observations: Most α-particles passed undeflected (atom is mostly empty space); small deflections (positively charged centre); 1 in 12000 rebounded (tiny dense nucleus). Drawback: Revolving electrons should radiate energy and spiral into nucleus. Bohr resolved this by proposing discrete stationary orbits where electrons do not radiate energy.',
          hi: 'प्रेक्षण: अधिकांश α-कण सीधे निकल गए (परमाणु का अधिकांश भाग रिक्त); कुछ विक्षेपित हुए; 12000 में से 1 वापस लौटा (छोटा सघन धनावेशित नाभिक)। कमी: परिक्रमा करता इलेक्ट्रॉन ऊर्जा खोकर नाभिक में गिर जाना चाहिए। बोर ने विविक्त ऊर्जा कक्षों की अवधारणा से इसे हल किया।',
        },
      },
    ],
    mcqs: [
      {
        id: 's4-q1',
        question: { en: 'Number of valence electrons in Cl⁻ ion (Z = 17) is:', hi: 'Cl⁻ आयन (Z = 17) में संयोजकता इलेक्ट्रॉनों की संख्या है:' },
        options: [
          { en: '16', hi: '16' },
          { en: '8', hi: '8' },
          { en: '17', hi: '17' },
          { en: '18', hi: '18' },
        ],
        correctIndex: 1,
        explanation: { en: 'Cl⁻ has 18 electrons: 2, 8, 8 ⇒ 8 valence electrons.', hi: 'Cl⁻ में 18 इलेक्ट्रॉन (2, 8, 8) होते हैं ⇒ 8 संयोजकता इलेक्ट्रॉन।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Neutrons are absent in the nucleus of ______ (protium).', hi: '______ (प्रोटियम) के नाभिक में न्यूट्रॉन नहीं होता।' },
        answer: { en: 'Hydrogen (¹₁H)', hi: 'हाइड्रोजन (¹₁H)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Isotopes of an element have identical chemical properties.', hi: 'एक तत्व के समस्थानिकों के रासायनिक गुण समान होते हैं।' },
        isTrue: true,
        reason: { en: 'They have the same atomic number and electronic configuration.', hi: 'उनकी परमाणु संख्या और इलेक्ट्रॉनिक विन्यास समान होता है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'An atom X has mass number 27 and 14 neutrons. Find its atomic number, electronic configuration, and valency.', hi: 'एक परमाणु X की द्रव्यमान संख्या 27 तथा न्यूट्रॉन 14 हैं। इसकी परमाणु संख्या, विन्यास और संयोजकता ज्ञात करें।' },
        answer: { en: 'Z = 27 − 14 = 13 (Aluminium). Configuration = 2, 8, 3. Valency = 3.', hi: 'Z = 27 − 14 = 13 (ऐलुमिनियम)। विन्यास = 2, 8, 3। संयोजकता = 3।' },
      },
    ],
    mindMap: {
      center: { en: 'Structure of Atom', hi: 'परमाणु की संरचना' },
      branches: [
        { label: { en: 'Models', hi: 'मॉडल' }, color: 'blue', items: [{ en: 'Thomson & Rutherford', hi: 'थॉमसन व रदरफोर्ड' }, { en: 'Bohr Stationary Shells', hi: 'बोर के ऊर्जा कक्ष' }] },
        { label: { en: 'Numbers', hi: 'संख्याएँ' }, color: 'purple', items: [{ en: 'Z (Protons), A (p+n)', hi: 'Z (प्रोटॉन), A (p+n)' }, { en: 'Isotopes & Isobars', hi: 'समस्थानिक व समभारिक' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 7: MOTION (Physics)
  // =====================================================
  {
    id: 'sci-ch7-motion',
    subjectId: 'science',
    chapterNumber: 7,
    subDiscipline: 'Physics',
    title: { en: 'Motion', hi: 'गति' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 7 Physics: Distance vs Displacement, Speed, Velocity, Acceleration, Distance-Time & Velocity-Time Graphs, 3 Equations of Motion, Uniform Circular Motion.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 7 भौतिकी: दूरी बनाम विस्थापन, चाल, वेग, त्वरण, ग्राफ, गति के 3 समीकरण और एकसमान वृत्तीय गति।',
    },
    exerciseNumbers: ['Intext Q1–Q10', 'Back Ex Q1–Q10'],
    topics: [
      { en: 'Distance vs Displacement; Speed vs Velocity', hi: 'दूरी व विस्थापन; चाल व वेग' },
      { en: 'Distance-Time & Velocity-Time Graphs', hi: 'दूरी-समय व वेग-समय ग्राफ' },
      { en: 'Equations of Motion & Circular Motion', hi: 'गति के समीकरण और वृत्तीय गति' },
    ],
    overview: {
      en: 'Analyze linear and circular motion using kinematic equations, v–t graphs, and interactive motion simulation.',
      hi: 'गति के समीकरणों, वेग-समय ग्राफ और इंटरैक्टिव सिमुलेशन के माध्यम से सरल रेखीय व वृत्तीय गति समझें।',
    },
    visualAidId: 'science-motion-graph',
    notes: [
      {
        heading: { en: 'Equations of Motion & Graphical Meaning', hi: 'गति के समीकरण और ग्राफ का अर्थ' },
        points: [
          { en: 'Slope of Distance–Time graph = Speed. Slope of Velocity–Time graph = Acceleration. Area under Velocity–Time graph = Displacement.', hi: 'दूरी-समय ग्राफ की ढाल = चाल। वेग-समय ग्राफ की ढाल = त्वरण। वेग-समय ग्राफ के नीचे का क्षेत्रफल = विस्थापन।' },
          { en: 'Uniform circular motion is accelerated motion because direction of velocity changes continuously; v = 2πr / t.', hi: 'एकसमान वृत्तीय गति त्वरित गति है क्योंकि वेग की दिशा लगातार बदलती है; v = 2πr / t।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Acceleration (a)', hi: 'त्वरण (a)' },
        meaning: { en: 'Rate of change of velocity with time: a = (v − u)/t. SI unit: m/s².', hi: 'समय के साथ वेग में परिवर्तन की दर: a = (v − u)/t। SI मात्रक: m/s²।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Three Equations of Uniformly Accelerated Motion', hi: 'एकसमान त्वरित गति के तीन समीकरण' },
        expression: 'v = u + at  |  s = ut + ½at²  |  v² − u² = 2as',
        explanation: { en: 'u = initial velocity, v = final velocity, a = acceleration, t = time, s = displacement.', hi: 'u = प्रारंभिक वेग, v = अंतिम वेग, a = त्वरण, t = समय, s = विस्थापन।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Back Ex Q3 & Q4',
        question: { en: 'A bus accelerates uniformly from 18 km/h to 36 km/h in 5 seconds. Calculate (i) acceleration and (ii) distance covered in that time.', hi: 'एक बस 5 सेकंड में 18 km/h से 36 km/h तक एकसमान त्वरित होती है। (i) त्वरण और (ii) तय दूरी ज्ञात कीजिए।' },
        steps: [
          { en: 'Convert to m/s: u = 18 × (5/18) = 5 m/s; v = 36 × (5/18) = 10 m/s; t = 5 s.', hi: 'm/s में बदलें: u = 5 m/s; v = 10 m/s; t = 5 s।' },
          { en: '(i) a = (v − u)/t = (10 − 5)/5 = 1 m/s².', hi: '(i) a = (10 − 5)/5 = 1 m/s²।' },
          { en: '(ii) s = ut + ½at² = 5(5) + ½(1)(25) = 25 + 12.5 = 37.5 m.', hi: '(ii) s = 5(5) + ½(1)(25) = 25 + 12.5 = 37.5 m।' },
        ],
        finalAnswer: { en: 'a = 1 m/s², s = 37.5 m.', hi: 'a = 1 m/s², s = 37.5 m।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'When is displacement zero even though distance covered is non-zero?', hi: 'तय की गई दूरी शून्य न होने पर भी विस्थापन कब शून्य होता है?' },
        a: { en: 'When the object returns to its starting point (e.g., completing one full circular lap).', hi: 'जब वस्तु अपने प्रारंभिक बिंदु पर लौट आती है।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'An athlete completes one round of a circular track of diameter 200 m in 40 s. Find distance and displacement after 2 min 20 s.', hi: 'एक एथलीट 200 m व्यास के वृत्तीय पथ का एक चक्कर 40 s में पूरा करता है। 2 मिनट 20 सेकंड बाद दूरी व विस्थापन ज्ञात करें।' },
        a: { en: 'Total time = 140 s = 3.5 rounds. Distance = 3.5 × πd = 3.5 × (22/7) × 200 = 2200 m. Displacement after 0.5 extra round = diameter = 200 m.', hi: 'कुल समय = 140 s = 3.5 चक्कर। दूरी = 3.5 × (22/7) × 200 = 2200 m। विस्थापन = व्यास = 200 m।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Derive s = ut + ½at² using a Velocity–Time graph for a uniformly accelerated body.', hi: 'वेग-समय ग्राफ की सहायता से s = ut + ½at² समीकरण व्युत्पन्न कीजिए।' },
        a: {
          en: 'On a v–t graph from initial velocity u at t=0 to velocity v at time t, displacement s = Area of trapezium under line = Area of rectangle (u × t) + Area of triangle (½ × t × (v − u)). Since v − u = at, s = ut + ½at².',
          hi: 'वेग-समय ग्राफ के नीचे का क्षेत्रफल = आयत का क्षेत्रफल (u × t) + त्रिभुज का क्षेत्रफल (½ × t × (v − u))। चूँकि v − u = at, अतः s = ut + ½at²।',
        },
      },
    ],
    mcqs: [
      {
        id: 's7-mot-q1',
        question: { en: 'The area under a velocity–time graph represents:', hi: 'वेग-समय ग्राफ के नीचे का क्षेत्रफल क्या दर्शाता है?' },
        options: [
          { en: 'Acceleration', hi: 'त्वरण' },
          { en: 'Displacement', hi: 'विस्थापन' },
          { en: 'Force', hi: 'बल' },
          { en: 'Momentum', hi: 'संवेग' },
        ],
        correctIndex: 1,
        explanation: { en: 'Area under v–t graph equals displacement.', hi: 'वेग-समय ग्राफ का क्षेत्रफल विस्थापन देता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The odometer of an automobile measures ______.', hi: 'वाहन का ओडोमीटर ______ मापता है।' },
        answer: { en: 'distance travelled', hi: 'तय की गई दूरी' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Displacement can be greater than distance travelled.', hi: 'विस्थापन तय की गई दूरी से अधिक हो सकता है।' },
        isTrue: false,
        reason: { en: 'Displacement is the shortest path, so |displacement| ≤ distance always.', hi: 'विस्थापन सदैव दूरी से कम या बराबर होता है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'Brakes applied to a car produce retardation of 6 m/s². If the car stops in 2 s, find the distance travelled during this time.', hi: 'ब्रेक लगाने पर 6 m/s² का मंदन उत्पन्न होता है और कार 2 s में रुक जाती है। इस समय में तय दूरी निकालें।' },
        answer: { en: 'v = 0, a = −6 m/s², t = 2 s ⇒ u = 12 m/s. s = ut + ½at² = 12(2) + ½(−6)(4) = 24 − 12 = 12 m.', hi: 'u = 12 m/s; s = 24 − 12 = 12 m।' },
      },
    ],
    mindMap: {
      center: { en: 'Motion (Physics)', hi: 'गति (भौतिकी)' },
      branches: [
        { label: { en: 'Equations', hi: 'समीकरण' }, color: 'blue', items: [{ en: 'v = u + at', hi: 'v = u + at' }, { en: 's = ut + ½at²', hi: 's = ut + ½at²' }] },
        { label: { en: 'Graphs', hi: 'ग्राफ' }, color: 'orange', items: [{ en: 'Slope of v–t = a', hi: 'v–t की ढाल = त्वरण' }, { en: 'Area of v–t = s', hi: 'v–t का क्षेत्रफल = विस्थापन' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 8: FORCE AND LAWS OF MOTION (Physics)
  // =====================================================
  {
    id: 'sci-ch8-force-laws',
    subjectId: 'science',
    chapterNumber: 8,
    subDiscipline: 'Physics',
    title: { en: 'Force and Laws of Motion', hi: 'बल तथा गति के नियम' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 8 Physics: Balanced & Unbalanced Forces, Inertia, Newton’s First, Second (F = ma), and Third Laws of Motion.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 8 भौतिकी: संतुलित व असंतुलित बल, जड़त्व, न्यूटन के गति के प्रथम, द्वितीय (F = ma) एवं तृतीय नियम।',
    },
    exerciseNumbers: ['Intext Q1–Q4', 'Back Ex Q1–Q18'],
    topics: [
      { en: 'Inertia & Newton’s First Law', hi: 'जड़त्व और न्यूटन का प्रथम नियम' },
      { en: 'Momentum & Newton’s Second Law (F = ma)', hi: 'संवेग और न्यूटन का द्वितीय नियम (F = ma)' },
      { en: 'Action–Reaction (Newton’s Third Law)', hi: 'क्रिया-प्रतिक्रिया (न्यूटन का तृतीय नियम)' },
    ],
    overview: {
      en: 'Understand how force changes momentum, why mass measures inertia, and how action–reaction pairs work in rockets and everyday motion.',
      hi: 'बल, जड़त्व, संवेग परिवर्तन की दर (F = ma) तथा क्रिया-प्रतिक्रिया के दैनिक जीवन में अनुप्रयोगों को समझें।',
    },
    notes: [
      {
        heading: { en: 'Newton’s Three Laws of Motion', hi: 'न्यूटन के गति के तीन नियम' },
        points: [
          { en: 'First Law (Law of Inertia): A body stays at rest or uniform motion unless acted on by an external unbalanced force. Mass is the measure of inertia.', hi: 'प्रथम नियम (जड़त्व): कोई वस्तु विरामावस्था या एकसमान गति में बनी रहती है जब तक बाह्य असंतुलित बल न लगे। द्रव्यमान जड़त्व की माप है।' },
          { en: 'Second Law: Rate of change of momentum is directly proportional to applied force: F = (mv − mu)/t = ma. SI unit: Newton (1 N = 1 kg·m/s²).', hi: 'द्वितीय नियम: संवेग परिवर्तन की दर लगाए गए बल के समानुपाती होती है: F = ma। SI मात्रक: न्यूटन (N)।' },
          { en: 'Third Law: To every action there is an equal and opposite reaction acting on two different bodies.', hi: 'तृतीय नियम: प्रत्येक क्रिया के बराबर और विपरीत प्रतिक्रिया होती है जो दो अलग-अलग वस्तुओं पर लगती है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Momentum (p)', hi: 'संवेग (p)' },
        meaning: { en: 'Product of mass and velocity: p = m × v. SI unit: kg·m/s.', hi: 'द्रव्यमान और वेग का गुणनफल: p = m × v। SI मात्रक: kg·m/s।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Force & Momentum', hi: 'बल और संवेग' },
        expression: 'p = mv   |   F = ma = (mv − mu) / t',
        explanation: { en: '1 Newton accelerates a 1 kg mass by 1 m/s².', hi: '1 न्यूटन बल 1 kg द्रव्यमान में 1 m/s² का त्वरण उत्पन्न करता है।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Example 8.1',
        question: { en: 'A constant force acts on an object of mass 5 kg for 2 s, increasing its velocity from 3 m/s to 7 m/s. Find the force. If applied for 5 s, find final velocity.', hi: '5 kg द्रव्यमान की वस्तु पर 2 s तक नियत बल लगने से वेग 3 m/s से 7 m/s हो जाता है। बल ज्ञात करें और यदि यह 5 s तक लगे तो अंतिम वेग ज्ञात करें।' },
        steps: [
          { en: 'F = m(v − u)/t = 5 × (7 − 3) / 2 = 20 / 2 = 10 N.', hi: 'F = 5 × (7 − 3) / 2 = 10 N।' },
          { en: 'For t = 5 s: v = u + (F/m)t = 3 + (10/5) × 5 = 3 + 10 = 13 m/s.', hi: 't = 5 s के लिए: v = 3 + (10/5) × 5 = 13 m/s।' },
        ],
        finalAnswer: { en: 'F = 10 N; Final velocity = 13 m/s.', hi: 'F = 10 N; अंतिम वेग = 13 m/s।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Which has more inertia: a rubber ball or a stone of the same size?', hi: 'समान आकार की रबर की गेंद और पत्थर में किसका जड़त्व अधिक होगा?' },
        a: { en: 'The stone, because it has greater mass.', hi: 'पत्थर का, क्योंकि उसका द्रव्यमान अधिक है।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Why does a cricketer pull his hands backwards while catching a fast ball?', hi: 'क्रिकेट खिलाड़ी तेज़ गेंद पकड़ते समय अपने हाथ पीछे क्यों खींचता है?' },
        a: { en: 'Pulling hands back increases time t taken to reduce momentum to zero. Since F = Δp/t, larger time reduces the impact force on the palms.', hi: 'हाथ पीछे खींचने से गेंद को रोकने का समय (t) बढ़ जाता है, जिससे F = Δp/t के अनुसार हथेलियों पर लगने वाला बल कम हो जाता है।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Explain (a) why passengers fall forward when a moving bus stops suddenly, and (b) why a gun recoils when a bullet is fired.', hi: 'स्पष्ट कीजिए: (a) चलती बस के अचानक रुकने पर यात्री आगे की ओर क्यों झुकते हैं? (b) गोली चलाने पर बंदूक पीछे की ओर प्रतिक्षेपित क्यों होती है?' },
        a: {
          en: '(a) Due to inertia of motion, lower body stops with the bus while upper body tends to keep moving forward. (b) By Newton’s Third Law, the gun exerts a forward action force on the bullet and the bullet exerts an equal backward reaction force on the gun, causing recoil.',
          hi: '(a) गति के जड़त्व के कारण निचला शरीर बस के साथ रुक जाता है जबकि ऊपरी शरीर आगे गतिमान रहना चाहता है। (b) न्यूटन के तृतीय नियम से बंदूक गोली पर आगे बल लगाती है और गोली बंदूक पर बराबर विपरीत प्रतिक्रिया बल लगाती है।',
        },
      },
    ],
    mcqs: [
      {
        id: 's8-q1',
        question: { en: 'What force is needed to accelerate a 2 kg mass at 5 m/s²?', hi: '2 kg द्रव्यमान को 5 m/s² से त्वरित करने के लिए कितना बल चाहिए?' },
        options: [
          { en: '2.5 N', hi: '2.5 N' },
          { en: '7 N', hi: '7 N' },
          { en: '10 N', hi: '10 N' },
          { en: '15 N', hi: '15 N' },
        ],
        correctIndex: 2,
        explanation: { en: 'F = ma = 2 × 5 = 10 N.', hi: 'F = ma = 2 × 5 = 10 N।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The SI unit of momentum is ______.', hi: 'संवेग का SI मात्रक ______ है।' },
        answer: { en: 'kg·m/s', hi: 'kg·m/s' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Action and reaction forces cancel each other out.', hi: 'क्रिया और प्रतिक्रिया बल एक-दूसरे को निरस्त कर देते हैं।' },
        isTrue: false,
        reason: { en: 'They act on two different bodies, so they never cancel.', hi: 'वे दो अलग-अलग वस्तुओं पर कार्य करते हैं, अतः निरस्त नहीं होते।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'A hammer of mass 500 g moving at 50 m/s strikes a nail and stops in 0.01 s. Find the force exerted by the nail on the hammer.', hi: '500 g का हथौड़ा 50 m/s से कील से टकराकर 0.01 s में रुक जाता है। कील द्वारा हथौड़े पर लगा बल निकालें।' },
        answer: { en: 'm = 0.5 kg, F = 0.5 × (0 − 50) / 0.01 = −2500 N (magnitude 2500 N opposing motion).', hi: 'F = 0.5 × (−50) / 0.01 = −2500 N (परिमाण 2500 N)।' },
      },
    ],
    mindMap: {
      center: { en: 'Force & Laws of Motion', hi: 'बल व गति के नियम' },
      branches: [
        { label: { en: 'Laws', hi: 'नियम' }, color: 'blue', items: [{ en: '1st: Inertia', hi: 'प्रथम: जड़त्व' }, { en: '2nd: F = ma', hi: 'द्वितीय: F = ma' }, { en: '3rd: Action = −Reaction', hi: 'तृतीय: क्रिया-प्रतिक्रिया' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 9: GRAVITATION (Physics)
  // =====================================================
  {
    id: 'sci-ch9-gravitation',
    subjectId: 'science',
    chapterNumber: 9,
    subDiscipline: 'Physics',
    title: { en: 'Gravitation (Gravity, Free Fall, Thrust & Buoyancy)', hi: 'गुरुत्वाकर्षण (मुक्त पतन, प्रणोद एवं उत्प्लावन)' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 9 Physics: Universal Law of Gravitation, Free Fall (g = 9.8 m/s²), Mass vs Weight, Thrust & Pressure, Archimedes’ Principle.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 9 भौतिकी: गुरुत्वाकर्षण का सार्वत्रिक नियम, मुक्त पतन (g = 9.8 m/s²), द्रव्यमान बनाम भार, दाब और आर्किमिडीज का सिद्धांत।',
    },
    exerciseNumbers: ['Intext Q1–Q8', 'Back Ex Q1–Q22'],
    topics: [
      { en: 'Universal Law of Gravitation (F = GMm/d²)', hi: 'गुरुत्वाकर्षण का सार्वत्रिक नियम' },
      { en: 'Free Fall, g & Mass vs Weight', hi: 'मुक्त पतन, g और द्रव्यमान बनाम भार' },
      { en: 'Thrust, Pressure & Archimedes’ Principle', hi: 'प्रणोद, दाब और आर्किमिडीज का सिद्धांत' },
    ],
    overview: {
      en: 'Learn Newton’s Universal Law of Gravitation, weight on Moon vs Earth, pressure in fluids, and why ships float via Archimedes’ Principle.',
      hi: 'सार्वत्रिक गुरुत्वाकर्षण नियम, चंद्रमा पर भार, द्रवों में दाब तथा आर्किमिडीज के सिद्धांत से प्लवन को समझें।',
    },
    notes: [
      {
        heading: { en: 'Gravitation, Weight & Buoyancy', hi: 'गुरुत्वाकर्षण, भार और उत्प्लावन' },
        points: [
          { en: 'Universal Law: F = G M m / d², where G = 6.67 × 10⁻¹¹ N·m²/kg². On Earth surface, g = GM/R² ≈ 9.8 m/s².', hi: 'सार्वत्रिक नियम: F = G M m / d² (G = 6.67 × 10⁻¹¹ N·m²/kg²)। पृथ्वी पर g = 9.8 m/s²।' },
          { en: 'Weight W = mg varies with g (on Moon, W_moon = 1/6 W_earth), whereas mass m is constant everywhere.', hi: 'भार W = mg स्थान के साथ बदलता है (चंद्रमा पर पृथ्वी के भार का 1/6), जबकि द्रव्यमान सदैव स्थिर रहता है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Archimedes’ Principle', hi: 'आर्किमिडीज का सिद्धांत' },
        meaning: { en: 'When a body is immersed fully or partially in a fluid, it experiences an upward buoyant force equal to the weight of the fluid displaced by it.', hi: 'जब किसी वस्तु को द्रव में आंशिक या पूर्णतः डुबोया जाता है, तो उस पर लगने वाला उत्प्लावन बल हटाए गए द्रव के भार के बराबर होता है।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Gravity, Weight & Pressure', hi: 'गुरुत्वाकर्षण, भार व दाब' },
        expression: 'F = GMm / d²  |  W = mg  |  P = Thrust / Area (Pa)',
        explanation: { en: '1 Pascal (Pa) = 1 N/m². Weight on Moon = (1/6) × Weight on Earth.', hi: '1 पास्कल (Pa) = 1 N/m²। चंद्रमा पर भार = (1/6) × पृथ्वी पर भार।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Back Ex Q12 & Q13',
        question: { en: 'An object weighs 60 N on Earth. What is its weight on the Moon? Also, a ball is thrown vertically upwards with velocity 49 m/s; find maximum height reached (g = 9.8 m/s²).', hi: 'एक वस्तु का पृथ्वी पर भार 60 N है, चंद्रमा पर भार क्या होगा? एक गेंद 49 m/s से ऊपर फेंकी जाती है; अधिकतम ऊँचाई निकालें।' },
        steps: [
          { en: 'Weight on Moon = (1/6) × 60 N = 10 N.', hi: 'चंद्रमा पर भार = (1/6) × 60 N = 10 N।' },
          { en: 'At max height, v = 0, a = −9.8 m/s². Using v² − u² = 2gh: 0 − 49² = 2(−9.8)h ⇒ h = 2401 / 19.6 = 122.5 m.', hi: 'अधिकतम ऊँचाई पर v = 0 ⇒ h = 49² / (2 × 9.8) = 2401 / 19.6 = 122.5 m।' },
        ],
        finalAnswer: { en: 'Moon weight = 10 N; Maximum height = 122.5 m.', hi: 'चंद्रमा पर भार = 10 N; अधिकतम ऊँचाई = 122.5 m।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Why are school bag straps made wide?', hi: 'स्कूल बैग की पट्टियाँ चौड़ी क्यों बनाई जाती हैं?' },
        a: { en: 'Larger contact area reduces pressure (P = F/A) on the shoulders.', hi: 'अधिक क्षेत्रफल होने से कंधों पर दाब (P = F/A) कम लगता है।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'What happens to the gravitational force between two objects if the distance between them is doubled?', hi: 'यदि दो वस्तुओं के बीच की दूरी दोगुनी कर दी जाए, तो गुरुत्वाकर्षण बल पर क्या प्रभाव पड़ेगा?' },
        a: { en: 'Since F ∝ 1/d², doubling distance reduces force to one-fourth (1/4) of original value.', hi: 'F ∝ 1/d² होने के कारण दूरी दोगुनी करने पर बल एक-चौथाई (1/4) रह जाएगा।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Differentiate between Mass and Weight (four points) and explain why a plastic block released underwater rises to the surface.', hi: 'द्रव्यमान और भार में चार अंतर लिखिए तथा बताइए कि पानी के भीतर छोड़ा गया प्लास्टिक का गुटका सतह पर क्यों आ जाता है?' },
        a: {
          en: 'Mass: quantity of matter, scalar, constant everywhere, SI unit kg. Weight: gravitational pull (mg), vector, varies with g, SI unit Newton. A plastic block rises because the upward buoyant force exerted by water exceeds the downward weight of the less dense plastic block.',
          hi: 'द्रव्यमान: पदार्थ की मात्रा, अदिश, स्थिर, मात्रक kg। भार: गुरुत्व बल (mg), सदिश, परिवर्ती, मात्रक न्यूटन। प्लास्टिक पर जल का उत्प्लावन बल उसके भार से अधिक होता है, अतः वह ऊपर आ जाता है।',
        },
      },
    ],
    mcqs: [
      {
        id: 's9-q1',
        question: { en: 'The value of g is maximum at:', hi: 'गुरुत्वीय त्वरण g का मान अधिकतम कहाँ होता है?' },
        options: [
          { en: 'The equator', hi: 'विषुवत वृत्त पर' },
          { en: 'The poles', hi: 'ध्रुवों पर' },
          { en: 'Centre of the Earth', hi: 'पृथ्वी के केंद्र पर' },
          { en: 'High altitude', hi: 'अधिक ऊँचाई पर' },
        ],
        correctIndex: 1,
        explanation: { en: 'Earth’s radius is smallest at the poles and g ∝ 1/R², so g is maximum at poles.', hi: 'ध्रुवों पर पृथ्वी की त्रिज्या कम होती है, अतः g अधिकतम होता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The SI unit of pressure is ______.', hi: 'दाब का SI मात्रक ______ है।' },
        answer: { en: 'Pascal (Pa or N/m²)', hi: 'पास्कल (Pa या N/m²)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Heavy and light objects fall with the same acceleration g in vacuum.', hi: 'निर्वात में भारी और हल्की दोनों वस्तुएँ समान त्वरण g से गिरती हैं।' },
        isTrue: true,
        reason: { en: 'g = GM/R² is independent of the falling object’s mass.', hi: 'g का मान गिरने वाली वस्तु के द्रव्यमान पर निर्भर नहीं करता।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'A solid of mass 50 g has volume 20 cm³. If density of water is 1 g/cm³, will it float or sink?', hi: '50 g द्रव्यमान के ठोस का आयतन 20 cm³ है। यदि जल का घनत्व 1 g/cm³ है, तो यह तैरेगा या डूबेगा?' },
        answer: { en: 'Density = 50 / 20 = 2.5 g/cm³ > 1 g/cm³ ⇒ it will sink in water.', hi: 'घनत्व = 50 / 20 = 2.5 g/cm³ > 1 g/cm³ ⇒ यह डूब जाएगा।' },
      },
    ],
    mindMap: {
      center: { en: 'Gravitation', hi: 'गुरुत्वाकर्षण' },
      branches: [
        { label: { en: 'Gravity', hi: 'गुरुत्व' }, color: 'blue', items: [{ en: 'F = GMm/d²', hi: 'F = GMm/d²' }, { en: 'g = 9.8 m/s²', hi: 'g = 9.8 m/s²' }] },
        { label: { en: 'Fluids', hi: 'द्रव' }, color: 'green', items: [{ en: 'Pressure = F/A', hi: 'दाब = F/A' }, { en: 'Archimedes Principle', hi: 'आर्किमिडीज सिद्धांत' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 10: WORK AND ENERGY (Physics)
  // =====================================================
  {
    id: 'sci-ch10-work-energy',
    subjectId: 'science',
    chapterNumber: 10,
    subDiscipline: 'Physics',
    title: { en: 'Work and Energy', hi: 'कार्य तथा ऊर्जा' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 10 Physics: Scientific Work (W = F·s), Kinetic Energy (½mv²), Potential Energy (mgh), Conservation of Energy, and Power (P = W/t).',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 10 भौतिकी: वैज्ञानिक कार्य (W = F·s), गतिज ऊर्जा (½mv²), स्थितिज ऊर्जा (mgh), ऊर्जा संरक्षण और शक्ति (P = W/t)।',
    },
    exerciseNumbers: ['Intext Q1–Q10', 'Back Ex Q1–Q21'],
    topics: [
      { en: 'Positive, Negative & Zero Work', hi: 'धनात्मक, ऋणात्मक व शून्य कार्य' },
      { en: 'Kinetic & Potential Energy', hi: 'गतिज एवं स्थितिज ऊर्जा' },
      { en: 'Law of Conservation of Energy & Power', hi: 'ऊर्जा संरक्षण नियम और शक्ति' },
    ],
    overview: {
      en: 'Master energy calculations (KE, PE, mechanical conservation) and commercial power units with step-by-step numericals.',
      hi: 'गतिज व स्थितिज ऊर्जा, यांत्रिक ऊर्जा संरक्षण तथा विद्युत शक्ति की गणना सीखें।',
    },
    notes: [
      {
        heading: { en: 'Work, Mechanical Energy & Power', hi: 'कार्य, यांत्रिक ऊर्जा और शक्ति' },
        points: [
          { en: 'Work W = F × s (unit: Joule). Work is zero if displacement is zero or perpendicular to force (e.g., porter walking horizontally with load on head).', hi: 'कार्य W = F × s (मात्रक: जूल)। विस्थापन शून्य या बल के लंबवत होने पर कार्य शून्य होता है।' },
          { en: 'Law of Conservation of Energy: Total mechanical energy (KE + PE = ½mv² + mgh) remains constant for a freely falling body.', hi: 'ऊर्जा संरक्षण नियम: मुक्त रूप से गिरती वस्तु की कुल यांत्रिक ऊर्जा (½mv² + mgh) सदैव अचर रहती है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: '1 Joule of Work', hi: '1 जूल कार्य' },
        meaning: { en: 'Work done when a force of 1 Newton displaces an object by 1 metre along the direction of force.', hi: '1 न्यूटन बल द्वारा किसी वस्तु को बल की दिशा में 1 मीटर विस्थापित करने पर किया गया कार्य।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Work, Energy & Power', hi: 'कार्य, ऊर्जा व शक्ति' },
        expression: 'W = F·s  |  KE = ½mv²  |  PE = mgh  |  P = W/t  (1 kWh = 3.6×10⁶ J)',
        explanation: { en: 'SI unit of energy is Joule (J) and power is Watt (W = J/s).', hi: 'ऊर्जा का SI मात्रक जूल (J) और शक्ति का वॉट (W) है।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Back Ex Q14 & Q17',
        question: { en: 'An electric heater is rated 1500 W. How much energy in kWh does it use in 10 hours? Also calculate KE of a 15 kg object moving at 4 m/s.', hi: '1500 W का हीटर 10 घंटे में कितनी ऊर्जा (kWh में) खर्च करेगा? 4 m/s से चलती 15 kg वस्तु की गतिज ऊर्जा निकालें।' },
        steps: [
          { en: 'Power = 1500 W = 1.5 kW. Energy = P × t = 1.5 kW × 10 h = 15 kWh (15 units).', hi: 'शक्ति = 1.5 kW। ऊर्जा = 1.5 × 10 = 15 kWh (15 यूनिट)।' },
          { en: 'KE = ½mv² = ½ × 15 × 4² = ½ × 15 × 16 = 120 J.', hi: 'KE = ½ × 15 × 16 = 120 J।' },
        ],
        finalAnswer: { en: '15 kWh (15 units); KE = 120 J.', hi: '15 kWh; गतिज ऊर्जा = 120 J।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Define 1 Watt of power.', hi: '1 वॉट शक्ति की परिभाषा लिखिए।' },
        a: { en: 'Power of an agent doing work at the rate of 1 Joule per second (1 W = 1 J/s).', hi: '1 जूल प्रति सेकंड की दर से कार्य करने की शक्ति को 1 वॉट कहते हैं।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Find the work done to increase the velocity of a 1500 kg car from 30 km/h to 60 km/h.', hi: '1500 kg की कार का वेग 30 km/h से 60 km/h बढ़ाने के लिए किया गया कार्य ज्ञात कीजिए।' },
        a: { en: 'u = 25/3 m/s, v = 50/3 m/s. W = ½m(v² − u²) = ½ × 1500 × (2500/9 − 625/9) = 156250 J = 156.25 kJ.', hi: 'W = ½ × 1500 × (1875/9) = 156250 J = 156.25 kJ।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Prove that total mechanical energy of a freely falling body of mass m from height h remains constant at top, mid-way, and just before hitting the ground.', hi: 'सिद्ध कीजिए कि h ऊँचाई से मुक्त रूप से गिरते m द्रव्यमान के पिंड की कुल यांत्रिक ऊर्जा शीर्ष, मध्य तथा भूमि के ठीक पहले नियत रहती है।' },
        a: {
          en: 'At top (height h): PE = mgh, KE = 0 ⇒ Total = mgh. At distance x below top: PE = mg(h−x), v² = 2gx ⇒ KE = mgx ⇒ Total = mgh. At ground (h=0): PE = 0, v² = 2gh ⇒ KE = mgh ⇒ Total = mgh.',
          hi: 'शीर्ष पर: PE = mgh, KE = 0 ⇒ कुल = mgh। x दूरी नीचे: PE = mg(h−x), KE = mgx ⇒ कुल = mgh। भूमि पर: PE = 0, KE = mgh ⇒ कुल = mgh।',
        },
      },
    ],
    mcqs: [
      {
        id: 's10-q1',
        question: { en: 'If the velocity of a moving body is doubled, its kinetic energy becomes:', hi: 'यदि किसी गतिमान वस्तु का वेग दोगुना कर दिया जाए, तो उसकी गतिज ऊर्जा हो जाएगी:' },
        options: [
          { en: 'Double', hi: 'दोगुनी' },
          { en: 'Half', hi: 'आधी' },
          { en: 'Four times', hi: 'चार गुनी' },
          { en: 'Unchanged', hi: 'अपरिवर्तित' },
        ],
        correctIndex: 2,
        explanation: { en: 'KE ∝ v², so doubling v makes KE 2² = 4 times.', hi: 'KE ∝ v² होने से वेग दोगुना करने पर KE चार गुनी हो जाती है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: '1 kWh = ______ Joules.', hi: '1 kWh = ______ जूल।' },
        answer: { en: '3.6 × 10⁶', hi: '3.6 × 10⁶' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Work done by gravity on a satellite moving in a circular orbit around Earth is zero.', hi: 'पृथ्वी के चारों ओर वृत्तीय कक्षा में घूमते उपग्रह पर गुरुत्व द्वारा किया कार्य शून्य होता है।' },
        isTrue: true,
        reason: { en: 'Centripetal gravitational force is always perpendicular (90°) to displacement.', hi: 'गुरुत्वाकर्षण बल विस्थापन के सदैव लंबवत होता है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'An object of mass 40 kg is raised to a height of 5 m above ground. Find its PE. If allowed to fall, find its KE halfway down (g = 10 m/s²).', hi: '40 kg की वस्तु को 5 m ऊपर उठाया जाता है। स्थितिज ऊर्जा निकालें और आधे रास्ते गिरने पर गतिज ऊर्जा बताएँ।' },
        answer: { en: 'PE = 40 × 10 × 5 = 2000 J. Halfway down, half PE converts to KE = 1000 J.', hi: 'PE = 2000 J। आधे रास्ते पर KE = 1000 J।' },
      },
    ],
    mindMap: {
      center: { en: 'Work & Energy', hi: 'कार्य तथा ऊर्जा' },
      branches: [
        { label: { en: 'Energy Forms', hi: 'ऊर्जा के रूप' }, color: 'orange', items: [{ en: 'KE = ½mv²', hi: 'गतिज = ½mv²' }, { en: 'PE = mgh', hi: 'स्थितिज = mgh' }] },
        { label: { en: 'Power', hi: 'शक्ति' }, color: 'blue', items: [{ en: 'P = W/t (Watt)', hi: 'P = W/t (वॉट)' }, { en: '1 kWh = 3.6×10⁶ J', hi: '1 kWh = 3.6×10⁶ J' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 11: SOUND (Physics)
  // =====================================================
  {
    id: 'sci-ch11-sound',
    subjectId: 'science',
    chapterNumber: 11,
    subDiscipline: 'Physics',
    title: { en: 'Sound', hi: 'ध्वनि' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 11 Physics: Longitudinal Sound Waves, Wavelength/Frequency/Amplitude (v = λν), Reflection of Sound, Echo (17.2 m), Reverberation, and Ultrasound applications.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 11 भौतिकी: अनुदैर्ध्य तरंगें, तरंगदैर्ध्य/आवृत्ति (v = λν), ध्वनि का परावर्तन, प्रतिध्वनि (17.2 m), अनुरणन व पराध्वनि के उपयोग।',
    },
    exerciseNumbers: ['Intext Q1–Q11', 'Back Ex Q1–Q14'],
    topics: [
      { en: 'Production & Longitudinal Propagation', hi: 'ध्वनि उत्पादन एवं अनुदैर्ध्य संचरण' },
      { en: 'Wave Equation v = λν & Characteristics', hi: 'तरंग समीकरण v = λν और ध्वनि के अभिलक्षण' },
      { en: 'Echo, Reverberation & Ultrasound', hi: 'प्रतिध्वनि, अनुरणन और पराध्वनि' },
    ],
    overview: {
      en: 'Study how vibrating objects create compressions and rarefactions, calculate wave speed and echoes, and explore medical ultrasound.',
      hi: 'संपीडन व विरलन द्वारा ध्वनि संचरण, प्रतिध्वनि की शर्तें और चिकित्सा में पराध्वनि के उपयोग का अध्ययन करें।',
    },
    notes: [
      {
        heading: { en: 'Sound Waves, Audible Range & Echo', hi: 'ध्वनि तरंगें, श्रव्यता परिसर और प्रतिध्वनि' },
        points: [
          { en: 'Sound is a mechanical longitudinal wave requiring a medium (fastest in solids, slowest in gases, cannot travel in vacuum).', hi: 'ध्वनि एक यांत्रिक अनुदैर्ध्य तरंग है जिसे माध्यम चाहिए (ठोस में सबसे तेज़, निर्वात में संचरण नहीं)।' },
          { en: 'Audible range for humans: 20 Hz to 20,000 Hz (20 kHz). Below 20 Hz = Infrasound; Above 20 kHz = Ultrasound.', hi: 'मनुष्यों की श्रव्य सीमा: 20 Hz से 20,000 Hz। 20 Hz से कम = अवश्रव्य; 20 kHz से अधिक = पराध्वनि।' },
          { en: 'To hear a distinct echo at 22°C (v = 344 m/s) with 0.1 s persistence of hearing, minimum obstacle distance = (344 × 0.1)/2 = 17.2 m.', hi: 'स्पष्ट प्रतिध्वनि के लिए (0.1 s अंतराल, वेग 344 m/s) अवरोध की न्यूनतम दूरी 17.2 m होनी चाहिए।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Reverberation', hi: 'अनुरणन' },
        meaning: { en: 'Persistence of sound in a big hall due to repeated multiple reflections from walls, ceiling, and floor.', hi: 'बड़े हॉल की दीवारों व छत से बारंबार परावर्तन के कारण ध्वनि का बना रहना।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Wave Speed & Frequency', hi: 'तरंग वेग व आवृत्ति' },
        expression: 'v = λ × ν   |   ν = 1 / T   |   Echo distance d = (v × t) / 2',
        explanation: { en: 'λ = wavelength (m), ν = frequency (Hz), T = time period (s).', hi: 'λ = तरंगदैर्ध्य (m), ν = आवृत्ति (Hz), T = आवर्तकाल (s)।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Example 11.1 & 11.2',
        question: { en: 'A sound wave has frequency 2 kHz and wavelength 35 cm. How long will it take to travel 1.5 km? Also find distance of a cliff if echo is heard after 3 s (v = 346 m/s).', hi: 'एक ध्वनि तरंग की आवृत्ति 2 kHz और तरंगदैर्ध्य 35 cm है। 1.5 km दूरी तय करने में कितना समय लगेगा? यदि प्रतिध्वनि 3 s बाद सुनाई दे (v = 346 m/s), तो चट्टान की दूरी निकालें।' },
        steps: [
          { en: 'ν = 2000 Hz, λ = 0.35 m ⇒ v = 2000 × 0.35 = 700 m/s. Time for 1500 m = 1500 / 700 = 2.14 s.', hi: 'v = 2000 × 0.35 = 700 m/s। 1500 m में समय = 1500 / 700 = 2.14 s।' },
          { en: 'Cliff distance d = (v × t)/2 = (346 × 3)/2 = 519 m.', hi: 'चट्टान की दूरी d = (346 × 3)/2 = 519 m।' },
        ],
        finalAnswer: { en: 'Time = 2.14 s; Cliff distance = 519 m.', hi: 'समय = 2.14 s; चट्टान की दूरी = 519 m।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Which wave property determines (a) loudness and (b) pitch?', hi: 'ध्वनि की (a) प्रबलता और (b) तारत्व किस गुण पर निर्भर करते हैं?' },
        a: { en: '(a) Amplitude determines loudness; (b) Frequency determines pitch.', hi: '(a) आयाम से प्रबलता; (b) आवृत्ति से तारत्व निर्धारित होता है।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'How is excessive reverberation reduced in auditoriums?', hi: 'सभागारों में अत्यधिक अनुरणन को कैसे कम किया जाता है?' },
        a: { en: 'By covering roofs and walls with sound-absorbent materials like compressed fibreboard, rough plaster, heavy curtains, and cushioned seats.', hi: 'छत व दीवारों पर ध्वनि अवशोषक पदार्थ (संपीडित फाइबरबोर्ड, खुरदरा प्लास्टर, भारी पर्दे) लगाकर।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'List four major industrial and medical applications of Ultrasound.', hi: 'पराध्वनि (Ultrasound) के चार प्रमुख औद्योगिक और चिकित्सीय उपयोग लिखिए।' },
        a: {
          en: '(1) Detecting cracks and flaws inside metal blocks without damaging them. (2) Cleaning hard-to-reach spiral tubes and electronic parts. (3) Echocardiography (ECG/heart imaging) and ultrasonography of internal organs. (4) Breaking kidney stones into fine grains.',
          hi: '(1) धातु के ब्लॉकों में दरारों का पता लगाना। (2) दुर्गम पुर्जों की सफाई। (3) इकोकार्डियोग्राफी व अल्ट्रासोनोग्राफी द्वारा आंतरिक अंगों की जाँच। (4) गुर्दे की पथरी को बारीक कणों में तोड़ना।',
        },
      },
    ],
    mcqs: [
      {
        id: 's11-q1',
        question: { en: 'Minimum distance required to hear a distinct echo in air at 22°C is:', hi: '22°C पर स्पष्ट प्रतिध्वनि सुनने के लिए न्यूनतम दूरी है:' },
        options: [
          { en: '10 m', hi: '10 m' },
          { en: '17.2 m', hi: '17.2 m' },
          { en: '34.4 m', hi: '34.4 m' },
          { en: '50 m', hi: '50 m' },
        ],
        correctIndex: 1,
        explanation: { en: 'd = (344 × 0.1) / 2 = 17.2 m.', hi: 'd = (344 × 0.1) / 2 = 17.2 m।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Sound waves are ______ mechanical waves.', hi: 'ध्वनि तरंगें ______ यांत्रिक तरंगें होती हैं।' },
        answer: { en: 'longitudinal', hi: 'अनुदैर्ध्य' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Astronauts on the Moon can talk directly to each other without radios.', hi: 'चंद्रमा पर अंतरिक्ष यात्री बिना रेडियो के सीधे बात कर सकते हैं।' },
        isTrue: false,
        reason: { en: 'Moon has no atmosphere (vacuum), and sound needs a material medium.', hi: 'चंद्रमा पर वायुमंडल नहीं है और ध्वनि को माध्यम चाहिए।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 2,
        question: { en: 'Why are ceilings of concert halls curved?', hi: 'कॉन्सर्ट हॉल की छतें वक्राकार क्यों बनाई जाती हैं?' },
        answer: { en: 'So that sound after reflection reaches all corners of the hall uniformly.', hi: 'ताकि परावर्तन के बाद ध्वनि हॉल के सभी कोनों तक समान रूप से पहुँचे।' },
      },
    ],
    mindMap: {
      center: { en: 'Sound Waves', hi: 'ध्वनि तरंगें' },
      branches: [
        { label: { en: 'Properties', hi: 'गुण' }, color: 'blue', items: [{ en: 'v = λν', hi: 'v = λν' }, { en: 'Pitch (Freq) & Loudness (Amp)', hi: 'तारत्व व प्रबलता' }] },
        { label: { en: 'Applications', hi: 'अनुप्रयोग' }, color: 'purple', items: [{ en: 'Echo (17.2 m)', hi: 'प्रतिध्वनि (17.2 m)' }, { en: 'Ultrasound (>20 kHz)', hi: 'पराध्वनि (>20 kHz)' }] },
      ],
    },
  },

  // =====================================================
  // CHAPTER 12: IMPROVEMENT IN FOOD RESOURCES (Biology)
  // =====================================================
  {
    id: 'sci-ch12-food-resources',
    subjectId: 'science',
    chapterNumber: 12,
    subDiscipline: 'Biology',
    title: { en: 'Improvement in Food Resources', hi: 'खाद्य संसाधनों में सुधार' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 12 Biology: Kharif & Rabi Crops, Crop Variety & Production Management, Manure vs Fertilizers, Irrigation, Cropping Patterns, Cattle, Poultry, Fisheries & Bee-keeping.',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 12 जीवविज्ञान: खरीफ व रबी फसलें, खाद बनाम उर्वरक, सिंचाई, फसल पैटर्न, पशुपालन, मुर्गीपालन, मत्स्य व मधुमक्खी पालन।',
    },
    exerciseNumbers: ['Intext Q1–Q14', 'Back Ex Q1–Q9'],
    topics: [
      { en: 'Crop Variety, Nutrient & Irrigation Management', hi: 'फसल किस्म, पोषक तत्व व सिंचाई प्रबंधन' },
      { en: 'Mixed Cropping, Inter-cropping & Crop Rotation', hi: 'मिश्रित फसल, अंतराफसलीकरण व फसल चक्र' },
      { en: 'Animal Husbandry: Cattle, Poultry, Fish & Apiculture', hi: 'पशुपालन: डेयरी, कुक्कुट, मत्स्य व मधुमक्खी पालन' },
    ],
    overview: {
      en: 'Explore sustainable agricultural practices, organic manures, composite fish culture, and livestock management to boost India’s food security.',
      hi: 'टिकाऊ कृषि पद्धतियों, जैविक खाद, मिश्रित मछली संवर्धन और पशुपालन द्वारा खाद्य उत्पादन बढ़ाने के उपाय समझें।',
    },
    notes: [
      {
        heading: { en: 'Crops, Nutrients & Animal Husbandry', hi: 'फसलें, पोषक तत्व और पशुपालन' },
        points: [
          { en: 'Kharif crops (June–October): Paddy, soyabean, maize, cotton. Rabi crops (November–April): Wheat, gram, peas, mustard.', hi: 'खरीफ फसलें (जून–अक्टूबर): धान, सोयाबीन, मक्का, कपास। रबी फसलें (नवंबर–अप्रैल): गेहूँ, चना, मटर, सरसों।' },
          { en: 'Plants need 16 essential nutrients: 6 Macronutrients (N, P, K, Ca, Mg, S) and 7 Micronutrients (Fe, Mn, B, Zn, Cu, Mo, Cl) from soil, plus C, H, O from air/water.', hi: 'पौधों को 16 आवश्यक पोषक तत्व चाहिए: 6 वृहत् पोषक (N, P, K, Ca, Mg, S) और 7 सूक्ष्म पोषक तत्व मृदा से।' },
          { en: 'Composite Fish Culture: 5–6 non-competing fish species in one pond — Catla (surface feeder), Rohu (middle zone), Mrigal & Common Carp (bottom feeders), Grass Carp (weeds).', hi: 'मिश्रित मछली संवर्धन: एक तालाब में कटला (सतह), रोहू (मध्य), मृगल व कॉमन कार्प (तल) और ग्रास कार्प (खरपतवार) एक साथ पाली जाती हैं।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Inter-cropping', hi: 'अंतराफसलीकरण' },
        meaning: { en: 'Growing two or more crops simultaneously on the same field in a definite row pattern (e.g., soyabean + maize) to maximize nutrient use and prevent pest spread.', hi: 'एक ही खेत में निश्चित कतार पैटर्न में दो या अधिक फसलें एक साथ उगाना (जैसे सोयाबीन + मक्का)।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Back Ex Q3 & Q6',
        question: { en: 'Compare Manure and Fertilizers in maintaining soil fertility. Also state desirable traits for poultry cross-breeding.', hi: 'मृदा की उर्वरता बनाए रखने में खाद और उर्वरक की तुलना कीजिए। कुक्कुट संकरण के वांछित गुण लिखिए।' },
        steps: [
          { en: 'Manure: Organic, rich in humus, improves water-holding capacity of sandy soil and drainage of clayey soil, eco-friendly. Fertilizers: Commercially produced N-P-K salts, quick nutrient supply, excess use harms soil microbes and causes water pollution.', hi: 'खाद: जैविक, ह्यूमस से भरपूर, मृदा संरचना सुधारती है। उर्वरक: रासायनिक N-P-K, शीघ्र पोषण, अत्यधिक उपयोग से मृदा व जल प्रदूषण।' },
          { en: 'Poultry cross-breeding (Indian Aseel × Foreign Leghorn): More chicks, dwarf broiler parent, summer heat tolerance, low maintenance, smaller size egg-laying bird.', hi: 'कुक्कुट संकरण (असील × लेगहॉर्न): अधिक चूजे, गर्मी सहनशीलता, कम देखभाल लागत, छोटे आकार के अंडे देने वाले पक्षी।' },
        ],
        finalAnswer: { en: 'Manure builds long-term soil humus; balanced fertilizer use boosts short-term yield.', hi: 'खाद दीर्घकालिक मृदा स्वास्थ्य सुधारती है; संतुलित उर्वरक शीघ्र उपज बढ़ाते हैं।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Name the Italian bee variety preferred for commercial honey production.', hi: 'व्यावसायिक शहद उत्पादन के लिए प्रयुक्त इटैलियन मधुमक्खी की किस्म कौन-सी है?' },
        a: { en: 'Apis mellifera (high honey yield, stings less, stays long in beehive).', hi: 'एपिस मेलीफेरा (अधिक शहद, कम डंक, छत्ते में लंबे समय तक रहती है)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'What is green manure? Give two examples.', hi: 'हरी खाद क्या है? दो उदाहरण दीजिए।' },
        a: { en: 'Quick-growing plants like sun hemp or guar are grown and ploughed back into the soil before sowing main crops to enrich nitrogen and phosphorus.', hi: 'सनई या ग्वार जैसे पौधों को उगाकर मुख्य फसल बोने से पहले खेत में जोत देना हरी खाद कहलाता है, जिससे नाइट्रोजन व फॉस्फोरस बढ़ता है।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Explain Composite Fish Culture, its advantages, and one major problem with its solution.', hi: 'मिश्रित मछली संवर्धन, इसके लाभ और इसकी एक प्रमुख समस्या व समाधान बताइए।' },
        a: {
          en: '5–6 species with different food habits (Catla, Rohu, Mrigal, Common Carp, Grass Carp) share all food zones of a pond without competing, increasing total fish yield. Problem: Many species breed only during monsoon, causing mixed/impure fish seed. Solution: Hormonal stimulation breeds pure fish seed in ponds anytime.',
          hi: 'विभिन्न आहार क्षेत्रों वाली 5–6 प्रजातियाँ (कटला, रोहू, मृगल, कॉमन व ग्रास कार्प) बिना प्रतिस्पर्धा के अधिक उत्पादन देती हैं। समस्या: अधिकांश केवल वर्षा ऋतु में प्रजनन करती हैं। समाधान: हॉर्मोनल उत्तेजना द्वारा शुद्ध मछली बीज तैयार किया जाता है।',
        },
      },
    ],
    mcqs: [
      {
        id: 's12-q1',
        question: { en: 'Which of the following is a surface feeder in composite fish culture?', hi: 'मिश्रित मछली संवर्धन में कौन-सी मछली सतह से भोजन लेती है?' },
        options: [
          { en: 'Rohu', hi: 'रोहू' },
          { en: 'Mrigal', hi: 'मृगल' },
          { en: 'Catla', hi: 'कटला' },
          { en: 'Common Carp', hi: 'कॉमन कार्प' },
        ],
        correctIndex: 2,
        explanation: { en: 'Catla is a surface feeder; Rohu feeds in middle zone; Mrigal & Common Carp are bottom feeders.', hi: 'कटला सतह से, रोहू मध्य से और मृगल तल से भोजन लेती है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Poultry birds raised specifically for meat production are called ______.', hi: 'मांस उत्पादन के लिए पाले जाने वाले कुक्कुट ______ कहलाते हैं।' },
        answer: { en: 'broilers', hi: 'ब्रॉयलर' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Wheat and mustard are Kharif crops.', hi: 'गेहूँ और सरसों खरीफ की फसलें हैं।' },
        isTrue: false,
        reason: { en: 'Wheat and mustard are winter (Rabi) crops.', hi: 'गेहूँ और सरसों शीतकालीन (रबी) फसलें हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024',
        marks: 3,
        question: { en: 'What are weeds? Give two examples and methods to control them.', hi: 'खरपतवार क्या हैं? दो उदाहरण और नियंत्रण के उपाय लिखिए।' },
        answer: { en: 'Unwanted plants competing with crops for nutrients, space & light (e.g., Xanthium/Gokhroo, Parthenium/Gajar Ghas). Controlled by mechanical removal, weedicides, and crop rotation.', hi: 'फसल के साथ उगने वाले अवांछित पौधे (गोखरू, गाजर घास)। निराई, खरपतवारनाशी व फसल चक्र से नियंत्रित किए जाते हैं।' },
      },
    ],
    mindMap: {
      center: { en: 'Food Resources', hi: 'खाद्य संसाधन' },
      branches: [
        { label: { en: 'Crops', hi: 'फसलें' }, color: 'green', items: [{ en: 'Kharif & Rabi', hi: 'खरीफ व रबी' }, { en: 'Manure vs Fertilizer', hi: 'खाद बनाम उर्वरक' }] },
        { label: { en: 'Animal Husbandry', hi: 'पशुपालन' }, color: 'orange', items: [{ en: 'Cattle & Poultry', hi: 'डेयरी व मुर्गीपालन' }, { en: 'Fish & Bee-keeping', hi: 'मत्स्य व मधुमक्खी पालन' }] },
      ],
    },
  },
];
