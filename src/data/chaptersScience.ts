import { Chapter } from '../types/curriculum';

export const SCIENCE_CHAPTERS: Chapter[] = [
  {
    id: 'sci-ch1-matter-atoms',
    subjectId: 'science',
    chapterNumber: 3,
    subDiscipline: 'Chemistry',
    title: { en: 'Atoms, Molecules & Structure of the Atom', hi: 'परमाणु, अणु एवं परमाणु की संरचना' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE 2025–26 Chapters 1–4 Chemistry core: Laws of Chemical Combination, Chemical Formulae, Dalton’s & Bohr’s Models, Electronic Configuration (2n²), Valency, Isotopes & Isobars.',
      hi: 'एनसीईआरटी/सीबीएसई 2025–26 रसायन विज्ञान (अध्याय 1–4): रासायनिक संयोजन के नियम, रासायनिक सूत्र, बोर मॉडल, इलेक्ट्रॉनिक विन्यास (2n²), संयोजकता, समस्थानिक व समभारिक।',
    },
    exerciseNumbers: ['Ch 3 Ex 3.1', 'Ch 3 Ex 3.2', 'Ch 4 Ex 4.1', 'Activity 3.1'],
    topics: [
      { en: 'Law of Conservation of Mass & Constant Proportions', hi: 'द्रव्यमान संरक्षण एवं स्थिर अनुपात का नियम' },
      { en: 'Writing Chemical Formulae & Molecular Mass', hi: 'रासायनिक सूत्र लेखन व आणविक द्रव्यमान' },
      { en: 'Bohr’s Atomic Model & K, L, M, N Shells', hi: 'बोर का परमाणु मॉडल एवं K, L, M, N कक्ष' },
      { en: 'Isotopes, Isobars & Valency', hi: 'समस्थानिक, समभारिक एवं संयोजकता' },
    ],
    overview: {
      en: 'Explains how matter combines in definite mass ratios, how to write balanced chemical equations and criss-cross ionic formulae, and how electrons occupy discrete Bohr energy shells around the nucleus.',
      hi: 'पदार्थ के निश्चित अनुपात में संयोजन, संतुलित रासायनिक समीकरण, आयनिक सूत्र निर्माण तथा नाभिक के चारों ओर बोर ऊर्जा कक्षों में इलेक्ट्रॉनों के वितरण का विस्तृत अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Laws of Chemical Combination', hi: 'रासायनिक संयोजन के नियम' },
        points: [
          { en: 'Law of Conservation of Mass (Lavoisier): Mass can neither be created nor destroyed in a chemical reaction. Total mass of reactants = Total mass of products.', hi: 'द्रव्यमान संरक्षण का नियम (लावाजिए): किसी रासायनिक अभिक्रिया में द्रव्यमान का न तो सृजन होता है और न ही विनाश।' },
          { en: 'Law of Constant Proportions (Proust): In a pure chemical substance, elements are always present in definite proportions by mass (e.g., in H₂O, H : O mass ratio is always 1 : 8).', hi: 'स्थिर अनुपात का नियम (प्राउस्ट): किसी शुद्ध यौगिक में तत्व सदैव निश्चित द्रव्यमान अनुपात में विद्यमान होते हैं (जैसे जल H₂O में H : O = 1 : 8)।' },
        ],
      },
      {
        heading: { en: 'Bohr’s Model & Electron Distribution', hi: 'बोर मॉडल एवं इलेक्ट्रॉन वितरण' },
        points: [
          { en: 'Maximum electrons in shell n is given by 2n²: K(n=1) = 2, L(n=2) = 8, M(n=3) = 18, N(n=4) = 32.', hi: 'किसी कक्ष n में अधिकतम इलेक्ट्रॉनों की संख्या 2n² होती है: K = 2, L = 8, M = 18, N = 32।' },
          { en: 'The outermost shell cannot accommodate more than 8 electrons (Octet Rule). Valency = number of electrons lost, gained, or shared to attain a stable octet.', hi: 'सबसे बाहरी कोश में अधिकतम 8 इलेक्ट्रॉन हो सकते हैं (अष्टक नियम)। संयोजकता = स्थायी अष्टक प्राप्त करने हेतु त्यागे, ग्रहण किए या साझा किए गए इलेक्ट्रॉन।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Isotopes', hi: 'समस्थानिक (Isotopes)' },
        meaning: { en: 'Atoms of the same element having the same atomic number (Z) but different mass numbers (A), e.g., Protium (¹H), Deuterium (²H), Tritium (³H), and Cl-35 / Cl-37.', hi: 'एक ही तत्व के परमाणु जिनकी परमाणु संख्या (Z) समान लेकिन द्रव्यमान संख्या (A) भिन्न होती है, जैसे प्रोटियम, ड्यूटीरियम, ट्राइटियम।' },
      },
      {
        term: { en: 'Isobars', hi: 'समभारिक (Isobars)' },
        meaning: { en: 'Atoms of different elements with different atomic numbers but the SAME mass number, e.g., Argon-40 (Z=18) and Calcium-40 (Z=20).', hi: 'भिन्न तत्वों के परमाणु जिनकी परमाणु संख्या भिन्न लेकिन द्रव्यमान संख्या समान होती है, जैसे आर्गन-40 (Z=18) और कैल्शियम-40 (Z=20)।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Mass Number & Shell Capacity', hi: 'द्रव्यमान संख्या एवं कोश क्षमता' },
        expression: 'A = Z + N (Protons + Neutrons)   |   Max Electrons = 2n²',
        explanation: { en: 'Atomic number Z = number of protons; neutral atoms have electrons = protons.', hi: 'परमाणु संख्या Z = प्रोटॉनों की संख्या; उदासीन परमाणु में इलेक्ट्रॉन = प्रोटॉन होते हैं।' },
      },
    ],
    theoremsOrEquations: [
      {
        title: { en: 'Key Class 9 Balanced Chemical Equations', hi: 'कक्षा 9 के प्रमुख संतुलित रासायनिक समीकरण' },
        statement: { en: 'Conservation of Mass Verification & Ionic Reactions', hi: 'द्रव्यमान संरक्षण सत्यापन एवं आयनिक अभिक्रियाएँ' },
        proofOrBalance: {
          en: '1) Na₂CO₃(aq) + 2CH₃COOH(aq) → 2CH₃COONa(aq) + H₂O(l) + CO₂(g)\n2) CuSO₄(aq) + Na₂CO₃(aq) → CuCO₃(s)↓ + Na₂SO₄(aq)\n3) 2Mg(s) + O₂(g) → 2MgO(s)   |   2H₂(g) + O₂(g) → 2H₂O(l)',
          hi: '1) Na₂CO₃(aq) + 2CH₃COOH(aq) → 2CH₃COONa(aq) + H₂O(l) + CO₂(g)\n2) CuSO₄(aq) + Na₂CO₃(aq) → CuCO₃(s)↓ + Na₂SO₄(aq)\n3) 2Mg(s) + O₂(g) → 2MgO(s)   |   2H₂(g) + O₂(g) → 2H₂O(l)',
        },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Ch 3 Q1',
        question: { en: 'Calculate the molecular mass of (a) HNO₃ (Nitric Acid) and (b) CaCl₂ (Calcium Chloride). [Atomic masses: H=1, N=14, O=16, Ca=40, Cl=35.5 u]', hi: '(a) HNO₃ (नाइट्रिक अम्ल) और (b) CaCl₂ (कैल्शियम क्लोराइड) का आणविक द्रव्यमान परिकलित कीजिए। [H=1, N=14, O=16, Ca=40, Cl=35.5 u]' },
        steps: [
          { en: 'Step 1 (HNO₃): Molecular mass = 1×(H) + 1×(N) + 3×(O) = 1(1) + 1(14) + 3(16) = 1 + 14 + 48 = 63 u.', hi: 'चरण 1 (HNO₃): आणविक द्रव्यमान = 1(1) + 1(14) + 3(16) = 1 + 14 + 48 = 63 u।' },
          { en: 'Step 2 (CaCl₂): Formula unit mass = 1×(Ca) + 2×(Cl) = 40 + 2(35.5) = 40 + 71 = 111 u.', hi: 'चरण 2 (CaCl₂): सूत्र इकाई द्रव्यमान = 40 + 2(35.5) = 40 + 71 = 111 u।' },
        ],
        finalAnswer: { en: 'HNO₃ = 63 u, CaCl₂ = 111 u', hi: 'HNO₃ = 63 u, CaCl₂ = 111 u' },
      },
      {
        exerciseRef: 'NCERT Ch 4 Q11',
        question: { en: 'Chlorine occurs in nature in two isotopic forms with masses 35 u (75%) and 37 u (25%). Calculate the average atomic mass of chlorine.', hi: 'प्रकृति में क्लोरीन के दो समस्थानिक 35 u (75%) और 37 u (25%) पाए जाते हैं। क्लोरीन का औसत परमाणु द्रव्यमान ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: Average atomic mass = (35 × 75/100) + (37 × 25/100)', hi: 'चरण 1: औसत परमाणु द्रव्यमान = (35 × 75/100) + (37 × 25/100)' },
          { en: 'Step 2: = (2625 / 100) + (925 / 100) = 26.25 + 9.25 = 35.5 u.', hi: 'चरण 2: = 26.25 + 9.25 = 35.5 u।' },
        ],
        finalAnswer: { en: '35.5 u', hi: '35.5 u' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Write the chemical formula of Aluminium Sulphate using criss-cross method.', hi: 'क्रिस-क्रॉस विधि से ऐलुमिनियम सल्फेट का रासायनिक सूत्र लिखिए।' },
        a: { en: 'Valency of Al³⁺ is 3 and SO₄²⁻ is 2. Criss-crossing gives Al₂(SO₄)₃.', hi: 'Al³⁺ की संयोजकता 3 और SO₄²⁻ की 2 है। अतः सूत्र Al₂(SO₄)₃ होगा।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'State three applications of isotopes in medicine and industry.', hi: 'चिकित्सा और उद्योग में समस्थानिकों के तीन उपयोग लिखिए।' },
        a: { en: '1) Isotope of Uranium (U-235) is used as fuel in nuclear reactors. 2) Isotope of Cobalt (Co-60) is used in cancer treatment. 3) Isotope of Iodine (I-131) is used in treating goitre.', hi: '1) यूरेनियम (U-235) का उपयोग परमाणु भट्टी में ईंधन के रूप में। 2) कोबाल्ट (Co-60) का उपयोग कैंसर के उपचार में। 3) आयोडीन (I-131) का उपयोग घेंघा रोग के इलाज में।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Describe Rutherford’s alpha-particle scattering experiment, its three observations, conclusions, and major drawback.', hi: 'रदरफोर्ड के अल्फा-कण प्रकीर्णन प्रयोग, उसके तीन प्रेक्षण, निष्कर्ष और मुख्य कमी का वर्णन कीजिए।' },
        a: {
          en: 'Setup: Fast-moving α-particles bombarded on thin gold foil (1000 atoms thick). Observations: (1) Most passed straight → most space in atom is empty. (2) Small fraction deflected by small angles → positive charge occupies very little space. (3) 1 in 12,000 rebounded 180° → all positive charge & mass concentrated in tiny dense nucleus. Drawback: Could not explain stability of atom because revolving accelerated electrons should radiate energy and spiral into the nucleus (later fixed by Bohr’s discrete orbits).',
          hi: 'प्रयोग: पतली सोने की पन्नी पर तीव्र अल्फा-कणों की बौछार। प्रेक्षण: (1) अधिकतर कण सीधे निकल गए → परमाणु का अधिकांश भाग खाली है। (2) कुछ छोटे कोण से विक्षेपित हुए → धनावेशित भाग बहुत छोटा है। (3) 12,000 में से 1 कण वापस लौटा → संपूर्ण द्रव्यमान व धनावेश नाभिक में केंद्रित है। कमी: यह परमाणु के स्थायित्व की व्याख्या नहीं कर सका।',
        },
      },
    ],
    mcqs: [
      {
        id: 's3-q1',
        question: { en: 'What is the electronic configuration of Chlorine (Atomic Number 17)?', hi: 'क्लोरीन (परमाणु संख्या 17) का इलेक्ट्रॉनिक विन्यास क्या है?' },
        options: [
          { en: '2, 8, 7', hi: '2, 8, 7' },
          { en: '2, 7, 8', hi: '2, 7, 8' },
          { en: '2, 8, 8', hi: '2, 8, 8' },
          { en: '2, 8, 6, 1', hi: '2, 8, 6, 1' },
        ],
        correctIndex: 0,
        explanation: { en: 'K shell holds 2, L shell holds 8, remaining 7 go into M shell → 2, 8, 7 (Valency = 1).', hi: 'K कोश में 2, L कोश में 8 तथा शेष 7 इलेक्ट्रॉन M कोश में जाते हैं → 2, 8, 7 (संयोजकता = 1)।' },
      },
      {
        id: 's3-q2',
        question: { en: 'Who discovered the neutron in 1932?', hi: '1932 में न्यूट्रॉन की खोज किसने की थी?' },
        options: [
          { en: 'J.J. Thomson', hi: 'जे. जे. थॉमसन' },
          { en: 'E. Goldstein', hi: 'ई. गोल्डस्टीन' },
          { en: 'James Chadwick', hi: 'जेम्स चैडविक' },
          { en: 'Neils Bohr', hi: 'नील्स बोर' },
        ],
        correctIndex: 2,
        explanation: { en: 'James Chadwick discovered the neutral sub-atomic particle (neutron) in 1932.', hi: 'जेम्स चैडविक ने 1932 में उदासीन कण न्यूट्रॉन की खोज की।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The valency of Oxygen (Z = 8) is ________.', hi: 'ऑक्सीजन (Z = 8) की संयोजकता ________ होती है।' },
        answer: { en: '2', hi: '2' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Isotopes have identical chemical properties.', hi: 'समस्थानिकों के रासायनिक गुण समान होते हैं।' },
        isTrue: true,
        reason: { en: 'True — Chemical properties depend on atomic number (electrons), which is identical for isotopes.', hi: 'सत्य — रासायनिक गुण परमाणु संख्या (इलेक्ट्रॉन विन्यास) पर निर्भर करते हैं जो समस्थानिकों में समान होती है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / UP Board 2024',
        marks: 3,
        question: { en: 'If an atom has 11 protons and 12 neutrons, find its (a) atomic number, (b) mass number, (c) valency.', hi: 'यदि किसी परमाणु में 11 प्रोटॉन और 12 न्यूट्रॉन हैं, तो ज्ञात कीजिए: (a) परमाणु संख्या, (b) द्रव्यमान संख्या, (c) संयोजकता।' },
        answer: { en: '(a) Z = 11 (Sodium, Na). (b) Mass number A = 11 + 12 = 23 u. (c) Configuration = 2, 8, 1 ⇒ Valency = 1.', hi: '(a) परमाणु संख्या = 11 (सोडियम, Na)। (b) द्रव्यमान संख्या = 11 + 12 = 23 u। (c) विन्यास = 2, 8, 1 ⇒ संयोजकता = 1।' },
      },
    ],
    experiments: [
      {
        title: { en: 'Activity 3.1: Verification of Law of Conservation of Mass', hi: 'क्रियाकलाप 3.1: द्रव्यमान संरक्षण नियम का सत्यापन' },
        aim: { en: 'To verify that total mass remains unchanged during a precipitation reaction between BaCl₂ and Na₂SO₄.', hi: 'यह सत्यापित करना कि BaCl₂ और Na₂SO₄ के बीच अभिक्रिया में कुल द्रव्यमान अपरिवर्तित रहता है।' },
        materials: { en: 'Conical flask, ignition tube, cork, thread, digital balance, 5% BaCl₂ solution, 5% Na₂SO₄ solution.', hi: 'शंक्वाकार फ्लास्क, ज्वलन नली, कॉर्क, धागा, तुला, BaCl₂ विलयन व Na₂SO₄ विलयन।' },
        procedure: [
          { en: 'Pour Na₂SO₄ solution into the conical flask and BaCl₂ solution into a small ignition tube suspended by thread.', hi: 'फ्लास्क में Na₂SO₄ विलयन और धागे से लटकी छोटी नली में BaCl₂ विलयन लें।' },
          { en: 'Seal with cork and weigh the entire flask assembly (m₁).', hi: 'कॉर्क लगाकर पूरे उपकरण का द्रव्यमान (m₁) तौलें।' },
          { en: 'Tilt the flask to mix the two solutions so white BaSO₄ precipitate forms, then re-weigh (m₂).', hi: 'फ्लास्क को झुकाकर दोनों विलयनों को मिलाएँ जिससे सफेद BaSO₄ अवक्षेप बने, फिर पुनः द्रव्यमान (m₂) तौलें।' },
        ],
        observation: { en: 'White precipitate of BaSO₄ forms instantly, and m₁ = m₂ exactly.', hi: 'BaSO₄ का सफेद अवक्षेप बनता है और m₁ = m₂ बिल्कुल समान रहता है।' },
        conclusion: { en: 'Mass is conserved in chemical reactions: BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl.', hi: 'रासायनिक अभिक्रिया में द्रव्यमान संरक्षित रहता है।' },
      },
    ],
    visualAidId: 'science-atom-bohr',
    mindMap: {
      center: { en: 'Atomic Structure', hi: 'परमाणु संरचना' },
      branches: [
        { label: { en: 'Sub-atomic', hi: 'अवपरमाणुक कण' }, color: 'blue', items: [{ en: 'e⁻ (−1), p⁺ (+1), n⁰ (0)', hi: 'इलेक्ट्रॉन (−1), प्रोटॉन (+1), न्यूट्रॉन (0)' }] },
        { label: { en: 'Bohr Shells', hi: 'बोर कोश' }, color: 'green', items: [{ en: 'K(2), L(8), M(18), N(32)', hi: 'K(2), L(8), M(18), N(32)' }] },
        { label: { en: 'Isotopes/Isobars', hi: 'समस्थानिक/समभारिक' }, color: 'purple', items: [{ en: 'Same Z (Isotopes) vs Same A (Isobars)', hi: 'समान Z (समस्थानिक) बनाम समान A (समभारिक)' }] },
        { label: { en: 'Laws', hi: 'नियम' }, color: 'orange', items: [{ en: 'Conservation of Mass & Constant Proportions', hi: 'द्रव्यमान संरक्षण व स्थिर अनुपात' }] },
      ],
    },
  },
  {
    id: 'sci-ch5-cell-biology',
    subjectId: 'science',
    chapterNumber: 5,
    subDiscipline: 'Biology',
    title: { en: 'The Fundamental Unit of Life (Cell)', hi: 'जीवन की मौलिक इकाई (कोशिका)' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 5 Biology: Complete Plant vs Animal Cell diagrams, Osmosis, Plasma Membrane, Nucleus, Mitochondria, Plastids, ER, Golgi, Lysosomes & Cell Division (Mitosis vs Meiosis).',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 5 जीव विज्ञान: पादप व जंतु कोशिका चित्र, परासरण, प्लाज़्मा झिल्ली, केंद्रक, माइटोकॉन्ड्रिया, प्लास्टिड, लयकाय एवं कोशिका विभाजन।',
    },
    exerciseNumbers: ['Activity 5.1', 'Activity 5.3', 'Intext Q1–Q10', 'NCERT Ex Q1–Q11'],
    topics: [
      { en: 'Discovery of Cell & Cell Theory', hi: 'कोशिका की खोज एवं कोशिका सिद्धांत' },
      { en: 'Osmosis (Hypotonic, Isotonic, Hypertonic)', hi: 'परासरण (अल्प, सम व अतिपरासरी विलयन)' },
      { en: 'Cell Organelles & Plant vs Animal Cell', hi: 'कोशिकांग तथा पादप बनाम जंतु कोशिका' },
      { en: 'Mitosis vs Meiosis', hi: 'समसूत्री एवं अर्धसूत्री विभाजन' },
    ],
    overview: {
      en: 'Explores the structural and functional unit of all living organisms—the cell—covering membrane transport, prokaryotic vs eukaryotic cells, organelle functions, and interactive labelled plant & animal cell comparisons.',
      hi: 'सभी जीवों की संरचनात्मक एवं क्रियात्मक इकाई ‘कोशिका’ का गहन अध्ययन—झिल्ली परिवहन, प्रोकैरियोटिक बनाम यूकैरियोटिक कोशिकाएँ और सभी कोशिकांगों के कार्य।',
    },
    notes: [
      {
        heading: { en: 'Organelles & Their Specialized Roles', hi: 'प्रमुख कोशिकांग एवं उनके कार्य' },
        points: [
          { en: 'Mitochondria ("Powerhouse of the Cell"): Double-membrane organelle with folded cristae; synthesizes energy as ATP and has its own DNA and ribosomes.', hi: 'माइटोकॉन्ड्रिया ("कोशिका का बिजलीघर"): दोहरी झिल्ली युक्त कोशिकांग जो ATP के रूप में ऊर्जा उत्पन्न करता है; इसका अपना DNA और राइबोसोम होता है।' },
          { en: 'Chloroplasts (in Plant Cells): Contain green chlorophyll pigment for photosynthesis; possess their own DNA & ribosomes.', hi: 'क्लोरोप्लास्ट (पादप कोशिका में): क्लोरोफिल द्वारा प्रकाश संश्लेषण करते हैं।' },
          { en: 'Lysosomes ("Suicide Bags"): Membrane-bound sacs filled with digestive enzymes that break down worn-out cell parts or digest the cell if damaged.', hi: 'लाइसोसोम ("आत्मघाती थैली"): पाचक एंजाइमों से भरी थैलियाँ जो कोशिका का अपशिष्ट निपटान करती हैं।' },
          { en: 'Endoplasmic Reticulum: Rough ER (with ribosomes) makes proteins; Smooth ER makes lipids and detoxifies poisons in liver cells.', hi: 'अंतर्द्रव्यी जालिका (ER): खुरदरी ER प्रोटीन संश्लेषण तथा चिकनी ER वसा निर्माण व विष-निराकरण करती है।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Osmosis', hi: 'परासरण (Osmosis)' },
        meaning: { en: 'Net movement of water molecules from a region of higher water concentration to lower water concentration through a selectively permeable membrane.', hi: 'वर्णात्मक पारगम्य झिल्ली द्वारा जल के अणुओं का उच्च जल सांद्रता से निम्न जल सांद्रता की ओर प्रवाह।' },
      },
      {
        term: { en: 'Plasmolysis', hi: 'जीवद्रव्यकुंचन (Plasmolysis)' },
        meaning: { en: 'Shrinkage of contents of a living plant cell away from its cell wall when it loses water in a hypertonic solution.', hi: 'अतिपरासरी विलयन में पादप कोशिका से जल बाहर निकलने पर कोशिका द्रव्य का कोशिका भित्ति से सिकुड़ कर अलग हो जाना।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Ex Q1',
        question: { en: 'Make a complete comparison table between Plant Cell and Animal Cell (4 key points).', hi: 'पादप कोशिका और जंतु कोशिका के बीच 4 प्रमुख अंतर स्पष्ट कीजिए।' },
        steps: [
          { en: '1. Cell Wall: Present (made of cellulose) in Plant Cell | Absent in Animal Cell.', hi: '1. कोशिका भित्ति: पादप कोशिका में उपस्थित (सेलुलोज़ की बनी) | जंतु कोशिका में अनुपस्थित।' },
          { en: '2. Plastids (Chloroplasts): Present in Plant Cell for photosynthesis | Absent in Animal Cell.', hi: '2. प्लास्टिड (क्लोरोप्लास्ट): पादप कोशिका में उपस्थित | जंतु कोशिका में अनुपस्थित।' },
          { en: '3. Vacuole: One large central vacuole (50–90% volume) in Plant Cell | Small, temporary or absent in Animal Cell.', hi: '3. रसधानी (Vacuole): पादप कोशिका में एक बड़ी केंद्रीय रसधानी | जंतु कोशिका में छोटी या अनुपस्थित।' },
          { en: '4. Centrioles: Absent in higher plants | Present in Animal Cell for cell division.', hi: '4. तारककाय (Centrioles): पादप कोशिका में अनुपस्थित | जंतु कोशिका में उपस्थित।' },
        ],
        finalAnswer: { en: 'Plant cells have cell wall, chloroplasts & large central vacuole; animal cells lack these and have centrioles.', hi: 'पादप कोशिका में कोशिका भित्ति, क्लोरोप्लास्ट व बड़ी रसधानी होती है जबकि जंतु कोशिका में नहीं।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Who discovered cells and in which year?', hi: 'कोशिका की खोज किसने और किस वर्ष की थी?' },
        a: { en: 'Robert Hooke discovered dead cork cells in 1665 using a self-designed microscope.', hi: 'रॉबर्ट हुक ने 1665 में कॉर्क की पतली काट में कोशिका की खोज की थी।' },
      },
      {
        q: { en: 'Name two cell organelles that contain their own genetic material (DNA).', hi: 'ऐसे दो कोशिकांगों के नाम लिखिए जिनमें अपना अनुवांशिक पदार्थ (DNA) होता है।' },
        a: { en: 'Mitochondria and Plastids (Chloroplasts).', hi: 'माइटोकॉन्ड्रिया और प्लास्टिड (लवक)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Why is the plasma membrane called a selectively permeable membrane?', hi: 'प्लाज़्मा झिल्ली को वर्णात्मक पारगम्य झिल्ली क्यों कहते हैं?' },
        a: { en: 'Because it allows or permits the entry and exit of only selected materials (like O₂, CO₂, water) in and out of the cell while preventing movement of other substances.', hi: 'क्योंकि यह कुछ चुने हुए पदार्थों (जैसे O₂, CO₂, जल) को ही कोशिका के भीतर या बाहर आने-जाने देती है और अन्य पदार्थों की गति को रोकती है।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Explain what happens when a living cell is placed in (a) Hypotonic, (b) Isotonic, and (c) Hypertonic solution.', hi: 'स्पष्ट कीजिए कि जब किसी जीवित कोशिका को (a) अल्पपरासरी, (b) समपरासरी और (c) अतिपरासरी विलयन में रखा जाता है तो क्या होता है?' },
        a: {
          en: '(a) Hypotonic solution (higher water outside): Cell gains water by endosmosis and swells up (plant cells become turgid due to cell wall).\n(b) Isotonic solution (equal water concentration): No net movement of water; cell stays the same size.\n(c) Hypertonic solution (lower water outside): Cell loses water by exosmosis and shrinks (plasmolysis in plant cells).',
          hi: '(a) अल्पपरासरी विलयन: बाहर जल की सांद्रता अधिक होने से जल कोशिका के अंदर जाता है और कोशिका फूल जाती है।\n(b) समपरासरी विलयन: जल का कोई शुद्ध प्रवाह नहीं होता, कोशिका का आकार समान रहता है।\n(c) अतिपरासरी विलयन: कोशिका से जल बाहर निकलता है और कोशिका सिकुड़ जाती है।',
        },
      },
    ],
    mcqs: [
      {
        id: 's5-q1',
        question: { en: 'Which organelle is known as the powerhouse of the cell?', hi: 'किस कोशिकांग को कोशिका का बिजलीघर कहा जाता है?' },
        options: [
          { en: 'Golgi apparatus', hi: 'गॉल्जी उपकरण' },
          { en: 'Mitochondria', hi: 'माइटोकॉन्ड्रिया' },
          { en: 'Lysosome', hi: 'लाइसोसोम' },
          { en: 'Ribosome', hi: 'राइबोसोम' },
        ],
        correctIndex: 1,
        explanation: { en: 'Mitochondria release cellular energy in the form of ATP (Adenosine Triphosphate).', hi: 'माइटोकॉन्ड्रिया ATP के रूप में कोशिकीय ऊर्जा मुक्त करते हैं।' },
      },
      {
        id: 's5-q2',
        question: { en: 'Lipids and proteins essential for membrane biogenesis are synthesized by:', hi: 'झिल्ली जीवात्जनन हेतु आवश्यक लिपिड व प्रोटीन का निर्माण कौन करता है?' },
        options: [
          { en: 'Endoplasmic Reticulum', hi: 'अंतर्द्रव्यी जालिका (ER)' },
          { en: 'Vacuoles', hi: 'रसधानी' },
          { en: 'Chloroplast', hi: 'क्लोरोप्लास्ट' },
          { en: 'Cell Wall', hi: 'कोशिका भित्ति' },
        ],
        correctIndex: 0,
        explanation: { en: 'Rough ER synthesizes proteins and Smooth ER synthesizes lipids to build the cell membrane.', hi: 'खुरदरी ER प्रोटीन और चिकनी ER लिपिड बनाती है जिनसे कोशिका झिल्ली बनती है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'Plant cell walls are primarily composed of a complex carbohydrate called ________.', hi: 'पादप कोशिका भित्ति मुख्यतः ________ नामक जटिल पदार्थ की बनी होती है।' },
        answer: { en: 'cellulose', hi: 'सेलुलोज़' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Meiosis produces four daughter cells with half the chromosome number.', hi: 'अर्धसूत्री विभाजन से आधी गुणसूत्र संख्या वाली चार संतति कोशिकाएँ बनती हैं।' },
        isTrue: true,
        reason: { en: 'True — Meiosis forms gametes with half the number of chromosomes (n).', hi: 'सत्य — अर्धसूत्री विभाजन में युग्मक बनते हैं जिनमें गुणसूत्रों की संख्या आधी रह जाती है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / RBSE 2024',
        marks: 3,
        question: { en: 'What would happen to the life of a cell if there was no Golgi apparatus?', hi: 'यदि गॉल्जी उपकरण न हो तो कोशिका के जीवन में क्या होगा?' },
        answer: { en: 'Without Golgi apparatus: (1) Packaging, modification, and dispatch of ER proteins/lipids would stop. (2) Complex sugars could not be made from simple sugars. (3) Lysosomes would not be formed, halting cellular waste cleanup.', hi: 'गॉल्जी उपकरण न होने पर: (1) पदार्थों का संचयन, रूपांतरण व पैकेजिंग रुक जाएगी। (2) जटिल शर्करा नहीं बनेगी। (3) लाइसोसोम का निर्माण नहीं होगा।' },
      },
    ],
    experiments: [
      {
        title: { en: 'Activity 5.1: Temporary Mount of Onion Peel Under Compound Microscope', hi: 'क्रियाकलाप 5.1: प्याज की झिल्ली की अस्थायी स्लाइड का सूक्ष्मदर्शी निरीक्षण' },
        aim: { en: 'To observe plant cell walls, cytoplasm, and nucleus in an onion epidermal peel.', hi: 'प्याज की झिल्ली में पादप कोशिका भित्ति, कोशिकाद्रव्य व केंद्रक का अवलोकन करना।' },
        materials: { en: 'Onion bulb, forceps, watch glass with water, glass slide, coverslip, safranin stain, glycerine, compound microscope.', hi: 'प्याज, चिमटी, वॉच ग्लास, स्लाइड, कवरस्लिप, सैफ्रेनिन अभिरंजक, ग्लिसरीन, संयुक्त सूक्ष्मदर्शी।' },
        procedure: [
          { en: 'Peel the thin transparent epidermis from the concave inner side of an onion scale and place immediately in water.', hi: 'प्याज के अवतल हिस्से से पतली झिल्ली उतारकर तुरंत पानी में रखें।' },
          { en: 'Stain with 1–2 drops of safranin for 30 seconds, transfer onto slide with a drop of glycerine, and lower coverslip gently without air bubbles.', hi: 'सैफ्रेनिन से अभिरंजित कर ग्लिसरीन की बूंद के साथ स्लाइड पर रखें और बिना हवा के बुलबुले कवरस्लिप ढकें।' },
        ],
        observation: { en: 'Rectangular brick-like cells arranged compactly, each with a dark-stained nucleus and clear cell wall.', hi: 'ईंट जैसी आयताकार सघन कोशिकाएँ, प्रत्येक में स्पष्ट कोशिका भित्ति व गहरा अभिरंजित केंद्रक दिखाई देता है।' },
        conclusion: { en: 'All living plant structures are built from organized cellular units.', hi: 'सभी जीवित पादप संरचनाएँ सुव्यवस्थित कोशिकाओं से बनी होती हैं।' },
      },
    ],
    visualAidId: 'science-cell-compare',
    mindMap: {
      center: { en: 'Eukaryotic Cell', hi: 'यूकैरियोटिक कोशिका' },
      branches: [
        { label: { en: 'Outer Layers', hi: 'बाहरी आवरण' }, color: 'green', items: [{ en: 'Cell Wall (Plants) & Plasma Membrane', hi: 'कोशिका भित्ति व प्लाज़्मा झिल्ली' }] },
        { label: { en: 'Control Centre', hi: 'नियंत्रण केंद्र' }, color: 'purple', items: [{ en: 'Nucleus, DNA & Chromosomes', hi: 'केंद्रक, DNA एवं गुणसूत्र' }] },
        { label: { en: 'Energy & Food', hi: 'ऊर्जा व भोजन' }, color: 'orange', items: [{ en: 'Mitochondria (ATP) & Chloroplasts', hi: 'माइटोकॉन्ड्रिया व क्लोरोप्लास्ट' }] },
        { label: { en: 'Transport & Waste', hi: 'परिवहन व सफाई' }, color: 'blue', items: [{ en: 'ER, Golgi Apparatus, Lysosomes, Vacuole', hi: 'ER, गॉल्जी, लाइसोसोम, रसधानी' }] },
      ],
    },
  },
  {
    id: 'sci-ch6-tissues',
    subjectId: 'science',
    chapterNumber: 6,
    subDiscipline: 'Biology',
    title: { en: 'Tissues (Plant & Animal Tissues)', hi: 'ऊतक (पादप एवं जंतु ऊतक)' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE Chapter 6 Biology: Meristematic & Permanent plant tissues (Xylem/Phloem) and 4 Animal Tissues (Epithelial, Connective, Muscular, Nervous).',
      hi: 'एनसीईआरटी/सीबीएसई अध्याय 6 जीव विज्ञान: पादप विभज्योतक व स्थायी ऊतक (जाइलम/फ्लोएम) और 4 जंतु ऊतक (एपिथीलियमी, संयोजी, पेशीय, तंत्रिका)।',
    },
    exerciseNumbers: ['Activity 6.1', 'Intext Q1–Q12', 'NCERT Ex Q1–Q15'],
    topics: [
      { en: 'Meristematic Tissues (Apical, Lateral, Intercalary)', hi: 'विभज्योतक ऊतक (शीर्षस्थ, पार्श्व, अंतर्विष्ट)' },
      { en: 'Simple & Complex Plant Tissues (Xylem & Phloem)', hi: 'सरल व जटिल पादप ऊतक (जाइलम व फ्लोएम)' },
      { en: 'Animal Tissues: Epithelial, Muscular, Connective, Nervous', hi: 'जंतु ऊतक: एपिथीलियमी, पेशीय, संयोजी, तंत्रिका' },
    ],
    overview: {
      en: 'Shows how groups of similar cells specialize into tissues to divide labour in multicellular plants and animals, with clear microscopic tissue plates and labelled neuron/vascular comparisons.',
      hi: 'बहुकोशिकीय पौधों और जंतुओं में श्रम विभाजन हेतु समान कोशिकाओं के समूह (ऊतक) कैसे कार्य करते हैं—पादप व जंतु ऊतकों का विस्तृत चित्रमय अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Plant vs Animal Tissues', hi: 'पादप एवं जंतु ऊतक' },
        points: [
          { en: 'Plant Vascular Tissues: Xylem conducts water and minerals UPWARDS (tracheids, vessels, xylem parenchyma, xylem fibres). Phloem transports food BIDIRECTIONALLY (sieve tubes, companion cells, phloem parenchyma, phloem fibres).', hi: 'संवहन ऊतक: जाइलम जल व खनिज को ऊपर ले जाता है; फ्लोएम पत्तियों से भोजन को पौधे के सभी भागों तक पहुँचाता है।' },
          { en: 'Animal Muscular Tissues: Striated/Skeletal (voluntary, multinucleate, cylindrical), Smooth (involuntary, spindle-shaped, uninucleate), Cardiac (heart only, involuntary, branched, rhythmic).', hi: 'पेशीय ऊतक: रेखित पेशी (ऐच्छिक, बेलनाकार), चिकनी पेशी (अनैच्छिक, तर्कुरूपी), कार्डियक पेशी (केवल हृदय में, शाखित व लयबद्ध)।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Neuron (Nerve Cell)', hi: 'न्यूरॉन (तंत्रिका कोशिका)' },
        meaning: { en: 'Structural unit of nervous tissue consisting of cell body (cyton), branching dendrites, and a long axon that conducts rapid electrical nerve impulses.', hi: 'तंत्रिका ऊतक की इकाई जिसमें कोशिकाकाय, डेंड्राइट्स और लंबा एक्सॉन होता है जो तीव्र विद्युतीय संवेदनाएँ पहुँचाता है।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Ex Q8',
        question: { en: 'Differentiate between Striated, Unstriated (Smooth), and Cardiac muscles on the basis of structure and location.', hi: 'संरचना और स्थान के आधार पर रेखित, अरेखित और कार्डियक पेशियों में अंतर स्पष्ट कीजिए।' },
        steps: [
          { en: '1. Striated Muscle: Long, cylindrical, unbranched, multinucleate with light/dark bands. Location: Limbs, tongue (voluntary).', hi: '1. रेखित पेशी: लंबी, बेलनाकार, अशाखित, बहुकेंद्रकीय। स्थान: हाथ-पैर (ऐच्छिक)।' },
          { en: '2. Smooth Muscle: Spindle-shaped (pointed ends), uninucleate, no striations. Location: Iris, alimentary canal, bronchi (involuntary).', hi: '2. अरेखित पेशी: तर्कुरूपी, एककेंद्रकीय, धारी रहित। स्थान: आहार नाल, आँख की आइरिस (अनैच्छिक)।' },
          { en: '3. Cardiac Muscle: Cylindrical, branched, uninucleate, faint striations. Location: Heart wall only (involuntary, never fatigues).', hi: '3. कार्डियक पेशी: बेलनाकार, शाखित, एककेंद्रकीय। स्थान: केवल हृदय की भित्ति (अनैच्छिक, जीवन भर कार्यरत)।' },
        ],
        finalAnswer: { en: 'Distinguished by branching, nuclei count, striations, and voluntary/involuntary control.', hi: 'शाखन, केंद्रक संख्या, धारियों तथा ऐच्छिक/अनैच्छिक नियंत्रण के आधार पर भिन्न।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Which tissue makes up the husk of a coconut?', hi: 'नारियल का रेशा किस ऊतक का बना होता है?' },
        a: { en: 'Sclerenchyma tissue (dead cells with thick lignified walls).', hi: 'स्क्लेरेन्काइमा (दृढ़ ऊतक) की मृत व लिग्निन युक्त मोटी भित्तियों से।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'What are the functions of stomata in plants?', hi: 'पौधों में रंध्र (Stomata) के क्या कार्य हैं?' },
        a: { en: '1) Exchange of gases (CO₂ and O₂) with the atmosphere. 2) Transpiration (loss of water vapour creating suction pull for water ascent).', hi: '1) वायुमंडल से गैसों (CO₂ व O₂) का आदान-प्रदान। 2) वाष्पोत्सर्जन द्वारा जल वाष्प का निष्कासन।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Describe the four types of Connective Tissue in animals with examples.', hi: 'जंतुओं में पाए जाने वाले चार प्रकार के संयोजी ऊतकों का उदाहरण सहित वर्णन कीजिए।' },
        a: { en: '1) Blood: Fluid matrix (plasma) with RBCs, WBCs, platelets; transports gases, nutrients, hormones. 2) Bone: Hard calcium/phosphorus matrix forming skeleton. 3) Ligament & Tendon: Ligament connects bone-to-bone (elastic); Tendon connects muscle-to-bone (fibrous, strong). 4) Cartilage & Areolar/Adipose: Cartilage smoothens bone joints (ear/nose); Adipose stores fat for insulation.', hi: '1) रक्त: तरल प्लाज़्मा मैट्रिक्स, गैस व पोषक तत्व परिवहन। 2) अस्थि: कठोर कैल्शियम-फॉस्फोरस ढाँचा। 3) स्नायु व कंडरा: स्नायु अस्थि को अस्थि से तथा कंडरा पेशी को अस्थि से जोड़ती है। 4) उपास्थि व वसामय ऊतक: जोड़ों को चिकना बनाते हैं और वसा संग्रहीत करते हैं।' },
      },
    ],
    mcqs: [
      {
        id: 's6-q1',
        question: { en: 'Flexibility in young plant stems and leaf stalks is due to:', hi: 'पौधों के कोमल तनों व पत्तियों में लचीलापन किस ऊतक के कारण होता है?' },
        options: [
          { en: 'Parenchyma', hi: 'पैरेन्काइमा' },
          { en: 'Collenchyma', hi: 'कॉलेन्काइमा' },
          { en: 'Sclerenchyma', hi: 'स्क्लेरेन्काइमा' },
          { en: 'Xylem', hi: 'जाइलम' },
        ],
        correctIndex: 1,
        explanation: { en: 'Collenchyma cells have thickened corners that provide mechanical support and flexibility without breaking.', hi: 'कॉलेन्काइमा ऊतक पौधों को बिना टूटे लचीलापन व यांत्रिक सहारा देता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'A ________ connects a muscle to a bone.', hi: '________ पेशी को अस्थि से जोड़ती है।' },
        answer: { en: 'tendon', hi: 'कंडरा (Tendon)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Blood is a type of fluid connective tissue.', hi: 'रक्त एक प्रकार का तरल संयोजी ऊतक है।' },
        isTrue: true,
        reason: { en: 'True — Blood cells are suspended in liquid plasma matrix connecting all body organs.', hi: 'सत्य — रक्त की कोशिकाएँ तरल प्लाज़्मा में रहकर पूरे शरीर को जोड़ती हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / MP Board 2024',
        marks: 3,
        question: { en: 'Name the tissue responsible for: (a) increase in girth of stem, (b) movement in our body, (c) transport of food in plants.', hi: 'उस ऊतक का नाम लिखिए जो: (a) तने की मोटाई बढ़ाता है, (b) शरीर में गति के लिए उत्तरदायी है, (c) पौधों में भोजन का संवहन करता है।' },
        answer: { en: '(a) Lateral Meristem (Cambium), (b) Muscular Tissue, (c) Phloem.', hi: '(a) पार्श्व विभज्योतक (कैम्बियम), (b) पेशीय ऊतक, (c) फ्लोएम।' },
      },
    ],
    visualAidId: 'science-human-tissues',
    mindMap: {
      center: { en: 'Tissues', hi: 'ऊतक' },
      branches: [
        { label: { en: 'Plant Meristem', hi: 'विभज्योतक' }, color: 'green', items: [{ en: 'Apical, Lateral, Intercalary', hi: 'शीर्षस्थ, पार्श्व, अंतर्विष्ट' }] },
        { label: { en: 'Plant Permanent', hi: 'स्थायी पादप ऊतक' }, color: 'blue', items: [{ en: 'Parenchyma, Collenchyma, Sclerenchyma, Xylem, Phloem', hi: 'पैरेन्काइमा, कॉलेन्काइमा, स्क्लेरेन्काइमा, जाइलम, फ्लोएम' }] },
        { label: { en: 'Animal Cover/Connect', hi: 'आवरण व संयोजी' }, color: 'orange', items: [{ en: 'Epithelial & Blood/Bone/Cartilage', hi: 'एपिथीलियमी व रक्त/अस्थि/उपास्थि' }] },
        { label: { en: 'Animal Move/Signal', hi: 'गति व संवेदना' }, color: 'purple', items: [{ en: 'Striated, Smooth, Cardiac & Neurons', hi: 'रेखित, चिकनी, कार्डियक एवं न्यूरॉन' }] },
      ],
    },
  },
  {
    id: 'sci-ch7-motion-force-gravitation',
    subjectId: 'science',
    chapterNumber: 7,
    subDiscipline: 'Physics',
    title: { en: 'Motion, Force, Gravitation, Work & Sound', hi: 'गति, बल के नियम, गुरुत्वाकर्षण, कार्य एवं ध्वनि' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT/CBSE 2025–26 Physics Complete Track (Chapters 7–11): Equations of Motion, Newton’s Laws (F=ma), Universal Gravitation, Work-Energy-Power, and Sound Waves (v = λν).',
      hi: 'एनसीईआरटी/सीबीएसई 2025–26 संपूर्ण भौतिक विज्ञान (अध्याय 7–11): गति के समीकरण, न्यूटन के नियम (F=ma), गुरुत्वाकर्षण, कार्य-ऊर्जा व ध्वनि तरंगें।',
    },
    exerciseNumbers: ['Ch 7 Ex Q1–Q10', 'Ch 8 Ex Q1–Q13', 'Ch 9 Ex Q1–Q20', 'Ch 10 Ex Q1–Q15', 'Ch 11 Ex Q1–Q12'],
    topics: [
      { en: 'Three Equations of Motion & v-t Graphs', hi: 'गति के तीन समीकरण एवं वेग-समय ग्राफ' },
      { en: 'Newton’s Laws of Motion & Momentum', hi: 'न्यूटन के गति नियम व संवेग' },
      { en: 'Gravitation (g vs G) & Archimedes’ Principle', hi: 'गुरुत्वाकर्षण (g बनाम G) व आर्किमिडीज़ सिद्धांत' },
      { en: 'Kinetic/Potential Energy & Sound Wave Speed', hi: 'गतिज/स्थितिज ऊर्जा एवं ध्वनि वेग' },
    ],
    overview: {
      en: 'Complete Physics numerical mastery for Class 9 covering kinematics graphs, Newton’s 3 laws, gravitation & buoyancy, work-energy conservation, and longitudinal sound waves with interactive velocity-time simulation.',
      hi: 'कक्षा 9 भौतिकी के सभी आंकिक व सैद्धांतिक विषय—गति के ग्राफ, न्यूटन के तीनों नियम, गुरुत्वाकर्षण, कार्य-ऊर्जा संरक्षण और ध्वनि तरंगों का इंटरैक्टिव अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Kinematics, Force & Energy Pillars', hi: 'गतिकी, बल एवं ऊर्जा के मूल सिद्धांत' },
        points: [
          { en: 'Area under a Velocity–Time (v–t) graph gives Displacement; slope of the v–t graph gives Acceleration (a = (v − u)/t).', hi: 'वेग-समय (v–t) ग्राफ के नीचे का क्षेत्रफल विस्थापन देता है तथा ग्राफ की ढाल त्वरण (a = (v − u)/t) दर्शाती है।' },
          { en: 'Newton’s 2nd Law: Force equals rate of change of momentum: F = m(v − u)/t = ma (SI unit: Newton, N = kg·m/s²).', hi: 'न्यूटन का द्वितीय नियम: बल संवेग परिवर्तन की दर के समानुपाती होता है: F = ma (SI मात्रक: न्यूटन)।' },
          { en: 'Universal Law of Gravitation: F = G M m / d², where G = 6.673 × 10⁻¹¹ N·m²/kg². On Earth g = 9.8 m/s²; Weight on Moon = (1/6) Weight on Earth.', hi: 'सार्वत्रिक गुरुत्वाकर्षण नियम: F = G M m / d²। पृथ्वी पर g = 9.8 m/s²; चंद्रमा पर भार = पृथ्वी पर भार का 1/6।' },
          { en: 'Sound requires a material medium (cannot travel in vacuum). Speed v = λ × ν. Echo minimum distance in air (at 344 m/s) = 17.2 m.', hi: 'ध्वनि के संचरण के लिए माध्यम आवश्यक है। तरंग वेग v = λ × ν। प्रतिध्वनि सुनने हेतु न्यूनतम दूरी = 17.2 m।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Inertia', hi: 'जड़त्व (Inertia)' },
        meaning: { en: 'The natural tendency of an object to resist any change in its state of rest or uniform motion. Mass is the measure of inertia.', hi: 'किसी वस्तु का वह गुण जिसके कारण वह अपनी विराम या एकसमान गति की अवस्था में परिवर्तन का विरोध करती है। द्रव्यमान जड़त्व की माप है।' },
      },
      {
        term: { en: '1 Joule of Work', hi: '1 जूल कार्य' },
        meaning: { en: 'Amount of work done when a force of 1 Newton displaces an object by 1 metre along the direction of force.', hi: 'जब 1 न्यूटन बल किसी वस्तु को बल की दिशा में 1 मीटर विस्थापित करता है, तो किया गया कार्य 1 जूल होता है।' },
      },
    ],
    formulas: [
      {
        label: { en: 'Three Equations of Motion', hi: 'गति के तीन समीकरण' },
        expression: 'v = u + at   |   s = ut + ½at²   |   v² − u² = 2as',
        explanation: { en: 'Valid for uniform acceleration (a). Here u = initial velocity, v = final velocity, t = time, s = displacement.', hi: 'एकसमान त्वरण (a) के लिए लागू। u = प्रारंभिक वेग, v = अंतिम वेग, t = समय, s = विस्थापन।' },
      },
      {
        label: { en: 'Force, Momentum & Gravitation', hi: 'बल, संवेग एवं गुरुत्वाकर्षण' },
        expression: 'p = mv   |   F = ma   |   F = G(Mm)/d²   |   W = mg',
        explanation: { en: 'Mass m is constant everywhere; Weight W = mg varies with gravity g.', hi: 'द्रव्यमान m सर्वत्र समान रहता है, जबकि भार W = mg स्थान के अनुसार बदलता है।' },
      },
      {
        label: { en: 'Work, Energy & Sound', hi: 'कार्य, ऊर्जा एवं ध्वनि' },
        expression: 'KE = ½mv²   |   PE = mgh   |   P = W/t   |   v = λν',
        explanation: { en: '1 kWh (commercial unit of energy) = 3.6 × 10⁶ Joules.', hi: '1 kWh (ऊर्जा का व्यावसायिक मात्रक) = 3.6 × 10⁶ जूल।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'NCERT Ch 7 Numerical',
        question: { en: 'A bus starting from rest moves with a uniform acceleration of 0.1 m/s² for 2 minutes. Find (a) the speed acquired and (b) the distance travelled.', hi: 'कोई बस विरामावस्था से चलना प्रारंभ करती है तथा 2 मिनट तक 0.1 m/s² के एकसमान त्वरण से चलती है। (a) प्राप्त की गई चाल तथा (b) तय की गई दूरी ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: Given u = 0 m/s, a = 0.1 m/s², t = 2 min = 2 × 60 = 120 s.', hi: 'चरण 1: दिया है u = 0, a = 0.1 m/s², t = 2 मिनट = 120 सेकंड।' },
          { en: 'Step 2: (a) Using v = u + at ⇒ v = 0 + (0.1 × 120) = 12 m/s.', hi: 'चरण 2: (a) v = u + at से v = 0 + (0.1 × 120) = 12 m/s।' },
          { en: 'Step 3: (b) Using s = ut + ½at² ⇒ s = 0 + ½ × 0.1 × (120)² = 0.05 × 14400 = 720 m.', hi: 'चरण 3: (b) s = ut + ½at² से s = ½ × 0.1 × 14400 = 720 m।' },
        ],
        finalAnswer: { en: '(a) Speed = 12 m/s, (b) Distance = 720 m', hi: '(a) चाल = 12 m/s, (b) दूरी = 720 m' },
      },
      {
        exerciseRef: 'NCERT Ch 10 Numerical',
        question: { en: 'Calculate the work required to stop a car of mass 1500 kg moving at a velocity of 60 km/h.', hi: '1500 kg द्रव्यमान की कार को, जो 60 km/h के वेग से चल रही है, रोकने के लिए किए जाने वाले कार्य का परिकलन कीजिए।' },
        steps: [
          { en: 'Step 1: Convert velocity to m/s: u = 60 × (5/18) = 50/3 m/s ≈ 16.67 m/s. Final velocity v = 0.', hi: 'चरण 1: वेग को m/s में बदलें: u = 60 × (5/18) = 50/3 m/s। अंतिम वेग v = 0।' },
          { en: 'Step 2: Initial Kinetic Energy = ½mu² = ½ × 1500 × (50/3)² = 750 × (2500/9) = 2,08,333.3 J.', hi: 'चरण 2: प्रारंभिक गतिज ऊर्जा = ½ × 1500 × (50/3)² = 2,08,333.3 जूल।' },
          { en: 'Step 3: Work done = Change in KE = 0 − 2,08,333.3 = −208.33 kJ (negative sign shows retarding force).', hi: 'चरण 3: किया गया कार्य = −208.33 kJ (ऋणात्मक चिह्न मंदक बल दर्शाता है)।' },
        ],
        finalAnswer: { en: '2,08,333.3 J (≈ 208.33 kJ)', hi: '2,08,333.3 J (≈ 208.33 kJ)' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'What is the audible frequency range for an average human ear?', hi: 'सामान्य मानव कान के लिए श्रव्यता परिसर (आवृत्ति सीमा) क्या है?' },
        a: { en: '20 Hz to 20,000 Hz (20 kHz). Below 20 Hz is infrasound; above 20 kHz is ultrasound.', hi: '20 Hz से 20,000 Hz (20 kHz) तक। 20 Hz से कम अवश्रव्य और 20 kHz से अधिक पराध्वनि कहलाती है।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Why does a cricket fielder pull his hands backwards while catching a fast-moving ball?', hi: 'क्रिकेट का खिलाड़ी तेज़ गेंद पकड़ते समय अपने हाथ पीछे की ओर क्यों खींचता है?' },
        a: { en: 'Pulling hands backward increases the time (t) taken to reduce the ball’s high momentum to zero. Since F = Δp / t, increasing time reduces the impact force on the palms and prevents injury.', hi: 'हाथ पीछे खींचने से गेंद के संवेग को शून्य होने का समय (t) बढ़ जाता है। F = Δp / t के कारण बल कम हो जाता है और हाथों को चोट नहीं लगती।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'State Archimedes’ Principle and list three practical applications. Why does an iron nail sink while a steel ship floats?', hi: 'आर्किमिडीज़ का सिद्धांत लिखिए और इसके तीन अनुप्रयोग बताइए। लोहे की कील डूब जाती है जबकि लोहे का जहाज तैरता है, क्यों?' },
        a: { en: 'Archimedes’ Principle: When a body is immersed fully or partially in a fluid, it experiences an upward buoyant force equal to the weight of the fluid displaced by it. Applications: (1) Designing ships and submarines, (2) Lactometers (milk purity), (3) Hydrometers (liquid density). Iron nail has higher density than water so buoyant force < weight (sinks). A steel ship is hollow so its average density is less than water and it displaces water equal to its weight (floats).', hi: 'आर्किमिडीज़ सिद्धांत: जब किसी वस्तु को तरल में पूर्ण या आंशिक रूप से डुबोया जाता है, तो उस पर ऊपर की ओर एक उत्प्लावन बल लगता है जो उसके द्वारा हटाए गए तरल के भार के बराबर होता है। अनुप्रयोग: जहाज-पनडुब्बी डिज़ाइन, लैक्टोमीटर, हाइड्रोमीटर। कील का घनत्व पानी से अधिक है अतः वह डूबती है, जबकि खोखले जहाज का औसत घनत्व पानी से कम होता है।' },
      },
    ],
    mcqs: [
      {
        id: 's7-q1',
        question: { en: 'The area under a velocity–time graph represents:', hi: 'वेग–समय ग्राफ के नीचे का क्षेत्रफल किस भौतिक राशि को दर्शाता है?' },
        options: [
          { en: 'Acceleration', hi: 'त्वरण' },
          { en: 'Force', hi: 'बल' },
          { en: 'Displacement', hi: 'विस्थापन' },
          { en: 'Momentum', hi: 'संवेग' },
        ],
        correctIndex: 2,
        explanation: { en: 'Displacement = velocity × time, which geometrically equals the area under the v–t curve.', hi: 'विस्थापन = वेग × समय, जो ज्यामितीय रूप से वेग-समय ग्राफ के नीचे के क्षेत्रफल के बराबर है।' },
      },
      {
        id: 's7-q2',
        question: { en: 'An object weighs 60 N on Earth. Its weight on the surface of the Moon will be:', hi: 'किसी वस्तु का पृथ्वी की सतह पर भार 60 N है। चंद्रमा की सतह पर इसका भार कितना होगा?' },
        options: [
          { en: '60 N', hi: '60 N' },
          { en: '30 N', hi: '30 N' },
          { en: '10 N', hi: '10 N' },
          { en: '6 N', hi: '6 N' },
        ],
        correctIndex: 2,
        explanation: { en: 'Weight on Moon = (1/6) × Weight on Earth = (1/6) × 60 N = 10 N.', hi: 'चंद्रमा पर भार = (1/6) × 60 N = 10 N।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: '1 kilowatt-hour (kWh) equals ________ Joules.', hi: '1 किलोवाट-घंटा (kWh) ________ जूल के बराबर होता है।' },
        answer: { en: '3.6 × 10⁶', hi: '3.6 × 10⁶' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Displacement can be zero even when total distance travelled is non-zero.', hi: 'कुल तय दूरी अशून्य होने पर भी विस्थापन शून्य हो सकता है।' },
        isTrue: true,
        reason: { en: 'True — When an object returns to its starting point (e.g., one full circular lap), displacement = 0.', hi: 'सत्य — जब वस्तु अपने प्रारंभिक बिंदु पर वापस लौट आती है, तो विस्थापन शून्य होता है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / Bihar Board 2024',
        marks: 3,
        question: { en: 'A sound wave has a frequency of 2 kHz and wavelength 35 cm. How long will it take to travel 1.4 km?', hi: 'किसी ध्वनि तरंग की आवृत्ति 2 kHz और तरंगदैर्ध्य 35 cm है। इसे 1.4 km दूरी तय करने में कितना समय लगेगा?' },
        answer: { en: 'ν = 2000 Hz, λ = 0.35 m. Speed v = νλ = 2000 × 0.35 = 700 m/s. Time t = d/v = 1400 / 700 = 2 seconds.', hi: 'ν = 2000 Hz, λ = 0.35 m। वेग v = 2000 × 0.35 = 700 m/s। समय t = 1400 / 700 = 2 सेकंड।' },
      },
    ],
    experiments: [
      {
        title: { en: 'Practical: Verification of Laws of Reflection of Sound', hi: 'प्रयोग: ध्वनि के परावर्तन के नियमों का सत्यापन' },
        aim: { en: 'To verify that angle of incidence equals angle of reflection for sound waves.', hi: 'यह सत्यापित करना कि ध्वनि तरंगों के लिए आपतन कोण और परावर्तन कोण बराबर होते हैं।' },
        materials: { en: 'Two identical cardboard tubes, ticking clock/buzzer, smooth vertical plywood board, protractor.', hi: 'दो समान गत्ते की नलियाँ, टिक-टिक घड़ी, समतल परावर्तक बोर्ड, चाँदा।' },
        procedure: [
          { en: 'Place tube A at 40° to the normal facing the board with the ticking clock at its outer end.', hi: 'नली A को अभिलंब से 40° के कोण पर रखें और उसके बाहरी सिरे पर घड़ी रखें।' },
          { en: 'Adjust tube B on the other side of the normal until the ticking sound is loudest.', hi: 'दूसरी ओर नली B का कोण तब तक बदलें जब तक ध्वनि सबसे स्पष्ट न सुनाई दे।' },
        ],
        observation: { en: 'Loudest sound is heard precisely when angle of reflection ∠r = 40° = ∠i.', hi: 'ध्वनि सबसे तेज़ तभी सुनाई देती है जब परावर्तन कोण ∠r = 40° = ∠i हो।' },
        conclusion: { en: 'Sound obeys the same laws of reflection as light (∠i = ∠r).', hi: 'ध्वनि भी प्रकाश की तरह परावर्तन के नियमों (∠i = ∠r) का पालन करती है।' },
      },
    ],
    visualAidId: 'science-motion-graph',
    mindMap: {
      center: { en: 'Class 9 Physics', hi: 'कक्षा 9 भौतिकी' },
      branches: [
        { label: { en: 'Motion', hi: 'गति' }, color: 'blue', items: [{ en: 'v=u+at, s=ut+½at², v²−u²=2as', hi: 'गति के 3 समीकरण व ग्राफ' }] },
        { label: { en: 'Force & Gravity', hi: 'बल व गुरुत्व' }, color: 'orange', items: [{ en: 'F=ma, p=mv, F=GMm/d²', hi: 'न्यूटन नियम व सार्वत्रिक गुरुत्वाकर्षण' }] },
        { label: { en: 'Work & Energy', hi: 'कार्य व ऊर्जा' }, color: 'green', items: [{ en: 'W=Fs, KE=½mv², PE=mgh', hi: 'ऊर्जा संरक्षण व 1 kWh' }] },
        { label: { en: 'Sound', hi: 'ध्वनि' }, color: 'purple', items: [{ en: 'Longitudinal wave, v=λν, Echo 17.2m', hi: 'अनुदैर्ध्य तरंग, v=λν, प्रतिध्वनि' }] },
      ],
    },
  },
];
