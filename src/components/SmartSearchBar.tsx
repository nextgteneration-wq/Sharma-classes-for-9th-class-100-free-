import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOARDS, SAMPLE_PAPERS } from '../data/curriculumIndex';
import { BoardCode } from '../types/curriculum';

interface SmartSearchBarProps {
  onSelectSubject: (subjectId: string) => void;
  onSelectChapter: (chapterId: string) => void;
  onSelectBoard: (board: BoardCode) => void;
  onSelectSamplePaper?: (paperId: string) => void;
}

interface SearchHit {
  type: 'subject' | 'chapter' | 'question' | 'exercise' | 'board' | 'sample-paper';
  id: string;
  title: string;
  subtitle: string;
  action: () => void;
}

export const SmartSearchBar: React.FC<SmartSearchBarProps> = ({
  onSelectSubject,
  onSelectChapter,
  onSelectBoard,
  onSelectSamplePaper,
}) => {
  const { lang, subjects, chapters } = useApp();
  const [queryText, setQueryText] = useState('');
  const [focused, setFocused] = useState(false);

  const results = useMemo<SearchHit[]>(() => {
    const q = queryText.trim().toLowerCase();
    if (q.length < 2) return [];

    const hits: SearchHit[] = [];

    // 1. Search Boards
    for (const b of BOARDS) {
      const hay = `${b.code} ${b.name.en} ${b.name.hi} ${b.shortName.en} ${b.shortName.hi}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          type: 'board',
          id: `board-${b.code}`,
          title: b.name[lang],
          subtitle: `${lang === 'hi' ? 'बोर्ड पाठ्यक्रम' : 'Board Syllabus'} · ${b.textbookSeries[lang]}`,
          action: () => {
            onSelectBoard(b.code);
            setQueryText('');
            setFocused(false);
          },
        });
      }
    }

    // 2. Search Sample Papers
    if (onSelectSamplePaper) {
      for (const sp of SAMPLE_PAPERS) {
        const subj = subjects.find((s) => s.id === sp.subjectId);
        const subjHay = subj ? `${subj.name.en} ${subj.name.hi}` : sp.subjectId;
        const hay =
          `sample paper model paper set ${sp.paperNumber} सैंपल पेपर मॉडल पेपर ${sp.title.en} ${sp.title.hi} ${sp.boardLabel.en} ${sp.boardLabel.hi} ${subjHay}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            type: 'sample-paper',
            id: `sp-${sp.id}`,
            title: sp.title[lang],
            subtitle: `${lang === 'hi' ? 'हल सैंपल पेपर' : 'Solved Sample Paper'} · ${sp.maxMarks} ${
              lang === 'hi' ? 'अंक' : 'Marks'
            } · ${sp.durationHours}`,
            action: () => {
              onSelectSamplePaper(sp.id);
              setQueryText('');
              setFocused(false);
            },
          });
        }
      }
    }

    // 3. Search Subjects
    for (const s of subjects) {
      const hay = `${s.name.en} ${s.name.hi} ${s.shortDesc.en} ${s.shortDesc.hi} ${s.bookTitle.en}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          type: 'subject',
          id: `subj-${s.id}`,
          title: `${s.name.en} (${s.name.hi})`,
          subtitle: `${lang === 'hi' ? 'विषय डैशबोर्ड' : 'Subject Dashboard'} · ${s.bookTitle[lang]}`,
          action: () => {
            onSelectSubject(s.id);
            setQueryText('');
            setFocused(false);
          },
        });
      }
    }

    // 4. Search Chapters, Topics, Exercise Numbers & Questions
    for (const ch of chapters) {
      const subj = subjects.find((s) => s.id === ch.subjectId);
      const subjLabel = subj ? subj.name[lang] : ch.subjectId;

      // Exercise number match
      const matchedEx = ch.exerciseNumbers.find((ex) => ex.toLowerCase().includes(q));
      if (matchedEx) {
        hits.push({
          type: 'exercise',
          id: `ex-${ch.id}-${matchedEx}`,
          title: `${matchedEx} — ${ch.title[lang]}`,
          subtitle: `${lang === 'hi' ? 'अभ्यास हल' : 'Exercise Solution'} · ${subjLabel}`,
          action: () => {
            onSelectChapter(ch.id);
            setQueryText('');
            setFocused(false);
          },
        });
      }

      // Chapter title / topic match
      const topicText = ch.topics.map((t) => `${t.en} ${t.hi}`).join(' ');
      const chHay = `${ch.title.en} ${ch.title.hi} ${ch.overview.en} ${ch.overview.hi} ${topicText} ${ch.subDiscipline || ''}`.toLowerCase();
      if (chHay.includes(q)) {
        hits.push({
          type: 'chapter',
          id: `ch-${ch.id}`,
          title: `Ch ${ch.chapterNumber}: ${ch.title[lang]}`,
          subtitle: `${subjLabel} · ${ch.boards.slice(0, 3).join(', ')}`,
          action: () => {
            onSelectChapter(ch.id);
            setQueryText('');
            setFocused(false);
          },
        });
      }

      // Questions match (Worked Solutions + VSA + SA + MCQs)
      const allQs = [
        ...ch.workedSolutions.map((w) => ({ q: w.question, ref: w.exerciseRef })),
        ...ch.vsaQuestions.map((v) => ({ q: v.q, ref: 'VSA' })),
        ...ch.saQuestions.map((v) => ({ q: v.q, ref: 'SA' })),
        ...ch.mcqs.map((m) => ({ q: m.question, ref: 'MCQ' })),
      ];
      for (const item of allQs) {
        if (`${item.q.en} ${item.q.hi}`.toLowerCase().includes(q)) {
          hits.push({
            type: 'question',
            id: `q-${ch.id}-${item.q.en.slice(0, 24)}`,
            title: item.q[lang],
            subtitle: `${item.ref} · ${subjLabel} · ${ch.title[lang]}`,
            action: () => {
              onSelectChapter(ch.id);
              setQueryText('');
              setFocused(false);
            },
          });
          break;
        }
      }
    }

    return hits.slice(0, 10);
  }, [
    queryText,
    subjects,
    chapters,
    lang,
    onSelectBoard,
    onSelectChapter,
    onSelectSubject,
    onSelectSamplePaper,
  ]);

  const quickExamples =
    lang === 'hi'
      ? ['सैंपल पेपर', 'Ex 1.3', 'कोशिका', 'कबीर', 'UP Board', 'फ्रांसीसी क्रांति']
      : ['Sample Paper', 'Ex 1.3', 'Plant Cell', 'French Revolution', 'UP Board', 'Calc'];

  return (
    <div className="relative w-full">
      <div className="relative flex items-center">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
        <input
          type="text"
          value={queryText}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          onChange={(e) => setQueryText(e.target.value)}
          placeholder={
            lang === 'hi'
              ? 'विषय, अध्याय, प्रश्न, टॉपिक, बोर्ड या अभ्यास (जैसे Ex 1.3, कोशिका, कबीर) खोजें...'
              : 'Search subject, chapter, topic, question, board, or exercise (e.g. Ex 1.3, Cell, French Revolution)...'
          }
          aria-label="Smart Search"
          className="w-full pl-12 pr-10 py-3.5 text-sm sm:text-base bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
        />
        {queryText && (
          <button
            type="button"
            onClick={() => setQueryText('')}
            aria-label="Clear search"
            className="absolute right-3 p-1.5 text-slate-400 hover:text-slate-700 rounded-md"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Example Triggers */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
        <span>{lang === 'hi' ? 'त्वरित खोज:' : 'Try searching:'}</span>
        {quickExamples.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => {
              setQueryText(ex);
              setFocused(true);
            }}
            className="text-blue-700 hover:underline font-medium whitespace-nowrap"
          >
            {ex}
          </button>
        ))}
      </div>

      {/* Live Search Dropdown */}
      {focused && queryText.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-[56px] z-30 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
          {results.length === 0 ? (
            <div className="p-5 text-sm text-slate-500">
              {lang === 'hi'
                ? `"${queryText}" के लिए कोई परिणाम नहीं मिला। कृपया विषय, अध्याय या अभ्यास संख्या (जैसे Ex 1.3) आज़माएँ।`
                : `No matches found for "${queryText}". Try a subject, chapter, topic, board, or exercise number like Ex 1.3.`}
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
              {results.map((hit) => (
                <li key={hit.id}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      hit.action();
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center justify-between gap-4 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{hit.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{hit.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
