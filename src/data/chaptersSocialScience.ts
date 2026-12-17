import { Chapter } from '../types/curriculum';

export const SOCIAL_SCIENCE_CHAPTERS: Chapter[] = [
  {
    id: 'sst-hist-french-revolution',
    subjectId: 'social-science',
    chapterNumber: 1,
    subDiscipline: 'History',
    title: { en: 'The French Revolution (1789)', hi: 'फ्रांसीसी क्रांति (1789)' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT India and the Contemporary World–I, History Chapter 1. Map work required in CBSE: Bordeaux, Nantes, Paris, Marseilles.',
      hi: 'एनसीईआरटी ‘भारत और समकालीन विश्व–1’, इतिहास अध्याय 1। मानचित्र कार्य: पेरिस, नांते, बोर्दो, मार्सिले।',
    },
    exerciseNumbers: ['History Ch 1 Q1–Q6', 'Map Work: France'],
    topics: [
      { en: 'Three Estates & Subsistence Crisis', hi: 'तीन एस्टेट एवं जीविका संकट' },
      { en: 'Storming of the Bastille & Tennis Court Oath', hi: 'बास्तील का पतन व टेनिस कोर्ट की शपथ' },
      { en: 'Declaration of Rights of Man and Citizen', hi: 'पुरुष एवं नागरिक अधिकार घोषणापत्र' },
      { en: 'Reign of Terror (Robespierre) & Rise of Napoleon', hi: 'आतंक राज (रोबेस्प्येर) व नेपोलियन का उदय' },
    ],
    overview: {
      en: 'Traces how feudal inequality and fiscal crisis sparked the 1789 French Revolution, transforming France from an absolute monarchy into a republic and gifting the modern world Liberty, Equality, and Fraternity.',
      hi: '1789 की फ्रांसीसी क्रांति के कारण, तीन एस्टेट की असमानता, राजतंत्र से गणतंत्र तक का परिवर्तन तथा विश्व को स्वतंत्रता, समानता और बंधुत्व के आदर्शों की देन।',
    },
    notes: [
      {
        heading: { en: 'Causes & Major Phases of the Revolution', hi: 'क्रांति के कारण व प्रमुख चरण' },
        points: [
          { en: 'Old Regime Society: 1st Estate (Clergy) and 2nd Estate (Nobility) enjoyed tax exemptions, while the 3rd Estate (90% peasants, artisans, middle class) paid direct tax (Taille) and Church tax (Tithe).', hi: 'पुरातन व्यवस्था में प्रथम एस्टेट (पादरी) व द्वितीय एस्टेट (कुलीन) कर मुक्त थे, जबकि तृतीय एस्टेट (90% किसान, मध्य वर्ग) टाइल व टाइद कर चुकाते थे।' },
          { en: 'Philosophers: John Locke refuted divine right of kings; Montesquieu proposed separation of powers (Legislature, Executive, Judiciary); Rousseau advocated Social Contract.', hi: 'दार्शनिक: जॉन लॉक ने दैवीय अधिकार का खंडन किया, मॉन्तेस्क्यू ने सत्ता विभाजन और रूसो ने सामाजिक अनुबंध का विचार दिया।' },
          { en: '1791 Constitution made France a Constitutional Monarchy; in 1792 the Convention abolished monarchy and declared France a Republic.', hi: '1791 के संविधान ने संवैधानिक राजतंत्र बनाया और 1792 में कन्वेंशन ने फ्रांस को गणतंत्र घोषित किया।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Subsistence Crisis', hi: 'जीविका संकट' },
        meaning: { en: 'An extreme situation where the basic means of livelihood (like bread/grain) are endangered due to bad harvest and soaring prices.', hi: 'ऐसी चरम स्थिति जब जीवित रहने के न्यूनतम साधन (अनाज/पावरोटी) भी खतरे में पड़ जाएँ।' },
      },
      {
        term: { en: 'Tithe & Taille', hi: 'टाइड एवं टाइल' },
        meaning: { en: 'Tithe was a 1/10th agricultural tax levied by the Church; Taille was a direct tax paid to the French state by the Third Estate.', hi: 'टाइड चर्च द्वारा वसूला जाने वाला धार्मिक कर (कृषि उपज का 1/10वाँ भाग) था; टाइल राज्य को दिया जाने वाला प्रत्यक्ष कर था।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'History Ch 1 Q1',
        question: { en: 'Describe the circumstances leading to the outbreak of revolutionary protest in France in 1789.', hi: '1789 में फ्रांस में क्रांतिकारी विरोध की शुरुआत किन परिस्थितियों में हुई? वर्णन कीजिए।' },
        steps: [
          { en: '1. Empty Treasury & Debt: Louis XVI inherited an empty treasury drained by wars and extravagance at Versailles, plus 2 billion livres debt.', hi: '1. खाली राजकोष: लुई सोलहवें को युद्धों और वर्साय के महल की फिजूलखर्ची से खाली खजाना और भारी कर्ज मिला।' },
          { en: '2. Feudal Tax Inequality: Only the Third Estate bore the entire tax burden while clergy and nobility stayed exempt.', hi: '2. करों की असमानता: संपूर्ण कर बोझ केवल तृतीय एस्टेट पर था।' },
          { en: '3. Subsistence Crisis: Population rose from 23M to 28M, droughts cut harvests, and bread prices skyrocketed.', hi: '3. जीविका संकट: जनसंख्या वृद्धि व अकाल के कारण पावरोटी की कीमतें आसमान छूने लगीं।' },
          { en: '4. Estates-General Voting Dispute (May 1789): Third Estate demanded "one member, one vote" instead of one vote per estate; walked out and formed the National Assembly.', hi: '4. एस्टेट्स जनरल मतदान विवाद: तृतीय एस्टेट ने प्रत्येक सदस्य को एक मत की माँग की और बाहर आकर नेशनल असेंबली बनाई।' },
        ],
        finalAnswer: { en: 'Economic bankruptcy, feudal privilege, food crisis, and Enlightenment ideals converged on 14 July 1789.', hi: 'आर्थिक दिवालियापन, सामंती विशेषाधिकार, खाद्य संकट व दार्शनिक विचारों ने 14 जुलाई 1789 की क्रांति को जन्म दिया।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Who wrote the book "The Social Contract"?', hi: '‘द सोशल कॉन्ट्रैक्ट’ पुस्तक किसने लिखी थी?' },
        a: { en: 'Jean-Jacques Rousseau.', hi: 'जीन-जाक रूसो (Jean-Jacques Rousseau) ने।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'What was the Reign of Terror (1793–1794) under Maximilien Robespierre?', hi: 'मैक्सिमिलियन रोबेस्प्येर का ‘आतंक राज’ (1793–1794) क्या था?' },
        a: { en: 'Robespierre followed severe control and punishment. Anyone suspected of opposing the republic (ex-nobles, clergy, rival politicians) was tried by a revolutionary tribunal and guillotined. He also enforced price ceilings on meat/bread and equality bread.', hi: 'रोबेस्प्येर ने कठोर नियंत्रण व दंड की नीति अपनाई। गणतंत्र के विरोधियों को क्रांतिकारी न्यायालय द्वारा गिलोटिन पर चढ़ा दिया जाता था। उसने रोटी-मांस की अधिकतम कीमतें तय कीं और समता रोटी अनिवार्य की।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Describe the legacy of the French Revolution for the peoples of the world during the 19th and 20th centuries.', hi: '19वीं और 20वीं सदी की दुनिया के लिए फ्रांसीसी क्रांति की विरासत का वर्णन कीजिए।' },
        a: { en: '1) Spread of Liberty, Equality, and Fraternity across Europe, ending feudal systems. 2) Constitutional rights and democratic sovereignty replaced divine monarchy. 3) Abolition of slavery in French colonies (finalized 1848). 4) Inspired Indian thinkers like Tipu Sultan and Raja Rammohan Roy in anti-colonial and social reform struggles.', hi: '1) पूरे यूरोप में स्वतंत्रता, समानता व बंधुत्व का प्रसार और सामंतवाद का अंत। 2) संवैधानिक अधिकार व लोकतांत्रिक संप्रभुता की स्थापना। 3) फ्रांसीसी उपनिवेशों में दास प्रथा का उन्मूलन। 4) टीपू सुल्तान व राजा राममोहन राय जैसे भारतीय विचारकों को प्रेरणा मिली।' },
      },
    ],
    mcqs: [
      {
        id: 'sst-h1-q1',
        question: { en: 'On which date was the Bastille fortress prison stormed by Parisians?', hi: 'पेरिस के नागरिकों ने बास्तील किले को किस तिथि को ध्वस्त किया था?' },
        options: [
          { en: '5 May 1789', hi: '5 मई 1789' },
          { en: '20 June 1789', hi: '20 जून 1789' },
          { en: '14 July 1789', hi: '14 जुलाई 1789' },
          { en: '21 September 1792', hi: '21 सितंबर 1792' },
        ],
        correctIndex: 2,
        explanation: { en: 'On 14 July 1789, Parisians stormed the Bastille—symbol of royal despotism—marking the start of the French Revolution.', hi: '14 जुलाई 1789 को बास्तील किले का पतन फ्रांसीसी क्रांति का प्रतीक बन गया।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The national anthem of France, composed by Roget de L’Isle, is ________.', hi: 'रोज़े द लाइल द्वारा रचित फ्रांस का राष्ट्रगान ________ है।' },
        answer: { en: 'Marseillaise', hi: 'मार्सिले (Marseillaise)' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Women in France won the right to vote immediately in 1791.', hi: 'फ्रांस की महिलाओं को 1791 में ही मताधिकार मिल गया था।' },
        isTrue: false,
        reason: { en: 'False — Women were classified as passive citizens in 1791 and won voting rights only in 1946.', hi: 'असत्य — महिलाओं को 1791 में निष्क्रिय नागरिक माना गया था; उन्हें मताधिकार 1946 में मिला।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / UP Board 2024',
        marks: 5,
        question: { en: 'Explain the role of women in the French Revolution and laws passed by the revolutionary government to improve their lives.', hi: 'फ्रांसीसी क्रांति में महिलाओं की भूमिका तथा क्रांतिकारी सरकार द्वारा उनके जीवन सुधार हेतु बनाए गए कानूनों की व्याख्या कीजिए।' },
        answer: { en: 'Women started ~60 political clubs (famous: Society of Revolutionary and Republican Women) demanding equal political rights. Reforms passed: compulsory state schooling for girls, ban on forced marriage, marriage as civil contract, legal divorce for both men and women, and vocational training.', hi: 'महिलाओं ने लगभग 60 राजनीतिक क्लब बनाए। सरकार ने लड़कियों के लिए विद्यालयी शिक्षा अनिवार्य की, जबरन विवाह पर रोक लगाई, तलाक को कानूनी रूप दिया और व्यावसायिक प्रशिक्षण की अनुमति दी।' },
      },
    ],
    timeline: [
      { year: '1774', event: { en: 'Louis XVI becomes King of France', hi: 'लुई XVI फ्रांस की राजगद्दी पर बैठा' }, significance: { en: 'Faces severe debt and growing public unrest.', hi: 'खाली राजकोष और बढ़ते असंतोष का सामना किया।' } },
      { year: '5 May 1789', event: { en: 'Estates-General Convened', hi: 'एस्टेट्स जनरल की बैठक बुलाई गई' }, significance: { en: 'Third Estate rejects estate-wise voting.', hi: 'तृतीय एस्टेट ने पुराने मतदान नियम का विरोध किया।' } },
      { year: '14 July 1789', event: { en: 'Storming of the Bastille', hi: 'बास्तील के किले का पतन' }, significance: { en: 'Symbolic collapse of absolute monarchy.', hi: 'निरंकुश राजतंत्र के अंत की शुरुआत।' } },
      { year: '1791', event: { en: 'Constitution Completed', hi: '1791 का संविधान पूर्ण' }, significance: { en: 'Limits king’s powers; grants Rights of Man.', hi: 'राजा की शक्तियाँ सीमित व नागरिक अधिकार घोषित।' } },
      { year: '1792–94', event: { en: 'France becomes Republic & Reign of Terror', hi: 'फ्रांस गणतंत्र बना व आतंक राज' }, significance: { en: 'Monarchy abolished; Robespierre rules strictly.', hi: 'राजतंत्र समाप्त; रोबेस्प्येर का कठोर शासन।' } },
      { year: '1804', event: { en: 'Napoleon Crowned Emperor', hi: 'नेपोलियन फ्रांस का सम्राट बना' }, significance: { en: 'Modernizes European law; defeated at Waterloo (1815).', hi: 'आधुनिक कानून लागू किए; 1815 वाटरलू में पराजित।' } },
    ],
    mapQuestions: [
      {
        location: { en: 'Bordeaux & Nantes (Western Coast of France)', hi: 'बोर्दो व नांते (फ्रांस का पश्चिमी तट)' },
        question: { en: 'Identify two French port cities famous for the Triangular Slave Trade.', hi: 'त्रिकोणीय दास व्यापार के लिए प्रसिद्ध दो फ्रांसीसी बंदरगाह नगर पहचानिए।' },
        answer: { en: 'Bordeaux (south-west Atlantic coast) and Nantes (west Atlantic coast).', hi: 'बोर्दो और नांते।' },
      },
      {
        location: { en: 'Marseilles (Southern Mediterranean Coast)', hi: 'मार्सिले (दक्षिणी भूमध्यसागरीय तट)' },
        question: { en: 'From which city did volunteers march to Paris singing the French National Anthem?', hi: 'किस शहर के स्वयंसेवक राष्ट्रगान गाते हुए पेरिस की ओर कूच कर गए थे?' },
        answer: { en: 'Marseilles (giving the anthem its name, "Marseillaise").', hi: 'मार्सिले (इसी कारण राष्ट्रगान का नाम ‘मार्सिले’ पड़ा)।' },
      },
    ],
    visualAidId: 'sst-french-revolution',
    mindMap: {
      center: { en: 'French Revolution', hi: 'फ्रांसीसी क्रांति' },
      branches: [
        { label: { en: 'Causes', hi: 'कारण' }, color: 'orange', items: [{ en: '3 Estates, Debt, Subsistence Crisis', hi: 'तीन एस्टेट, कर्ज, जीविका संकट' }] },
        { label: { en: 'Key Events', hi: 'प्रमुख घटनाएँ' }, color: 'blue', items: [{ en: 'Bastille (1789), Republic (1792)', hi: 'बास्तील (1789), गणतंत्र (1792)' }] },
        { label: { en: 'Ideals', hi: 'आदर्श' }, color: 'green', items: [{ en: 'Liberty, Equality, Fraternity', hi: 'स्वतंत्रता, समानता, बंधुत्व' }] },
        { label: { en: 'Impact', hi: 'प्रभाव' }, color: 'purple', items: [{ en: 'End of Feudalism & Rights of Citizens', hi: 'सामंतवाद का अंत व मानवाधिकार' }] },
      ],
    },
  },
  {
    id: 'sst-geo-physical-features',
    subjectId: 'social-science',
    chapterNumber: 2,
    subDiscipline: 'Geography',
    title: { en: 'Physical Features of India & Drainage', hi: 'भारत का भौतिक स्वरूप एवं अपवाह तंत्र' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'NCERT Contemporary India–I Chapters 1–3 Geography: Location (IST 82°30′E), 6 Physiographic Divisions, Himalayan vs Peninsular Rivers, and complete CBSE Map Work.',
      hi: 'एनसीईआरटी ‘समकालीन भारत–1’ भूगोल अध्याय 1–3: भारत की स्थिति (82°30′E), 6 भौतिक विभाग, हिमालयी बनाम प्रायद्वीपीय नदियाँ एवं मानचित्र कार्य।',
    },
    exerciseNumbers: ['Geo Ch 2 Q1–Q6', 'Geo Ch 3 Q1–Q7', 'India Relief Map'],
    topics: [
      { en: 'The 6 Physiographic Divisions of India', hi: 'भारत के 6 प्रमुख भौतिक विभाग' },
      { en: 'Himadri, Himachal & Shiwalik Ranges', hi: 'हिमाद्रि, हिमाचल एवं शिवालिक श्रेणियाँ' },
      { en: 'Western Ghats vs Eastern Ghats', hi: 'पश्चिमी घाट बनाम पूर्वी घाट' },
      { en: 'Himalayan vs Peninsular Rivers', hi: 'हिमालयी बनाम प्रायद्वीपीय नदियाँ' },
    ],
    overview: {
      en: 'Explores India’s diverse landforms—from young fold Himalayan mountains and fertile Northern Plains to the ancient Deccan Plateau, Thar Desert, coastal plains, island groups, and river systems—paired with an interactive labelled physical relief map.',
      hi: 'भारत के विविध भू-आकृतिक विभागों—हिमालय पर्वत, उत्तरी मैदान, प्रायद्वीपीय पठार, थार मरुस्थल, तटीय मैदान, द्वीप समूह और नदी तंत्र का इंटरैक्टिव मानचित्र सहित अध्ययन।',
    },
    notes: [
      {
        heading: { en: 'Six Major Physiographic Divisions', hi: 'भारत के छह प्रमुख भौतिक विभाग' },
        points: [
          { en: '1. Himalayan Mountains: Three parallel ranges—Himadri (Inner/Greater, avg 6000m, Mt. Everest, Kanchenjunga), Himachal (Lesser, valleys like Kashmir/Kullu), and Shiwaliks (Outer, Duns like Dehra Dun).', hi: '1. हिमालय पर्वत: तीन समांतर श्रेणियाँ—हिमाद्रि (औसत 6000m), हिमाचल (कश्मीर/कुल्लू घाटियाँ), शिवालिक (दून घाटियाँ जैसे देहरादून)।' },
          { en: '2. Northern Plains: Formed by Indus, Ganga, and Brahmaputra alluvium (7 lakh sq. km); divided into Bhabar, Terai, Bhangar (old alluvium), and Khadar (new fertile alluvium).', hi: '2. उत्तरी मैदान: सिंधु, गंगा व ब्रह्मपुत्र के जलोढ़ निक्षेप से निर्मित; भाबर, तराई, भांगर (पुराना जलोढ़) व खादर (नया उपजाऊ जलोढ़)।' },
          { en: '3. Peninsular Plateau: Oldest crystalline landmass (Central Highlands + Deccan Plateau) bordered by continuous Western Ghats (highest peak Anai Mudi 2695m) and discontinuous Eastern Ghats (Mahendragiri 1501m).', hi: '3. प्रायद्वीपीय पठार: प्राचीनतम भू-भाग (मध्य उच्चभूमि + दक्कन पठार); पश्चिमी घाट सतत (अनाईमुडी 2695m) व पूर्वी घाट कटे-फटे (महेंद्रगिरि 1501m)।' },
          { en: '4–6: Indian Desert (Thar, river Luni), Coastal Plains (Konkan/Malabar on west; Northern Circar/Coromandel on east), and Islands (Lakshadweep coral islands & Andaman-Nicobar volcanic arc).', hi: '4–6: थार मरुस्थल (लूनी नदी), तटीय मैदान (कोंकण/मालाबार व कोरोमंडल), और द्वीप समूह (लक्षद्वीप प्रवाल द्वीप व अंडमान-निकोबार)।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Bhangar vs Khadar', hi: 'भांगर बनाम खादर' },
        meaning: { en: 'Bhangar is older alluvial soil above floodplains containing calcareous kankar; Khadar is younger, renewed fertile flood-plain alluvium ideal for intensive farming.', hi: 'भांगर पुराना जलोढ़ है जिसमें कंकड़ होते हैं; खादर बाढ़ के मैदानों का नया व अत्यंत उपजाऊ जलोढ़ है।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Geo Ch 2 Q4',
        question: { en: 'Distinguish between the Western Ghats and the Eastern Ghats (4 points).', hi: 'पश्चिमी घाट और पूर्वी घाट में 4 प्रमुख अंतर बताइए।' },
        steps: [
          { en: '1. Continuity: Western Ghats are continuous and crossed only through passes (Thal, Bhor, Pal Ghats) | Eastern Ghats are discontinuous and dissected by rivers.', hi: '1. निरंतरता: पश्चिमी घाट सतत हैं जिन्हें केवल दर्रों से पार किया जाता है | पूर्वी घाट नदियों द्वारा कटे-फटे हैं।' },
          { en: '2. Elevation: Western Ghats are higher (900–1600 m) | Eastern Ghats are lower (avg 600 m).', hi: '2. ऊँचाई: पश्चिमी घाट अधिक ऊँचे (900–1600 m) | पूर्वी घाट कम ऊँचे (औसत 600 m)।' },
          { en: '3. Highest Peak: Anai Mudi (2695 m) in Western Ghats | Mahendragiri (1501 m) in Eastern Ghats.', hi: '3. सर्वोच्च शिखर: पश्चिमी घाट में अनाईमुडी (2695 m) | पूर्वी घाट में महेंद्रगिरि (1501 m)।' },
          { en: '4. Rainfall: Western Ghats cause heavy orographic monsoon rainfall on the west coast | Eastern Ghats receive comparatively less rainfall.', hi: '4. वर्षा: पश्चिमी घाट पर भारी पर्वतीय वर्षा होती है | पूर्वी घाट पर अपेक्षाकृत कम वर्षा होती है।' },
        ],
        finalAnswer: { en: 'Western Ghats are taller, continuous & wetter; Eastern Ghats are lower, broken by delta rivers.', hi: 'पश्चिमी घाट ऊँचे, सतत व अधिक वर्षा वाले हैं; पूर्वी घाट कम ऊँचे व नदियों द्वारा विभाजित हैं।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Name the Standard Meridian of India passing through Mirzapur (UP).', hi: 'भारत की मानक याम्योत्तर रेखा कौन-सी है जो मिर्ज़ापुर (उ.प्र.) से गुजरती है?' },
        a: { en: '82°30′ East longitude (Indian Standard Time = GMT + 5:30).', hi: '82°30′ पूर्वी देशांतर (IST = GMT + 5 घंटे 30 मिनट)।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'Give three differences between Himalayan Rivers and Peninsular Rivers.', hi: 'हिमालयी नदियों और प्रायद्वीपीय नदियों में तीन अंतर लिखिए।' },
        a: { en: '1) Himalayan rivers (Ganga, Indus, Brahmaputra) are perennial (snow + rain fed), whereas Peninsular rivers (Godavari, Krishna, Kaveri) are seasonal (rain fed). 2) Himalayan rivers have long courses and form deep gorges & meanders; Peninsular rivers have shorter, shallower courses. 3) Narmada & Tapi flow west into Arabian Sea via estuaries; most others flow east into Bay of Bengal forming deltas.', hi: '1) हिमालयी नदियाँ बारहमासी हैं (बर्फ व वर्षा से पोषित), जबकि प्रायद्वीपीय नदियाँ मौसमी हैं। 2) हिमालयी नदियाँ लंबी व गहरे गॉर्ज बनाती हैं; प्रायद्वीपीय नदियाँ छोटी व उथली होती हैं। 3) नर्मदा-तापी पश्चिम की ओर ज्वारनदमुख बनाती हैं।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'Explain how the diverse physical features of India complement each other economically.', hi: 'स्पष्ट कीजिए कि भारत के विविध भौतिक विभाग आर्थिक रूप से एक-दूसरे के पूरक कैसे हैं?' },
        a: { en: '1) Himalayas are major sources of perennial water and forest wealth. 2) Northern Plains are the granaries of India supporting dense agriculture. 3) Peninsular Plateau is a storehouse of minerals (coal, iron, mica) powering industrialization. 4) Coastal Regions and Islands provide sites for ports, fishing, and maritime trade.', hi: '1) हिमालय जल और वन संपदा का स्रोत है। 2) उत्तरी मैदान देश के अन्न भंडार हैं। 3) प्रायद्वीपीय पठार खनिजों का भंडार है जो उद्योगों का आधार है। 4) तटीय क्षेत्र व द्वीप मत्स्य पालन और बंदरगाह व्यापार के प्रमुख केंद्र हैं।' },
      },
    ],
    mcqs: [
      {
        id: 'sst-g2-q1',
        question: { en: 'Which is the highest peak in the Western Ghats?', hi: 'पश्चिमी घाट का सर्वोच्च शिखर कौन-सा है?' },
        options: [
          { en: 'Mahendragiri', hi: 'महेंद्रगिरि' },
          { en: 'Anai Mudi', hi: 'अनाईमुडी' },
          { en: 'Kanchenjunga', hi: 'कंचनजंगा' },
          { en: 'Doda Betta', hi: 'दोदाबेट्टा' },
        ],
        correctIndex: 1,
        explanation: { en: 'Anai Mudi (2,695 m) in Kerala is the highest peak of the Western Ghats and Peninsular India.', hi: 'अनाईमुडी (2,695 m) पश्चिमी घाट और दक्षिण भारत की सबसे ऊँची चोटी है।' },
      },
      {
        id: 'sst-g2-q2',
        question: { en: 'Which Peninsular river is known as the "Dakshin Ganga"?', hi: 'किस प्रायद्वीपीय नदी को ‘दक्षिण गंगा’ कहा जाता है?' },
        options: [
          { en: 'Narmada', hi: 'नर्मदा' },
          { en: 'Krishna', hi: 'कृष्णा' },
          { en: 'Godavari', hi: 'गोदावरी' },
          { en: 'Kaveri', hi: 'कावेरी' },
        ],
        correctIndex: 2,
        explanation: { en: 'Godavari (~1500 km) is the largest Peninsular river basin and is called Dakshin Ganga.', hi: 'गोदावरी (लगभग 1500 km) सबसे बड़ी प्रायद्वीपीय नदी होने के कारण ‘दक्षिण गंगा’ कहलाती है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The only large river flowing through the Indian (Thar) Desert is ________.', hi: 'भारतीय मरुस्थल (थार) की एकमात्र बड़ी नदी ________ है।' },
        answer: { en: 'Luni', hi: 'लूनी' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'Narmada and Tapi flow eastward into the Bay of Bengal.', hi: 'नर्मदा और तापी पूर्व की ओर बंगाल की खाड़ी में गिरती हैं।' },
        isTrue: false,
        reason: { en: 'False — Narmada and Tapi flow westward through rift valleys into the Arabian Sea.', hi: 'असत्य — नर्मदा और तापी भ्रंश घाटियों से होकर पश्चिम की ओर अरब सागर में गिरती हैं।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / RBSE 2024',
        marks: 4,
        question: { en: 'Why is there a two-hour time lag between Gujarat and Arunachal Pradesh, yet watches show the same time?', hi: 'गुजरात से अरुणाचल प्रदेश के स्थानीय समय में दो घंटे का अंतर है, फिर भी घड़ियाँ एक ही समय क्यों दिखाती हैं?' },
        answer: { en: 'India spans nearly 30° of longitude (68°7′E to 97°25′E). Since Earth rotates 15° per hour (4 min/degree), 30° = 120 min (2 hours). To avoid confusion, time along the Standard Meridian (82°30′E, Mirzapur) is adopted as uniform IST across the entire country.', hi: 'भारत का देशांतरीय विस्तार लगभग 30° है (1° = 4 मिनट, अतः 30° = 2 घंटे)। पूरे देश में एकरूपता के लिए 82°30′ पूर्वी देशांतर के समय को भारतीय मानक समय (IST) माना गया है।' },
      },
    ],
    mapQuestions: [
      {
        location: { en: 'K2 (Godwin Austen) & Kanchenjunga', hi: 'K2 एवं कंचनजंगा' },
        question: { en: 'Locate the highest Himalayan peak situated entirely in India.', hi: 'भारत में स्थित हिमालय की सर्वोच्च चोटी चिह्नित कीजिए।' },
        answer: { en: 'Kanchenjunga (8,598 m) located on the Sikkim–Nepal border.', hi: 'कंचनजंगा (8,598 m), सिक्किम में स्थित।' },
      },
      {
        location: { en: 'Deccan Plateau & Chota Nagpur Plateau', hi: 'दक्कन का पठार एवं छोटानागपुर पठार' },
        question: { en: 'Which plateau region in eastern India is renowned for rich iron and coal deposits?', hi: 'पूर्वी भारत का कौन-सा पठारी क्षेत्र लौह अयस्क और कोयला भंडार के लिए प्रसिद्ध है?' },
        answer: { en: 'Chota Nagpur Plateau (Jharkhand and adjoining states).', hi: 'छोटानागपुर का पठार (झारखंड व निकटवर्ती क्षेत्र)।' },
      },
    ],
    visualAidId: 'sst-india-relief',
    mindMap: {
      center: { en: 'India Geography', hi: 'भारत का भूगोल' },
      branches: [
        { label: { en: 'Mountains', hi: 'पर्वत' }, color: 'purple', items: [{ en: 'Himadri, Himachal, Shiwaliks', hi: 'हिमाद्रि, हिमाचल, शिवालिक' }] },
        { label: { en: 'Plains & Desert', hi: 'मैदान व मरुस्थल' }, color: 'green', items: [{ en: 'Indus-Ganga-Brahmaputra & Thar', hi: 'उत्तरी मैदान एवं थार मरुस्थल' }] },
        { label: { en: 'Plateau & Ghats', hi: 'पठार व घाट' }, color: 'orange', items: [{ en: 'Deccan, Western & Eastern Ghats', hi: 'दक्कन, पश्चिमी व पूर्वी घाट' }] },
        { label: { en: 'Drainage', hi: 'अपवाह तंत्र' }, color: 'blue', items: [{ en: 'Himalayan (Perennial) vs Peninsular (Seasonal)', hi: 'हिमालयी (बारहमासी) बनाम प्रायद्वीपीय (मौसमी)' }] },
      ],
    },
  },
  {
    id: 'sst-civics-economics-core',
    subjectId: 'social-science',
    chapterNumber: 3,
    subDiscipline: 'Political Science & Economics',
    title: { en: 'Constitutional Design, Democracy & Economics (Palampur & Poverty)', hi: 'संविधान निर्माण, लोकतंत्र एवं अर्थशास्त्र (पालमपुर व निर्धनता)' },
    boards: ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'],
    boardSpecificNote: {
      en: 'Covers Democratic Politics–I (Democracy, Constitutional Design, Electoral Politics, Institutions) and Economics (Village Palampur, People as Resource, Poverty as a Challenge).',
      hi: 'लोकतांत्रिक राजनीति–1 (लोकतंत्र, संविधान निर्माण, चुनावी राजनीति) एवं अर्थशास्त्र (पालमपुर गाँव, संसाधन के रूप में लोग, निर्धनता)।',
    },
    exerciseNumbers: ['Civics Ch 1–3', 'Economics Ch 1–3'],
    topics: [
      { en: 'Features of Democracy & Indian Preamble Values', hi: 'लोकतंत्र की विशेषताएँ व भारतीय संविधान की प्रस्तावना' },
      { en: 'Electoral Politics & Independent Judiciary', hi: 'चुनावी राजनीति एवं स्वतंत्र न्यायपालिका' },
      { en: 'Four Factors of Production (Village Palampur)', hi: 'उत्पादन के चार कारक (पालमपुर गाँव)' },
      { en: 'Human Capital, Unemployment & Poverty Line', hi: 'मानव पूँजी, बेरोजगारी एवं निर्धनता रेखा' },
    ],
    overview: {
      en: 'Explains how democratic constitutions safeguard citizen rights, how Indian elections and Parliament function, and how land, labour, physical capital, and human capital drive rural and national economic growth.',
      hi: 'लोकतांत्रिक संविधान, भारतीय चुनाव प्रणाली, संसद-न्यायपालिका तथा अर्थशास्त्र के चार उत्पादन कारकों, मानव पूँजी और निर्धनता उन्मूलन कार्यक्रमों का स्पष्ट विश्लेषण।',
    },
    notes: [
      {
        heading: { en: 'Civics & Economics Core Concepts', hi: 'नागरिक शास्त्र व अर्थशास्त्र के मुख्य बिंदु' },
        points: [
          { en: 'Indian Constitution: Drafted by the Constituent Assembly (President: Dr. Rajendra Prasad; Drafting Committee Chairman: Dr. B.R. Ambedkar). Adopted on 26 Nov 1949, enforced on 26 Jan 1950.', hi: 'भारतीय संविधान: संविधान सभा (अध्यक्ष: डॉ. राजेंद्र प्रसाद; प्रारूप समिति अध्यक्ष: डॉ. बी.आर. आंबेडकर) द्वारा 26 नवंबर 1949 को अंगीकृत व 26 जनवरी 1950 को लागू।' },
          { en: 'Preamble Keywords: Sovereign, Socialist, Secular, Democratic, Republic, Justice, Liberty, Equality, Fraternity.', hi: 'प्रस्तावना के मूल शब्द: संपूर्ण प्रभुत्व-संपन्न, समाजवादी, पंथनिरपेक्ष, लोकतांत्रिक, गणराज्य, न्याय, स्वतंत्रता, समता, बंधुता।' },
          { en: 'Four Factors of Production (Palampur): (1) Land, (2) Labour, (3) Physical Capital (Fixed capital like tools/machines + Working capital like raw materials/money), (4) Human Capital (knowledge & enterprise).', hi: 'उत्पादन के 4 कारक: (1) भूमि, (2) श्रम, (3) भौतिक पूँजी (स्थायी व कार्यशील पूँजी), (4) मानव पूँजी (ज्ञान व उद्यम)।' },
          { en: 'Anti-Poverty Programmes: MGNREGA (2005 — 100 days guaranteed wage employment), PMRY, REGP, AAY.', hi: 'निर्धनता निवारण कार्यक्रम: मनरेगा (MGNREGA 2005 — 100 दिनों का सुनिश्चित रोजगार), PMRY, अंत्योदय अन्न योजना।' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Disguised Unemployment', hi: 'प्रच्छन्न (छिपी) बेरोजगारी' },
        meaning: { en: 'A situation common in Indian agriculture where more people are working on a plot than required; removing extra workers does not reduce output.', hi: 'कृषि में पाई जाने वाली स्थिति जहाँ आवश्यकता से अधिक लोग काम में लगे रहते हैं और अतिरिक्त लोगों को हटाने पर उत्पादन कम नहीं होता।' },
      },
      {
        term: { en: 'Universal Adult Franchise', hi: 'सार्वभौमिक वयस्क मताधिकार' },
        meaning: { en: 'Every Indian citizen aged 18 years or above has the right to vote without discrimination of caste, religion, gender, or wealth.', hi: '18 वर्ष या अधिक आयु के प्रत्येक भारतीय नागरिक को बिना किसी भेदभाव के मतदान का अधिकार।' },
      },
    ],
    workedSolutions: [
      {
        exerciseRef: 'Economics Ch 1 Q5',
        question: { en: 'Explain the difference between Fixed Capital and Working Capital with examples from Village Palampur.', hi: 'पालमपुर गाँव के उदाहरणों सहित स्थायी पूँजी और कार्यशील पूँजी में अंतर स्पष्ट कीजिए।' },
        steps: [
          { en: '1. Fixed Capital: Assets used repeatedly in production over many years. Examples: Tractors, tube wells, ploughs, generators, buildings.', hi: '1. स्थायी पूँजी: जिनका उपयोग उत्पादन में कई वर्षों तक होता है। उदाहरण: ट्रैक्टर, नलकूप, हल, मशीनें, भवन।' },
          { en: '2. Working Capital: Inputs used up completely during a single production cycle. Examples: Raw materials (seeds, yarn, clay) and cash in hand for wages/bills.', hi: '2. कार्यशील पूँजी: जो उत्पादन प्रक्रिया में एक बार में ही समाप्त हो जाती है। उदाहरण: कच्चा माल (बीज, सूत, मिट्टी) व नकद मुद्रा।' },
        ],
        finalAnswer: { en: 'Fixed capital lasts multiple years (machines); working capital is consumed in one cycle (raw materials & cash).', hi: 'स्थायी पूँजी दीर्घकालिक होती है; कार्यशील पूँजी एक उत्पादन चक्र में व्यय हो जाती है।' },
      },
    ],
    vsaQuestions: [
      {
        q: { en: 'Who was the Chairman of the Drafting Committee of the Indian Constitution?', hi: 'भारतीय संविधान की प्रारूप समिति के अध्यक्ष कौन थे?' },
        a: { en: 'Dr. Bhimrao Ramji Ambedkar.', hi: 'डॉ. भीमराव रामजी आंबेडकर।' },
      },
    ],
    saQuestions: [
      {
        q: { en: 'How does investment in education and health turn population into Human Capital?', hi: 'शिक्षा और स्वास्थ्य में निवेश जनसंख्या को मानव पूँजी में कैसे बदलता है?' },
        a: { en: 'Education builds technical skills, literacy, and innovation, while healthcare increases stamina and productivity. Educated and healthy citizens earn higher incomes and contribute more to national GDP (just like Japan invested heavily in human resources).', hi: 'शिक्षा कौशल व नवाचार बढ़ाती है और स्वास्थ्य कार्यक्षमता बढ़ाता है। शिक्षित व स्वस्थ नागरिक अधिक आय अर्जित करते हैं और देश के विकास में योगदान देते हैं (जैसे जापान का उदाहरण)।' },
      },
    ],
    laQuestions: [
      {
        q: { en: 'What makes elections in India truly democratic? Give five concrete reasons.', hi: 'भारत में चुनावों को वास्तव में लोकतांत्रिक क्या बनाता है? पाँच ठोस कारण दीजिए।' },
        a: { en: '1) Independent Election Commission (EC) with power to enforce the Model Code of Conduct and order re-polls. 2) Universal Adult Franchise (18+ years, one vote one value). 3) Regular elections every 5 years with real choice among competing parties. 4) High voter turnout among poor & underprivileged groups. 5) Peaceful acceptance of election outcomes by losing ruling parties.', hi: '1) स्वतंत्र व शक्तिशाली चुनाव आयोग। 2) सार्वभौमिक वयस्क मताधिकार (एक व्यक्ति, एक वोट, एक मोल)। 3) प्रत्येक 5 वर्ष में नियमित व स्वतंत्र चुनाव। 4) जनता की व्यापक भागीदारी। 5) चुनाव परिणामों की शांतिपूर्ण स्वीकृति।' },
      },
    ],
    mcqs: [
      {
        id: 'sst-ce-q1',
        question: { en: 'Which of the following is an example of Working Capital?', hi: 'निम्नलिखित में से कौन कार्यशील पूँजी का उदाहरण है?' },
        options: [
          { en: 'Tractor', hi: 'ट्रैक्टर' },
          { en: 'Tube well', hi: 'नलकूप' },
          { en: 'Raw materials and cash in hand', hi: 'कच्चा माल और नकद मुद्रा' },
          { en: 'Factory building', hi: 'कारखाने की इमारत' },
        ],
        correctIndex: 2,
        explanation: { en: 'Raw materials and money in hand are consumed during production, making them working capital.', hi: 'कच्चा माल व नकद मुद्रा उत्पादन के दौरान उपयोग में समाप्त हो जाते हैं, अतः यह कार्यशील पूँजी है।' },
      },
      {
        id: 'sst-ce-q2',
        question: { en: 'How many days of guaranteed rural wage employment does MGNREGA (2005) provide per household per year?', hi: 'मनरेगा (2005) प्रत्येक ग्रामीण परिवार को वर्ष में कितने दिनों के सुनिश्चित रोजगार की गारंटी देता है?' },
        options: [
          { en: '50 days', hi: '50 दिन' },
          { en: '100 days', hi: '100 दिन' },
          { en: '150 days', hi: '150 दिन' },
          { en: '200 days', hi: '200 दिन' },
        ],
        correctIndex: 1,
        explanation: { en: 'MGNREGA guarantees 100 days of wage employment per year to every rural household.', hi: 'मनरेगा प्रति वर्ष प्रत्येक ग्रामीण परिवार को 100 दिनों का सुनिश्चित रोजगार प्रदान करता है।' },
      },
    ],
    fillBlanks: [
      {
        sentence: { en: 'The Constitution of India came into effect on ________.', hi: 'भारत का संविधान ________ को लागू हुआ।' },
        answer: { en: '26 January 1950', hi: '26 जनवरी 1950' },
      },
    ],
    trueFalse: [
      {
        statement: { en: 'The Election Commission of India works under the direct control of the Prime Minister.', hi: 'भारत का चुनाव आयोग प्रधानमंत्री के प्रत्यक्ष नियंत्रण में कार्य करता है।' },
        isTrue: false,
        reason: { en: 'False — The Election Commission is an independent constitutional authority like the Judiciary.', hi: 'असत्य — चुनाव आयोग न्यायपालिका की तरह एक स्वतंत्र संवैधानिक संस्था है।' },
      },
    ],
    examPyqs: [
      {
        boardAndYear: 'CBSE 2024 / UP Board 2024',
        marks: 3,
        question: { en: 'What is Multiple Cropping? How did Green Revolution help farmers in Palampur?', hi: 'बहुविध फसल प्रणाली क्या है? हरित क्रांति ने पालमपुर के किसानों की कैसे मदद की?' },
        answer: { en: 'Growing more than one crop on the same piece of land during a year (e.g., Jowar/Bajra in Kharif, Wheat in Rabi, Potato in between) is Multiple Cropping. Green Revolution introduced HYV seeds, chemical fertilizers, and assured tubewell irrigation, raising wheat yields from 1300 kg/ha to 3200 kg/ha.', hi: 'एक वर्ष में एक ही भूमि पर एक से अधिक फसलें उगाना बहुविध फसल प्रणाली है। हरित क्रांति से HYV बीज, नलकूप सिंचाई व उर्वरकों द्वारा गेहूँ की उपज 1300 kg/हेक्टेयर से बढ़कर 3200 kg/हेक्टेयर हो गई।' },
      },
    ],
    visualAidId: 'sst-palampur-flow',
    mindMap: {
      center: { en: 'Civics & Economics', hi: 'नागरिक शास्त्र व अर्थशास्त्र' },
      branches: [
        { label: { en: 'Constitution', hi: 'संविधान' }, color: 'blue', items: [{ en: 'Preamble, Fundamental Rights, Dr. Ambedkar', hi: 'प्रस्तावना, मौलिक अधिकार, डॉ. आंबेडकर' }] },
        { label: { en: 'Institutions', hi: 'संस्थाएँ' }, color: 'purple', items: [{ en: 'Parliament, Executive, Independent Judiciary', hi: 'संसद, कार्यपालिका, स्वतंत्र न्यायपालिका' }] },
        { label: { en: 'Production', hi: 'उत्पादन कारक' }, color: 'green', items: [{ en: 'Land, Labour, Physical & Human Capital', hi: 'भूमि, श्रम, भौतिक व मानव पूँजी' }] },
        { label: { en: 'Development', hi: 'विकास' }, color: 'orange', items: [{ en: 'Education, Health & MGNREGA Poverty Relief', hi: 'शिक्षा, स्वास्थ्य एवं मनरेगा' }] },
      ],
    },
  },
];
