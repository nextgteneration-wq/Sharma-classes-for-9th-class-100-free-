import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Languages,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useSpeechReader } from '../lib/speech';
import { Language } from '../types/curriculum';

interface GlossaryEntry {
  en: string;
  hi: string;
  subjectEn: string;
  subjectHi: string;
}

const CLASS9_BILINGUAL_GLOSSARY: GlossaryEntry[] = [
  // Mathematics
  { en: 'Rational Number', hi: 'परिमेय संख्या', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Irrational Number', hi: 'अपरिमेय संख्या', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Polynomial', hi: 'बहुपद', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Linear Equation', hi: 'रैखिक समीकरण', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Coordinate Geometry', hi: 'निर्देशांक ज्यामिति', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Congruent Triangles', hi: 'सर्वांगसम त्रिभुज', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Quadrilateral', hi: 'चतुर्भुज', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Surface Area', hi: 'पृष्ठीय क्षेत्रफल', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Volume', hi: 'आयतन', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Theorem', hi: 'प्रमेय', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Chord of a Circle', hi: 'वृत्त की जीवा', subjectEn: 'Maths', subjectHi: 'गणित' },
  { en: 'Semi-perimeter', hi: 'अर्ध-परिमाप', subjectEn: 'Maths', subjectHi: 'गणित' },
  // Science
  { en: 'Evaporation', hi: 'वाष्पीकरण', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Sublimation', hi: 'ऊर्ध्वपातन', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Atom and Molecule', hi: 'परमाणु और अणु', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Isotopes', hi: 'समस्थानिक', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Fundamental Unit of Life (Cell)', hi: 'जीवन की मौलिक इकाई (कोशिका)', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Mitochondria', hi: 'माइटोकॉन्ड्रिया', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Tissue', hi: 'ऊतक', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Velocity', hi: 'वेग', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Acceleration', hi: 'त्वरण', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Inertia', hi: 'जड़त्व', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Momentum', hi: 'संवेग', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Gravitation', hi: 'गुरुत्वाकर्षण', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Kinetic Energy', hi: 'गतिज ऊर्जा', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Potential Energy', hi: 'स्थितिज ऊर्जा', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  { en: 'Frequency and Wavelength', hi: 'आवृत्ति और तरंगदैर्ध्य', subjectEn: 'Science', subjectHi: 'विज्ञान' },
  // Social Science
  { en: 'French Revolution', hi: 'फ्रांसीसी क्रांति', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Constitution', hi: 'संविधान', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Democracy', hi: 'लोकतंत्र', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Sovereign Republic', hi: 'संप्रभु गणराज्य', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Peninsular Plateau', hi: 'प्रायद्वीपीय पठार', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Drainage Basin', hi: 'अपवाह द्रोणी', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Monsoon Climate', hi: 'मानसूनी जलवायु', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Factors of Production', hi: 'उत्पादन के कारक', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Human Capital', hi: 'मानव पूँजी', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  { en: 'Poverty Line', hi: 'निर्धनता रेखा', subjectEn: 'Social Science', subjectHi: 'सामाजिक विज्ञान' },
  // Languages & IT
  { en: 'Grammar', hi: 'व्याकरण', subjectEn: 'Language', subjectHi: 'भाषा' },
  { en: 'Tense', hi: 'काल', subjectEn: 'Language', subjectHi: 'भाषा' },
  { en: 'Metaphor and Simile', hi: 'रूपक और उपमा अलंकार', subjectEn: 'Language', subjectHi: 'भाषा' },
  { en: 'Formal Letter', hi: 'औपचारिक पत्र', subjectEn: 'Language', subjectHi: 'भाषा' },
  { en: 'Spreadsheet Formula', hi: 'स्प्रेडशीट सूत्र', subjectEn: 'IT', subjectHi: 'कंप्यूटर' },
  { en: 'Operating System', hi: 'ऑपरेटिंग सिस्टम', subjectEn: 'IT', subjectHi: 'कंप्यूटर' },
];

export const LanguageSpeakerTool: React.FC = () => {
  const { lang, setLang } = useApp();
  const { supported, speakingId, isSpeaking, rate, speak, stop, setRate } = useSpeechReader();

  const [toolOpen, setToolOpen] = useState(false);
  const [activeToolTab, setActiveToolTab] = useState<'glossary' | 'reader'>('glossary');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [customText, setCustomText] = useState('');
  const [readerLang, setReaderLang] = useState<Language>(lang);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return CLASS9_BILINGUAL_GLOSSARY;
    return CLASS9_BILINGUAL_GLOSSARY.filter(
      (item) =>
        item.en.toLowerCase().includes(q) ||
        item.hi.toLowerCase().includes(q) ||
        item.subjectEn.toLowerCase().includes(q) ||
        item.subjectHi.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  const handleSpeakPage = () => {
    if (speakingId === 'global-page-reader') {
      stop();
      return;
    }
    const mainEl = document.querySelector('main');
    const raw = mainEl?.innerText || document.body.innerText || '';
    const trimmed = raw.replace(/\s+/g, ' ').trim().slice(0, 3500);
    if (trimmed) {
      speak(trimmed, lang, 'global-page-reader');
    }
  };

  const isReadingPage = speakingId === 'global-page-reader';

  return (
    <div className="bg-slate-50/95 border-b border-slate-200 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Hindi / English Language Switch + Language Tool Drawer Trigger */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Languages className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="hidden sm:inline">
              {lang === 'hi' ? 'भाषा चुनें:' : 'Language:'}
            </span>
          </div>

          <div
            className="inline-flex p-0.5 bg-slate-200/80 rounded-lg"
            role="group"
            aria-label="Global Hindi and English language switch"
          >
            <button
              type="button"
              onClick={() => {
                setLang('en');
                setReaderLang('en');
              }}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => {
                setLang('hi');
                setReaderLang('hi');
              }}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                lang === 'hi'
                  ? 'bg-white text-orange-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={() => setToolOpen((v) => !v)}
            aria-expanded={toolOpen}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg border inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              toolOpen
                ? 'bg-purple-50 border-purple-300 text-purple-700'
                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            <span>{lang === 'hi' ? 'हिन्दी ⇄ English टूल' : 'Hindi ⇄ English Tool'}</span>
            {toolOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Right: Global Speaker Button + Voice Speed Control */}
        {supported && (
          <div className="flex items-center gap-2">
            {/* Voice Speed Selector */}
            <div
              className="hidden sm:inline-flex items-center bg-white border border-slate-200 rounded-lg p-0.5 text-[11px] font-mono font-semibold"
              role="group"
              aria-label="Speaker speed"
            >
              {[0.85, 1, 1.2].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setRate(sp)}
                  className={`px-2 py-0.5 rounded transition-colors ${
                    rate === sp
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sp}x
                </button>
              ))}
            </div>

            {isSpeaking && !isReadingPage && (
              <button
                type="button"
                onClick={stop}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-orange-50 border border-orange-300 text-orange-700 hover:bg-orange-100 inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Square className="w-3 h-3 fill-current" />
                {lang === 'hi' ? 'ऑडियो रोकें' : 'Stop Audio'}
              </button>
            )}

            <button
              type="button"
              onClick={handleSpeakPage}
              aria-pressed={isReadingPage}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                isReadingPage
                  ? 'bg-orange-600 border-orange-600 text-white hover:bg-orange-700'
                  : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isReadingPage ? (
                <>
                  <Square className="w-3 h-3 fill-current" />
                  <span>{lang === 'hi' ? 'स्पीकर रोकें' : 'Stop Speaker'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? 'बोलकर सुनें (Speaker)' : 'Read Page (Speaker)'}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Expandable Hindi ⇄ English Language & Pronunciation Tool Panel */}
      {toolOpen && (
        <div className="border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveToolTab('glossary')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeToolTab === 'glossary'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {lang === 'hi'
                    ? 'अंग्रेज़ी ⇄ हिन्दी विषय शब्दकोश'
                    : 'English ⇄ Hindi Subject Dictionary'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveToolTab('reader')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeToolTab === 'reader'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {lang === 'hi'
                    ? 'कोई भी वाक्य बोलकर सुनें (Text Speaker)'
                    : 'Speak Custom Hindi / English Text'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setToolOpen(false)}
                aria-label="Close language tool"
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeToolTab === 'glossary' ? (
              <div className="space-y-3">
                <div className="relative max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={glossaryQuery}
                    onChange={(e) => setGlossaryQuery(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'शब्द खोजें (जैसे Polynomial, कोशिका, वेग, लोकतंत्र)...'
                        : 'Search any Class 9 term (e.g. Polynomial, कोशिका, Velocity, Democracy)...'
                    }
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
                  {filteredGlossary.map((entry) => {
                    const enId = `gloss-en-${entry.en}`;
                    const hiId = `gloss-hi-${entry.en}`;
                    return (
                      <div
                        key={entry.en}
                        className="border border-slate-200 rounded-xl p-3 bg-slate-50/60 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-slate-500">
                            {lang === 'hi' ? entry.subjectHi : entry.subjectEn}
                          </p>
                          <p className="text-sm font-bold text-slate-900 truncate">{entry.en}</p>
                          <p className="text-sm font-semibold text-orange-700 truncate">
                            {entry.hi}
                          </p>
                        </div>
                        {supported && (
                          <div className="flex flex-col gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => speak(entry.en, 'en', enId)}
                              title="Listen in English"
                              className={`px-2 py-1 text-[11px] font-semibold rounded border inline-flex items-center gap-1 ${
                                speakingId === enId
                                  ? 'bg-orange-50 border-orange-300 text-orange-700'
                                  : 'bg-white border-slate-200 text-blue-700 hover:border-blue-300'
                              }`}
                            >
                              <Volume2 className="w-3 h-3" />
                              EN
                            </button>
                            <button
                              type="button"
                              onClick={() => speak(entry.hi, 'hi', hiId)}
                              title="Listen in Hindi"
                              className={`px-2 py-1 text-[11px] font-semibold rounded border inline-flex items-center gap-1 ${
                                speakingId === hiId
                                  ? 'bg-orange-50 border-orange-300 text-orange-700'
                                  : 'bg-white border-slate-200 text-orange-700 hover:border-orange-300'
                              }`}
                            >
                              <Volume2 className="w-3 h-3" />
                              हिं
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs text-slate-600">
                  {lang === 'hi'
                    ? 'कोई भी हिन्दी या अंग्रेज़ी प्रश्न, परिभाषा या उत्तर यहाँ लिखें और स्पीकर बटन से सुनें।'
                    : 'Type or paste any Class 9 English or Hindi question, note, or paragraph below and press Speak.'}
                </p>
                <textarea
                  rows={3}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={
                    readerLang === 'hi'
                      ? 'यहाँ हिन्दी या अंग्रेज़ी पाठ लिखें (उदाहरण: प्रत्येक क्रिया के बराबर और विपरीत प्रतिक्रिया होती है।)'
                      : 'Type text to read aloud (e.g. Every action has an equal and opposite reaction.)'
                  }
                  className="w-full p-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex p-0.5 bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setReaderLang('en')}
                      className={`px-3 py-1 rounded-md ${
                        readerLang === 'en' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      English Voice
                    </button>
                    <button
                      type="button"
                      onClick={() => setReaderLang('hi')}
                      className={`px-3 py-1 rounded-md ${
                        readerLang === 'hi' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      हिन्दी आवाज़
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!customText.trim() || !supported}
                    onClick={() => speak(customText, readerLang, 'custom-text-reader')}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 inline-flex items-center gap-1.5"
                  >
                    {speakingId === 'custom-text-reader' ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        {lang === 'hi' ? 'रोकें' : 'Stop'}
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        {lang === 'hi' ? 'बोलकर सुनाएँ' : 'Speak Text'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
