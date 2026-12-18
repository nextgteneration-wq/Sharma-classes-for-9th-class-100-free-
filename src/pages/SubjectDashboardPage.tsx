import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, BookOpen, CheckCircle2, ClipboardCheck, Download, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOARDS } from '../data/curriculumIndex';
import { downloadChapterStudyBooklet } from '../lib/studyPdfExport';

interface SubjectDashboardPageProps {
  subjectId: string;
  onSelectSubject: (subjectId: string) => void;
  onOpenChapter: (chapterId: string) => void;
  onStartSubjectTest: (subjectId: string) => void;
  onOpenSamplePapers: (subjectId: string) => void;
}

export const SubjectDashboardPage: React.FC<SubjectDashboardPageProps> = ({
  subjectId,
  onSelectSubject,
  onOpenChapter,
  onStartSubjectTest,
  onOpenSamplePapers,
}) => {
  const {
    lang,
    board,
    subjects,
    chapters,
    textbooks,
    selectedSchool,
    chapterProgress,
    toggleChapterProgress,
  } = useApp();
  const [disciplineFilter, setDisciplineFilter] = useState<string>('ALL');
  const [bookFilterId, setBookFilterId] = useState<string>('ALL');

  const activeSubject = subjects.find((s) => s.id === subjectId) || subjects[0];
  const boardInfo = BOARDS.find((b) => b.code === board) || BOARDS[0];

  const subjectBooks = useMemo(() => {
    return textbooks.filter((b) => b.subjectId === activeSubject.id);
  }, [textbooks, activeSubject.id]);

  const subjectChapters = useMemo(() => {
    return chapters
      .filter((c) => c.subjectId === activeSubject.id)
      .sort((a, b) => a.chapterNumber - b.chapterNumber);
  }, [chapters, activeSubject.id]);

  const disciplines = useMemo(() => {
    const set = new Set<string>();
    subjectChapters.forEach((c) => {
      if (c.subDiscipline) set.add(c.subDiscipline);
    });
    return Array.from(set);
  }, [subjectChapters]);

  const filteredChapters = useMemo(() => {
    let list = subjectChapters;
    if (bookFilterId !== 'ALL') {
      const selectedBook = subjectBooks.find((b) => b.id === bookFilterId);
      if (selectedBook) {
        const set = new Set(selectedBook.chapterIds);
        list = list.filter((c) => set.has(c.id));
      }
    }
    if (disciplineFilter !== 'ALL') {
      list = list.filter((c) => c.subDiscipline === disciplineFilter);
    }
    return list;
  }, [subjectChapters, subjectBooks, bookFilterId, disciplineFilter]);

  const completedCount = subjectChapters.filter((c) => chapterProgress[c.id]?.completed).length;
  const completionPct =
    subjectChapters.length > 0 ? Math.round((completedCount / subjectChapters.length) * 100) : 0;

  const accentBg = {
    blue: 'bg-blue-600',
    green: 'bg-emerald-600',
    orange: 'bg-orange-600',
    purple: 'bg-purple-600',
  }[activeSubject.accent];

  const accentText = {
    blue: 'text-blue-700',
    green: 'text-emerald-700',
    orange: 'text-orange-700',
    purple: 'text-purple-700',
  }[activeSubject.accent];

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Subject Horizontal Navigation Strip */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                onSelectSubject(s.id);
                setDisciplineFilter('ALL');
                setBookFilterId('ALL');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                s.id === activeSubject.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {s.name[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Dashboard Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className={`text-xs font-semibold ${accentText}`}>
              {boardInfo.name[lang]} · {activeSubject.bookTitle[lang]}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {activeSubject.name[lang]}{' '}
              <span className="text-slate-400 font-normal">
                ({lang === 'hi' ? activeSubject.name.en : activeSubject.name.hi})
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {activeSubject.shortDesc[lang]}
            </p>

            {/* Progress Bar */}
            <div className="mt-5 max-w-md">
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5 tabular-nums">
                <span>{lang === 'hi' ? 'अध्याय पूर्णता प्रगति' : 'Chapter Mastery Progress'}</span>
                <span>
                  {completedCount}/{subjectChapters.length} ({completionPct}%)
                </span>
              </div>
              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div className={`h-full ${accentBg} transition-all duration-300`} style={{ width: `${completionPct}%` }} />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenSamplePapers(activeSubject.id)}
              className="px-4 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]"
            >
              <FileText className="w-4 h-4 text-emerald-700" />
              {lang === 'hi' ? '2 हल सैंपल पेपर' : '2 Solved Sample Papers'}
            </button>
            <button
              type="button"
              onClick={() => onStartSubjectTest(activeSubject.id)}
              className={`px-5 py-3 text-sm font-semibold text-white ${accentBg} rounded-xl hover:opacity-95 transition-opacity inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]`}
            >
              <ClipboardCheck className="w-4 h-4" />
              {lang === 'hi' ? 'विषय ऑनलाइन टेस्ट दें' : 'Take Subject Test'}
            </button>
          </div>
        </div>

        {/* Prescribed Textbooks Filter Strip */}
        {subjectBooks.length > 0 && (
          <div className="mt-6 space-y-2">
            <p className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-blue-700" />
              {lang === 'hi'
                ? 'पुस्तक के अनुसार अध्याय फ़िल्टर करें (NCERT / राज्य बोर्ड / संदर्भ पुस्तक):'
                : 'Filter Chapters by Textbook (NCERT / State Board / Reference Guide):'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setBookFilterId('ALL')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  bookFilterId === 'ALL'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lang === 'hi'
                  ? `सभी पुस्तकें (${subjectChapters.length} अध्याय)`
                  : `All Books (${subjectChapters.length} Chapters)`}
              </button>
              {subjectBooks.map((bk) => {
                const isSchoolBook = selectedSchool?.prescribedBookIds.includes(bk.id);
                return (
                  <button
                    key={bk.id}
                    type="button"
                    onClick={() => setBookFilterId(bk.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                      bookFilterId === bk.id
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {bk.title[lang]}
                    {isSchoolBook ? (lang === 'hi' ? ' · मेरा स्कूल' : ' · My School') : ''}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sub-discipline Filter Bar */}
        {disciplines.length > 1 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDisciplineFilter('ALL')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                disciplineFilter === 'ALL'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {lang === 'hi' ? 'सभी भाग' : 'All Sections'}
            </button>
            {disciplines.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDisciplineFilter(d)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  disciplineFilter === d
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        )}

        {/* Chapters List */}
        <div className="mt-6 space-y-4">
          {filteredChapters.length === 0 ? (
            <div className="border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
              {lang === 'hi'
                ? 'इस विषय के लिए अभी कोई अध्याय नहीं मिला। आप एडमिन पैनल से नए अध्याय जोड़ सकते हैं।'
                : 'No chapters found in this section yet. Administrators can publish new chapters anytime via Admin CMS.'}
            </div>
          ) : (
            filteredChapters.map((ch) => {
              const prog = chapterProgress[ch.id];
              const isCompleted = Boolean(prog?.completed);
              const isBookmarked = Boolean(prog?.bookmarked);
              return (
                <div
                  key={ch.id}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 sm:p-6 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className={`font-mono font-bold ${accentText}`}>
                        {lang === 'hi' ? `अध्याय ${ch.chapterNumber}` : `Chapter ${String(ch.chapterNumber).padStart(2, '0')}`}
                      </span>
                      {ch.subDiscipline && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-slate-700">{ch.subDiscipline}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{ch.exerciseNumbers.slice(0, 3).join(', ')}</span>
                      {ch.isCustomCms && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-purple-700 font-semibold">CMS Updated</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className="text-left block group"
                    >
                      <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {ch.title[lang]}
                      </h2>
                    </button>

                    <p className="text-sm text-slate-600 leading-relaxed">{ch.overview[lang]}</p>

                    <p className="text-xs text-slate-500 pt-1">
                      {ch.workedSolutions.length} {lang === 'hi' ? 'हल अभ्यास' : 'Worked Solutions'} ·{' '}
                      {ch.vsaQuestions.length + ch.saQuestions.length + ch.laQuestions.length}{' '}
                      {lang === 'hi' ? 'प्रश्नोत्तर' : 'Q&A'} · {ch.mcqs.length}{' '}
                      {lang === 'hi' ? 'बहुविकल्पीय' : 'MCQs'}
                      {ch.visualAidId ? ` · ${lang === 'hi' ? 'इंटरैक्टिव चित्र सहित' : 'Interactive Visual Included'}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        downloadChapterStudyBooklet({
                          chapter: ch,
                          subject: activeSubject,
                          lang,
                          boardLabel: boardInfo.name[lang],
                          school: selectedSchool,
                        })
                      }
                      aria-label={lang === 'hi' ? 'PDF नोट्स डाउनलोड करें' : 'Download PDF study notes'}
                      title={lang === 'hi' ? 'PDF नोट्स डाउनलोड करें' : 'Download PDF study notes'}
                      className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-blue-700 hover:border-blue-300 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => void toggleChapterProgress(activeSubject.id, ch.id, 'bookmarked')}
                      aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark chapter'}
                      className={`p-2.5 rounded-xl border min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors ${
                        isBookmarked
                          ? 'bg-orange-50 border-orange-300 text-orange-600'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                    </button>

                    <button
                      type="button"
                      onClick={() => void toggleChapterProgress(activeSubject.id, ch.id, 'completed')}
                      aria-label={isCompleted ? 'Mark incomplete' : 'Mark chapter complete'}
                      className={`p-2.5 rounded-xl border min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors ${
                        isCompleted
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-blue-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap min-h-[44px]"
                    >
                      {lang === 'hi' ? 'अध्याय पढ़ें' : 'Study Chapter'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
