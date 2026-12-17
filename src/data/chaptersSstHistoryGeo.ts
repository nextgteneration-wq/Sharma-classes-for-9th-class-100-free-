import { BilingualText, BoardCode, Chapter } from '../types/curriculum';

const ALL_BOARDS: BoardCode[] = [
  'CBSE',
  'NCERT',
  'UP_BOARD',
  'RBSE',
  'MP_BOARD',
  'MAHA_BOARD',
  'BIHAR_BOARD',
];

export interface CompactChapterSeed {
  id: string;
  subjectId: string;
  chapterNumber: number;
  subDiscipline?: string;
  title: BilingualText;
  boardNote: BilingualText;
  overview: BilingualText;
  noteHeading: BilingualText;
  notePoints: BilingualText[];
  defTerm: BilingualText;
  defMeaning: BilingualText;
  workedRef?: string;
  workedQ: BilingualText;
  workedSteps: BilingualText[];
  workedAns: BilingualText;
  vsaQ: BilingualText;
  vsaA: BilingualText;
  saQ: BilingualText;
  saA: BilingualText;
  laQ: BilingualText;
  laA: BilingualText;
  mcqQ: BilingualText;
  mcqOptions: [BilingualText, BilingualText, BilingualText, BilingualText];
  mcqCorrect: 0 | 1 | 2 | 3;
  mcqExp: BilingualText;
  fbSentence: BilingualText;
  fbAnswer: BilingualText;
  tfStatement: BilingualText;
  tfIsTrue: boolean;
  tfReason: BilingualText;
  pyqQ: BilingualText;
  pyqA: BilingualText;
}

export function buildCompactChapter(s: CompactChapterSeed): Chapter {
  return {
    id: s.id,
    subjectId: s.subjectId,
    chapterNumber: s.chapterNumber,
    subDiscipline: s.subDiscipline,
    title: s.title,
    boards: ALL_BOARDS,
    boardSpecificNote: s.boardNote,
    exerciseNumbers: [s.workedRef || 'NCERT Exercises'],
    topics: [s.title, s.noteHeading],
    overview: s.overview,
    notes: [{ heading: s.noteHeading, points: s.notePoints }],
    definitions: [{ term: s.defTerm, meaning: s.defMeaning }],
    workedSolutions: [
      {
        exerciseRef: s.workedRef || 'NCERT Q1',
        question: s.workedQ,
        steps: s.workedSteps,
        finalAnswer: s.workedAns,
      },
    ],
    vsaQuestions: [{ q: s.vsaQ, a: s.vsaA }],
    saQuestions: [{ q: s.saQ, a: s.saA }],
    laQuestions: [{ q: s.laQ, a: s.laA }],
    mcqs: [
      {
        id: `${s.id}-mcq1`,
        question: s.mcqQ,
        options: s.mcqOptions,
        correctIndex: s.mcqCorrect,
        explanation: s.mcqExp,
      },
    ],
    fillBlanks: [{ sentence: s.fbSentence, answer: s.fbAnswer }],
    trueFalse: [{ statement: s.tfStatement, isTrue: s.tfIsTrue, reason: s.tfReason }],
    examPyqs: [{ boardAndYear: 'CBSE 2024', marks: 3, question: s.pyqQ, answer: s.pyqA }],
    mindMap: {
      center: s.title,
      branches: [
        { label: { en: 'Core Concept', hi: 'मुख्य अवधारणा' }, color: 'blue', items: [s.noteHeading, s.defTerm] },
        { label: { en: 'Exam Key', hi: 'परीक्षा बिंदु' }, color: 'orange', items: [s.vsaA, s.fbAnswer] },
      ],
    },
  };
}

export const SST_HISTORY_GEO_CHAPTERS: Chapter[] = [
  // History Ch 2
  buildCompactChapter({
    id: 'sst-hist-ch2-russian-revolution',
    subjectId: 'social-science',
    chapterNumber: 2,
    subDiscipline: 'History',
    title: { en: 'Socialism in Europe and the Russian Revolution', hi: 'यूरोप में समाजवाद एवं रूसी क्रांति' },
    boardNote: { en: 'NCERT History Ch 2: 1905 Bloody Sunday, 1917 Feb & Oct Revolutions, Lenin’s April Theses, Stalin’s Collectivisation.', hi: 'एनसीईआरटी इतिहास पाठ 2: खूनी रविवार (1905), 1917 की क्रांतियाँ, लेनिन की अप्रैल थीसिस व स्टालिन का सामूहीकरण।' },
    overview: { en: 'Trace socialist thought in Europe, fall of Tsar Nicholas II, and formation of the USSR.', hi: 'यूरोप में समाजवाद, ज़ार निकोलस द्वितीय के पतन और सोवियत संघ के निर्माण का अध्ययन।' },
    noteHeading: { en: '1917 Revolutions & April Theses', hi: '1917 की क्रांतियाँ और अप्रैल थीसिस' },
    notePoints: [
      { en: 'Bloody Sunday (1905): Firing on Father Gapon’s peaceful workers’ march sparked strikes and creation of the Duma.', hi: 'खूनी रविवार (1905): फादर गैपॉन के शांतिपूर्ण जुलूस पर गोलीबारी के बाद ड्यूमा का गठन हुआ।' },
      { en: 'Lenin’s April Theses (1917): End World War I, transfer land to peasants, and nationalise banks.', hi: 'लेनिन की अप्रैल थीसिस: विश्व युद्ध समाप्ति, किसानों को भूमि और बैंकों का राष्ट्रीयकरण।' },
    ],
    defTerm: { en: 'Bolsheviks & Kolkhoz', hi: 'बोल्शेविक और कोलखोज़' },
    defMeaning: { en: 'Bolsheviks were Lenin’s socialist party; Kolkhoz were Soviet collective farms created under Stalin.', hi: 'बोल्शेविक लेनिन का दल था; कोलखोज़ स्टालिन द्वारा बनाए गए सामूहिक खेत थे।' },
    workedQ: { en: 'Explain social and political conditions in Russia before 1905.', hi: '1905 से पहले रूस की सामाजिक व राजनीतिक दशाएँ बताइए।' },
    workedSteps: [
      { en: '85% population were peasants; factory workers endured 15-hour days and low wages.', hi: '85% जनता किसान थी; मज़दूरों को कम वेतन व 15 घंटे काम करना पड़ता था।' },
      { en: 'Tsar Nicholas II ruled autocratically without parliament; political parties were banned.', hi: 'ज़ार निकोलस द्वितीय निरंकुश था और राजनीतिक दल गैर-कानूनी थे।' },
    ],
    workedAns: { en: 'Tsarist autocracy, agrarian poverty, and worker exploitation ignited the Russian Revolution.', hi: 'ज़ारशाही निरंकुशता, कृषि गरीबी और श्रमिक शोषण से रूसी क्रांति हुई।' },
    vsaQ: { en: 'Who led the Bolshevik Party in October 1917?', hi: 'अक्टूबर 1917 में बोल्शेविक दल के नेता कौन थे?' },
    vsaA: { en: 'Vladimir Lenin.', hi: 'व्लादिमीर लेनिन।' },
    saQ: { en: 'State the three demands of Lenin’s April Theses.', hi: 'लेनिन की अप्रैल थीसिस की तीन माँगें लिखिए।' },
    saA: { en: 'End the war, transfer land to peasants, and nationalise all banks.', hi: 'युद्ध समाप्ति, किसानों को ज़मीन और बैंकों का राष्ट्रीयकरण।' },
    laQ: { en: 'Explain Stalin’s Collectivisation Programme (1929) and its consequences.', hi: 'स्टालिन के सामूहीकरण कार्यक्रम (1929) व परिणामों का वर्णन करें।' },
    laA: { en: 'To end grain shortages, Stalin eliminated wealthy Kulaks and forced peasants into collective farms (Kolkhoz). Peasants resisted by destroying livestock, leading to the 1930–33 famine.', hi: 'अनाज संकट दूर करने हेतु कुलकों को हटाकर किसानों को सामूहिक खेतों (कोलखोज़) में भेजा गया। विरोध में पशु नष्ट होने से 1930–33 का अकाल पड़ा।' },
    mcqQ: { en: 'The elected Russian Parliament formed after 1905 was called:', hi: '1905 के बाद बनी रूसी संसद का नाम था:' },
    mcqOptions: [{ en: 'Reichstag', hi: 'राइखस्टाग' }, { en: 'Duma', hi: 'ड्यूमा' }, { en: 'Senate', hi: 'सीनेट' }, { en: 'Diet', hi: 'डाइट' }],
    mcqCorrect: 1,
    mcqExp: { en: 'Tsar Nicholas II allowed an elected consultative parliament called the Duma.', hi: 'ज़ार ने ड्यूमा नामक परामर्शदाता संसद बनाई।' },
    fbSentence: { en: 'Wealthy Russian peasants were known as ______.', hi: 'रूस के संपन्न किसानों को ______ कहा जाता था।' },
    fbAnswer: { en: 'Kulaks', hi: 'कुलक (Kulaks)' },
    tfStatement: { en: 'Karl Marx advocated social control of property to end worker exploitation.', hi: 'कार्ल मार्क्स ने श्रमिक शोषण रोकने हेतु संपत्ति पर सामाजिक नियंत्रण की वकालत की।' },
    tfIsTrue: true,
    tfReason: { en: 'Marx argued private capital generates profit from workers’ labour.', hi: 'मार्क्स के अनुसार निजी पूँजी श्रमिकों के श्रम से मुनाफा कमाती है।' },
    pyqQ: { en: 'Differentiate between Liberals and Radicals in 19th-century Europe.', hi: '19वीं सदी के यूरोप में उदारवादी और रैडिकल विचारधारा में अंतर लिखें।' },
    pyqA: { en: 'Liberals favoured voting only for propertied men; Radicals supported majority rule and women’s voting rights.', hi: 'उदारवादी केवल संपत्तिधारी पुरुषों के मताधिकार के पक्ष में थे; रैडिकल बहुमत और महिला मताधिकार के समर्थक थे।' },
  }),

  // History Ch 3
  buildCompactChapter({
    id: 'sst-hist-ch3-nazism-hitler',
    subjectId: 'social-science',
    chapterNumber: 3,
    subDiscipline: 'History',
    title: { en: 'Nazism and the Rise of Hitler', hi: 'नात्सीवाद और हिटलर का उदय' },
    boardNote: { en: 'NCERT History Ch 3: Weimar Republic, Treaty of Versailles, Enabling Act 1933, Nazi Racial State & Holocaust.', hi: 'एनसीईआरटी इतिहास पाठ 3: वाइमर गणराज्य, वर्साय संधि, विशेषाधिकार अधिनियम 1933 और नात्सी विचारधारा।' },
    overview: { en: 'Understand Germany’s post-WWI crisis, Hitler’s rise to dictatorship, Nazi propaganda, and the Holocaust.', hi: 'प्रथम विश्व युद्ध के बाद जर्मनी के संकट, हिटलर की तानाशाही और नात्सी प्रचार तंत्र को समझें।' },
    noteHeading: { en: 'Weimar Crisis & Enabling Act (1933)', hi: 'वाइमर संकट और विशेषाधिकार अधिनियम (1933)' },
    notePoints: [
      { en: 'Treaty of Versailles (1919) stripped Germany of 13% land, colonies, army strength, and imposed £6 billion reparations.', hi: 'वर्साय की संधि (1919) ने जर्मनी से 13% भूभाग छीना और 6 अरब पाउंड जुर्माना लगाया।' },
      { en: 'Enabling Act (3 March 1933) granted Hitler dictatorial powers, banned opposition parties, and controlled media and courts.', hi: 'विशेषाधिकार अधिनियम (3 मार्च 1933) ने हिटलर को पूर्ण तानाशाही शक्तियाँ दीं।' },
    ],
    defTerm: { en: 'Lebensraum', hi: 'लेबेन्सराउम (जीवन परिधि)' },
    defMeaning: { en: 'Hitler’s geopolitical concept of acquiring new eastern territories for German settlement and resources.', hi: 'जर्मन आबादी के विस्तार हेतु पूर्वी यूरोप के क्षेत्रों पर कब्ज़ा करने की हिटलर की नीति।' },
    workedQ: { en: 'Describe the main weaknesses of the Weimar Republic.', hi: 'वाइमर गणराज्य की प्रमुख कमजोरियाँ बताइए।' },
    workedSteps: [
      { en: 'Proportional representation prevented any single party from getting a majority; Article 48 allowed presidential decrees.', hi: 'आनुपातिक प्रतिनिधित्व से अस्थिर गठबंधन सरकारें बनीं और अनुच्छेद 48 ने आपातकाल का दुरुपयोग बढ़ाया।' },
      { en: 'Blamed for Treaty of Versailles and devastated by 1923 hyperinflation and 1929 Great Depression.', hi: 'वर्साय संधि, 1923 की अतिमुद्रास्फीति और 1929 की महामंदी ने इसे कमजोर कर दिया।' },
    ],
    workedAns: { en: 'Constitutional defects (Article 48), Treaty of Versailles, and the 1929 Depression ruined Weimar democracy.', hi: 'अनुच्छेद 48, वर्साय संधि और 1929 की महामंदी ने वाइमर गणराज्य को विफल किया।' },
    vsaQ: { en: 'What was the German Parliament called?', hi: 'जर्मन संसद को क्या कहा जाता था?' },
    vsaA: { en: 'Reichstag.', hi: 'राइखस्टाग।' },
    saQ: { en: 'Explain the role of Jungvolk and Hitler Youth.', hi: 'जंगवोक और हिटलर यूथ संगठनों की भूमिका बताइए।' },
    saA: { en: 'Boys joined Jungvolk at age 10 and Hitler Youth at 14 to learn war worship, aggression, racism, and total loyalty to Hitler.', hi: '10 वर्ष में जंगवोक और 14 वर्ष में हिटलर यूथ में बच्चों को युद्ध, नस्लवाद और हिटलर के प्रति निष्ठा सिखाई जाती थी।' },
    laQ: { en: 'Explain key features of Nazi racial ideology and treatment of Jews.', hi: 'नात्सी नस्लीय विचारधारा और यहूदियों पर अत्याचार की व्याख्या करें।' },
    laA: { en: 'Nazis placed Nordic German Aryans at the top and Jews at the bottom of a racist hierarchy, misusing Darwin’s theory. Through Nuremberg Laws (1935), ghettos, and gas chambers (Holocaust), millions of Jews and minorities were murdered.', hi: 'नात्सियों ने नॉर्डिक आर्यों को सर्वश्रेष्ठ और यहूदियों को निम्नतम माना। न्यूरेमबर्ग कानून (1935) व गैस चैंबरों (होलोकॉस्ट) द्वारा लाखों यहूदियों का नरसंहार किया गया।' },
    mcqQ: { en: 'Hitler’s secret state police was known as:', hi: 'हिटलर की गुप्तचर राज्य पुलिस कहलाती थी:' },
    mcqOptions: [{ en: 'Duma', hi: 'ड्यूमा' }, { en: 'Gestapo', hi: 'गेस्टापो' }, { en: 'Bolshevik', hi: 'बोल्शेविक' }, { en: 'Jacobin', hi: 'जैकोबिन' }],
    mcqCorrect: 1,
    mcqExp: { en: 'Gestapo had extra-constitutional powers to detain and torture opponents.', hi: 'गेस्टापो के पास विरोधियों को बिना मुकदमे गिरफ्तार करने के अधिकार थे।' },
    fbSentence: { en: 'The Enabling Act was passed in Germany on 3 March ______.', hi: 'जर्मनी में विशेषाधिकार अधिनियम 3 मार्च ______ को पारित हुआ।' },
    fbAnswer: { en: '1933', hi: '1933' },
    tfStatement: { en: 'The 1929 Great Depression helped the Nazi Party gain massive electoral support.', hi: '1929 की महामंदी ने नात्सी पार्टी का जनाधार तेज़ी से बढ़ाया।' },
    tfIsTrue: true,
    tfReason: { en: 'Nazi vote share rose from 2.6% in 1928 to 37% in 1932.', hi: 'नात्सी मत प्रतिशत 2.6% से बढ़कर 37% हो गया।' },
    pyqQ: { en: 'What was Article 48 of the Weimar Constitution?', hi: 'वाइमर संविधान का अनुच्छेद 48 क्या था?' },
    pyqA: { en: 'It empowered the President to declare emergency, suspend civil rights, and rule by decree.', hi: 'यह राष्ट्रपति को आपातकाल लगाने, नागरिक अधिकार निलंबित करने और अध्यादेश से शासन की शक्ति देता था।' },
  }),

  // History Ch 4
  buildCompactChapter({
    id: 'sst-hist-ch4-forest-society',
    subjectId: 'social-science',
    chapterNumber: 4,
    subDiscipline: 'History',
    title: { en: 'Forest Society and Colonialism', hi: 'वन्य समाज एवं उपनिवेशवाद' },
    boardNote: { en: 'NCERT History Ch 4: Scientific Forestry, Indian Forest Act 1878, Bastar Rebellion (1910), Java Forests.', hi: 'एनसीईआरटी इतिहास पाठ 4: वैज्ञानिक वानिकी, भारतीय वन अधिनियम 1878, बस्तर विद्रोह (1910) और जावा।' },
    overview: { en: 'Examine colonial deforestation for railways and ships, Scientific Forestry, and tribal resistance in Bastar.', hi: 'रेलवे व नौसेना हेतु वन कटाई, वैज्ञानिक वानिकी और बस्तर के आदिवासी विद्रोह को समझें।' },
    noteHeading: { en: 'Scientific Forestry & Bastar Rebellion (1910)', hi: 'वैज्ञानिक वानिकी और बस्तर विद्रोह (1910)' },
    notePoints: [
      { en: 'Dietrich Brandis introduced Scientific Forestry: clearing natural forests to plant single commercial trees (teak/sal) in rows.', hi: 'डायट्रिच ब्रैंडिस ने प्राकृतिक वनों की जगह सागौन व साल की कतारबद्ध खेती (वैज्ञानिक वानिकी) लागू की।' },
      { en: '1878 Forest Act divided forests into Reserved, Protected, and Village categories, triggering the 1910 Bastar Rebellion under Gunda Dhur.', hi: '1878 वन अधिनियम ने वनों को आरक्षित, सुरक्षित व ग्रामीण श्रेणियों में बाँटा, जिससे 1910 में गुंडा धुर के नेतृत्व में बस्तर विद्रोह हुआ।' },
    ],
    defTerm: { en: 'Shifting Cultivation (Swidden)', hi: 'झूम / घुमंतू खेती' },
    defMeaning: { en: 'Traditional farming where forest patches are burnt and cultivated for 2–3 years before leaving fallow to regenerate.', hi: 'जंगल के हिस्से को काटकर व जलाकर कुछ वर्षों तक खेती कर पुनः खाली छोड़ने की परंपरागत विधि।' },
    workedQ: { en: 'Why did deforestation accelerate rapidly under British rule in India?', hi: 'ब्रिटिश शासन में भारत में वनों का विनाश तेज़ी से क्यों बढ़ा?' },
    workedSteps: [
      { en: 'Expansion of commercial crops (jute, cotton, sugar, wheat) and huge demand for railway sleepers (~1,800 sleepers per mile).', hi: 'व्यावसायिक फसलों का विस्तार और रेलवे स्लीपरों (लगभग 1,800 प्रति मील) की भारी माँग।' },
      { en: 'Export of Indian teak/sal for Royal Navy ships and clearing forests for tea, coffee, and rubber plantations.', hi: 'ब्रिटिश नौसेना के जहाज़ों हेतु सागौन लकड़ी और चाय-कॉफी बागानों के लिए वन कटाई।' },
    ],
    workedAns: { en: 'Railways, shipbuilding, plantations, and revenue-driven agriculture caused massive deforestation.', hi: 'रेलवे, जहाज़ निर्माण, बागानों और लगान आधारित खेती से वनों का तीव्र विनाश हुआ।' },
    vsaQ: { en: 'Where was the Imperial Forest Research Institute set up in 1906?', hi: '1906 में इंपीरियल फॉरेस्ट रिसर्च इंस्टीट्यूट कहाँ स्थापित हुआ?' },
    vsaA: { en: 'Dehradun.', hi: 'देहरादून।' },
    saQ: { en: 'Why did colonial foresters ban shifting cultivation?', hi: 'औपनिवेशिक वन अधिकारियों ने झूम खेती पर प्रतिबंध क्यों लगाया?' },
    saA: { en: 'They felt it prevented timber growth for railways, risked forest fires, and made land tax collection difficult.', hi: 'इससे रेलवे हेतु इमारती लकड़ी नहीं उग पाती थी, आग का खतरा था और लगान वसूली कठिन थी।' },
    laQ: { en: 'Explain the causes and outcome of the 1910 Bastar Rebellion.', hi: '1910 के बस्तर विद्रोह के कारण और परिणाम लिखिए।' },
    laA: { en: 'British plans to reserve 2/3rd of Bastar’s forests and ban hunting, shifting cultivation, and forest gathering sparked unity among tribal communities under Gunda Dhur. Though suppressed, forest reservation was suspended and later halved.', hi: 'बस्तर के दो-तिहाई वन आरक्षित करने व झूम खेती रोकने के विरुद्ध गुंडा धुर के नेतृत्व में आदिवासी विद्रोह हुआ। परिणामतः आरक्षण स्थगित हुआ और आरक्षित क्षेत्र आधा करना पड़ा।' },
    mcqQ: { en: 'Who led the 1910 Bastar Rebellion against colonial forest laws?', hi: '1910 के बस्तर विद्रोह के प्रमुख नेता कौन थे?' },
    mcqOptions: [{ en: 'Birsa Munda', hi: 'बिरसा मुंडा' }, { en: 'Gunda Dhur', hi: 'गुंडा धुर' }, { en: 'Sidhu Murmu', hi: 'सिद्धू मुर्मू' }, { en: 'Alluri Sitarama Raju', hi: 'अल्लूरी सीताराम राजू' }],
    mcqCorrect: 1,
    mcqExp: { en: 'Gunda Dhur of Nethanar village became the central figure of the 1910 Bastar revolt.', hi: 'नेथानार गाँव के गुंडा धुर बस्तर विद्रोह के प्रमुख नेता थे।' },
    fbSentence: { en: 'The Dutch forest labour exemption system in Java was called ______.', hi: 'जावा में डचों की निःशुल्क वन श्रम प्रणाली को ______ कहते थे।' },
    fbAnswer: { en: 'Blandongdiensten', hi: 'ब्लैंडोंगडिएन्स्टेन' },
    tfStatement: { en: 'Villagers were strictly barred from taking wood from Reserved Forests under the 1878 Act.', hi: '1878 के अधिनियम में ग्रामीणों का आरक्षित वनों से लकड़ी लेना पूर्णतः वर्जित था।' },
    tfIsTrue: true,
    tfReason: { en: 'Reserved forests were kept exclusively for commercial colonial timber.', hi: 'आरक्षित वन केवल सरकारी इमारती लकड़ी हेतु रखे गए थे।' },
    pyqQ: { en: 'Who was Dietrich Brandis?', hi: 'डायट्रिच ब्रैंडिस कौन थे?' },
    pyqA: { en: 'A German forest expert appointed as India’s first Inspector General of Forests who founded Indian Forest Service (1864).', hi: 'जर्मन वन विशेषज्ञ और भारत के प्रथम वन महानिरीक्षक जिन्होंने 1864 में भारतीय वन सेवा स्थापित की।' },
  }),

  // History Ch 5
  buildCompactChapter({
    id: 'sst-hist-ch5-pastoralists',
    subjectId: 'social-science',
    chapterNumber: 5,
    subDiscipline: 'History',
    title: { en: 'Pastoralists in the Modern World', hi: 'आधुनिक विश्व में चरवाहे' },
    boardNote: { en: 'NCERT History Ch 5: Gujjar Bakarwals, Gaddi, Dhangars, Raikas, Waste Land Rules, Criminal Tribes Act 1871 & Maasai.', hi: 'एनसीईआरटी इतिहास पाठ 5: गुज्जर बकरवाल, गद्दी, धनगर, राइका, परती भूमि नियम, अपराधी जनजाति अधिनियम व मासाई।' },
    overview: { en: 'Study seasonal migration of Indian and African pastoral communities and how colonial borders reshaped grazing.', hi: 'भारतीय व अफ्रीकी चरवाहा समुदायों के मौसमी प्रवास और औपनिवेशिक कानूनों के प्रभाव को समझें।' },
    noteHeading: { en: 'Indian Pastoralists & Maasai of Africa', hi: 'भारतीय चरवाहे और अफ्रीका के मासाई' },
    notePoints: [
      { en: 'Gujjar Bakarwals (J&K) and Gaddis (HP) move between winter Siwalik hills and summer high alpine meadows (Bugyals).', hi: 'गुज्जर बकरवाल (जम्मू-कश्मीर) व गद्दी (हिमाचल) सर्दियों में शिवालिक और गर्मियों में ऊँचे बुग्यालों की ओर जाते हैं।' },
      { en: 'Dhangars live in Maharashtra; Raikas herd camels/sheep in Rajasthan. In East Africa, Maasai lost 60% grazing land to colonial borders and game reserves.', hi: 'धनगर महाराष्ट्र और राइका राजस्थान के चरवाहे हैं। पूर्वी अफ्रीका में मासाई चरवाहों ने 60% चरागाह खो दिए।' },
    ],
    defTerm: { en: 'Bugyals', hi: 'बुग्याल' },
    defMeaning: { en: 'Vast natural high-altitude alpine meadows in the Himalayas grazed during summer.', hi: 'हिमालय के ऊँचे पर्वतीय भागों में स्थित प्राकृतिक घास के मैदान।' },
    workedQ: { en: 'Why do pastoral nomads migrate seasonally?', hi: 'घुमंतू चरवाहे मौसम के अनुसार प्रवास क्यों करते हैं?' },
    workedSteps: [
      { en: 'High mountains freeze under snow in winter, forcing descent to lower pastures; summer melts snow creating fresh green meadows.', hi: 'सर्दियों में ऊँचे पहाड़ बर्फ से ढक जाते हैं जबकि गर्मियों में हरी घास उगती है।' },
      { en: 'Movement prevents overgrazing and lets pastures regenerate naturally.', hi: 'प्रवास से चरागाहों की अतिचराई नहीं होती और वे पुनः पनप जाते हैं।' },
    ],
    workedAns: { en: 'Seasonal snow/monsoon cycles and sustainable pasture recovery drive pastoral migration.', hi: 'मौसमी बर्फबारी/मानसून चक्र और चरागाहों के पुनर्जनन हेतु प्रवास आवश्यक है।' },
    vsaQ: { en: 'Which Rajasthan pastoralists rear both camels and sheep?', hi: 'राजस्थान का कौन-सा चरवाहा समुदाय ऊँट और भेड़ पालता है?' },
    vsaA: { en: 'Raikas.', hi: 'राइका।' },
    saQ: { en: 'How did the Waste Land Rules impact pastoralists?', hi: 'परती भूमि नियमावली ने चरवाहों को कैसे प्रभावित किया?' },
    saA: { en: 'Colonial rulers treated uncultivated grazing lands as unproductive "waste" and gave them for agriculture, shrinking pastures drastically.', hi: 'अंग्रेज़ों ने चरागाहों को अनुत्पादक मानकर खेती हेतु बाँट दिया जिससे चरागाह सिमट गए।' },
    laQ: { en: 'How did Indian and Maasai pastoralists cope with colonial grazing restrictions?', hi: 'औपनिवेशिक पाबंदियों का सामना भारतीय और मासाई चरवाहों ने कैसे किया?' },
    laA: { en: 'They reduced herd size, found new grazing routes (Raikas shifted from Sindh to Haryana after 1947), richer pastoralists bought farmland, and poorer ones became wage labourers.', hi: 'उन्होंने पशुओं की संख्या कम की, नए चरागाह मार्ग खोजे (1947 के बाद राइका हरियाणा जाने लगे), संपन्न ने खेती अपनाई और गरीब मज़दूर बन गए।' },
    mcqQ: { en: 'Dhangars are an important pastoral community of:', hi: 'धनगर किस राज्य का चरवाहा समुदाय है?' },
    mcqOptions: [{ en: 'Rajasthan', hi: 'राजस्थान' }, { en: 'Maharashtra', hi: 'महाराष्ट्र' }, { en: 'Kashmir', hi: 'कश्मीर' }, { en: 'Bihar', hi: 'बिहार' }],
    mcqCorrect: 1,
    mcqExp: { en: 'Dhangars inhabit Maharashtra’s central plateau and migrate to Konkan in dry months.', hi: 'धनगर महाराष्ट्र के मध्य पठार के चरवाहे हैं।' },
    fbSentence: { en: 'The Criminal Tribes Act was passed by the British in ______.', hi: 'अंग्रेज़ों ने अपराधी जनजाति अधिनियम वर्ष ______ में पारित किया।' },
    fbAnswer: { en: '1871', hi: '1871' },
    tfStatement: { en: 'The Maasai live primarily in Kenya and Tanzania.', hi: 'मासाई मुख्यतः केन्या और तंज़ानिया में निवास करते हैं।' },
    tfIsTrue: true,
    tfReason: { en: 'Their traditional Maasailand was split across British Kenya and German Tanganyika (Tanzania).', hi: 'उनका चरागाह क्षेत्र केन्या और तंज़ानिया में बँट गया था।' },
    pyqQ: { en: 'Why did the British impose Grazing Tax?', hi: 'अंग्रेज़ों ने चराई कर क्यों लगाया?' },
    pyqA: { en: 'To raise colonial revenue by charging tax per animal entering grazing tracts via mandatory passes.', hi: 'चरागाह में प्रवेश करने वाले प्रत्येक पशु पर कर लगाकर औपनिवेशिक आय बढ़ाने हेतु।' },
  }),

  // Geography Ch 1 (Chapter 6 overall in SST)
  buildCompactChapter({
    id: 'sst-geo-ch1-india-size-location',
    subjectId: 'social-science',
    chapterNumber: 6,
    subDiscipline: 'Geography',
    title: { en: 'India – Size and Location', hi: 'भारत – आकार और स्थिति' },
    boardNote: { en: 'NCERT Geography Ch 1: Latitudes/Longitudes, Tropic of Cancer (23°30′N), IST (82°30′E Mirzapur), Area & Neighbours.', hi: 'एनसीईआरटी भूगोल पाठ 1: अक्षांश-देशांतर, कर्क रेखा (23°30′N), मानक समय (82°30′E मिर्ज़ापुर) व पड़ोसी देश।' },
    overview: { en: 'Locate India on the world map, understand the 2-hour Gujarat–Arunachal lag, and India’s Indian Ocean position.', hi: 'विश्व मानचित्र पर भारत की स्थिति, 2 घंटे के समय अंतर और हिंद महासागर में केंद्रीय महत्व को समझें।' },
    noteHeading: { en: 'Extent, Standard Meridian & Neighbours', hi: 'विस्तार, मानक याम्योत्तर और पड़ोसी देश' },
    notePoints: [
      { en: 'Mainland extent: 8°4′N–37°6′N and 68°7′E–97°25′E. Area = 3.28 million sq. km (7th largest, 2.4% world area).', hi: 'मुख्य भूमि: 8°4′N–37°6′N तथा 68°7′E–97°25′E। क्षेत्रफल = 32.8 लाख वर्ग किमी (विश्व में 7वाँ स्थान)।' },
      { en: 'Tropic of Cancer (23°30′N) crosses 8 states. 82°30′E (Mirzapur, UP) sets Indian Standard Time (IST = GMT + 5:30).', hi: 'कर्क रेखा 8 राज्यों से गुजरती है। 82°30′E (मिर्ज़ापुर, उ.प्र.) भारत की मानक याम्योत्तर है।' },
    ],
    defTerm: { en: 'Standard Meridian of India', hi: 'भारत की मानक याम्योत्तर' },
    defMeaning: { en: '82°30′E longitude passing through Mirzapur (UP) providing uniform time across India.', hi: 'मिर्ज़ापुर (उ.प्र.) से गुजरने वाली 82°30′E देशांतर रेखा जो पूरे भारत का मानक समय तय करती है।' },
    workedQ: { en: 'Why is there a 2-hour lag between Arunachal Pradesh and Gujarat, yet watches show the same time?', hi: 'अरुणाचल और गुजरात में 2 घंटे का अंतर होने पर भी घड़ियाँ एक ही समय क्यों दिखाती हैं?' },
    workedSteps: [
      { en: '30° longitudinal span × 4 min/degree = 120 minutes (2 hours) difference in local solar time.', hi: '30° देशांतर × 4 मिनट = 120 मिनट (2 घंटे) का स्थानीय समय अंतर।' },
      { en: 'India adopts the local time of central meridian 82°30′E uniformly as IST across all states.', hi: 'एकरूपता हेतु पूरे देश में 82°30′E (मिर्ज़ापुर) का समय मानक समय (IST) माना गया है।' },
    ],
    workedAns: { en: '30° span creates 2-hour solar lag; 82°30′E IST keeps all Indian clocks synchronised.', hi: '30° विस्तार से 2 घंटे का अंतर होता है; 82°30′E मानक समय सभी घड़ियों को एक रखता है।' },
    vsaQ: { en: 'Name the strait between India and Sri Lanka.', hi: 'भारत और श्रीलंका के बीच की जलसंधि कौन-सी है?' },
    vsaA: { en: 'Palk Strait and Gulf of Mannar.', hi: 'पाक जलसंधि और मन्नार की खाड़ी।' },
    saQ: { en: 'Why is day–night duration difference small in Kanniyakumari but large in Kashmir?', hi: 'कन्याकुमारी में दिन-रात का अंतर कम जबकि कश्मीर में अधिक क्यों है?' },
    saA: { en: 'Kanniyakumari (8°N) is near the Equator with vertical rays year-round; Kashmir (37°N) is far north with strong seasonal tilt.', hi: 'कन्याकुमारी विषुवत वृत्त के पास है जहाँ दिन-रात लगभग बराबर रहते हैं, जबकि कश्मीर दूर होने से बड़ा अंतर रहता है।' },
    laQ: { en: 'Explain the strategic significance of India’s central location in the Indian Ocean.', hi: 'हिंद महासागर में भारत की केंद्रीय स्थिति का महत्व समझाइए।' },
    laA: { en: 'The Deccan Peninsula connects India via sea routes with West Asia, Africa, and Europe (west) and East Asia (east). Its 7,516.6 km coastline and opening of Suez Canal (1869, cutting 7,000 km) enhanced maritime trade.', hi: 'दक्कन प्रायद्वीप भारत को पश्चिम में यूरोप-अफ्रीका और पूर्व में एशिया से समुद्री व्यापार द्वारा जोड़ता है। 7,516.6 किमी तटरेखा व 1869 में स्वेज़ नहर (7,000 किमी दूरी कम) से महत्व और बढ़ा।' },
    mcqQ: { en: 'Tropic of Cancer does NOT pass through:', hi: 'कर्क रेखा किस राज्य से नहीं गुजरती?' },
    mcqOptions: [{ en: 'Gujarat', hi: 'गुजरात' }, { en: 'Odisha', hi: 'ओडिशा' }, { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' }, { en: 'Tripura', hi: 'त्रिपुरा' }],
    mcqCorrect: 1,
    mcqExp: { en: 'Tropic of Cancer passes through 8 states; Odisha is south of it.', hi: 'ओडिशा कर्क रेखा के दक्षिण में स्थित है।' },
    fbSentence: { en: 'Opening of the ______ in 1869 cut India–Europe distance by 7,000 km.', hi: '1869 में ______ खुलने से भारत-यूरोप दूरी 7,000 किमी कम हुई।' },
    fbAnswer: { en: 'Suez Canal', hi: 'स्वेज़ नहर' },
    tfStatement: { en: 'Lakshadweep Islands lie in the Arabian Sea.', hi: 'लक्षद्वीप समूह अरब सागर में स्थित है।' },
    tfIsTrue: true,
    tfReason: { en: 'Lakshadweep is in the Arabian Sea; Andaman & Nicobar are in the Bay of Bengal.', hi: 'लक्षद्वीप अरब सागर में और अंडमान-निकोबार बंगाल की खाड़ी में हैं।' },
    pyqQ: { en: 'Name India’s island groups in the Arabian Sea and Bay of Bengal.', hi: 'अरब सागर व बंगाल की खाड़ी में स्थित भारतीय द्वीप समूहों के नाम लिखें।' },
    pyqA: { en: 'Arabian Sea: Lakshadweep; Bay of Bengal: Andaman and Nicobar Islands.', hi: 'अरब सागर: लक्षद्वीप; बंगाल की खाड़ी: अंडमान व निकोबार।' },
  }),

  // Geography Ch 3 (Chapter 8 overall in SST; Ch 7 Physical Features already exists)
  buildCompactChapter({
    id: 'sst-geo-ch3-drainage',
    subjectId: 'social-science',
    chapterNumber: 8,
    subDiscipline: 'Geography',
    title: { en: 'Drainage (River Systems of India)', hi: 'अपवाह (भारत की नदी प्रणालियाँ)' },
    boardNote: { en: 'NCERT Geography Ch 3: Himalayan Rivers (Indus, Ganga, Brahmaputra), Peninsular Rivers (Narmada, Tapi, Godavari, Krishna, Kaveri) & Lakes.', hi: 'एनसीईआरटी भूगोल पाठ 3: हिमालयी नदियाँ, प्रायद्वीपीय नदियाँ, झीलें और नदी संरक्षण।' },
    overview: { en: 'Compare perennial Himalayan rivers with seasonal Peninsular rivers, lakes, and river pollution control.', hi: 'सदानीरा हिमालयी नदियों और मौसमी प्रायद्वीपीय नदियों, झीलों व नदी संरक्षण का अध्ययन।' },
    noteHeading: { en: 'Himalayan vs Peninsular Rivers', hi: 'हिमालयी बनाम प्रायद्वीपीय नदियाँ' },
    notePoints: [
      { en: 'Himalayan rivers (Indus, Ganga, Brahmaputra) are perennial, glacier + rain fed, forming meanders, ox-bow lakes, and Sundarban Delta.', hi: 'हिमालयी नदियाँ बारहमासी हैं तथा गॉर्ज, विसर्प, गोखुर झील व सुंदरबन डेल्टा बनाती हैं।' },
      { en: 'Peninsular rivers are seasonal: Godavari (Dakshin Ganga), Mahanadi, Krishna, Kaveri flow east forming deltas; Narmada & Tapi flow west through rift valleys forming estuaries.', hi: 'प्रायद्वीपीय नदियाँ मौसमी हैं: गोदावरी (दक्षिण गंगा), कृष्णा, कावेरी पूर्व की ओर डेल्टा बनाती हैं; नर्मदा व तापी पश्चिम में ज्वारनदमुख बनाती हैं।' },
    ],
    defTerm: { en: 'Water Divide', hi: 'जल विभाजक' },
    defMeaning: { en: 'An upland or mountain (like Ambala) separating two adjoining river drainage basins.', hi: 'कोई भी ऊँचा क्षेत्र (जैसे अंबाला) जो दो पड़ोसी नदी द्रोणियों को अलग करता है।' },
    workedQ: { en: 'Give three differences between Himalayan and Peninsular rivers.', hi: 'हिमालयी और प्रायद्वीपीय नदियों में तीन अंतर बताइए।' },
    workedSteps: [
      { en: '1) Himalayan are perennial (snow + rain); Peninsular are seasonal (rain-fed).', hi: '1) हिमालयी बारहमासी हैं; प्रायद्वीपीय मौसमी हैं।' },
      { en: '2) Himalayan have long courses with meanders/large deltas; Peninsular have shorter, shallower courses.', hi: '2) हिमालयी नदियों का मार्ग लंबा व गहरा है; प्रायद्वीपीय नदियाँ छोटी व उथली हैं।' },
    ],
    workedAns: { en: 'Himalayan rivers are perennial and longer; Peninsular rivers are seasonal and rain-dependent.', hi: 'हिमालयी नदियाँ बारहमासी व लंबी हैं; प्रायद्वीपीय नदियाँ मौसमी हैं।' },
    vsaQ: { en: 'Which river is called "Dakshin Ganga"?', hi: '"दक्षिण गंगा" किस नदी को कहते हैं?' },
    vsaA: { en: 'Godavari (longest Peninsular river, 1500 km).', hi: 'गोदावरी (प्रायद्वीपीय भारत की सबसे लंबी नदी)।' },
    saQ: { en: 'Explain the economic benefits of lakes.', hi: 'झीलों के आर्थिक लाभ लिखिए।' },
    saA: { en: 'Lakes regulate river flow, prevent floods, generate hydroelectricity, moderate climate, and promote fisheries and tourism.', hi: 'झीलें बाढ़ रोकती हैं, जलविद्युत उत्पन्न करती हैं, जलवायु को सम रखती हैं और पर्यटन बढ़ाती हैं।' },
    laQ: { en: 'Describe the Ganga River System from origin to sea.', hi: 'गंगा नदी तंत्र का उद्गम से समुद्र तक वर्णन कीजिए।' },
    laA: { en: 'Bhagirathi (Gangotri) and Alaknanda join at Devaprayag to form Ganga. Major tributaries include Yamuna, Ghaghara, Gandak, Kosi, Chambal, and Son. Joining Brahmaputra in Bangladesh, it forms the world’s largest Sundarban Delta.', hi: 'भागीरथी व अलकनंदा देवप्रयाग में मिलकर गंगा बनाती हैं। यमुना, घाघरा, गंडक, कोसी, चंबल व सोन इसकी सहायक नदियाँ हैं। अंततः यह ब्रह्मपुत्र के साथ सुंदरबन डेल्टा बनाती है।' },
    mcqQ: { en: 'India’s largest freshwater lake of tectonic origin is:', hi: 'विवर्तनिक क्रिया से बनी भारत की सबसे बड़ी मीठे पानी की झील है:' },
    mcqOptions: [{ en: 'Sambhar', hi: 'सांभर' }, { en: 'Wular', hi: 'वूलर' }, { en: 'Chilika', hi: 'चिल्का' }, { en: 'Pulicat', hi: 'पुलिकट' }],
    mcqCorrect: 1,
    mcqExp: { en: 'Wular Lake in Jammu & Kashmir is of tectonic origin.', hi: 'जम्मू-कश्मीर की वूलर झील विवर्तनिक क्रिया से बनी है।' },
    fbSentence: { en: 'In Tibet, the Brahmaputra is known as ______.', hi: 'तिब्बत में ब्रह्मपुत्र को ______ कहा जाता है।' },
    fbAnswer: { en: 'Tsang Po', hi: 'सांगपो' },
    tfStatement: { en: 'Narmada and Tapi flow westwards into the Arabian Sea.', hi: 'नर्मदा और तापी पश्चिम की ओर बहकर अरब सागर में गिरती हैं।' },
    tfIsTrue: true,
    tfReason: { en: 'Both flow through rift valleys and form estuaries on the west coast.', hi: 'दोनों भ्रंश घाटी से बहकर पश्चिमी तट पर ज्वारनदमुख बनाती हैं।' },
    pyqQ: { en: 'Name two saltwater and two freshwater lakes of India.', hi: 'भारत की दो खारे व दो मीठे पानी की झीलों के नाम लिखें।' },
    pyqA: { en: 'Saltwater: Sambhar, Chilika; Freshwater: Wular, Dal / Loktak.', hi: 'खारे पानी: सांभर, चिल्का; मीठे पानी: वूलर, डल।' },
  }),

  // Geography Ch 4 (Chapter 9 overall in SST)
  buildCompactChapter({
    id: 'sst-geo-ch4-climate',
    subjectId: 'social-science',
    chapterNumber: 9,
    subDiscipline: 'Geography',
    title: { en: 'Climate (Indian Monsoon)', hi: 'जलवायु (भारतीय मानसून)' },
    boardNote: { en: 'NCERT Geography Ch 4: 6 Climatic Controls, Advancing & Retreating Monsoon, Four Seasons, Monsoon as Unifying Bond.', hi: 'एनसीईआरटी भूगोल पाठ 4: 6 जलवायु नियंत्रक, भारतीय मानसून, चार ऋतुएँ व एकता का सूत्र।' },
    overview: { en: 'Learn why India has a monsoon climate, seasonal wind reversals, and regional rainfall distribution.', hi: 'भारतीय मानसून की कार्यप्रणाली, चार ऋतुओं और वर्षा वितरण को समझें।' },
    noteHeading: { en: 'Climatic Controls & Four Seasons', hi: 'जलवायु नियंत्रक और चार ऋतुएँ' },
    notePoints: [
      { en: '6 controls: Latitude, Altitude, Pressure & Winds, Distance from Sea, Ocean Currents, Relief.', hi: '6 नियंत्रक: अक्षांश, ऊँचाई, वायुदाब व पवन, समुद्र से दूरी, महासागरीय धाराएँ, उच्चावच।' },
      { en: '4 Seasons: Cold Weather (Nov–Feb), Hot Weather (Mar–May: Loo, Kaal Baisakhi), Advancing Monsoon (June–Sept), Retreating Monsoon (Oct–Nov).', hi: '4 ऋतुएँ: शीत, ग्रीष्म (लू, काल वैसाखी), वर्षा ऋतु (मानसून आगमन) और मानसून वापसी।' },
    ],
    defTerm: { en: 'Monsoon', hi: 'मानसून' },
    defMeaning: { en: 'Seasonal reversal in wind direction during a year, bringing heavy summer rainfall to India.', hi: 'वर्ष के दौरान पवनों की दिशा में मौसमी उत्क्रमण।' },
    workedQ: { en: 'Why does the Tamil Nadu coast receive rainfall in winter?', hi: 'तमिलनाडु तट पर शीत ऋतु में वर्षा क्यों होती है?' },
    workedSteps: [
      { en: 'In winter, North-East trade winds blow from land to sea (mostly dry over northern India).', hi: 'शीत ऋतु में उत्तर-पूर्वी व्यापारिक पवनें स्थल से समुद्र की ओर चलती हैं।' },
      { en: 'While crossing the Bay of Bengal, they pick up moisture and bring winter rain to the Tamil Nadu coast.', hi: 'बंगाल की खाड़ी पार करते समय ये नमी ग्रहण कर तमिलनाडु तट पर वर्षा करती हैं।' },
    ],
    workedAns: { en: 'NE trade winds pick moisture over the Bay of Bengal and rain over Tamil Nadu in winter.', hi: 'बंगाल की खाड़ी से नमी लेकर उत्तर-पूर्वी पवनें तमिलनाडु में शीतकालीन वर्षा करती हैं।' },
    vsaQ: { en: 'Which place receives the highest average rainfall in the world?', hi: 'विश्व में सर्वाधिक औसत वर्षा कहाँ होती है?' },
    vsaA: { en: 'Mawsynram (Meghalaya).', hi: 'मासिनराम (मेघालय)।' },
    saQ: { en: 'What are "Loo" and "Mango Showers"?', hi: '"लू" और "आम्र वर्षा" क्या हैं?' },
    saA: { en: 'Loo: hot dry summer winds in North India. Mango Showers: pre-monsoon showers in Kerala/Karnataka helping mangoes ripen.', hi: 'लू: उत्तर भारत की गर्म शुष्क पवनें। आम्र वर्षा: केरल-कर्नाटक में मानसून-पूर्व वर्षा जो आम पकाने में सहायक है।' },
    laQ: { en: 'Explain how the Monsoon acts as a unifying bond for India.', hi: 'मानसून पूरे भारत को एक सूत्र में कैसे बाँधता है?' },
    laA: { en: 'The seasonal rhythm of monsoon winds unifies Indian agriculture, flora, fauna, river supply, festivals, and livelihoods from north to south despite regional temperature differences.', hi: 'मानसून का लयबद्ध चक्र उत्तर से दक्षिण तक भारत के कृषि कैलेंडर, नदियों, वनस्पति, त्योहारों और जनजीवन को एक सूत्र में बाँधता है।' },
    mcqQ: { en: 'Bulk of rainfall in India (June–September) comes from:', hi: 'जून से सितंबर में भारत की अधिकांश वर्षा किससे होती है?' },
    mcqOptions: [{ en: 'Loo', hi: 'लू' }, { en: 'South-West Monsoon', hi: 'दक्षिण-पश्चिम मानसून' }, { en: 'Polar winds', hi: 'ध्रुवीय पवनें' }, { en: 'Easterlies', hi: 'पूर्वी पवनें' }],
    mcqCorrect: 1,
    mcqExp: { en: 'South-West Monsoon winds carry moisture from the Indian Ocean across India.', hi: 'दक्षिण-पश्चिम मानसूनी पवनें हिंद महासागर से आर्द्रता लाती हैं।' },
    fbSentence: { en: 'Violent summer thunderstorms in West Bengal are called ______.', hi: 'पश्चिम बंगाल में ग्रीष्मकालीन तीव्र तूफानों को ______ कहते हैं।' },
    fbAnswer: { en: 'Kaal Baisakhi', hi: 'काल वैसाखी' },
    tfStatement: { en: 'Western Rajasthan is dry partly because the Aravalli hills lie parallel to Arabian Sea winds.', hi: 'अरावली पहाड़ियों के अरब सागर पवनों के समांतर होने से पश्चिमी राजस्थान शुष्क है।' },
    tfIsTrue: true,
    tfReason: { en: 'Winds pass without mountain obstruction, causing very little rain.', hi: 'पवनें बिना अवरोध आगे निकल जाती हैं, अतः वर्षा कम होती है।' },
    pyqQ: { en: 'Define Coriolis Force.', hi: 'कोरिऑलिस बल की परिभाषा लिखिए।' },
    pyqA: { en: 'Apparent force caused by Earth’s rotation that deflects winds right in Northern Hemisphere and left in Southern Hemisphere.', hi: 'पृथ्वी के घूर्णन से उत्पन्न बल जो पवनों को उत्तरी गोलार्ध में दाईं और दक्षिणी गोलार्ध में बाईं ओर मोड़ता है।' },
  }),

  // Geography Ch 5 (Chapter 10 overall in SST)
  buildCompactChapter({
    id: 'sst-geo-ch5-vegetation-wildlife',
    subjectId: 'social-science',
    chapterNumber: 10,
    subDiscipline: 'Geography',
    title: { en: 'Natural Vegetation and Wildlife', hi: 'प्राकृतिक वनस्पति तथा वन्य प्राणी' },
    boardNote: { en: 'NCERT Geography Ch 5: 5 Forest Types (Evergreen, Deciduous, Thorn, Montane, Mangrove), Wildlife Protection Act 1972 & Biosphere Reserves.', hi: 'एनसीईआरटी भूगोल पाठ 5: 5 वन प्रकार, वन्यजीव संरक्षण अधिनियम 1972 और जीवमंडल निचय।' },
    overview: { en: 'Explore India’s five forest types, biodiversity heritage, and wildlife conservation programmes.', hi: 'भारत के पाँच प्रमुख वन प्रकार, जैव विविधता और वन्यजीव संरक्षण कार्यक्रमों का अध्ययन।' },
    noteHeading: { en: 'Five Forest Types & Wildlife Conservation', hi: 'पाँच वन प्रकार और वन्यजीव संरक्षण' },
    notePoints: [
      { en: '1) Tropical Evergreen (>200 cm: ebony, mahogany), 2) Tropical Deciduous (70–200 cm, widest: teak, sal), 3) Thorn (<70 cm: cactus, acacia), 4) Montane (pine, deodar), 5) Mangrove (Sundari trees).', hi: '1) सदाबहार (>200 cm: आबनूस, महोगनी), 2) पर्णपाती (70–200 cm, सर्वाधिक विस्तृत: सागौन, साल), 3) कँटीले, 4) पर्वतीय (देवदार), 5) मैंग्रोव (सुंदरी)।' },
      { en: 'Conservation: Wildlife Protection Act (1972), 18 Biosphere Reserves (Sundarbans, Nilgiri, Nanda Devi), Project Tiger & Project Rhino.', hi: 'संरक्षण: 1972 वन्यजीव अधिनियम, 18 जीवमंडल निचय (सुंदरबन, नीलगिरि, नंदा देवी) व प्रोजेक्ट टाइगर।' },
    ],
    defTerm: { en: 'Natural (Virgin) Vegetation', hi: 'प्राकृतिक (अक्षत) वनस्पति' },
    defMeaning: { en: 'Plant community growing naturally without human assistance or disturbance.', hi: 'बिना मानव सहायता के स्वतः उगने वाली वनस्पति।' },
    workedQ: { en: 'Distinguish between Tropical Evergreen and Tropical Deciduous forests.', hi: 'सदाबहार और पर्णपाती वनों में अंतर लिखिए।' },
    workedSteps: [
      { en: 'Evergreen grow in >200 cm rain and stay green year-round (ebony, mahogany).', hi: 'सदाबहार वन >200 cm वर्षा में वर्ष भर हरे रहते हैं (आबनूस, महोगनी)।' },
      { en: 'Deciduous grow in 70–200 cm rain, are India’s widest forests, and shed leaves 6–8 weeks in dry summer (teak, sal).', hi: 'पर्णपाती वन 70–200 cm वर्षा में भारत में सबसे विस्तृत हैं और गर्मियों में पत्ते गिराते हैं (सागौन, साल)।' },
    ],
    workedAns: { en: 'Evergreen stay green in >200 cm rain; Deciduous shed leaves in dry summer (70–200 cm).', hi: 'सदाबहार वर्ष भर हरे रहते हैं; पर्णपाती शुष्क ग्रीष्म में पत्ते गिराते हैं।' },
    vsaQ: { en: 'Where is the natural habitat of the Indian Lion?', hi: 'भारतीय सिंह का प्राकृतिक आवास कहाँ है?' },
    vsaA: { en: 'Gir Forest, Gujarat.', hi: 'गिर जंगल, गुजरात।' },
    saQ: { en: 'Why is India rich in flora and fauna?', hi: 'भारत में वनस्पति व जीवों की समृद्ध विविधता क्यों है?' },
    saA: { en: 'Due to diverse relief, varied soil types, wide climate/rainfall range, and sunlight variation.', hi: 'विविध धरातल, भिन्न मृदा, जलवायु-वर्षा की विविधता और सूर्य प्रकाश की अवधि के कारण।' },
    laQ: { en: 'Explain four government measures to conserve wildlife in India.', hi: 'भारत में वन्यजीव संरक्षण हेतु सरकार के चार कदम बताइए।' },
    laA: { en: '(1) 18 Biosphere Reserves, (2) Wildlife Protection Act 1972, (3) Project Tiger, Project Rhino & Bustard conservation, (4) National Parks, Wildlife Sanctuaries, and botanical garden grants.', hi: '(1) 18 जीवमंडल निचय, (2) वन्यजीव सुरक्षा अधिनियम 1972, (3) प्रोजेक्ट टाइगर व राइनो, (4) राष्ट्रीय उद्यान व अभयारण्य।' },
    mcqQ: { en: 'Which forest type is the most widespread in India?', hi: 'भारत में सबसे अधिक क्षेत्र में फैले वन कौन-से हैं?' },
    mcqOptions: [{ en: 'Mangrove', hi: 'मैंग्रोव' }, { en: 'Tropical Deciduous', hi: 'उष्णकटिबंधीय पर्णपाती' }, { en: 'Thorn', hi: 'कँटीले वन' }, { en: 'Alpine', hi: 'अल्पाइन' }],
    mcqCorrect: 1,
    mcqExp: { en: 'Tropical Deciduous (Monsoon) forests cover the largest area of India.', hi: 'उष्णकटिबंधीय पर्णपाती (मानसूनी) वन सर्वाधिक क्षेत्र में फैले हैं।' },
    fbSentence: { en: 'The Wildlife Protection Act was enacted in India in ______.', hi: 'भारत में वन्यजीव सुरक्षा अधिनियम ______ में लागू हुआ।' },
    fbAnswer: { en: '1972', hi: '1972' },
    tfStatement: { en: 'Royal Bengal Tiger is found in Sundarban Mangrove forests.', hi: 'रॉयल बंगाल टाइगर सुंदरबन मैंग्रोव वनों में पाया जाता है।' },
    tfIsTrue: true,
    tfReason: { en: 'Sundarbans delta is the famous habitat of the Royal Bengal Tiger.', hi: 'सुंदरबन डेल्टा रॉयल बंगाल टाइगर का प्रमुख आवास है।' },
    pyqQ: { en: 'Name any four Biosphere Reserves of India.', hi: 'भारत के चार जीवमंडल निचयों के नाम लिखें।' },
    pyqA: { en: 'Sundarbans, Nilgiri, Nanda Devi, and Gulf of Mannar.', hi: 'सुंदरबन, नीलगिरि, नंदा देवी और मन्नार की खाड़ी।' },
  }),

  // Geography Ch 6 (Chapter 11 overall in SST)
  buildCompactChapter({
    id: 'sst-geo-ch6-population',
    subjectId: 'social-science',
    chapterNumber: 11,
    subDiscipline: 'Geography',
    title: { en: 'Population', hi: 'जनसंख्या' },
    boardNote: { en: 'NCERT Geography Ch 6: Census, Population Density, Birth/Death Rate, Migration, Adolescents & NPP 2000.', hi: 'एनसीईआरटी भूगोल पाठ 6: जनगणना, घनत्व, जन्म-मृत्यु दर, प्रवास, किशोर व राष्ट्रीय जनसंख्या नीति 2000।' },
    overview: { en: 'Analyze population size, density, growth components, and National Population Policy 2000.', hi: 'जनसंख्या वितरण, घनत्व, वृद्धि के घटक और राष्ट्रीय जनसंख्या नीति 2000 का अध्ययन।' },
    noteHeading: { en: 'Population Density, Growth & NPP 2000', hi: 'जनसंख्या घनत्व, वृद्धि और NPP 2000' },
    notePoints: [
      { en: 'Three growth processes: Birth Rate, Death Rate, Migration. India 2011 density = 382/sq. km (Bihar highest 1,102; Arunachal lowest 17).', hi: 'तीन घटक: जन्म दर, मृत्यु दर, प्रवास। 2011 घनत्व = 382 व्यक्ति/वर्ग किमी (बिहार सर्वाधिक 1,102; अरुणाचल न्यूनतम 17)।' },
      { en: 'NPP 2000: Free education up to 14 years, IMR < 30, universal immunisation, delayed girl marriage, adolescent nutrition.', hi: 'NPP 2000: 14 वर्ष तक निःशुल्क शिक्षा, शिशु मृत्यु दर < 30, टीकाकरण व किशोर स्वास्थ्य पर बल।' },
    ],
    defTerm: { en: 'Census', hi: 'जनगणना' },
    defMeaning: { en: 'Official enumeration of population conducted every 10 years in India (first complete census in 1881).', hi: 'भारत में हर 10 वर्ष पर जनसंख्या की आधिकारिक गणना (प्रथम संपूर्ण जनगणना 1881)।' },
    workedQ: { en: 'Why has India’s rate of population growth been declining since 1981?', hi: '1981 से भारत की जनसंख्या वृद्धि दर में गिरावट क्यों आ रही है?' },
    workedSteps: [
      { en: 'Birth rates declined steadily due to higher female education, healthcare awareness, and family planning.', hi: 'महिला शिक्षा, स्वास्थ्य जागरूकता और परिवार नियोजन से जन्म दर लगातार घटी है।' },
      { en: 'Yet absolute additions remain large because India’s total base population is very large.', hi: 'फिर भी बड़े जनसंख्या आधार के कारण कुल संख्या में वृद्धि बनी रही।' },
    ],
    workedAns: { en: 'Rising literacy and birth control measures reduced birth rates steadily after 1981.', hi: 'बढ़ती साक्षरता व परिवार नियोजन से 1981 के बाद जन्म दर में निरंतर कमी आई।' },
    vsaQ: { en: 'Which Indian state has the lowest population density (2011)?', hi: '2011 में सबसे कम जनसंख्या घनत्व किस राज्य का था?' },
    vsaA: { en: 'Arunachal Pradesh (17 persons/sq. km).', hi: 'अरुणाचल प्रदेश (17 व्यक्ति/वर्ग किमी)।' },
    saQ: { en: 'Why are Northern Plains densely populated?', hi: 'उत्तरी मैदानों में जनसंख्या घनत्व अधिक क्यों है?' },
    saA: { en: 'Flat terrain, fertile alluvial soil, abundant water, and good transport/agriculture.', hi: 'समतल भूमि, उपजाऊ जलोढ़ मिट्टी, जल उपलब्धता और सुगम परिवहन के कारण।' },
    laQ: { en: 'State the key objectives of the National Population Policy (NPP) 2000.', hi: 'राष्ट्रीय जनसंख्या नीति (NPP) 2000 के प्रमुख उद्देश्य लिखिए।' },
    laA: { en: 'Free compulsory schooling up to age 14, lowering IMR below 30 per 1000 births, universal child immunisation, delaying marriage of girls, and improving adolescent health and nutrition.', hi: '14 वर्ष तक अनिवार्य निःशुल्क शिक्षा, शिशु मृत्यु दर 30 से नीचे लाना, सार्वभौमिक टीकाकरण, लड़कियों के विवाह की आयु बढ़ाना और किशोर पोषण सुधारना।' },
    mcqQ: { en: 'Adolescents belong to the age group of:', hi: 'किशोर किस आयु वर्ग में आते हैं?' },
    mcqOptions: [{ en: '5–12 years', hi: '5–12 वर्ष' }, { en: '10–19 years', hi: '10–19 वर्ष' }, { en: '18–25 years', hi: '18–25 वर्ष' }, { en: '0–14 years', hi: '0–14 वर्ष' }],
    mcqCorrect: 1,
    mcqExp: { en: 'Adolescents are grouped in the 10–19 year age bracket (about 1/5th of India’s population).', hi: 'किशोर 10 से 19 वर्ष के आयु वर्ग में गिने जाते हैं।' },
    fbSentence: { en: 'Most populous state of India (Census 2011) is ______.', hi: '2011 जनगणना के अनुसार भारत का सर्वाधिक जनसंख्या वाला राज्य ______ है।' },
    fbAnswer: { en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश' },
    tfStatement: { en: 'Internal migration changes the total population size of a nation.', hi: 'आंतरिक प्रवास देश की कुल जनसंख्या के आकार को बदलता है।' },
    tfIsTrue: false,
    tfReason: { en: 'Internal migration only redistributes population within the country.', hi: 'आंतरिक प्रवास केवल देश के भीतर वितरण बदलता है।' },
    pyqQ: { en: 'Distinguish between Push and Pull factors of migration.', hi: 'प्रवास के प्रतिकर्ष (Push) व अपकर्ष (Pull) कारकों में अंतर बताएँ।' },
    pyqA: { en: 'Push factors (rural poverty/unemployment) push people out; Pull factors (urban jobs/education) attract them to cities.', hi: 'प्रतिकर्ष कारक (गरीबी/बेरोज़गारी) गाँव छोड़ने को मजबूर करते हैं; अपकर्ष कारक (रोज़गार/शिक्षा) शहरों की ओर खींचते हैं।' },
  }),
];
