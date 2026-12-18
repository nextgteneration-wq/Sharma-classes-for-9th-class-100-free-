import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Printer,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOARDS } from '../data/curriculumIndex';
import { downloadChapterStudyBooklet } from '../lib/studyPdfExport';
import { ChapterVisualAid, MindMapDiagram } from '../components/InteractiveVisuals';
import { SpeakButton } from '../components/SpeakButton';

interface ChapterStudyPageProps {
  chapterId: string;
  onBackToSubject: (subjectId: string) => void;
  onStartChapterTest: (chapterId: string) => void;
}

type StudyTab = 'notes' | 'solutions' | 'formulas' | 'qa' | 'practice' | 'visuals';

export const ChapterStudyPage: React.FC<ChapterStudyPageProps> = ({
  chapterId,
  onBackToSubject,
  onStartChapterTest,
}) => {
  const {
    lang,
    setLang,
    board,
    chapters,
    subjects,
    selectedSchool,
    chapterProgress,
    toggleChapterProgress,
  } = useApp();
  const [activeTab, setActiveTab] = useState<StudyTab>('notes');
  const [notesMode, setNotesMode] = useState<'long' | 'short'>('long');
  const [selectedMcqAnswers, setSelectedMcqAnswers] = useState<Record<string, number>>({});
  const [revealedBlanks, setRevealedBlanks] = useState<Record<number, boolean>>({});
  const [revealedTF, setRevealedTF] = useState<Record<number, boolean>>({});

  const chapter = chapters.find((c) => c.id === chapterId) || chapters[0];
  const subject = subjects.find((s) => s.id === chapter.subjectId) || subjects[0];
  const boardInfo = BOARDS.find((b) => b.code === board) || BOARDS[0];
  const prog = chapterProgress[chapter.id];

  const tabs: { id: StudyTab; en: string; hi: string }[] = [
    { id: 'notes', en: 'Short & Long Notes', hi: 'शॉर्ट व लॉन्ग नोट्स' },
    { id: 'solutions', en: 'Step-by-Step Solutions', hi: 'चरणबद्ध अभ्यास हल' },
    { id: 'formulas', en: 'Formulas & Proofs', hi: 'सूत्र व प्रमेय' },
    { id: 'qa', en: 'VSA / SA / LA & PYQs', hi: 'महत्वपूर्ण प्रश्नोत्तर' },
    { id: 'practice', en: 'MCQ, Blanks & T/F', hi: 'वस्तुनिष्ठ अभ्यास' },
    { id: 'visuals', en: 'Diagrams, Labs & Extras', hi: 'चित्र, प्रयोग व विशेष' },
  ];

  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Chapter Top Header */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={() => onBackToSubject(subject.id)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-4 h-4" />
              {subject.name[lang]}
            </button>

            <div className="inline-flex p-0.5 bg-slate-200/80 rounded-lg">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
                  lang === 'en' ? 'bg-white text-blue-700' : 'text-slate-600'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
                  lang === 'hi' ? 'bg-white text-orange-700' : 'text-slate-600'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-blue-700">
                {lang === 'hi' ? `अध्याय ${chapter.chapterNumber}` : `Chapter ${chapter.chapterNumber}`}
                {chapter.subDiscipline ? ` · ${chapter.subDiscipline}` : ''} · {chapter.exerciseNumbers.join(', ')}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1 text-balance">
                {chapter.title[lang]}
              </h1>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{chapter.overview[lang]}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
              <SpeakButton
                id={`ch-overview-${chapter.id}`}
                text={`${chapter.title[lang]}. ${chapter.overview[lang]}`}
                lang={lang}
                label={lang === 'hi' ? 'अध्याय सुनें' : 'Listen Chapter'}
              />
              <button
                type="button"
                onClick={() =>
                  downloadChapterStudyBooklet({
                    chapter,
                    subject,
                    lang,
                    boardLabel: boardInfo.name[lang],
                    school: selectedSchool,
                  })
                }
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 min-h-[44px] whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-blue-700" />
                {lang === 'hi' ? 'PDF नोट्स डाउनलोड' : 'Download PDF Notes'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 min-h-[44px] whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                {lang === 'hi' ? 'प्रिंट' : 'Print'}
              </button>
              <button
                type="button"
                onClick={() => void toggleChapterProgress(subject.id, chapter.id, 'bookmarked')}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 min-h-[44px] ${
                  prog?.bookmarked
                    ? 'bg-orange-50 border-orange-300 text-orange-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={prog?.bookmarked ? 'currentColor' : 'none'} />
                {prog?.bookmarked
                  ? lang === 'hi' ? 'सहेजा गया' : 'Saved'
                  : lang === 'hi' ? 'सहेजें' : 'Bookmark'}
              </button>

              <button
                type="button"
                onClick={() => void toggleChapterProgress(subject.id, chapter.id, 'completed')}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 min-h-[44px] ${
                  prog?.completed
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {prog?.completed
                  ? lang === 'hi' ? 'पूर्ण हुआ' : 'Completed'
                  : lang === 'hi' ? 'पूर्ण चिह्नित करें' : 'Mark Complete'}
              </button>

              {chapter.mcqs.length > 0 && (
                <button
                  type="button"
                  onClick={() => onStartChapterTest(chapter.id)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 inline-flex items-center gap-1.5 min-h-[44px] whitespace-nowrap"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  {lang === 'hi' ? 'अध्याय ऑनलाइन टेस्ट' : 'Take Chapter Test'}
                </button>
              )}
            </div>
          </div>

          {/* Board & School Syllabus Identification Note */}
          <div className="mt-5 bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-slate-900">
                {selectedSchool
                  ? `${selectedSchool.name[lang]} · `
                  : ''}
                {lang === 'hi' ? 'बोर्ड पाठ्यक्रम स्पष्टीकरण:' : `Syllabus Scope (${board.replace('_', ' ')}):`}
              </strong>{' '}
              {chapter.boardSpecificNote[lang]}
            </span>
            <span className="text-slate-500 font-medium">
              {chapter.boards.join(' · ')}
            </span>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto py-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {lang === 'hi' ? tab.hi : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* TAB 1: SHORT NOTES & DETAILED LONG NOTES */}
        {activeTab === 'notes' && (
          <div className="space-y-8">
            {/* Short Notes vs Long Notes Mode Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 print:hidden">
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {lang === 'hi' ? 'अध्ययन नोट्स मोड चुनें' : 'Choose Study Notes Format'}
                </p>
                <p className="text-xs text-slate-600">
                  {lang === 'hi'
                    ? 'परीक्षा से पहले त्वरित रिवीज़न के लिए शॉर्ट नोट्स या संपूर्ण व्याख्या के लिए विस्तृत लॉन्ग नोट्स चुनें।'
                    : 'Switch between crisp 2-minute Short Revision Notes and Detailed Long Notes with complete explanations.'}
                </p>
              </div>
              <div className="inline-flex p-1 bg-slate-200/80 rounded-xl shrink-0 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setNotesMode('short')}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    notesMode === 'short'
                      ? 'bg-white text-emerald-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lang === 'hi' ? 'शॉर्ट नोट्स (Quick Revision)' : 'Short Notes (Quick Revision)'}
                </button>
                <button
                  type="button"
                  onClick={() => setNotesMode('long')}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    notesMode === 'long'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lang === 'hi' ? 'विस्तृत लॉन्ग नोट्स' : 'Detailed Long Notes'}
                </button>
              </div>
            </div>

            {/* CMS PDF Attachment if available */}
            {chapter.pdfNoteUrl && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-blue-700">
                    {lang === 'hi' ? 'डाउनलोड योग्य PDF नोट्स' : 'Attached PDF Study Notes'}
                  </p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    {chapter.pdfNoteTitle || chapter.title[lang]}
                  </p>
                </div>
                <a
                  href={chapter.pdfNoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 inline-flex items-center gap-1.5"
                >
                  {lang === 'hi' ? 'PDF खोलें' : 'Open PDF Notes'}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {notesMode === 'short' ? (
              /* SHORT REVISION NOTES VIEW */
              <div className="space-y-6">
                <section className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-emerald-700">
                        {lang === 'hi' ? 'त्वरित परीक्षा रिवीज़न शीट' : 'Quick Exam Revision Sheet'}
                      </p>
                      <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                        {lang === 'hi' ? 'अध्याय का सार (Short Notes)' : 'Chapter Key Takeaways (Short Notes)'}
                      </h2>
                    </div>
                    <SpeakButton
                      id={`ch-short-${chapter.id}`}
                      text={`${chapter.title[lang]}. ${chapter.overview[lang]}. ${chapter.notes
                        .map((s) => `${s.heading[lang]}: ${s.points[0]?.[lang] || ''}`)
                        .join('. ')}`}
                      lang={lang}
                      compact
                    />
                  </div>

                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {chapter.overview[lang]}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    {chapter.notes.map((sec, idx) => (
                      <div key={idx} className="bg-white border border-emerald-200/80 rounded-xl p-4 space-y-1.5">
                        <h3 className="font-display text-sm font-bold text-slate-900">
                          {idx + 1}. {sec.heading[lang]}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {sec.points[0]?.[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Quick Formula / Topic Snapshot */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {lang === 'hi' ? 'पाठ के प्रमुख विषय (Key Topics)' : 'Must-Know Chapter Topics'}
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {chapter.topics.map((tp, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-bold text-blue-700 mt-0.5">{i + 1}.</span>
                          <span>{tp[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {chapter.formulas && chapter.formulas.length > 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {lang === 'hi' ? 'मुख्य सूत्र (Formula Snapshot)' : 'Formula Snapshot'}
                      </h3>
                      <div className="space-y-2">
                        {chapter.formulas.slice(0, 4).map((f, i) => (
                          <div key={i} className="text-xs sm:text-sm bg-blue-50/70 border border-blue-200 rounded-lg px-3 py-2">
                            <span className="font-semibold text-slate-800">{f.label[lang]}: </span>
                            <span className="font-mono font-bold text-blue-800">{f.expression}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {lang === 'hi' ? 'परीक्षा हेतु महत्वपूर्ण टिप्स' : 'Exam Readiness Highlights'}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {chapter.boardSpecificNote[lang]}
                      </p>
                      <p className="text-xs text-slate-500">
                        {chapter.vsaQuestions.length + chapter.saQuestions.length + chapter.laQuestions.length}{' '}
                        {lang === 'hi' ? 'महत्वपूर्ण प्रश्नोत्तर' : 'Important Q&A'} · {chapter.mcqs.length}{' '}
                        {lang === 'hi' ? 'MCQ अभ्यास प्रश्न' : 'MCQ Questions'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* DETAILED LONG NOTES VIEW */
              <div className="space-y-6">
                {chapter.notes.map((sec, idx) => (
                  <section key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <h2 className="font-display text-xl font-bold text-slate-900">
                        {String(idx + 1).padStart(2, '0')}. {sec.heading[lang]}
                      </h2>
                      <SpeakButton
                        id={`ch-note-${chapter.id}-${idx}`}
                        text={`${sec.heading[lang]}. ${sec.points.map((p) => p[lang]).join('. ')}`}
                        lang={lang}
                        compact
                      />
                    </div>
                    <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {sec.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="font-mono text-xs font-bold text-blue-700 mt-1 shrink-0">
                            {i + 1}.
                          </span>
                          <span>{pt[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            )}

            {/* Important Definitions */}
            {chapter.definitions.length > 0 && (
              <section>
                <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
                  {lang === 'hi' ? 'महत्वपूर्ण परिभाषाएँ' : 'Important Definitions'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chapter.definitions.map((def, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-base font-bold text-purple-800">
                          {def.term[lang]}
                        </h3>
                        <SpeakButton
                          id={`ch-def-${chapter.id}-${idx}`}
                          text={`${def.term[lang]}. ${def.meaning[lang]}`}
                          lang={lang}
                          compact
                        />
                      </div>
                      <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                        {def.meaning[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Visual Mind Map */}
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
                {lang === 'hi' ? 'अध्याय का विज़ुअल माइंड मैप' : 'Visual Revision Mind Map'}
              </h2>
              <MindMapDiagram data={chapter.mindMap} lang={lang} />
            </section>
          </div>
        )}

        {/* TAB 2: STEP-BY-STEP SOLUTIONS */}
        {activeTab === 'solutions' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {lang === 'hi' ? 'संपूर्ण चरण-दर-चरण अभ्यास हल' : 'Complete Step-by-Step Exercise Solutions'}
            </h2>
            {chapter.workedSolutions.map((sol, idx) => (
              <article key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-bold text-blue-700">{sol.exerciseRef}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'hi' ? 'पूर्ण समाधान' : 'Complete Solution'}</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                  Q{idx + 1}. {sol.question[lang]}
                </h3>
                <div className="space-y-2.5 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
                  {sol.steps.map((st, sIdx) => (
                    <p key={sIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                      {st[lang]}
                    </p>
                  ))}
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm font-semibold text-emerald-900">
                  {lang === 'hi' ? 'अंतिम उत्तर: ' : 'Final Answer: '}
                  {sol.finalAnswer[lang]}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 3: FORMULAS, THEOREMS & CHEMICAL EQUATIONS */}
        {activeTab === 'formulas' && (
          <div className="space-y-8">
            {chapter.formulas && chapter.formulas.length > 0 ? (
              <section className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {lang === 'hi' ? 'अध्याय सूत्र-पत्र एवं नियम' : 'Formula Sheet & Key Rules'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chapter.formulas.map((f, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
                      <h3 className="font-display text-base font-bold text-slate-900">{f.label[lang]}</h3>
                      <div className="font-mono text-sm sm:text-base font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 overflow-x-auto">
                        {f.expression}
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{f.explanation[lang]}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-sm text-slate-600">
                {lang === 'hi'
                  ? 'इस अध्याय में गणितीय सूत्रों के स्थान पर मुख्य परिभाषाएँ, व्याकरण नियम और अवधारणाएँ लागू हैं (नोट्स व विशेष अनुभाग देखें)।'
                  : 'This chapter emphasizes conceptual definitions, grammar/writing blueprints, or thematic analysis rather than algebraic formulas. Review Notes & Definitions or Special Extras.'}
              </div>
            )}

            {chapter.theoremsOrEquations && chapter.theoremsOrEquations.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {lang === 'hi' ? 'प्रमेय (उपपत्ति सहित) एवं रासायनिक समीकरण' : 'Theorems with Proofs & Balanced Equations'}
                </h2>
                {chapter.theoremsOrEquations.map((item, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                    <h3 className="font-display text-lg font-bold text-purple-800">{item.title[lang]}</h3>
                    <p className="text-sm font-semibold text-slate-800">{item.statement[lang]}</p>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                      {item.proofOrBalance[lang]}
                    </div>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {/* TAB 4: VSA, SA, LA & EXAM PYQs */}
        {activeTab === 'qa' && (
          <div className="space-y-10">
            {/* VSA */}
            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-blue-800">
                {lang === 'hi' ? 'अति लघु उत्तरीय प्रश्न (1–2 अंक)' : 'Very Short Answer Questions (1–2 Marks)'}
              </h2>
              {chapter.vsaQuestions.map((item, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="font-semibold text-slate-900 text-sm sm:text-base">
                    Q{idx + 1}. {item.q[lang]}
                  </p>
                  <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                    <strong className="text-emerald-700">{lang === 'hi' ? 'उत्तर: ' : 'Answer: '}</strong>
                    {item.a[lang]}
                  </p>
                </div>
              ))}
            </section>

            {/* SA */}
            {chapter.saQuestions.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-emerald-800">
                  {lang === 'hi' ? 'लघु उत्तरीय प्रश्न (3 अंक)' : 'Short Answer Questions (3 Marks)'}
                </h2>
                {chapter.saQuestions.map((item, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="font-semibold text-slate-900 text-sm sm:text-base">
                      Q{idx + 1}. {item.q[lang]}
                    </p>
                    <p className="text-sm text-slate-700 mt-2 leading-relaxed whitespace-pre-line">
                      <strong className="text-emerald-700">{lang === 'hi' ? 'उत्तर: ' : 'Answer: '}</strong>
                      {item.a[lang]}
                    </p>
                  </div>
                ))}
              </section>
            )}

            {/* LA */}
            {chapter.laQuestions.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-purple-800">
                  {lang === 'hi' ? 'दीर्घ उत्तरीय प्रश्न (4–5 अंक)' : 'Long Answer Questions (4–5 Marks)'}
                </h2>
                {chapter.laQuestions.map((item, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="font-semibold text-slate-900 text-sm sm:text-base">
                      Q{idx + 1}. {item.q[lang]}
                    </p>
                    <p className="text-sm text-slate-700 mt-2.5 leading-relaxed whitespace-pre-line">
                      {item.a[lang]}
                    </p>
                  </div>
                ))}
              </section>
            )}

            {/* Exam Important & Previous-Year Questions */}
            {chapter.examPyqs.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-orange-700">
                  {lang === 'hi' ? 'महत्वपूर्ण परीक्षा एवं विगत वर्ष के प्रश्न (PYQs)' : 'Important Exam & Previous-Year Questions'}
                </h2>
                {chapter.examPyqs.map((pyq, idx) => (
                  <div key={idx} className="bg-orange-50/50 border border-orange-200 rounded-xl p-5">
                    <p className="text-xs font-semibold text-orange-700 mb-1 tabular-nums">
                      {pyq.boardAndYear} · {pyq.marks} {lang === 'hi' ? 'अंक' : 'Marks'}
                    </p>
                    <p className="font-semibold text-slate-900 text-sm sm:text-base">{pyq.question[lang]}</p>
                    <p className="text-sm text-slate-700 mt-2 leading-relaxed whitespace-pre-line">
                      {pyq.answer[lang]}
                    </p>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {/* TAB 5: PRACTICE (MCQs, FILL IN THE BLANKS, TRUE/FALSE) */}
        {activeTab === 'practice' && (
          <div className="space-y-10">
            {/* Interactive MCQs */}
            {chapter.mcqs.length > 0 && (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {lang === 'hi' ? 'बहुविकल्पीय प्रश्न (MCQs — तुरंत जाँचें)' : 'Multiple Choice Questions (Instant Check)'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onStartChapterTest(chapter.id)}
                    className="text-xs font-semibold text-blue-700 hover:underline"
                  >
                    {lang === 'hi' ? 'टाइमर के साथ टेस्ट मोड में हल करें →' : 'Open Timed Quiz Mode →'}
                  </button>
                </div>

                {chapter.mcqs.map((mcq, qIdx) => {
                  const chosen = selectedMcqAnswers[mcq.id];
                  const answered = chosen !== undefined;
                  return (
                    <div key={mcq.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                      <p className="font-semibold text-slate-900 text-sm sm:text-base">
                        {qIdx + 1}. {mcq.question[lang]}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {mcq.options.map((opt, oIdx) => {
                          let cls = 'bg-white border-slate-200 text-slate-700 hover:border-blue-400';
                          if (answered) {
                            if (oIdx === mcq.correctIndex) {
                              cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                            } else if (oIdx === chosen) {
                              cls = 'bg-red-50 border-red-400 text-red-900';
                            }
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() =>
                                setSelectedMcqAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }))
                              }
                              className={`text-left px-4 py-3 rounded-xl border text-sm transition-colors min-h-[44px] ${cls}`}
                            >
                              <span className="font-mono font-bold mr-2">
                                {String.fromCharCode(65 + oIdx)}.
                              </span>
                              {opt[lang]}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs sm:text-sm text-slate-700">
                          <strong className={chosen === mcq.correctIndex ? 'text-emerald-700' : 'text-red-700'}>
                            {chosen === mcq.correctIndex
                              ? lang === 'hi' ? 'सही उत्तर! ' : 'Correct! '
                              : lang === 'hi' ? 'गलत उत्तर — ' : 'Incorrect — '}
                          </strong>
                          {mcq.explanation[lang]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* Fill in the Blanks */}
            {chapter.fillBlanks.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {lang === 'hi' ? 'रिक्त स्थान भरिए' : 'Fill in the Blanks'}
                </h2>
                {chapter.fillBlanks.map((fb, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-sm sm:text-base text-slate-800">
                      {idx + 1}. {fb.sentence[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedBlanks((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-blue-700 hover:bg-blue-50 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start sm:self-auto"
                    >
                      {revealedBlanks[idx] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {revealedBlanks[idx]
                        ? fb.answer[lang]
                        : lang === 'hi' ? 'उत्तर देखें' : 'Show Answer'}
                    </button>
                  </div>
                ))}
              </section>
            )}

            {/* True / False */}
            {chapter.trueFalse.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {lang === 'hi' ? 'सत्य / असत्य प्रश्न' : 'True & False Questions'}
                </h2>
                {chapter.trueFalse.map((tf, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-sm sm:text-base text-slate-800">
                        {idx + 1}. {tf.statement[lang]}
                      </p>
                      <button
                        type="button"
                        onClick={() => setRevealedTF((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-purple-700 hover:bg-purple-50 whitespace-nowrap shrink-0 self-start sm:self-auto"
                      >
                        {revealedTF[idx]
                          ? tf.isTrue
                            ? lang === 'hi' ? 'सत्य (True)' : 'TRUE'
                            : lang === 'hi' ? 'असत्य (False)' : 'FALSE'
                          : lang === 'hi' ? 'जाँचें' : 'Check Answer'}
                      </button>
                    </div>
                    {revealedTF[idx] && (
                      <p className="text-xs sm:text-sm text-slate-600 pt-1">{tf.reason[lang]}</p>
                    )}
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {/* TAB 6: DIAGRAMS, LAB EXPERIMENTS, TIMELINES, MAPS, WORD MEANINGS & WRITING */}
        {activeTab === 'visuals' && (
          <div className="space-y-8">
            {chapter.visualAidId && (
              <ChapterVisualAid visualAidId={chapter.visualAidId} lang={lang} />
            )}

            {/* Custom CMS Diagram Image if uploaded via Admin Panel */}
            {chapter.diagramUrl && (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                <img
                  src={chapter.diagramUrl}
                  alt={chapter.diagramCaption ? chapter.diagramCaption[lang] : chapter.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full max-w-2xl mx-auto rounded-xl border border-slate-200"
                />
                {chapter.diagramCaption && (
                  <p className="text-xs text-slate-600 text-center mt-3">{chapter.diagramCaption[lang]}</p>
                )}
              </div>
            )}

            {/* Science Practical Experiments */}
            {chapter.experiments && chapter.experiments.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-display text-xl font-bold text-emerald-800">
                  {lang === 'hi' ? 'प्रयोगात्मक गतिविधियाँ एवं व्याख्या' : 'Science Practical Activities & Experiments'}
                </h2>
                {chapter.experiments.map((exp, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                    <h3 className="font-display text-lg font-bold text-slate-900">{exp.title[lang]}</h3>
                    <p className="text-sm text-slate-700">
                      <strong>{lang === 'hi' ? 'उद्देश्य: ' : 'Aim: '}</strong>
                      {exp.aim[lang]}
                    </p>
                    <p className="text-sm text-slate-700">
                      <strong>{lang === 'hi' ? 'आवश्यक सामग्री: ' : 'Materials Required: '}</strong>
                      {exp.materials[lang]}
                    </p>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-sm text-slate-700">
                      <p className="font-semibold text-slate-900">{lang === 'hi' ? 'विधि:' : 'Procedure:'}</p>
                      {exp.procedure.map((step, sIdx) => (
                        <p key={sIdx}>
                          {sIdx + 1}. {step[lang]}
                        </p>
                      ))}
                    </div>
                    <p className="text-sm text-slate-700">
                      <strong className="text-blue-700">{lang === 'hi' ? 'प्रेक्षण: ' : 'Observation: '}</strong>
                      {exp.observation[lang]}
                    </p>
                    <p className="text-sm text-slate-700">
                      <strong className="text-emerald-700">{lang === 'hi' ? 'निष्कर्ष: ' : 'Conclusion: '}</strong>
                      {exp.conclusion[lang]}
                    </p>
                  </div>
                ))}
              </section>
            )}

            {/* Social Science Historical Timeline */}
            {chapter.timeline && chapter.timeline.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-display text-xl font-bold text-orange-800">
                  {lang === 'hi' ? 'महत्वपूर्ण ऐतिहासिक तिथियाँ एवं समयरेखा' : 'Important Dates & Historical Timeline'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {chapter.timeline.map((ev, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4">
                      <p className="font-mono text-sm font-bold text-orange-700 tabular-nums">{ev.year}</p>
                      <h3 className="font-display text-base font-bold text-slate-900 mt-1">{ev.event[lang]}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5">{ev.significance[lang]}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Map-Based Questions */}
            {chapter.mapQuestions && chapter.mapQuestions.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-blue-800">
                  {lang === 'hi' ? 'मानचित्र आधारित प्रश्न एवं उत्तर' : 'Map-Based Questions & Answers'}
                </h2>
                {chapter.mapQuestions.map((mq, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4">
                    <p className="text-xs font-semibold text-blue-700">{mq.location[lang]}</p>
                    <p className="text-sm font-semibold text-slate-900 mt-1">{mq.question[lang]}</p>
                    <p className="text-sm text-slate-700 mt-1">{mq.answer[lang]}</p>
                  </div>
                ))}
              </section>
            )}

            {/* Language Word Meanings, Grammar Blueprints & Character Sketches */}
            {chapter.wordMeanings && chapter.wordMeanings.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-purple-800">
                  {lang === 'hi' ? 'शब्दार्थ (Word Meanings)' : 'Vocabulary & Word Meanings'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {chapter.wordMeanings.map((wm, idx) => (
                    <div key={idx} className="bg-purple-50/50 border border-purple-200 rounded-xl p-4">
                      <p className="font-display font-bold text-slate-900 text-base">{wm.word}</p>
                      <p className="text-sm text-slate-700 mt-1">{wm.meaning[lang]}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {chapter.grammarAndWriting && chapter.grammarAndWriting.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-blue-800">
                  {lang === 'hi' ? 'लेखन प्रारूप एवं व्याकरण नियम' : 'Writing Formats & Grammar Rules'}
                </h2>
                {chapter.grammarAndWriting.map((gw, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                    <h3 className="font-display text-base font-bold text-slate-900">{gw.title[lang]}</h3>
                    <p className="text-sm text-slate-700">{gw.formatOrRule[lang]}</p>
                    <p className="text-xs text-slate-500">{gw.example[lang]}</p>
                  </div>
                ))}
              </section>
            )}

            {chapter.summaryOrCharacters && chapter.summaryOrCharacters.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-orange-800">
                  {lang === 'hi' ? 'सारांश एवं चरित्र-चित्रण' : 'Summary & Character Sketches'}
                </h2>
                {chapter.summaryOrCharacters.map((sc, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5">
                    <h3 className="font-display text-base font-bold text-slate-900">{sc.title[lang]}</h3>
                    <p className="text-sm text-slate-700 mt-2 leading-relaxed">{sc.content[lang]}</p>
                  </div>
                ))}
              </section>
            )}

            {/* Always include Mind Map here too if no dedicated interactive visual */}
            {!chapter.visualAidId && (
              <section>
                <h2 className="font-display text-xl font-bold text-slate-900 mb-3">
                  {lang === 'hi' ? 'विज़ुअल माइंड मैप' : 'Chapter Visual Mind Map'}
                </h2>
                <MindMapDiagram data={chapter.mindMap} lang={lang} />
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
