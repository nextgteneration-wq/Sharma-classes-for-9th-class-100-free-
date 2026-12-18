import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOARDS } from '../data/curriculumIndex';
import { downloadChapterStudyBooklet } from '../lib/studyPdfExport';
import { BoardCode, BookCategory, Language, TextbookItem } from '../types/curriculum';

interface SchoolAndBooksPageProps {
  onOpenChapter: (chapterId: string) => void;
  onStartChapterTest: (chapterId: string) => void;
  onOpenSubject: (subjectId: string) => void;
}

export const SchoolAndBooksPage: React.FC<SchoolAndBooksPageProps> = ({
  onOpenChapter,
  onStartChapterTest,
  onOpenSubject,
}) => {
  const {
    lang,
    board,
    subjects,
    chapters,
    textbooks,
    schools,
    selectedSchool,
    selectSchool,
    clearSelectedSchool,
    addCustomSchool,
    chapterProgress,
  } = useApp();

  const [schoolSearch, setSchoolSearch] = useState('');
  const [showAddSchoolForm, setShowAddSchoolForm] = useState(false);
  const [schoolOnlyFilter, setSchoolOnlyFilter] = useState<boolean>(Boolean(selectedSchool));
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<BookCategory | 'all'>('all');
  const [activeBookId, setActiveBookId] = useState<string | null>(null);

  // Custom school form state
  const [newSchoolName, setNewSchoolName] = useState('');
  const [newSchoolCity, setNewSchoolCity] = useState('');
  const [newSchoolBoard, setNewSchoolBoard] = useState<BoardCode>(board);
  const [newSchoolMedium, setNewSchoolMedium] = useState<Language | 'both'>('both');
  const [newSchoolBooks, setNewSchoolBooks] = useState<string[]>([
    'book-ncert-maths',
    'book-ncert-science',
    'book-ncert-sst-history',
    'book-ncert-sst-geography',
    'book-ncert-sst-civics',
    'book-ncert-sst-economics',
    'book-ncert-eng-beehive',
    'book-ncert-eng-moments',
    'book-ncert-hindi-kshitij',
    'book-ncert-sanskrit-shemushi',
    'book-cbse-it-402',
  ]);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredSchools = useMemo(() => {
    const q = schoolSearch.trim().toLowerCase();
    if (!q) return schools;
    return schools.filter(
      (s) =>
        s.name.en.toLowerCase().includes(q) ||
        s.name.hi.toLowerCase().includes(q) ||
        s.city.en.toLowerCase().includes(q) ||
        s.city.hi.toLowerCase().includes(q) ||
        s.board.toLowerCase().includes(q)
    );
  }, [schools, schoolSearch]);

  const filteredBooks = useMemo(() => {
    return textbooks.filter((bk) => {
      if (schoolOnlyFilter && selectedSchool && !selectedSchool.prescribedBookIds.includes(bk.id)) {
        return false;
      }
      if (subjectFilter !== 'all' && bk.subjectId !== subjectFilter) {
        return false;
      }
      if (categoryFilter !== 'all' && bk.category !== categoryFilter) {
        return false;
      }
      return true;
    });
  }, [textbooks, schoolOnlyFilter, selectedSchool, subjectFilter, categoryFilter]);

  const activeBook: TextbookItem | null = useMemo(() => {
    if (!activeBookId) return null;
    return textbooks.find((b) => b.id === activeBookId) || null;
  }, [activeBookId, textbooks]);

  const activeBookChapters = useMemo(() => {
    if (!activeBook) return [];
    return activeBook.chapterIds
      .map((id) => chapters.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [activeBook, chapters]);

  const toggleNewBook = (bookId: string) => {
    setNewSchoolBooks((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  };

  const handleSaveCustomSchool = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newSchoolName.trim();
    const trimmedCity = newSchoolCity.trim() || (lang === 'hi' ? 'भारत' : 'India');
    if (trimmedName.length < 3) {
      setFormError(
        lang === 'hi'
          ? 'कृपया अपने विद्यालय का पूरा नाम लिखें (कम से कम 3 अक्षर)।'
          : 'Please enter your school name (at least 3 characters).'
      );
      return;
    }
    if (newSchoolBooks.length === 0) {
      setFormError(
        lang === 'hi'
          ? 'कृपया अपने विद्यालय के लिए कम से कम 1 पुस्तक चुनें।'
          : 'Please select at least 1 prescribed textbook for your school.'
      );
      return;
    }

    const boardMeta = BOARDS.find((b) => b.code === newSchoolBoard) || BOARDS[0];
    addCustomSchool({
      name: { en: trimmedName, hi: trimmedName },
      city: { en: trimmedCity, hi: trimmedCity },
      board: newSchoolBoard,
      medium: newSchoolMedium,
      schoolType: {
        en: `My School · ${boardMeta.shortName.en} Custom Syllabus`,
        hi: `मेरा विद्यालय · ${boardMeta.shortName.hi} निर्धारित पाठ्यक्रम`,
      },
      prescribedBookIds: newSchoolBooks,
      syllabusHighlight: {
        en: `Custom book list configured with ${newSchoolBooks.length} prescribed Class 9 books for ${boardMeta.name.en}.`,
        hi: `${boardMeta.name.hi} के लिए ${newSchoolBooks.length} निर्धारित कक्षा 9 पुस्तकों का कस्टम पाठ्यक्रम सक्रिय।`,
      },
    });
    setSchoolOnlyFilter(true);
    setShowAddSchoolForm(false);
    setNewSchoolName('');
    setNewSchoolCity('');
    setFormError(null);
  };

  const getCategoryLabel = (cat: BookCategory) => {
    if (cat === 'ncert') return lang === 'hi' ? 'एनसीईआरटी मुख्य पुस्तक' : 'NCERT Official';
    if (cat === 'state-board') return lang === 'hi' ? 'राज्य बोर्ड ट्रैक' : 'State Board Track';
    return lang === 'hi' ? 'विद्यालय संदर्भ गाइड' : 'School Reference Guide';
  };

  const boardInfo = BOARDS.find((b) => b.code === board) || BOARDS[0];

  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Page Header */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-blue-700">
                {lang === 'hi'
                  ? 'मेरा स्कूल एवं पुस्तक पुस्तकालय · NCERT, CBSE, यूपी बोर्ड व अतिरिक्त संदर्भ पुस्तकें'
                  : 'My School & Textbook Library · NCERT, CBSE, UP Board & School Reference Books'}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1 text-balance">
                {lang === 'hi'
                  ? 'अपना स्कूल चुनें और निर्धारित पुस्तकों से अध्यायवार पढ़ाई करें'
                  : 'Select Your School & Study Every Prescribed Class 9 Book'}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                {lang === 'hi'
                  ? 'अपने विद्यालय का नाम चुनें या जोड़ें — एनसीईआरटी, राज्य बोर्ड और विद्यालय की अतिरिक्त संदर्भ गाइड के सभी अध्यायों के 100% मौलिक (कॉपीराइट-मुक्त) नोट्स, हल और PDF सामग्री तुरंत प्राप्त करें।'
                  : 'Choose your school or register your own school name to get your exact Class 9 book list—with 100% original, independently written notes, solutions, and printable PDF study guides aligned to NCERT, State Boards, and school reference syllabi.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAddSchoolForm((v) => !v)}
              className="px-5 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[44px] self-start lg:self-auto"
            >
              <Plus className="w-4 h-4" />
              {lang === 'hi' ? 'अपना स्कूल जोड़ें' : 'Add My School'}
            </button>
          </div>

          {/* Active School Summary Bar */}
          {selectedSchool && (
            <div className="mt-6 bg-white border border-blue-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700 inline-flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" />
                    {lang === 'hi' ? 'चयनित विद्यालय' : 'Active School'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedSchool.city[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-700">
                    {selectedSchool.board.replace('_', ' ')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {selectedSchool.prescribedBookIds.length}{' '}
                    {lang === 'hi' ? 'निर्धारित पुस्तकें' : 'Prescribed Books'}
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {selectedSchool.name[lang]}
                </h2>
                <p className="text-sm text-slate-600">{selectedSchool.syllabusHighlight[lang]}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setSchoolOnlyFilter((v) => !v)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors min-h-[44px] whitespace-nowrap ${
                    schoolOnlyFilter
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {schoolOnlyFilter
                    ? lang === 'hi'
                      ? 'मेरे स्कूल की पुस्तकें (सक्रिय)'
                      : 'Showing My School Books'
                    : lang === 'hi'
                      ? 'केवल मेरे स्कूल की पुस्तकें दिखाएँ'
                      : 'Filter to My School Books'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearSelectedSchool();
                    setSchoolOnlyFilter(false);
                  }}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 min-h-[44px]"
                >
                  {lang === 'hi' ? 'बदलें / हटाएँ' : 'Clear School'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
        {/* Custom School Registration Form */}
        {showAddSchoolForm && (
          <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {lang === 'hi'
                    ? 'अपने विद्यालय का नाम व निर्धारित पुस्तकें जोड़ें'
                    : 'Register Your School & Prescribed Books'}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {lang === 'hi'
                    ? 'अपना स्कूल सेव करें ताकि पूरा पाठ्यक्रम और पुस्तक सूची आपके स्कूल के अनुसार दिखे।'
                    : 'Save your school profile so chapters, reference guides, and downloadable study notes match your school syllabus.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddSchoolForm(false)}
                aria-label="Close form"
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomSchool} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="lg:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'hi' ? 'विद्यालय का नाम *' : 'School Name *'}
                  </label>
                  <input
                    type="text"
                    value={newSchoolName}
                    onChange={(e) => setNewSchoolName(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'जैसे: आदर्श विद्या मंदिर इंटर कॉलेज'
                        : 'e.g. St. Xavier High School / Adarsh Inter College'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'hi' ? 'शहर / जिला' : 'City / District'}
                  </label>
                  <input
                    type="text"
                    value={newSchoolCity}
                    onChange={(e) => setNewSchoolCity(e.target.value)}
                    placeholder={lang === 'hi' ? 'जैसे: लखनऊ, बिजनौर, जयपुर' : 'e.g. Lucknow, Jaipur, Pune'}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'hi' ? 'शिक्षा बोर्ड' : 'Education Board'}
                  </label>
                  <select
                    value={newSchoolBoard}
                    onChange={(e) => setNewSchoolBoard(e.target.value as BoardCode)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  >
                    {BOARDS.map((b) => (
                      <option key={b.code} value={b.code}>
                        {b.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  {lang === 'hi' ? 'विद्यालय का माध्यम' : 'School Medium'}
                </span>
                <div className="inline-flex p-1 bg-slate-200/80 rounded-xl gap-1">
                  {([
                    { id: 'both', en: 'Both (Hindi & English)', hi: 'दोनों (हिन्दी व अंग्रेज़ी)' },
                    { id: 'en', en: 'English Medium', hi: 'अंग्रेज़ी माध्यम' },
                    { id: 'hi', en: 'Hindi Medium', hi: 'हिन्दी माध्यम' },
                  ] as const).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNewSchoolMedium(opt.id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                        newSchoolMedium === opt.id
                          ? 'bg-white text-blue-700 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {lang === 'hi' ? opt.hi : opt.en}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  {lang === 'hi'
                    ? `अपने विद्यालय की निर्धारित पुस्तकें चुनें (${newSchoolBooks.length} चयनित):`
                    : `Select Prescribed Books for Your School (${newSchoolBooks.length} selected):`}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
                  {textbooks.map((bk) => {
                    const checked = newSchoolBooks.includes(bk.id);
                    return (
                      <button
                        key={bk.id}
                        type="button"
                        onClick={() => toggleNewBook(bk.id)}
                        className={`text-left p-3 rounded-xl border text-xs transition-colors flex items-start gap-2.5 ${
                          checked
                            ? 'bg-blue-50 border-blue-400 text-slate-900'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                            checked
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="font-medium leading-snug">{bk.title[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {formError && <p className="text-xs font-semibold text-red-600">{formError}</p>}

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 min-h-[44px]"
                >
                  {lang === 'hi' ? 'मेरा स्कूल सेव और सक्रिय करें' : 'Save & Activate My School'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddSchoolForm(false)}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 min-h-[44px]"
                >
                  {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Section 1: School Selector Directory */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {lang === 'hi' ? '01. विद्यालय निर्देशिका (अपना स्कूल चुनें)' : '01. Choose Your School Profile'}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                {lang === 'hi'
                  ? 'केवी, नवोदय, डीपीएस, डीएवी, यूपी बोर्ड जीआईसी, सरस्वती विद्या मंदिर व राज्य बोर्ड स्कूलों के अनुसार तुरंत पुस्तकें फ़िल्टर करें।'
                  : 'Select a school track to automatically switch your board and highlight its prescribed NCERT and reference books.'}
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={schoolSearch}
                onChange={(e) => setSchoolSearch(e.target.value)}
                placeholder={lang === 'hi' ? 'स्कूल या शहर खोजें...' : 'Search school or city...'}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSchools.map((sc) => {
              const isSelected = selectedSchool?.id === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    selectSchool(sc.id);
                    setSchoolOnlyFilter(true);
                  }}
                  className={`text-left rounded-2xl p-5 border transition-all flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-500 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">
                        {sc.board.replace('_', ' ')}
                      </span>
                      <span className="tabular-nums">
                        {sc.prescribedBookIds.length} {lang === 'hi' ? 'पुस्तकें' : 'Books'}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                      {sc.name[lang]}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {sc.city[lang]} · {sc.schoolType[lang]}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {sc.syllabusHighlight[lang]}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                    <span className={isSelected ? 'text-emerald-700 inline-flex items-center gap-1' : 'text-blue-700'}>
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {lang === 'hi' ? 'चयनित विद्यालय' : 'Active School'}
                        </>
                      ) : lang === 'hi' ? (
                        'इस स्कूल का पाठ्यक्रम चुनें'
                      ) : (
                        'Select School Syllabus'
                      )}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: Textbook-wise Complete Study Library */}
        <section className="space-y-5 pt-4 border-t border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {lang === 'hi'
                  ? '02. कक्षा 9 की सभी पुस्तकें एवं अध्याय सूची'
                  : '02. Complete Class 9 Textbooks & Reference Guides'}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {lang === 'hi'
                  ? 'किसी भी पुस्तक पर क्लिक करके उसके सभी अध्यायों की सूची, शॉर्ट/लॉन्ग नोट्स, क्विज़ और PDF अध्ययन सामग्री खोलें।'
                  : 'Click any textbook to explore its complete chapter index, study online, launch chapter quizzes, or download printable PDF study booklets.'}
              </p>
            </div>

            {/* Book Category Filter */}
            <div className="inline-flex flex-wrap p-1 bg-slate-100 rounded-xl gap-1 self-start">
              {(
                [
                  { id: 'all', en: 'All Books', hi: 'सभी पुस्तकें' },
                  { id: 'ncert', en: 'NCERT Official', hi: 'NCERT मुख्य' },
                  { id: 'state-board', en: 'State Board', hi: 'राज्य बोर्ड' },
                  { id: 'reference', en: 'School Reference', hi: 'अतिरिक्त संदर्भ' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    categoryFilter === cat.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lang === 'hi' ? cat.hi : cat.en}
                </button>
              ))}
            </div>
          </div>

          {/* Subject Filter Pills -> Clean Segmented Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                subjectFilter === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {lang === 'hi' ? 'सभी विषय' : 'All Subjects'}
            </button>
            {subjects.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSubjectFilter(s.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                  subjectFilter === s.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {s.name[lang]}
              </button>
            ))}
          </div>

          {/* Active Book Expanded Chapter Index Panel */}
          {activeBook && (
            <div className="bg-slate-50 border border-blue-300 rounded-2xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-blue-700">
                    {getCategoryLabel(activeBook.category)} · {activeBook.publisher[lang]} ·{' '}
                    {activeBookChapters.length} {lang === 'hi' ? 'अध्याय' : 'Chapters'}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                    {activeBook.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 max-w-3xl">
                    {activeBook.description[lang]}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenSubject(activeBook.subjectId)}
                    className="px-3.5 py-2 text-xs font-semibold text-blue-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 whitespace-nowrap min-h-[40px]"
                  >
                    {lang === 'hi' ? 'विषय डैशबोर्ड' : 'Subject Dashboard'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveBookId(null)}
                    aria-label="Close book chapter list"
                    className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-lg min-h-[40px] min-w-[40px] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeBookChapters.map((ch, idx) => {
                  const subj = subjects.find((s) => s.id === ch.subjectId) || subjects[0];
                  const done = Boolean(chapterProgress[ch.id]?.completed);
                  return (
                    <div
                      key={ch.id}
                      className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-mono font-bold text-blue-700 tabular-nums">
                            {lang === 'hi' ? `पाठ ${idx + 1}` : `Unit ${String(idx + 1).padStart(2, '0')}`} · Ch{' '}
                            {ch.chapterNumber}
                          </span>
                          {done && (
                            <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {lang === 'hi' ? 'पूर्ण' : 'Done'}
                            </span>
                          )}
                        </div>
                        <h4 className="font-display text-base font-bold text-slate-900 mt-1">
                          {ch.title[lang]}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                          {ch.overview[lang]}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => onOpenChapter(ch.id)}
                          className="px-3 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-blue-700 inline-flex items-center gap-1 min-h-[40px]"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          {lang === 'hi' ? 'अध्याय पढ़ें' : 'Study'}
                        </button>
                        {ch.mcqs.length > 0 && (
                          <button
                            type="button"
                            onClick={() => onStartChapterTest(ch.id)}
                            className="px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 inline-flex items-center gap-1 min-h-[40px]"
                          >
                            <ClipboardCheck className="w-3.5 h-3.5" />
                            {lang === 'hi' ? 'टेस्ट' : 'Quiz'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            downloadChapterStudyBooklet({
                              chapter: ch,
                              subject: subj,
                              lang,
                              boardLabel: boardInfo.name[lang],
                              school: selectedSchool,
                            })
                          }
                          className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 inline-flex items-center gap-1 min-h-[40px]"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {lang === 'hi' ? 'PDF नोट्स' : 'PDF Notes'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Textbooks Grid */}
          {filteredBooks.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center space-y-3">
              <p className="text-sm text-slate-600">
                {lang === 'hi'
                  ? 'इस फ़िल्टर में कोई पुस्तक नहीं मिली। सभी पुस्तकें देखने के लिए फ़िल्टर रीसेट करें।'
                  : 'No books match the current filter combination.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSchoolOnlyFilter(false);
                  setSubjectFilter('all');
                  setCategoryFilter('all');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                {lang === 'hi' ? 'सभी पुस्तकें दिखाएँ' : 'Show All Class 9 Books'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBooks.map((bk) => {
                const subj = subjects.find((s) => s.id === bk.subjectId);
                const isPrescribed = selectedSchool?.prescribedBookIds.includes(bk.id);
                const isSelectedBook = activeBookId === bk.id;
                const topAccent = {
                  blue: 'bg-blue-600',
                  green: 'bg-emerald-600',
                  orange: 'bg-orange-600',
                  purple: 'bg-purple-600',
                }[bk.accent];

                return (
                  <div
                    key={bk.id}
                    className={`bg-white border rounded-2xl overflow-hidden flex flex-col justify-between transition-all ${
                      isSelectedBook
                        ? 'border-blue-500 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className={`h-1.5 w-full ${topAccent}`} />
                      <div className="p-5 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                          <span className="font-semibold text-slate-800">
                            {subj ? subj.name[lang] : bk.subjectId}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{getCategoryLabel(bk.category)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums font-medium">
                            {bk.chapterIds.length} {lang === 'hi' ? 'अध्याय' : 'Chapters'}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                          {bk.title[lang]}
                        </h3>

                        <p className="text-xs text-slate-500">{bk.publisher[lang]}</p>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {bk.description[lang]}
                        </p>

                        <p className="text-xs text-slate-500 pt-1">
                          {bk.examFocusNote[lang]}
                        </p>

                        {isPrescribed && (
                          <p className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1 pt-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {lang === 'hi'
                              ? 'आपके चयनित विद्यालय के पाठ्यक्रम में शामिल'
                              : 'Prescribed in Your Selected School'}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveBookId(isSelectedBook ? null : bk.id);
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        }}
                        className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1 min-h-[40px]"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        {isSelectedBook
                          ? lang === 'hi'
                            ? 'अध्याय सूची बंद करें'
                            : 'Hide Chapters'
                          : lang === 'hi'
                            ? `सभी ${bk.chapterIds.length} अध्याय खोलें`
                            : `Open All ${bk.chapterIds.length} Chapters`}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenChapter(bk.chapterIds[0])}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-blue-700 inline-flex items-center gap-1 whitespace-nowrap min-h-[40px]"
                      >
                        {lang === 'hi' ? 'पढ़ाई शुरू करें' : 'Start Reading'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
