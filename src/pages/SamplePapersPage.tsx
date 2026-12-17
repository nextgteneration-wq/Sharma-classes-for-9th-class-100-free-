import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Printer,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_PAPERS } from '../data/curriculumIndex';
import { SpeakButton } from '../components/SpeakButton';

interface SamplePapersPageProps {
  initialSubjectId?: string | null;
  initialPaperId?: string | null;
  onClearInitial?: () => void;
}

export const SamplePapersPage: React.FC<SamplePapersPageProps> = ({
  initialSubjectId,
  initialPaperId,
  onClearInitial,
}) => {
  const { lang, setLang, subjects } = useApp();
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    initialSubjectId || 'mathematics'
  );
  const [selectedPaperNumber, setSelectedPaperNumber] = useState<1 | 2>(1);
  const [showAllSolutions, setShowAllSolutions] = useState<boolean>(true);
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialPaperId) {
      const found = SAMPLE_PAPERS.find((p) => p.id === initialPaperId);
      if (found) {
        setSelectedSubjectId(found.subjectId);
        setSelectedPaperNumber(found.paperNumber);
      }
      onClearInitial?.();
      return;
    }
    if (initialSubjectId) {
      setSelectedSubjectId(initialSubjectId);
      setSelectedPaperNumber(1);
      onClearInitial?.();
    }
  }, [initialSubjectId, initialPaperId, onClearInitial]);

  const subjectPapers = useMemo(
    () =>
      SAMPLE_PAPERS.filter((p) => p.subjectId === selectedSubjectId).sort(
        (a, b) => a.paperNumber - b.paperNumber
      ),
    [selectedSubjectId]
  );

  const activePaper = useMemo(
    () =>
      subjectPapers.find((p) => p.paperNumber === selectedPaperNumber) ||
      subjectPapers[0] ||
      SAMPLE_PAPERS[0],
    [subjectPapers, selectedPaperNumber]
  );

  const activeSubject = useMemo(
    () => subjects.find((s) => s.id === selectedSubjectId) || subjects[0],
    [subjects, selectedSubjectId]
  );

  const totalQuestionsCount = useMemo(
    () => activePaper.sections.reduce((acc, sec) => acc + sec.questions.length, 0),
    [activePaper]
  );

  const handleToggleAllSolutions = () => {
    const next = !showAllSolutions;
    setShowAllSolutions(next);
    setExpandedQuestions({});
  };

  const isQuestionSolutionVisible = (key: string) => {
    if (key in expandedQuestions) return expandedQuestions[key];
    return showAllSolutions;
  };

  const toggleSingleSolution = (key: string) => {
    const currentlyVisible = isQuestionSolutionVisible(key);
    setExpandedQuestions((prev) => ({ ...prev, [key]: !currentlyVisible }));
  };

  const accentBar = {
    blue: 'bg-blue-600',
    green: 'bg-emerald-600',
    orange: 'bg-orange-600',
    purple: 'bg-purple-600',
  }[activeSubject?.accent || 'blue'];

  const accentText = {
    blue: 'text-blue-700',
    green: 'text-emerald-700',
    orange: 'text-orange-700',
    purple: 'text-purple-700',
  }[activeSubject?.accent || 'blue'];

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Subject Filter Strip */}
      <div className="bg-slate-50 border-b border-slate-200 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          {subjects.map((subj) => {
            const count = SAMPLE_PAPERS.filter((p) => p.subjectId === subj.id).length;
            if (count === 0) return null;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => {
                  setSelectedSubjectId(subj.id);
                  setSelectedPaperNumber(1);
                  setExpandedQuestions({});
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  subj.id === selectedSubjectId
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {subj.name[lang]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Page Header + Set 1 / Set 2 Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-200 print:hidden">
          <div>
            <p className={`text-xs font-semibold ${accentText}`}>
              Sharma Classes for Ninth Class ·{' '}
              {lang === 'hi'
                ? 'प्रत्येक विषय के 2 हल सैंपल पेपर (कुल 16 पेपर)'
                : '2 Solved Sample Papers Per Subject (16 Papers Total)'}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {activeSubject?.name[lang]} —{' '}
              {lang === 'hi' ? 'हल सहित सैंपल पेपर' : 'Solved Sample Papers'}
            </h1>
            <p className="text-sm text-slate-600 mt-1.5">
              {lang === 'hi'
                ? 'नवीनतम बोर्ड पैटर्न के अनुसार सेट 1 और सेट 2, संपूर्ण चरण-दर-चरण उत्तर सहित।'
                : 'Latest board-pattern Set 1 and Set 2 question papers with complete step-by-step solutions.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex p-0.5 bg-slate-100 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  lang === 'en' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  lang === 'hi' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleAllSolutions}
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1.5 min-h-[40px]"
            >
              {showAllSolutions ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showAllSolutions
                ? lang === 'hi'
                  ? 'सभी हल छिपाएँ (अभ्यास मोड)'
                  : 'Hide All Solutions (Practice)'
                : lang === 'hi'
                ? 'सभी हल दिखाएँ'
                : 'Show All Solutions'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 inline-flex items-center gap-1.5 min-h-[40px]"
            >
              <Printer className="w-4 h-4" />
              {lang === 'hi' ? 'प्रिंट करें' : 'Print Paper'}
            </button>
          </div>
        </div>

        {/* Set 1 & Set 2 Cards Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 print:hidden">
          {subjectPapers.map((paper) => {
            const isSelected = paper.id === activePaper.id;
            return (
              <button
                key={paper.id}
                type="button"
                onClick={() => {
                  setSelectedPaperNumber(paper.paperNumber);
                  setExpandedQuestions({});
                }}
                className={`text-left p-5 rounded-2xl border transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-600'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold font-mono ${
                      isSelected ? 'text-blue-700' : 'text-slate-500'
                    }`}
                  >
                    {lang === 'hi'
                      ? `सैंपल पेपर सेट ${paper.paperNumber}`
                      : `SAMPLE PAPER SET ${paper.paperNumber}`}
                  </span>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {paper.maxMarks} {lang === 'hi' ? 'अंक' : 'Marks'} · {paper.durationHours}
                  </span>
                </div>
                <p className="font-display text-base font-bold text-slate-900 mt-1.5">
                  {paper.title[lang]}
                </p>
                <p className="text-xs text-slate-600 mt-1">{paper.boardLabel[lang]}</p>
              </button>
            );
          })}
        </div>

        {/* Exam Paper Sheet */}
        <article className="mt-8 bg-white border border-slate-200 rounded-2xl overflow-hidden print:border-none print:mt-0">
          <div className={`h-1.5 w-full ${accentBar} print:hidden`} />

          {/* Official Exam Header */}
          <div className="p-6 sm:p-8 border-b border-slate-200 bg-slate-50/70">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold tracking-wider uppercase text-blue-700">
                Sharma Classes for Ninth Class
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                {activePaper.title[lang]}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {activePaper.boardLabel[lang]}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-semibold text-slate-700 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-500" />
                {lang === 'hi' ? 'समय:' : 'Time Allowed:'} {activePaper.durationHours}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-slate-500" />
                {lang === 'hi' ? 'कुल प्रश्न:' : 'Total Questions:'} {totalQuestionsCount}
              </span>
              <span>
                {lang === 'hi' ? 'अधिकतम अंक:' : 'Maximum Marks:'} {activePaper.maxMarks}
              </span>
            </div>

            {/* General Instructions */}
            <div className="mt-5 bg-white border border-slate-200 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {lang === 'hi' ? 'सामान्य निर्देश (General Instructions)' : 'General Instructions'}
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-5">
                {activePaper.generalInstructions.map((inst, idx) => (
                  <li key={idx}>{inst[lang]}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sections & Questions */}
          <div className="p-6 sm:p-8 space-y-10">
            {activePaper.sections.map((section) => (
              <section key={section.sectionCode} className="space-y-5">
                <div className="pb-3 border-b border-slate-200">
                  <p className={`text-xs font-bold font-mono uppercase ${accentText}`}>
                    {section.sectionCode}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                    {section.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {section.instructions[lang]}
                  </p>
                </div>

                <div className="space-y-5">
                  {section.questions.map((item) => {
                    const qKey = `${activePaper.id}-${section.sectionCode}-${item.qNo}`;
                    const solutionVisible = isQuestionSolutionVisible(qKey);

                    return (
                      <div
                        key={qKey}
                        className="border border-slate-200 rounded-xl p-5 bg-white"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-2 min-w-0 flex-1">
                            <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                              <span className="font-mono font-bold text-blue-700 mr-2">
                                {item.qNo}.
                              </span>
                              {item.question[lang]}
                            </p>

                            {/* MCQ Options if present */}
                            {item.options && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                                {item.options.map((opt, oIdx) => (
                                  <div
                                    key={oIdx}
                                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700"
                                  >
                                    <span className="font-mono font-bold text-slate-500 mr-2">
                                      ({String.fromCharCode(65 + oIdx)})
                                    </span>
                                    {opt[lang]}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          <span className="text-xs font-mono font-bold text-slate-600 whitespace-nowrap shrink-0 tabular-nums">
                            [{item.marks} {lang === 'hi' ? 'अंक' : item.marks === 1 ? 'Mark' : 'Marks'}]
                          </span>
                        </div>

                        {/* Solution Toggle Control + Speaker Button */}
                        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 print:hidden">
                          <button
                            type="button"
                            onClick={() => toggleSingleSolution(qKey)}
                            className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1.5"
                          >
                            {solutionVisible ? (
                              <>
                                <ChevronUp className="w-4 h-4" />
                                {lang === 'hi' ? 'हल छिपाएँ' : 'Hide Step-by-Step Solution'}
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-4 h-4" />
                                {lang === 'hi' ? 'संपूर्ण हल देखें' : 'View Step-by-Step Solution'}
                              </>
                            )}
                          </button>
                          <SpeakButton
                            id={`sp-speak-${qKey}`}
                            text={`${item.question[lang]}. ${
                              solutionVisible
                                ? `${item.solutionSteps.map((s) => s[lang]).join('. ')}. ${
                                    item.finalAnswer[lang]
                                  }`
                                : ''
                            }`}
                            lang={lang}
                            label={
                              solutionVisible
                                ? lang === 'hi'
                                  ? 'प्रश्न व हल सुनें'
                                  : 'Listen Q & Sol'
                                : lang === 'hi'
                                ? 'प्रश्न सुनें'
                                : 'Listen Q'
                            }
                            compact
                          />
                        </div>

                        {/* Step-by-Step Solution Panel */}
                        {solutionVisible && (
                          <div className="mt-3 bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2.5">
                            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                              {lang === 'hi' ? 'चरण-दर-चरण हल (Solution)' : 'Step-by-Step Solution'}
                            </p>
                            <ol className="space-y-1.5 text-xs sm:text-sm text-slate-800 list-decimal pl-5 leading-relaxed">
                              {item.solutionSteps.map((step, sIdx) => (
                                <li key={sIdx}>{step[lang]}</li>
                              ))}
                            </ol>
                            <div className="pt-2 border-t border-emerald-200/80 flex items-start gap-2 text-xs sm:text-sm font-semibold text-emerald-900">
                              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                              <span>
                                {lang === 'hi' ? 'अंतिम उत्तर: ' : 'Final Answer: '}
                                {item.finalAnswer[lang]}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};
