import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  ClipboardCheck,
  FileText,
  FlaskConical,
  Globe2,
  Languages,
  Layers,
  Monitor,
  ScrollText,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOARDS, HERO_IMAGE_PATH, SAMPLE_PAPERS } from '../data/curriculumIndex';
import { SmartSearchBar } from '../components/SmartSearchBar';
import { AccentColor, BoardCode } from '../types/curriculum';
import { PageView } from '../components/Navbar';

interface HomePageProps {
  onOpenSubject: (subjectId: string) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenSubjectSamplePapers: (subjectId: string) => void;
  onOpenSamplePaper: (paperId: string) => void;
  onNavigate: (page: PageView) => void;
}

const ACCENT_STYLES: Record<
  AccentColor,
  { iconBg: string; iconText: string; hoverBorder: string; actionText: string; topBar: string }
> = {
  blue: {
    iconBg: 'bg-blue-50',
    iconText: 'text-blue-700',
    hoverBorder: 'hover:border-blue-300',
    actionText: 'text-blue-700',
    topBar: 'bg-blue-600',
  },
  green: {
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-700',
    hoverBorder: 'hover:border-emerald-300',
    actionText: 'text-emerald-700',
    topBar: 'bg-emerald-600',
  },
  orange: {
    iconBg: 'bg-orange-50',
    iconText: 'text-orange-700',
    hoverBorder: 'hover:border-orange-300',
    actionText: 'text-orange-700',
    topBar: 'bg-orange-600',
  },
  purple: {
    iconBg: 'bg-purple-50',
    iconText: 'text-purple-700',
    hoverBorder: 'hover:border-purple-300',
    actionText: 'text-purple-700',
    topBar: 'bg-purple-600',
  },
};

function getSubjectIcon(subjectId: string) {
  switch (subjectId) {
    case 'mathematics':
      return <Calculator className="w-5 h-5" />;
    case 'science':
      return <FlaskConical className="w-5 h-5" />;
    case 'social-science':
      return <Globe2 className="w-5 h-5" />;
    case 'english':
      return <BookOpen className="w-5 h-5" />;
    case 'hindi':
      return <Languages className="w-5 h-5" />;
    case 'sanskrit':
      return <ScrollText className="w-5 h-5" />;
    case 'it-computer':
      return <Monitor className="w-5 h-5" />;
    default:
      return <Layers className="w-5 h-5" />;
  }
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenSubject,
  onOpenChapter,
  onOpenSubjectSamplePapers,
  onOpenSamplePaper,
  onNavigate,
}) => {
  const {
    lang,
    setLang,
    board,
    setBoard,
    subjects,
    chapters,
    textbooks,
    selectedSchool,
    boardUpdates,
  } = useApp();
  const activeBoardInfo = BOARDS.find((b) => b.code === board) || BOARDS[0];

  const handleSelectBoard = (b: BoardCode) => {
    setBoard(b);
  };

  return (
    <div className="bg-white">
      {/* Study Mode Toolbar: Language Switch & Board Selector */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Board Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0 mr-1">
              {lang === 'hi' ? 'बोर्ड चुनें:' : 'Board:'}
            </span>
            {BOARDS.map((b) => (
              <button
                key={b.code}
                type="button"
                onClick={() => setBoard(b.code)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  board === b.code
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {b.shortName[lang]}
              </button>
            ))}
          </div>

          {/* Bilingual Medium Switch */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              {lang === 'hi' ? 'माध्यम:' : 'Medium:'}
            </span>
            <div className="inline-flex p-0.5 bg-slate-200/80 rounded-lg" role="group" aria-label="Language switch">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  lang === 'en' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English Medium
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  lang === 'hi' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                हिन्दी माध्यम
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section (2-Column Balanced Split) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-blue-700 mb-3">
              Sharma Classes for Ninth Class · {activeBoardInfo.shortName[lang]} ·{' '}
              {lang === 'hi' ? 'अंग्रेज़ी व हिन्दी माध्यम' : 'English & Hindi Medium'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-bold text-slate-900 tracking-tight leading-[1.12] text-balance">
              {lang === 'hi'
                ? 'शर्मा क्लासेस फॉर नाइंथ क्लास — संपूर्ण पाठ्यक्रम, हल सैंपल पेपर व ऑनलाइन टेस्ट'
                : 'Sharma Classes for Ninth Class — Complete Notes, Solved Sample Papers & Tests'}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? 'गणित, विज्ञान, सामाजिक विज्ञान, अंग्रेज़ी, हिन्दी, संस्कृत और कंप्यूटर के अध्यायवार नोट्स, चरण-दर-चरण हल, प्रत्येक विषय के 2 हल सैंपल पेपर और ऑनलाइन मॉक टेस्ट एक ही मंच पर।'
                : 'Master every Class 9 subject with step-by-step NCERT solutions, formula sheets, labelled diagrams, 2 solved sample papers per subject, and instant-scoring MCQ tests.'}
            </p>

            {/* Smart Search Bar */}
            <div className="mt-6 max-w-2xl">
              <SmartSearchBar
                onSelectSubject={onOpenSubject}
                onSelectChapter={onOpenChapter}
                onSelectBoard={handleSelectBoard}
                onSelectSamplePaper={onOpenSamplePaper}
              />
            </div>

            {/* Primary CTA + Secondary Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenSubject('mathematics')}
                className="px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]"
              >
                {lang === 'hi' ? 'अध्ययन शुरू करें' : 'Start Studying'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('books')}
                className="px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]"
              >
                <Building2 className="w-4 h-4 text-blue-700" />
                {selectedSchool
                  ? selectedSchool.name[lang]
                  : lang === 'hi'
                    ? 'अपना स्कूल व पुस्तकें चुनें'
                    : 'Select School & Books'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sample-papers')}
                className="px-5 py-3 text-sm font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]"
              >
                <FileText className="w-4 h-4" />
                {lang === 'hi' ? 'हल सैंपल पेपर' : 'Solved Papers'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tests')}
                className="px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]"
              >
                <ClipboardCheck className="w-4 h-4 text-orange-600" />
                {lang === 'hi' ? 'ऑनलाइन टेस्ट' : 'Online Tests'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col">
              <img
                src={HERO_IMAGE_PATH}
                alt="Sharma Classes for Ninth Class visual featuring prism, microscope, globe, geometry solids and notebooks"
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-80 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-Column Curriculum Coverage Strip (Full Width Below Hero) */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-slate-200 py-6">
          <div>
            <p className="font-display text-2xl font-bold text-blue-700 tabular-nums">{chapters.length}</p>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {lang === 'hi' ? 'अलग-अलग सिलेबस अध्याय' : 'Individual Syllabus Chapters'}
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-emerald-700 tabular-nums">
              {textbooks.length}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {lang === 'hi' ? 'NCERT, राज्य व संदर्भ पुस्तकें' : 'NCERT, Board & Reference Books'}
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-orange-600 tabular-nums">
              {SAMPLE_PAPERS.length}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {lang === 'hi' ? 'हल सैंपल पेपर (2 प्रति विषय)' : 'Solved Sample Papers (2 / Subject)'}
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-purple-700 tabular-nums">{BOARDS.length}</p>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {lang === 'hi' ? 'CBSE, NCERT व राज्य बोर्ड' : 'CBSE, NCERT & State Boards'}
            </p>
          </div>
        </div>
      </section>

      {/* Colorful Subject Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {lang === 'hi' ? 'कक्षा 9 के सभी विषय' : 'Explore All Class 9 Subjects'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              {lang === 'hi'
                ? `${activeBoardInfo.name.hi} के लिए समर्पित विषय डैशबोर्ड, नोट्स, सूत्र व अभ्यास हल चुनें।`
                : `Open a dedicated dashboard for ${activeBoardInfo.name.en} chapters, worked exercises, and tests.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('visuals')}
            className="text-sm font-semibold text-purple-700 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto"
          >
            {lang === 'hi' ? 'सभी इंटरैक्टिव चित्र व मॉडल देखें' : 'Open Interactive Visual Lab'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {subjects.map((subj) => {
            const style = ACCENT_STYLES[subj.accent];
            const subjChapterCount = chapters.filter((c) => c.subjectId === subj.id).length;
            const supported = subj.boards.includes(board);
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onOpenSubject(subj.id)}
                className={`group text-left bg-white border border-slate-200 ${style.hoverBorder} rounded-2xl overflow-hidden transition-all hover:shadow-md flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-blue-600`}
              >
                <div>
                  <div className={`h-1.5 w-full ${style.topBar}`} />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl ${style.iconBg} ${style.iconText} flex items-center justify-center shrink-0`}>
                        {getSubjectIcon(subj.id)}
                      </div>
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {subjChapterCount} {lang === 'hi' ? 'अध्याय' : subjChapterCount === 1 ? 'Chapter' : 'Chapters'}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {subj.name[lang]}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {lang === 'hi' ? subj.name.en : subj.name.hi}
                    </p>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                      {subj.shortDesc[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500 truncate pr-2">
                    {supported ? activeBoardInfo.shortName[lang] : subj.boards[0]} · 2{' '}
                    {lang === 'hi' ? 'सैंपल पेपर' : 'Sample Papers'}
                  </span>
                  <span className={`${style.actionText} inline-flex items-center gap-1 whitespace-nowrap shrink-0`}>
                    {lang === 'hi' ? 'खोलें' : 'Open'}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Solved Sample Papers Quick-Access Section (2 per Subject) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Sharma Classes for Ninth Class ·{' '}
                {lang === 'hi' ? 'वार्षिक परीक्षा तैयारी' : 'Annual Exam Preparation'}
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                {lang === 'hi'
                  ? 'प्रत्येक विषय के 2-2 हल सैंपल पेपर'
                  : '2 Solved Sample Papers for Every Subject'}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {lang === 'hi'
                  ? 'सेट 1 और सेट 2 बोर्ड पैटर्न प्रश्न-पत्र संपूर्ण चरण-दर-चरण हल सहित — सीधे अभ्यास या प्रिंट करें।'
                  : 'Board-pattern Set 1 and Set 2 exam papers with complete step-by-step solutions for every Class 9 subject.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sample-papers')}
              className="text-sm font-semibold text-blue-700 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto"
            >
              {lang === 'hi' ? 'सभी 16 सैंपल पेपर खोलें' : 'View All 16 Sample Papers'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {subjects.map((subj) => {
              const papers = SAMPLE_PAPERS.filter((p) => p.subjectId === subj.id);
              if (papers.length === 0) return null;
              return (
                <div
                  key={`sp-card-${subj.id}`}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-display text-base font-bold text-slate-900">
                      {subj.name[lang]}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      {papers.length} {lang === 'hi' ? 'हल सैंपल पेपर' : 'Solved Papers'} ·{' '}
                      {papers[0].maxMarks} {lang === 'hi' ? 'अंक' : 'Marks'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {papers.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onOpenSamplePaper(p.id)}
                        className="flex-1 py-2 px-2.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap"
                      >
                        {lang === 'hi' ? `सेट ${p.paperNumber}` : `Set ${p.paperNumber}`}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => onOpenSubjectSamplePapers(subj.id)}
                      aria-label={`Open all ${subj.name.en} sample papers`}
                      className="p-2 text-slate-500 hover:text-slate-900 rounded-lg border border-slate-200"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Board Syllabus & Differences Section */}
      <section className="bg-slate-50 border-t border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {lang === 'hi' ? 'बोर्ड-वार नवीनतम पाठ्यक्रम मार्गदर्शन' : 'Board-Specific Class 9 Syllabus Guidance'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                {activeBoardInfo.syllabusNote[lang]}
              </p>
              <p className="text-xs text-slate-500 mt-4">
                {lang === 'hi' ? 'पाठ्यपुस्तक श्रृंखला:' : 'Official Textbook Track:'}{' '}
                <strong className="text-slate-800">{activeBoardInfo.textbookSeries[lang]}</strong>
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {boardUpdates.slice(0, 4).map((upd) => (
                <div key={upd.id} className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="font-semibold text-blue-700">{upd.boardCode.replace('_', ' ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{upd.academicYear}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {lang === 'hi' ? upd.titleHi : upd.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {lang === 'hi' ? upd.notesHi : upd.notesEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
