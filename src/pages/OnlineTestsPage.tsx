import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OnlineTest } from '../types/curriculum';
import { SpeakButton } from '../components/SpeakButton';

interface OnlineTestsPageProps {
  initialTestId?: string | null;
  onClearInitialTest?: () => void;
}

export const OnlineTestsPage: React.FC<OnlineTestsPageProps> = ({
  initialTestId,
  onClearInitialTest,
}) => {
  const { lang, board, tests, subjects, saveTestAttempt } = useApp();
  const [typeFilter, setTypeFilter] = useState<'all' | 'chapter' | 'subject' | 'mock'>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');

  const [activeTest, setActiveTest] = useState<OnlineTest | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAtMs, setStartedAtMs] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTestId) {
      const found = tests.find((t) => t.id === initialTestId);
      if (found) {
        startTest(found);
      }
      onClearInitialTest?.();
    }
  }, [initialTestId, tests]);

  useEffect(() => {
    if (!activeTest || submitted) return;
    if (secondsLeft <= 0) {
      void handleSubmitTest();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [activeTest, submitted, secondsLeft]);

  const startTest = (test: OnlineTest) => {
    setActiveTest(test);
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft(test.durationMin * 60);
    setStartedAtMs(Date.now());
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitTest = async () => {
    if (!activeTest || submitted) return;
    setSubmitted(true);
    let correct = 0;
    activeTest.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correct += 1;
    });
    const total = activeTest.questions.length;
    const pct = total > 0 ? Math.round((correct / total) * 1000) / 10 : 0;
    const timeTakenSec = Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));

    await saveTestAttempt({
      quizId: activeTest.id,
      quizTitle: activeTest.title[lang],
      subjectId: activeTest.subjectId,
      chapterId: activeTest.chapterId,
      testType: activeTest.testType,
      score: correct,
      totalQuestions: total,
      percentage: pct,
      timeTakenSec,
      medium: lang,
      board,
    });
  };

  const filteredTests = useMemo(() => {
    return tests.filter((t) => {
      if (typeFilter !== 'all' && t.testType !== typeFilter) return false;
      if (subjectFilter !== 'all' && t.subjectId !== subjectFilter) return false;
      return true;
    });
  }, [tests, typeFilter, subjectFilter]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ACTIVE TEST RUNNER / SCORECARD
  if (activeTest) {
    const total = activeTest.questions.length;
    const correctCount = activeTest.questions.reduce(
      (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    if (submitted) {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <button
            type="button"
            onClick={() => setActiveTest(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === 'hi' ? 'सभी ऑनलाइन टेस्ट पर लौटें' : 'Back to All Online Tests'}
          </button>

          {/* Scorecard Banner */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-emerald-700">
                  {lang === 'hi' ? 'त्वरित परिणाम व स्कोरकार्ड सहेजा गया' : 'Instant Scorecard Saved'}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  {activeTest.title[lang]}
                </h1>
              </div>
              <div className="flex items-center gap-2 text-blue-700">
                <Trophy className="w-8 h-8" />
                <span className="font-display text-4xl font-bold tabular-nums">{pct}%</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-5">
              <div>
                <p className="text-xs text-slate-500">{lang === 'hi' ? 'सही उत्तर' : 'Correct Answers'}</p>
                <p className="font-mono text-xl font-bold text-emerald-700 tabular-nums mt-0.5">
                  {correctCount} / {total}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{lang === 'hi' ? 'गलत / छोड़े गए' : 'Incorrect / Skipped'}</p>
                <p className="font-mono text-xl font-bold text-orange-600 tabular-nums mt-0.5">
                  {total - correctCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{lang === 'hi' ? 'ग्रेड' : 'Performance'}</p>
                <p className="font-display text-xl font-bold text-slate-900 mt-0.5">
                  {pct >= 85
                    ? lang === 'hi' ? 'उत्कृष्ट (A+)' : 'Excellent (A+)'
                    : pct >= 60
                    ? lang === 'hi' ? 'अच्छा (B)' : 'Good (B)'
                    : lang === 'hi' ? 'पुनः अभ्यास करें' : 'Needs Revision'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => startTest(activeTest)}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                {lang === 'hi' ? 'पुनः प्रयास करें' : 'Retake Test'}
              </button>
              <button
                type="button"
                onClick={() => setActiveTest(null)}
                className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100"
              >
                {lang === 'hi' ? 'अन्य टेस्ट चुनें' : 'Explore More Tests'}
              </button>
            </div>
          </div>

          {/* Detailed Explanations */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {lang === 'hi' ? 'विस्तृत उत्तर व्याख्या' : 'Answer Key & Detailed Explanations'}
            </h2>
            {activeTest.questions.map((q, idx) => {
              const userChoice = answers[idx];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-slate-900 text-sm sm:text-base">
                      {idx + 1}. {q.question[lang]}
                    </p>
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    <strong>{lang === 'hi' ? 'आपका उत्तर: ' : 'Your Answer: '}</strong>
                    {userChoice !== undefined
                      ? q.options[userChoice][lang]
                      : lang === 'hi' ? 'उत्तर नहीं दिया गया' : 'Not answered'}
                  </p>
                  <p className="text-xs sm:text-sm text-emerald-800 font-semibold">
                    {lang === 'hi' ? 'सही उत्तर: ' : 'Correct Answer: '}
                    {q.options[q.correctIndex][lang]}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <strong>{lang === 'hi' ? 'व्याख्या: ' : 'Explanation: '}</strong>
                    {q.explanation[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    const q = activeTest.questions[currentIdx];

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl px-5 py-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              {lang === 'hi' ? `प्रश्न ${currentIdx + 1} / ${total}` : `Question ${currentIdx + 1} of ${total}`}
            </p>
            <h1 className="font-display text-base sm:text-lg font-bold text-slate-900">
              {activeTest.title[lang]}
            </h1>
          </div>
          <div className="flex items-center gap-2 font-mono text-base font-bold text-orange-700 tabular-nums">
            <Clock className="w-4 h-4" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {currentIdx + 1}. {q.question[lang]}
            </p>
            <SpeakButton
              id={`quiz-q-${activeTest.id}-${currentIdx}`}
              text={`${q.question[lang]}. ${q.options
                .map((opt, idx) => `${String.fromCharCode(65 + idx)}: ${opt[lang]}`)
                .join('. ')}`}
              lang={lang}
              compact
            />
          </div>

          <div className="space-y-3">
            {q.options.map((opt, oIdx) => {
              const selected = answers[currentIdx] === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: oIdx }))}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base transition-colors min-h-[48px] ${
                    selected
                      ? 'bg-blue-50 border-blue-600 text-blue-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                  }`}
                >
                  <span className="font-mono font-bold mr-3">{String.fromCharCode(65 + oIdx)}.</span>
                  {opt[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Palette */}
        <div className="flex flex-wrap gap-2">
          {activeTest.questions.map((item, idx) => {
            const answered = answers[idx] !== undefined;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`w-9 h-9 rounded-lg text-xs font-mono font-bold border tabular-nums ${
                  idx === currentIdx
                    ? 'bg-slate-900 text-white border-slate-900'
                    : answered
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-300 text-slate-700 disabled:opacity-40 hover:bg-slate-50 min-h-[44px]"
          >
            {lang === 'hi' ? 'पिछला प्रश्न' : 'Previous'}
          </button>

          <div className="flex items-center gap-3">
            {currentIdx < total - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
                className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-slate-900 text-white hover:bg-slate-800 min-h-[44px]"
              >
                {lang === 'hi' ? 'अगला प्रश्न' : 'Next Question'}
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => void handleSubmitTest()}
              className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 min-h-[44px]"
            >
              {lang === 'hi' ? 'टेस्ट सबमिट करें' : 'Submit Test'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // TEST DIRECTORY
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          {lang === 'hi' ? 'ऑनलाइन टेस्ट और मॉक परीक्षा केंद्र' : 'Class 9 Online Tests & Mock Exams'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
          {lang === 'hi'
            ? 'अध्यायवार MCQ, विषयवार परीक्षा और संपूर्ण पाठ्यक्रम मॉक टेस्ट—तुरंत जाँच, स्कोरकार्ड और सही उत्तर की व्याख्या के साथ।'
            : 'Practice chapter-wise MCQ quizzes, subject-wise assessments, and full-syllabus Class 9 mock exams with automatic checking and detailed answer explanations.'}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', en: 'All Tests', hi: 'सभी टेस्ट' },
              { id: 'chapter', en: 'Chapter-wise', hi: 'अध्यायवार' },
              { id: 'subject', en: 'Subject-wise', hi: 'विषयवार' },
              { id: 'mock', en: 'Full Syllabus Mock', hi: 'संपूर्ण मॉक टेस्ट' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors ${
                typeFilter === tab.id
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {lang === 'hi' ? tab.hi : tab.en}
            </button>
          ))}
        </div>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          aria-label="Filter tests by subject"
          className="px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:border-blue-600"
        >
          <option value="all">{lang === 'hi' ? 'सभी विषय' : 'All Subjects'}</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name[lang]}
            </option>
          ))}
        </select>
      </div>

      {/* Test Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTests.map((t) => {
          const typeLabel =
            t.testType === 'mock'
              ? lang === 'hi' ? 'फुल मॉक टेस्ट' : 'Full Mock Exam'
              : t.testType === 'subject'
              ? lang === 'hi' ? 'विषय परीक्षा' : 'Subject Test'
              : lang === 'hi' ? 'अध्याय क्विज़' : 'Chapter Quiz';

          return (
            <div
              key={t.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-blue-300 transition-colors"
            >
              <div>
                <p className="text-xs font-semibold text-purple-700">
                  {typeLabel} · {t.questions.length} {lang === 'hi' ? 'प्रश्न' : 'Questions'} · {t.durationMin}{' '}
                  {lang === 'hi' ? 'मिनट' : 'min'}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900 mt-1.5">
                  {t.title[lang]}
                </h2>
                <p className="text-xs text-slate-500 mt-2">
                  {lang === 'hi' ? 'स्वतः जाँच · त्वरित स्कोरकार्ड · व्याख्या सहित' : 'Auto-checking · Instant scorecard · Answer explanations'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => startTest(t)}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-blue-600 transition-colors min-h-[44px]"
              >
                {lang === 'hi' ? 'टेस्ट शुरू करें' : 'Start Online Test'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
