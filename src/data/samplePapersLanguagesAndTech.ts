import { SamplePaper } from '../types/curriculum';

export const LANG_AND_TECH_SAMPLE_PAPERS: SamplePaper[] = [
  // ==================== HINDI PAPER 1 ====================
  {
    id: 'sp-hin-1',
    subjectId: 'hindi',
    paperNumber: 1,
    title: { en: 'Hindi Sample Paper – Set 1 (Kshitij, Kritika & Grammar)', hi: 'हिन्दी सैंपल पेपर – सेट 1 (क्षितिज, कृतिका व व्याकरण)' },
    boardLabel: { en: 'CBSE / NCERT / UP Board Course A Pattern', hi: 'सीबीएसई / एनसीईआरटी / यूपी बोर्ड पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Includes Hindi Vyakaran (Upsarg, Pratyay, Samas, Alankar), Kshitij Q&A, and Formal Writing.', hi: 'हिन्दी व्याकरण (उपसर्ग, प्रत्यय, समास, अलंकार), क्षितिज प्रश्नोत्तर व अनुच्छेद लेखन सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'खंड अ',
        title: { en: 'Grammar Objective MCQs', hi: 'खंड अ — व्याकरण बहुविकल्पीय प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'प्र.1',
            marks: 1,
            question: { en: '‘अत्यंत’ शब्द में प्रयुक्त उपसर्ग कौन-सा है?', hi: '‘अत्यंत’ शब्द में प्रयुक्त उपसर्ग कौन-सा है?' },
            options: [
              { en: 'अ', hi: 'अ' },
              { en: 'अति', hi: 'अति' },
              { en: 'अत्य', hi: 'अत्य' },
              { en: 'अंत', hi: 'अंत' },
            ],
            solutionSteps: [
              { en: 'अति + अंत = अत्यंत (यण् संधि के नियम से इ + अ = य)। अतः उपसर्ग ‘अति’ है।', hi: 'अति + अंत = अत्यंत। अतः इसमें ‘अति’ उपसर्ग है।' },
            ],
            finalAnswer: { en: '(B) अति', hi: '(B) अति' },
          },
          {
            qNo: 'प्र.2',
            marks: 1,
            question: { en: '‘चारु चंद्र की चंचल किरणें’ पंक्ति में कौन-सा अलंकार है?', hi: '‘चारु चंद्र की चंचल किरणें’ पंक्ति में कौन-सा अलंकार है?' },
            options: [
              { en: 'यमक अलंकार', hi: 'यमक अलंकार' },
              { en: 'अनुप्रास अलंकार', hi: 'अनुप्रास अलंकार' },
              { en: 'श्लेष अलंकार', hi: 'श्लेष अलंकार' },
              { en: 'उपमा अलंकार', hi: 'उपमा अलंकार' },
            ],
            solutionSteps: [
              { en: 'यहाँ ‘च’ वर्ण की आवृत्ति एक से अधिक बार हुई है, इसलिए अनुप्रास अलंकार है।', hi: '‘च’ वर्ण की बार-बार आवृत्ति होने से यहाँ अनुप्रास अलंकार है।' },
            ],
            finalAnswer: { en: '(B) अनुप्रास अलंकार', hi: '(B) अनुप्रास अलंकार' },
          },
        ],
      },
      {
        sectionCode: 'खंड ब',
        title: { en: 'Literature Short & Long Answers', hi: 'खंड ब — पाठ्यपुस्तक प्रश्नोत्तर' },
        instructions: { en: '3 to 4 Marks each.', hi: 'प्रत्येक 3–4 अंक।' },
        questions: [
          {
            qNo: 'प्र.3',
            marks: 3,
            question: { en: '‘ल्हासा की ओर’ पाठ के आधार पर बताइए कि लेखक राहुल सांकृत्यायन ने तिब्बती समाज की किन विशेषताओं का उल्लेख किया है?', hi: '‘ल्हासा की ओर’ पाठ के आधार पर तिब्बती समाज की तीन प्रमुख विशेषताएँ लिखिए।' },
            solutionSteps: [
              { en: '1. तिब्बती समाज में जाति-पाँति, छुआछूत और पर्दा प्रथा बिल्कुल नहीं थी।', hi: '1. जाति-पाँति, छुआछूत व पर्दा प्रथा का अभाव।' },
              { en: '2. अपरिचित यात्री भी घर के भीतर जाकर स्वयं चाय बनवा सकते थे (आतिथ्य सत्कार)।', hi: '2. अतिथि सत्कार की उत्कृष्ट परंपरा — अपरिचित भी रसोई तक जा सकते थे।' },
              { en: '3. बहुत निम्न श्रेणी के भिखमंगों को छोड़कर लोग किसी पर संदेह नहीं करते थे।', hi: '3. आपसी विश्वास व सरल सामाजिक जीवन।' },
            ],
            finalAnswer: { en: 'जाति-पर्दा प्रथा से मुक्त, अतिथि-प्रेमी और विश्वासपूर्ण समाज।', hi: 'जाति-पर्दा प्रथा से मुक्त, अतिथि-प्रेमी व सरल समाज।' },
          },
          {
            qNo: 'प्र.4',
            marks: 5,
            question: { en: '“विद्यार्थी जीवन में अनुशासन का महत्व” विषय पर लगभग 100 शब्दों में अनुच्छेद लिखिए।', hi: '“विद्यार्थी जीवन में अनुशासन का महत्व” विषय पर लगभग 100 शब्दों में अनुच्छेद लिखिए।' },
            solutionSteps: [
              { en: 'अनुशासन सफलता की पहली सीढ़ी है। विद्यार्थी जीवन मनुष्य के चरित्र निर्माण का स्वर्णिम काल होता है। जो विद्यार्थी समय का पालन करता है, नियमित अध्ययन करता है तथा माता-पिता व गुरुजनों का सम्मान करता है, वह जीवन के प्रत्येक क्षेत्र में उन्नति प्राप्त करता है। प्रकृति भी हमें अनुशासन का पाठ पढ़ाती है—सूर्य, चंद्रमा और ऋतुएँ अपने निश्चित समय पर कार्य करती हैं। अनुशासन के बिना प्रतिभा भी व्यर्थ हो जाती है। अतः प्रत्येक विद्यार्थी को आत्म-अनुशासन अपनाकर अपने लक्ष्य की ओर अग्रसर होना चाहिए।', hi: 'अनुशासन सफलता की पहली सीढ़ी है। विद्यार्थी जीवन मनुष्य के चरित्र निर्माण का स्वर्णिम काल होता है। जो विद्यार्थी समय का पालन करता है, नियमित अध्ययन करता है तथा माता-पिता व गुरुजनों का सम्मान करता है, वह जीवन के प्रत्येक क्षेत्र में उन्नति प्राप्त करता है। प्रकृति भी हमें अनुशासन का पाठ पढ़ाती है—सूर्य, चंद्रमा और ऋतुएँ अपने निश्चित समय पर कार्य करती हैं। अनुशासन के बिना प्रतिभा भी व्यर्थ हो जाती है। अतः प्रत्येक विद्यार्थी को आत्म-अनुशासन अपनाकर अपने लक्ष्य की ओर अग्रसर होना चाहिए।' },
            ],
            finalAnswer: { en: 'पूर्ण व सुसंगठित अनुच्छेद।', hi: 'पूर्ण व प्रभावशाली अनुच्छेद।' },
          },
        ],
      },
    ],
  },

  // ==================== HINDI PAPER 2 ====================
  {
    id: 'sp-hin-2',
    subjectId: 'hindi',
    paperNumber: 2,
    title: { en: 'Hindi Sample Paper – Set 2 (Poetry, Grammar & Letter Writing)', hi: 'हिन्दी सैंपल पेपर – सेट 2 (काव्य, व्याकरण व पत्र लेखन)' },
    boardLabel: { en: 'CBSE / UP / RBSE / MP / Bihar Pattern', hi: 'सीबीएसई / यूपी / आरबीएसई / एमपी / बिहार पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Covers Samas, Vakya Bhed, Raskhan/Lalladyad Poetry, and Formal Letter Writing.', hi: 'समास, अर्थ की दृष्टि से वाक्य भेद, काव्य व्याख्या एवं पत्र लेखन सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'खंड अ',
        title: { en: 'Objective Grammar', hi: 'खंड अ — व्याकरण वस्तुनिष्ठ' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक 1 अंक।' },
        questions: [
          {
            qNo: 'प्र.1',
            marks: 1,
            question: { en: '‘चौराहा’ (चार राहों का समूह) शब्द में कौन-सा समास है?', hi: '‘चौराहा’ (चार राहों का समूह) में कौन-सा समास है?' },
            options: [
              { en: 'द्वंद्व समास', hi: 'द्वंद्व समास' },
              { en: 'द्विगु समास', hi: 'द्विगु समास' },
              { en: 'कर्मधारय समास', hi: 'कर्मधारय समास' },
              { en: 'अव्ययीभाव समास', hi: 'अव्ययीभाव समास' },
            ],
            solutionSteps: [
              { en: 'जिस समास का पूर्व पद संख्यावाचक विशेषण हो (चार), वहाँ द्विगु समास होता है।', hi: 'पूर्व पद संख्यावाचक होने के कारण यहाँ द्विगु समास है।' },
            ],
            finalAnswer: { en: '(B) द्विगु समास', hi: '(B) द्विगु समास' },
          },
        ],
      },
      {
        sectionCode: 'खंड ब',
        title: { en: 'Poetry & Creative Writing', hi: 'खंड ब — काव्य व्याख्या एवं पत्र लेखन' },
        instructions: { en: '4 to 5 Marks each.', hi: 'प्रत्येक 4–5 अंक।' },
        questions: [
          {
            qNo: 'प्र.2',
            marks: 4,
            question: { en: 'रसखान के सवैये के आधार पर कवि का ब्रजभूमि के प्रति अनन्य प्रेम स्पष्ट कीजिए।', hi: 'रसखान के सवैये के आधार पर कवि का ब्रजभूमि के प्रति अनन्य प्रेम स्पष्ट कीजिए।' },
            solutionSteps: [
              { en: 'कवि रसखान प्रत्येक जन्म में श्रीकृष्ण के सान्निध्य और ब्रजभूमि में ही बसना चाहते हैं। यदि वे मनुष्य बनें तो गोकुल के ग्वालों के बीच रहें, पशु बनें तो नंद की गायों के बीच चरें, पत्थर बनें तो गोवर्धन पर्वत का हिस्सा बनें और पक्षी बनें तो यमुना किनारे कदंब की डाल पर बसेरा करें।', hi: 'रसखान मनुष्य, पशु, पत्थर या पक्षी—किसी भी रूप में जन्म लेकर ब्रजभूमि व श्रीकृष्ण के सान्निध्य में ही रहना चाहते हैं। वे कृष्ण की लाठी व कंबल पर तीनों लोकों का राज्य त्यागने को तत्पर हैं।' },
            ],
            finalAnswer: { en: 'ब्रजभूमि के कण-कण और श्रीकृष्ण की प्रत्येक वस्तु से अगाध भक्ति-प्रेम।', hi: 'ब्रजभूमि के प्रति रसखान का अनन्य व निस्वार्थ प्रेम।' },
          },
          {
            qNo: 'प्र.3',
            marks: 5,
            question: { en: 'अपने विद्यालय के प्रधानाचार्य को खेल-कूद की सामग्री मँगवाने हेतु प्रार्थना-पत्र लिखिए।', hi: 'अपने विद्यालय के प्रधानाचार्य को खेल-कूद की सामग्री मँगवाने हेतु प्रार्थना-पत्र लिखिए।' },
            solutionSteps: [
              { en: 'सेवा में,\nप्रधानाचार्य महोदय,\nशर्मा आदर्श विद्यालय, नई दिल्ली।\n\nदिनांक: 18 जनवरी 2026\nविषय: विद्यालय में नई खेल सामग्री उपलब्ध कराने हेतु प्रार्थना-पत्र।\n\nमहोदय,\nसविनय निवेदन है कि मैं कक्षा 9 ‘अ’ का छात्र एवं खेल प्रतिनिधि हूँ। आगामी अंतर-विद्यालयी खेल प्रतियोगिताओं की तैयारी हेतु हमारे विद्यालय में नई क्रिकेट किट, वॉलीबॉल, बैडमिंटन रैकेट तथा अभ्यास नेट की अत्यंत आवश्यकता है। अतः आपसे विनम्र अनुरोध है कि शीघ्र नई खेल सामग्री मँगवाने की कृपा करें।\n\nधन्यवाद,\nआपका आज्ञाकारी शिष्य,\nआदित्य शर्मा (कक्षा 9-अ)', hi: 'सेवा में,\nप्रधानाचार्य महोदय,\nशर्मा आदर्श विद्यालय, नई दिल्ली।\n\nदिनांक: 18 जनवरी 2026\nविषय: विद्यालय में नई खेल सामग्री उपलब्ध कराने हेतु प्रार्थना-पत्र।\n\nमहोदय,\nसविनय निवेदन है कि मैं कक्षा 9 ‘अ’ का छात्र एवं खेल प्रतिनिधि हूँ। आगामी अंतर-विद्यालयी खेल प्रतियोगिताओं की तैयारी हेतु हमारे विद्यालय में नई क्रिकेट किट, वॉलीबॉल, बैडमिंटन रैकेट तथा अभ्यास नेट की अत्यंत आवश्यकता है। अतः आपसे विनम्र अनुरोध है कि शीघ्र नई खेल सामग्री मँगवाने की कृपा करें।\n\nधन्यवाद,\nआपका आज्ञाकारी शिष्य,\nआदित्य शर्मा (कक्षा 9-अ)' },
            ],
            finalAnswer: { en: 'पूर्ण औपचारिक प्रार्थना-पत्र।', hi: 'पूर्ण औपचारिक प्रार्थना-पत्र।' },
          },
        ],
      },
    ],
  },

  // ==================== SANSKRIT PAPER 1 ====================
  {
    id: 'sp-san-1',
    subjectId: 'sanskrit',
    paperNumber: 1,
    title: { en: 'Sanskrit Sample Paper – Set 1 (Shemushi, Sandhi & Anuvad)', hi: 'संस्कृत सैंपल पेपर – सेट 1 (शेमुषी, सन्धि एवं अनुवाद)' },
    boardLabel: { en: 'CBSE / NCERT / UP Board Pattern', hi: 'सीबीएसई / एनसीईआरटी / यूपी बोर्ड पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Covers Sandhi, Pratyaya, Shemushi text questions, and Sanskrit sentence translation.', hi: 'सन्धि, प्रत्यय, शेमुषी पाठ प्रश्नोत्तर व संस्कृत अनुवाद सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'खण्डः क',
        title: { en: 'Grammar MCQs (व्याकरणम्)', hi: 'खण्डः क — व्याकरण बहुविकल्पीय' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक।' },
        questions: [
          {
            qNo: 'प्र.1',
            marks: 1,
            question: { en: '‘हिम + आलयः’ इत्यस्य सन्धिपदं किम्?', hi: '‘हिम + आलयः’ का सही सन्धिपद क्या होगा?' },
            options: [
              { en: 'हिमलयः', hi: 'हिमलयः' },
              { en: 'हिमालयः', hi: 'हिमालयः' },
              { en: 'हिमेालयः', hi: 'हिमेालयः' },
              { en: 'हिमौलयः', hi: 'हिमौलयः' },
            ],
            solutionSteps: [
              { en: 'अ + आ = आ (अकः सवर्णे दीर्घः — दीर्घ स्वर सन्धिः) ⇒ हिमालयः।', hi: 'अ + आ = आ (दीर्घ स्वर सन्धि) ⇒ हिमालयः।' },
            ],
            finalAnswer: { en: '(B) हिमालयः', hi: '(B) हिमालयः' },
          },
          {
            qNo: 'प्र.2',
            marks: 1,
            question: { en: '‘पठित्वा’ पदे कः प्रत्ययः अस्ति?', hi: '‘पठित्वा’ पद में कौन-सा प्रत्यय है?' },
            options: [
              { en: 'तुमुन्', hi: 'तुमुन्' },
              { en: 'ल्यप्', hi: 'ल्यप्' },
              { en: 'क्त्वा', hi: 'क्त्वा' },
              { en: 'शतृ', hi: 'शतृ' },
            ],
            solutionSteps: [
              { en: 'पठ् + क्त्वा = पठित्वा (‘पढ़कर’ अर्थ में क्त्वा प्रत्यय)।', hi: 'पठ् धातु में ‘क्त्वा’ प्रत्यय जुड़ने पर ‘पठित्वा’ बनता है।' },
            ],
            finalAnswer: { en: '(C) क्त्वा', hi: '(C) क्त्वा' },
          },
        ],
      },
      {
        sectionCode: 'खण्डः ख',
        title: { en: 'Translation & Literature (अनुवादः एवं शेमुषी)', hi: 'खण्डः ख — अनुवाद व पाठ्यपुस्तक' },
        instructions: { en: '4 Marks each.', hi: 'प्रत्येक प्रश्न 4 अंक।' },
        questions: [
          {
            qNo: 'प्र.3',
            marks: 4,
            question: { en: 'अधोलिखित वाक्यानां संस्कृते अनुवादं कुरुत: (1) छात्र विद्यालय जाता है। (2) वृक्ष से पत्ते गिरते हैं। (3) हम सब भारतवासी हैं। (4) सत्य की सदैव विजय होती है।', hi: 'संस्कृत में अनुवाद कीजिए: (1) छात्र विद्यालय जाता है। (2) वृक्ष से पत्ते गिरते हैं। (3) हम सब भारतवासी हैं। (4) सत्य की सदैव विजय होती है।' },
            solutionSteps: [
              { en: '(1) छात्रः विद्यालयं गच्छति।', hi: '(1) छात्रः विद्यालयं गच्छति।' },
              { en: '(2) वृक्षात् पत्राणि पतन्ति। (अपादान कारक — पञ्चमी विभक्ति)', hi: '(2) वृक्षात् पत्राणि पतन्ति।' },
              { en: '(3) वयं सर्वे भारतवासिनः स्मः।', hi: '(3) वयं सर्वे भारतवासिनः स्मः।' },
              { en: '(4) सत्यस्य सदैव विजयः भवति। (सत्यमेव जयते)', hi: '(4) सत्यस्य सदैव विजयः भवति।' },
            ],
            finalAnswer: { en: 'चारों वाक्यों का शुद्ध संस्कृत अनुवाद ऊपर दिया गया है।', hi: 'चारों वाक्यों का शुद्ध संस्कृत अनुवाद।' },
          },
        ],
      },
    ],
  },

  // ==================== SANSKRIT PAPER 2 ====================
  {
    id: 'sp-san-2',
    subjectId: 'sanskrit',
    paperNumber: 2,
    title: { en: 'Sanskrit Sample Paper – Set 2 (Shloka Anvay, Vibhakti & Essay)', hi: 'संस्कृत सैंपल पेपर – सेट 2 (श्लोक अन्वय, उपपद विभक्ति व अनुच्छेद)' },
    boardLabel: { en: 'CBSE / State Board Pattern', hi: 'सीबीएसई / राज्य बोर्ड पैटर्न' },
    maxMarks: 80,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Includes Upapada Vibhakti, Shloka explanation, and 5-sentence Sanskrit paragraph writing.', hi: 'उपपद विभक्ति, सूक्ति व्याख्या और पंचवाक्य संस्कृत अनुच्छेद सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'खण्डः क',
        title: { en: 'Upapada Vibhakti Objective', hi: 'खण्डः क — उपपद विभक्ति वस्तुनिष्ठ' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक।' },
        questions: [
          {
            qNo: 'प्र.1',
            marks: 1,
            question: { en: '________ नमः। (शुद्धं पदं चिनुत)', hi: '________ नमः। (सही विभक्ति चुनिए)' },
            options: [
              { en: 'गुरुम्', hi: 'गुरुम्' },
              { en: 'गुरवे', hi: 'गुरवे' },
              { en: 'गुरोः', hi: 'गुरोः' },
              { en: 'गुरौ', hi: 'गुरौ' },
            ],
            solutionSteps: [
              { en: '‘नमः’ योगे चतुर्थी विभक्तिः भवति ⇒ ‘गुरवे नमः’।', hi: '‘नमः’ के योग में सदैव चतुर्थी विभक्ति लगती है ⇒ गुरवे नमः।' },
            ],
            finalAnswer: { en: '(B) गुरवे', hi: '(B) गुरवे' },
          },
        ],
      },
      {
        sectionCode: 'खण्डः ख',
        title: { en: 'Shloka Meaning & Sanskrit Paragraph', hi: 'खण्डः ख — श्लोक अर्थ एवं संस्कृत अनुच्छेद' },
        instructions: { en: '5 Marks.', hi: '5 अंक।' },
        questions: [
          {
            qNo: 'प्र.2',
            marks: 5,
            question: { en: '“मम विद्यालयः” इति विषये संस्कृते पञ्च वाक्यानि लिखत।', hi: '“मम विद्यालयः” विषय पर संस्कृत में पाँच वाक्य लिखिए।' },
            solutionSteps: [
              { en: '1. मम विद्यालयस्य नाम शर्मा आदर्श विद्यालयः अस्ति। (My school name is Sharma Adarsh Vidyalaya.)', hi: '1. मम विद्यालयस्य नाम शर्मा आदर्श विद्यालयः अस्ति।' },
              { en: '2. अयं विद्यालयः अतीव स्वच्छः सुन्दरः च अस्ति। (This school is very clean and beautiful.)', hi: '2. अयं विद्यालयः अतीव स्वच्छः सुन्दरः च अस्ति।' },
              { en: '3. अत्र योग्याः स्नेहशीलाः च शिक्षकाः पाठयन्ति। (Qualified and caring teachers teach here.)', hi: '3. अत्र योग्याः स्नेहशीलाः च शिक्षकाः पाठयन्ति।' },
              { en: '4. अस्माकं विद्यालये एकः विशालः पुस्तकालयः क्रीडाक्षेत्रं च स्तः। (Our school has a large library and playground.)', hi: '4. अस्माकं विद्यालये एकः विशालः पुस्तकालयः क्रीडाक्षेत्रं च स्तः।' },
              { en: '5. अहं प्रतिदिनं प्रसन्नतया विद्यालयं गच्छामि। (I go to school happily every day.)', hi: '5. अहं प्रतिदिनं प्रसन्नतया विद्यालयं गच्छामि।' },
            ],
            finalAnswer: { en: 'पञ्च शुद्ध संस्कृत वाक्यानि।', hi: 'पाँच शुद्ध संस्कृत वाक्य।' },
          },
        ],
      },
    ],
  },

  // ==================== IT / COMPUTER PAPER 1 ====================
  {
    id: 'sp-it-1',
    subjectId: 'it-computer',
    paperNumber: 1,
    title: { en: 'IT / Computer Sample Paper – Set 1 (CBSE Code 402 Pattern)', hi: 'सूचना प्रौद्योगिकी / कंप्यूटर सैंपल पेपर – सेट 1 (कोड 402 पैटर्न)' },
    boardLabel: { en: 'CBSE IT Code 402 (50 Marks Theory)', hi: 'सीबीएसई IT कोड 402 (50 अंक सिद्धांत)' },
    maxMarks: 50,
    durationHours: '2 Hours',
    generalInstructions: [
      { en: 'Covers Employability Skills, IT-ITeS, Writer, Calc Spreadsheets, and Impress.', hi: 'एम्प्लॉयबिलिटी स्किल्स, IT-ITeS, राइटर, कैल्क व इम्प्रेस सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective MCQs', hi: 'खंड अ — बहुविकल्पीय प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक प्रश्न 1 अंक।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'In LibreOffice Calc, which function finds the largest value in the range A1:A20?', hi: 'लिब्रेऑफिस कैल्क में A1:A20 रेंज का सबसे बड़ा मान निकालने का फ़ंक्शन है:' },
            options: [
              { en: '=BIG(A1:A20)', hi: '=BIG(A1:A20)' },
              { en: '=MAX(A1:A20)', hi: '=MAX(A1:A20)' },
              { en: '=TOP(A1:A20)', hi: '=TOP(A1:A20)' },
              { en: '=HIGH(A1:A20)', hi: '=HIGH(A1:A20)' },
            ],
            solutionSteps: [
              { en: '=MAX(range) returns the maximum numeric value in the specified range.', hi: '=MAX(range) दी गई रेंज में सर्वाधिक संख्यात्मक मान लौटाता है।' },
            ],
            finalAnswer: { en: '(B) =MAX(A1:A20)', hi: '(B) =MAX(A1:A20)' },
          },
          {
            qNo: 'Q2',
            marks: 1,
            question: { en: 'Which key combination is used to Paste copied text in a document?', hi: 'दस्तावेज़ में कॉपी किए गए टेक्स्ट को पेस्ट करने की शॉर्टकट कुंजी है:' },
            options: [
              { en: 'Ctrl + C', hi: 'Ctrl + C' },
              { en: 'Ctrl + X', hi: 'Ctrl + X' },
              { en: 'Ctrl + V', hi: 'Ctrl + V' },
              { en: 'Ctrl + Z', hi: 'Ctrl + Z' },
            ],
            solutionSteps: [
              { en: 'Ctrl + C = Copy, Ctrl + X = Cut, Ctrl + V = Paste, Ctrl + Z = Undo.', hi: 'Ctrl + V से पेस्ट किया जाता है।' },
            ],
            finalAnswer: { en: '(C) Ctrl + V', hi: '(C) Ctrl + V' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Subjective & Practical Application', hi: 'खंड ब — वर्णनात्मक एवं व्यावहारिक प्रश्न' },
        instructions: { en: '4 Marks.', hi: '4 अंक।' },
        questions: [
          {
            qNo: 'Q3',
            marks: 4,
            question: { en: 'Explain Mail Merge in Digital Documentation and list four steps to generate Parent-Teacher Meeting invitations for 50 students.', hi: 'डिजिटल डॉक्यूमेंटेशन में मेल मर्ज (Mail Merge) क्या है? 50 अभिभावकों को PTM आमंत्रण पत्र बनाने के चार चरण लिखिए।' },
            solutionSteps: [
              { en: 'Definition: Mail Merge combines a standard Main Document (letter template) with a structured Data Source (names/addresses table) to produce personalized copies automatically.', hi: 'परिभाषा: मेल मर्ज मुख्य पत्र टेम्पलेट को डेटा स्रोत से जोड़कर स्वतः व्यक्तिगत पत्र तैयार करता है।' },
              { en: 'Steps: (1) Create Main Document with common PTM date/venue text. (2) Create Calc/CSV Data Source with columns StudentName, ParentName, RollNo. (3) Insert Merge Fields from Tools → Mail Merge Wizard. (4) Preview and Export/Print all 50 merged invitations.', hi: 'चरण: (1) मुख्य पत्र तैयार करें। (2) छात्र व अभिभावक नाम की तालिका (Data Source) बनाएँ। (3) Mail Merge Wizard से फ़ील्ड जोड़ें। (4) सभी 50 पत्रों को मर्ज व प्रिंट करें।' },
            ],
            finalAnswer: { en: 'Main Document + Data Source → Insert Fields → Merged Output.', hi: 'मुख्य दस्तावेज़ + डेटा स्रोत → मर्ज फ़ील्ड → तैयार व्यक्तिगत पत्र।' },
          },
        ],
      },
    ],
  },

  // ==================== IT / COMPUTER PAPER 2 ====================
  {
    id: 'sp-it-2',
    subjectId: 'it-computer',
    paperNumber: 2,
    title: { en: 'IT / Computer Sample Paper – Set 2 (Architecture, Cyber Safety & Python)', hi: 'कंप्यूटर सैंपल पेपर – सेट 2 (कंप्यूटर संरचना, साइबर सुरक्षा व पायथन)' },
    boardLabel: { en: 'CBSE / UP / RBSE / Maharashtra Computer Pattern', hi: 'सीबीएसई / यूपी / आरबीएसई / महाराष्ट्र कंप्यूटर पैटर्न' },
    maxMarks: 50,
    durationHours: '2 Hours',
    generalInstructions: [
      { en: 'Covers CPU/Memory architecture, Networking, Cyber Security, and Python Programming.', hi: 'CPU/मेमोरी संरचना, नेटवर्किंग, साइबर सुरक्षा और पायथन प्रोग्रामिंग सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective Questions', hi: 'खंड अ — वस्तुनिष्ठ प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक 1 अंक।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'What will be the output of Python code: print(2 ** 3 + 4)?', hi: 'पायथन कोड print(2 ** 3 + 4) का आउटपुट क्या होगा?' },
            options: [
              { en: '10', hi: '10' },
              { en: '12', hi: '12' },
              { en: '14', hi: '14' },
              { en: '24', hi: '24' },
            ],
            solutionSteps: [
              { en: 'In Python, ** is the exponentiation operator (higher precedence than +): 2 ** 3 = 8, then 8 + 4 = 12.', hi: 'पायथन में ** घात ऑपरेटर है: 2³ = 8, फिर 8 + 4 = 12।' },
            ],
            finalAnswer: { en: '(B) 12', hi: '(B) 12' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Long Answer & Coding', hi: 'खंड ब — दीर्घ उत्तरीय व प्रोग्रामिंग' },
        instructions: { en: '4 Marks.', hi: '4 अंक।' },
        questions: [
          {
            qNo: 'Q2',
            marks: 4,
            question: { en: 'Write a Python program to input a student’s percentage and print "Distinction" if ≥ 75, "Pass" if ≥ 33, otherwise "Needs Improvement". Also explain Phishing.', hi: 'छात्र का प्रतिशत इनपुट लेकर ≥ 75 पर "Distinction", ≥ 33 पर "Pass" अन्यथा "Needs Improvement" प्रिंट करने का पायथन प्रोग्राम लिखिए तथा फ़िशिंग समझाइए।' },
            solutionSteps: [
              { en: 'Python Code:\npct = float(input("Enter percentage: "))\nif pct >= 75:\n    print("Distinction")\nelif pct >= 33:\n    print("Pass")\nelse:\n    print("Needs Improvement")', hi: 'पायथन कोड:\npct = float(input("Enter percentage: "))\nif pct >= 75:\n    print("Distinction")\nelif pct >= 33:\n    print("Pass")\nelse:\n    print("Needs Improvement")' },
              { en: 'Phishing: A cyber-attack using fake emails, SMS, or look-alike websites to trick users into revealing passwords, OTPs, or banking details.', hi: 'फ़िशिंग: नकली ईमेल, SMS या वेबसाइट के माध्यम से पासवर्ड, OTP या बैंक विवरण चुराने का साइबर अपराध।' },
            ],
            finalAnswer: { en: 'Complete if-elif-else Python program + Phishing explanation.', hi: 'पूर्ण if-elif-else पायथन प्रोग्राम एवं फ़िशिंग व्याख्या।' },
          },
        ],
      },
    ],
  },

  // ==================== ADDITIONAL SUBJECTS PAPER 1 ====================
  {
    id: 'sp-add-1',
    subjectId: 'additional',
    paperNumber: 1,
    title: { en: 'Additional Subjects Sample Paper – Set 1 (Elements of Business / Commerce)', hi: 'अतिरिक्त विषय सैंपल पेपर – सेट 1 (वाणिज्य के मूल तत्व / कॉमर्स)' },
    boardLabel: { en: 'CBSE Skill Code 154 / State Board Commerce', hi: 'सीबीएसई कोड 154 / राज्य बोर्ड कॉमर्स' },
    maxMarks: 70,
    durationHours: '3 Hours',
    generalInstructions: [
      { en: 'Covers Business vs Profession, Forms of Organisation, Banking, and E-Commerce.', hi: 'व्यवसाय बनाम पेशा, व्यावसायिक संगठन, बैंकिंग व ई-कॉमर्स सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective Questions', hi: 'खंड अ — वस्तुनिष्ठ प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक 1 अंक।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'Which document is issued by a bank authorizing instant 24×7 mobile-to-mobile fund transfer via Virtual Payment Address?', hi: 'वर्चुअल पेमेंट एड्रेस द्वारा 24×7 त्वरित मोबाइल फंड ट्रांसफर की भारतीय प्रणाली है:' },
            options: [
              { en: 'Demand Draft', hi: 'डिमांड ड्राफ्ट' },
              { en: 'UPI', hi: 'UPI (यूपीआई)' },
              { en: 'Bearer Cheque', hi: 'बेयरर चेक' },
              { en: 'Passbook', hi: 'पासबुक' },
            ],
            solutionSteps: [
              { en: 'UPI (Unified Payments Interface) developed by NPCI enables instant 24×7 bank-to-bank transfers using a VPA/QR code.', hi: 'NPCI द्वारा विकसित UPI (यूनिफाइड पेमेंट्स इंटरफेस) 24×7 त्वरित डिजिटल भुगतान सक्षम करता है।' },
            ],
            finalAnswer: { en: '(B) UPI', hi: '(B) UPI' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Descriptive Question', hi: 'खंड ब — वर्णनात्मक प्रश्न' },
        instructions: { en: '4 Marks.', hi: '4 अंक।' },
        questions: [
          {
            qNo: 'Q2',
            marks: 4,
            question: { en: 'State four advantages of E-Commerce for small Indian merchants and consumers.', hi: 'छोटे भारतीय व्यापारियों और उपभोक्ताओं के लिए ई-कॉमर्स के चार लाभ लिखिए।' },
            solutionSteps: [
              { en: '1. Nationwide Reach: Local artisans and shops can sell across India without opening physical branches.', hi: '1. राष्ट्रव्यापी पहुँच: बिना नई दुकान खोले देश भर में बिक्री संभव।' },
              { en: '2. 24×7 Convenience: Customers can compare prices and shop anytime from mobile phones.', hi: '2. 24×7 सुविधा: ग्राहक कभी भी मूल्य तुलना कर खरीदारी कर सकते हैं।' },
              { en: '3. Lower Operating Cost: Reduces rent and intermediary costs.', hi: '3. कम परिचालन लागत: किराए और बिचौलियों का खर्च घटता है।' },
              { en: '4. Transparent Digital Payments & Tracking: Secure UPI receipts and doorstep delivery tracking.', hi: '4. पारदर्शी डिजिटल भुगतान और ऑर्डर ट्रैकिंग।' },
            ],
            finalAnswer: { en: 'Wider market, 24×7 access, lower overhead, and digital transparency.', hi: 'व्यापक बाज़ार, 24×7 सुविधा, कम लागत व डिजिटल पारदर्शिता।' },
          },
        ],
      },
    ],
  },

  // ==================== ADDITIONAL SUBJECTS PAPER 2 ====================
  {
    id: 'sp-add-2',
    subjectId: 'additional',
    paperNumber: 2,
    title: { en: 'Additional Subjects Sample Paper – Set 2 (Environmental Studies / EVS)', hi: 'अतिरिक्त विषय सैंपल पेपर – सेट 2 (पर्यावरण अध्ययन / EVS)' },
    boardLabel: { en: 'Maharashtra / RBSE / MP Board EVS Pattern', hi: 'महाराष्ट्र / आरबीएसई / एमपी बोर्ड EVS पैटर्न' },
    maxMarks: 50,
    durationHours: '2 Hours',
    generalInstructions: [
      { en: 'Covers Ecosystems, Renewable Energy, Waste Management, and Water Conservation.', hi: 'पारिस्थितिकी तंत्र, नवीकरणीय ऊर्जा, अपशिष्ट प्रबंधन व जल संरक्षण सम्मिलित हैं।' },
    ],
    sections: [
      {
        sectionCode: 'Section A',
        title: { en: 'Objective Questions', hi: 'खंड अ — वस्तुनिष्ठ प्रश्न' },
        instructions: { en: '1 Mark each.', hi: 'प्रत्येक 1 अंक।' },
        questions: [
          {
            qNo: 'Q1',
            marks: 1,
            question: { en: 'Which gas is the primary contributor to the enhanced Greenhouse Effect and Global Warming?', hi: 'बढ़ते हरितगृह प्रभाव (ग्रीनहाउस इफेक्ट) और ग्लोबल वार्मिंग के लिए मुख्य उत्तरदायी गैस है:' },
            options: [
              { en: 'Nitrogen (N₂)', hi: 'नाइट्रोजन (N₂)' },
              { en: 'Carbon Dioxide (CO₂)', hi: 'कार्बन डाइऑक्साइड (CO₂)' },
              { en: 'Oxygen (O₂)', hi: 'ऑक्सीजन (O₂)' },
              { en: 'Argon (Ar)', hi: 'आर्गन (Ar)' },
            ],
            solutionSteps: [
              { en: 'Excess CO₂ from burning fossil fuels traps outgoing infrared heat in Earth’s atmosphere, raising global average temperatures.', hi: 'जीवाश्म ईंधन के दहन से उत्पन्न अतिरिक्त CO₂ पृथ्वी की ऊष्मा को रोककर तापमान बढ़ाती है।' },
            ],
            finalAnswer: { en: '(B) Carbon Dioxide (CO₂)', hi: '(B) कार्बन डाइऑक्साइड (CO₂)' },
          },
        ],
      },
      {
        sectionCode: 'Section B',
        title: { en: 'Long Answer Question', hi: 'खंड ब — दीर्घ उत्तरीय प्रश्न' },
        instructions: { en: '4 Marks.', hi: '4 अंक।' },
        questions: [
          {
            qNo: 'Q2',
            marks: 4,
            question: { en: 'Explain Solid Waste Segregation (Biodegradable vs Non-Biodegradable) and describe how composting helps urban and rural communities.', hi: 'ठोस अपशिष्ट पृथक्करण (जैव-निम्नीकरणीय बनाम अजैव-निम्नीकरणीय) स्पष्ट कीजिए तथा कम्पोस्ट खाद के लाभ बताइए।' },
            solutionSteps: [
              { en: '1. Biodegradable Waste (Green Bin): Vegetable peels, paper, garden leaves—naturally decomposed by microbes into nutrient-rich manure.', hi: '1. जैव-निम्नीकरणीय कचरा (हरा डिब्बा): सब्ज़ियों के छिलके, पत्तियाँ—सूक्ष्मजीवों द्वारा अपघटित होकर खाद बनते हैं।' },
              { en: '2. Non-Biodegradable Waste (Blue Bin): Plastic bottles, glass, metal cans—sent for industrial recycling instead of polluting soil/water.', hi: '2. अजैव-निम्नीकरणीय कचरा (नीला डिब्बा): प्लास्टिक, काँच, धातु—इन्हें पुनर्चक्रण (Recycling) हेतु भेजा जाता है।' },
              { en: '3. Benefits of Composting: Reduces landfill burden by >50%, eliminates methane odour, and produces organic humus replacing costly chemical fertilizers.', hi: '3. कम्पोस्टिंग के लाभ: लैंडफिल का बोझ 50% से अधिक घटता है और रासायनिक उर्वरकों के बिना उपजाऊ जैविक खाद मिलती है।' },
            ],
            finalAnswer: { en: 'Green vs Blue bin segregation + organic composting restores soil health.', hi: 'हरा व नीला कूड़ेदान पृथक्करण एवं जैविक कम्पोस्ट खाद निर्माण।' },
          },
        ],
      },
    ],
  },
];
