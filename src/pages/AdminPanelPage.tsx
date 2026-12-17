import React, { useState } from 'react';
import { deleteDoc, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOARDS } from '../data/curriculumIndex';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';
import { AccentColor, BoardCode } from '../types/curriculum';

type AdminTab = 'subjects' | 'chapters' | 'quizzes' | 'boards';

function slugifyId(raw: string, prefix: string): string {
  const clean = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
  return `${prefix}_${clean || 'item'}_${Date.now().toString().slice(-5)}`;
}

export const AdminPanelPage: React.FC = () => {
  const {
    lang,
    user,
    isAdmin,
    signInWithGoogle,
    subjects,
    chapters,
    tests,
    boardUpdates,
    refreshCmsData,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('chapters');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  // Subject form state
  const [subjNameEn, setSubjNameEn] = useState('');
  const [subjNameHi, setSubjNameHi] = useState('');
  const [subjDescEn, setSubjDescEn] = useState('');
  const [subjDescHi, setSubjDescHi] = useState('');
  const [subjAccent, setSubjAccent] = useState<AccentColor>('blue');
  const [subjBoards, setSubjBoards] = useState<BoardCode[]>(['CBSE', 'NCERT', 'UP_BOARD']);

  // Chapter + PDF + Diagram + Q&A form state
  const [chSubjectId, setChSubjectId] = useState('mathematics');
  const [chNumber, setChNumber] = useState(13);
  const [chTitleEn, setChTitleEn] = useState('');
  const [chTitleHi, setChTitleHi] = useState('');
  const [chSummaryEn, setChSummaryEn] = useState('');
  const [chSummaryHi, setChSummaryHi] = useState('');
  const [chPdfTitle, setChPdfTitle] = useState('');
  const [chPdfUrl, setChPdfUrl] = useState('');
  const [chDiagramUrl, setChDiagramUrl] = useState('');
  const [chDiagramCaptionEn, setChDiagramCaptionEn] = useState('');
  const [chQuestionEn, setChQuestionEn] = useState('');
  const [chAnswerEn, setChAnswerEn] = useState('');
  const [chBoards, setChBoards] = useState<BoardCode[]>(['CBSE', 'NCERT']);

  // Quiz form state
  const [quizTitleEn, setQuizTitleEn] = useState('');
  const [quizTitleHi, setQuizTitleHi] = useState('');
  const [quizSubjectId, setQuizSubjectId] = useState('science');
  const [quizBoard, setQuizBoard] = useState<BoardCode>('CBSE');
  const [quizDuration, setQuizDuration] = useState(10);
  const [qTextEn, setQTextEn] = useState('');
  const [qTextHi, setQTextHi] = useState('');
  const [qOpt0, setQOpt0] = useState('');
  const [qOpt1, setQOpt1] = useState('');
  const [qOpt2, setQOpt2] = useState('');
  const [qOpt3, setQOpt3] = useState('');
  const [qCorrect, setQCorrect] = useState<0 | 1 | 2 | 3>(0);
  const [qExpEn, setQExpEn] = useState('');

  // Board Syllabus update form state
  const [updBoardCode, setUpdBoardCode] = useState<BoardCode>('CBSE');
  const [updYear, setUpdYear] = useState('2025–26');
  const [updTitleEn, setUpdTitleEn] = useState('');
  const [updTitleHi, setUpdTitleHi] = useState('');
  const [updNotesEn, setUpdNotesEn] = useState('');
  const [updNotesHi, setUpdNotesHi] = useState('');

  const toggleBoardSelection = (list: BoardCode[], setList: (v: BoardCode[]) => void, code: BoardCode) => {
    if (list.includes(code)) {
      if (list.length > 1) setList(list.filter((b) => b !== code));
    } else {
      setList([...list, code]);
    }
  };

  if (!user || !isAdmin) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 space-y-5 text-center">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 mx-auto flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {lang === 'hi' ? 'एडमिन CMS पैनल (सत्यापित प्रवेश आवश्यक)' : 'Admin CMS Panel (Authorized Access Required)'}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {!user
              ? lang === 'hi'
                ? 'नए विषय, अध्याय, PDF नोट्स, चित्र, ऑनलाइन क्विज़ और बोर्ड पाठ्यक्रम अपडेट जोड़ने के लिए अपने एडमिन Google खाते से साइन इन करें।'
                : 'Sign in with your verified administrator Google account to add or edit Class 9 subjects, chapters, PDF notes, diagrams, quizzes, and official board syllabus updates.'
              : lang === 'hi'
              ? `आप ${user.email} के रूप में साइन इन हैं, लेकिन इस खाते के पास एडमिन अनुमतियाँ नहीं हैं। छात्र डैशबोर्ड पर अध्ययन जारी रखें।`
              : `Signed in as ${user.email}. This account does not hold administrator privileges for editing live curriculum content.`}
          </p>
          {!user && (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 min-h-[44px]"
            >
              {lang === 'hi' ? 'एडमिन Google से साइन इन करें' : 'Sign In as Admin with Google'}
            </button>
          )}
        </div>
      </div>
    );
  }

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjNameEn.trim() || !subjNameHi.trim()) return;
    setSaving(true);
    setStatusMsg(null);
    const id = slugifyId(subjNameEn, 'subj').slice(0, 64);
    try {
      await setDoc(doc(db, 'cms_subjects', id), {
        id,
        nameEn: subjNameEn.trim().slice(0, 120),
        nameHi: subjNameHi.trim().slice(0, 120),
        descriptionEn: (subjDescEn.trim() || 'Class 9 subject managed via Admin CMS.').slice(0, 500),
        descriptionHi: (subjDescHi.trim() || 'एडमिन CMS द्वारा जोड़ा गया कक्षा 9 का विषय।').slice(0, 500),
        accentColor: subjAccent,
        boards: subjBoards.slice(0, 10),
        isPublished: true,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await refreshCmsData();
      setSubjNameEn('');
      setSubjNameHi('');
      setSubjDescEn('');
      setSubjDescHi('');
      setStatusMsg({ type: 'ok', text: lang === 'hi' ? 'नया विषय सफलतापूर्वक प्रकाशित हुआ!' : 'Subject published to live curriculum!' });
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save subject.' });
      handleFirestoreError(err, OperationType.CREATE, `cms_subjects/${id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAddChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chTitleEn.trim() || !chTitleHi.trim() || !chSummaryEn.trim()) return;
    setSaving(true);
    setStatusMsg(null);
    const id = slugifyId(chTitleEn, 'ch');
    try {
      const payload: Record<string, unknown> = {
        id,
        subjectId: chSubjectId.slice(0, 64),
        chapterNumber: Math.max(1, Math.min(50, Math.round(chNumber))),
        titleEn: chTitleEn.trim().slice(0, 200),
        titleHi: chTitleHi.trim().slice(0, 200),
        summaryEn: chSummaryEn.trim().slice(0, 3000),
        summaryHi: (chSummaryHi.trim() || chSummaryEn.trim()).slice(0, 3000),
        boards: chBoards.slice(0, 10),
        isPublished: true,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (chPdfUrl.trim()) payload.pdfNoteUrl = chPdfUrl.trim().slice(0, 500);
      if (chPdfTitle.trim()) payload.pdfNoteTitle = chPdfTitle.trim().slice(0, 200);
      if (chDiagramUrl.trim()) payload.diagramUrl = chDiagramUrl.trim().slice(0, 500);
      if (chDiagramCaptionEn.trim()) {
        payload.diagramCaptionEn = chDiagramCaptionEn.trim().slice(0, 300);
        payload.diagramCaptionHi = chDiagramCaptionEn.trim().slice(0, 300);
      }
      if (chQuestionEn.trim() && chAnswerEn.trim()) {
        payload.sampleQuestionEn = chQuestionEn.trim().slice(0, 1000);
        payload.sampleAnswerEn = chAnswerEn.trim().slice(0, 3000);
        payload.sampleQuestionHi = chQuestionEn.trim().slice(0, 1000);
        payload.sampleAnswerHi = chAnswerEn.trim().slice(0, 3000);
      }
      await setDoc(doc(db, 'cms_chapters', id), payload);
      await refreshCmsData();
      setChTitleEn('');
      setChTitleHi('');
      setChSummaryEn('');
      setChSummaryHi('');
      setChPdfTitle('');
      setChPdfUrl('');
      setChDiagramUrl('');
      setChDiagramCaptionEn('');
      setChQuestionEn('');
      setChAnswerEn('');
      setStatusMsg({ type: 'ok', text: lang === 'hi' ? 'नया अध्याय व नोट्स प्रकाशित हो गए!' : 'Chapter, notes, and attachments published live!' });
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save chapter.' });
      handleFirestoreError(err, OperationType.CREATE, `cms_chapters/${id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAddQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizTitleEn.trim() || !qTextEn.trim() || !qOpt0.trim() || !qOpt1.trim()) return;
    setSaving(true);
    setStatusMsg(null);
    const id = slugifyId(quizTitleEn, 'quiz');
    try {
      await setDoc(doc(db, 'cms_quizzes', id), {
        id,
        titleEn: quizTitleEn.trim().slice(0, 200),
        titleHi: (quizTitleHi.trim() || quizTitleEn.trim()).slice(0, 200),
        subjectId: quizSubjectId.slice(0, 64),
        board: quizBoard,
        durationMin: Math.max(1, Math.min(180, Math.round(quizDuration))),
        questions: [
          {
            questionEn: qTextEn.trim().slice(0, 400),
            questionHi: (qTextHi.trim() || qTextEn.trim()).slice(0, 400),
            opt0En: qOpt0.trim().slice(0, 160),
            opt1En: qOpt1.trim().slice(0, 160),
            opt2En: (qOpt2.trim() || 'None of these').slice(0, 160),
            opt3En: (qOpt3.trim() || 'All of the above').slice(0, 160),
            correctIndex: qCorrect,
            explanationEn: (qExpEn.trim() || 'Verified correct answer.').slice(0, 400),
          },
        ],
        isPublished: true,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await refreshCmsData();
      setQuizTitleEn('');
      setQuizTitleHi('');
      setQTextEn('');
      setQTextHi('');
      setQOpt0('');
      setQOpt1('');
      setQOpt2('');
      setQOpt3('');
      setQExpEn('');
      setStatusMsg({ type: 'ok', text: lang === 'hi' ? 'ऑनलाइन क्विज़ सफलतापूर्वक प्रकाशित हुई!' : 'Online quiz published to Test Center!' });
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save quiz.' });
      handleFirestoreError(err, OperationType.CREATE, `cms_quizzes/${id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAddBoardUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!updTitleEn.trim() || !updNotesEn.trim()) return;
    setSaving(true);
    setStatusMsg(null);
    const id = slugifyId(`${updBoardCode}_${updTitleEn}`, 'board');
    try {
      await setDoc(doc(db, 'cms_boards', id), {
        id,
        boardCode: updBoardCode,
        academicYear: updYear.trim().slice(0, 20),
        titleEn: updTitleEn.trim().slice(0, 200),
        titleHi: (updTitleHi.trim() || updTitleEn.trim()).slice(0, 200),
        notesEn: updNotesEn.trim().slice(0, 2000),
        notesHi: (updNotesHi.trim() || updNotesEn.trim()).slice(0, 2000),
        isPublished: true,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await refreshCmsData();
      setUpdTitleEn('');
      setUpdTitleHi('');
      setUpdNotesEn('');
      setUpdNotesHi('');
      setStatusMsg({ type: 'ok', text: lang === 'hi' ? 'बोर्ड पाठ्यक्रम अपडेट प्रकाशित हुआ!' : 'Board syllabus update published live!' });
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save update.' });
      handleFirestoreError(err, OperationType.CREATE, `cms_boards/${id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCms = async (collectionName: string, docId: string) => {
    try {
      await deleteDoc(doc(db, collectionName, docId));
      await refreshCmsData();
      setStatusMsg({ type: 'ok', text: 'Deleted record from CMS.' });
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${collectionName}/${docId}`);
    }
  };

  const customSubjects = subjects.filter((s) => s.isCustomCms);
  const customChapters = chapters.filter((c) => c.isCustomCms);
  const customQuizzes = tests.filter((t) => t.isCustomCms);
  const customBoards = boardUpdates.filter((b) => b.isCustomCms);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold text-emerald-700">
            {lang === 'hi' ? `सत्यापित एडमिन: ${user.email}` : `Verified Admin: ${user.email}`}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            {lang === 'hi' ? 'स्केलेबल एडमिन CMS पैनल' : 'Scalable Admin Content Management System'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'hi'
              ? 'नए विषय, अध्याय, PDF नोट्स, चित्र, ऑनलाइन क्विज़ और बोर्ड पाठ्यक्रम सूचनाएँ सीधे क्लाउड में प्रकाशित करें।'
              : 'Publish new subjects, chapters, Q&A, PDF note links, diagram visuals, quizzes, and board syllabus circulars live to all students.'}
          </p>
        </div>
      </div>

      {/* Status Alert */}
      {statusMsg && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            statusMsg.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Admin CMS Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'chapters', en: 'Chapters, PDF & Diagrams', hi: 'अध्याय, PDF व चित्र' },
            { id: 'subjects', en: 'Manage Subjects', hi: 'विषय प्रबंधन' },
            { id: 'quizzes', en: 'Manage Online Quizzes', hi: 'क्विज़ प्रबंधन' },
            { id: 'boards', en: 'Board Syllabus Updates', hi: 'बोर्ड पाठ्यक्रम अपडेट' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              setStatusMsg(null);
            }}
            className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-colors ${
              tab === t.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {lang === 'hi' ? t.hi : t.en}
          </button>
        ))}
      </div>

      {/* TAB 1: ADD CHAPTER + PDF + DIAGRAM + Q&A */}
      {tab === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleAddChapter} className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {lang === 'hi' ? 'नया अध्याय, प्रश्नोत्तर, PDF नोट्स व चित्र जोड़ें' : 'Add Chapter, Q&A, PDF Notes & Diagram'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Subject
                <select
                  value={chSubjectId}
                  onChange={(e) => setChSubjectId(e.target.value)}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name.en} ({s.name.hi})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Chapter Number (1–50)
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={chNumber}
                  onChange={(e) => setChNumber(Number(e.target.value))}
                  required
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Chapter Title (English)
                <input
                  type="text"
                  value={chTitleEn}
                  onChange={(e) => setChTitleEn(e.target.value)}
                  placeholder="e.g., Probability (State Board)"
                  required
                  maxLength={200}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Chapter Title (Hindi)
                <input
                  type="text"
                  value={chTitleHi}
                  onChange={(e) => setChTitleHi(e.target.value)}
                  placeholder="जैसे: प्रायिकता (राज्य बोर्ड)"
                  required
                  maxLength={200}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
            </div>

            <label className="block text-xs font-semibold text-slate-700">
              Chapter Notes / Overview (English)
              <textarea
                rows={3}
                value={chSummaryEn}
                onChange={(e) => setChSummaryEn(e.target.value)}
                required
                maxLength={3000}
                className="mt-1 w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
            </label>

            <label className="block text-xs font-semibold text-slate-700">
              Chapter Notes / Overview (Hindi)
              <textarea
                rows={2}
                value={chSummaryHi}
                onChange={(e) => setChSummaryHi(e.target.value)}
                maxLength={3000}
                className="mt-1 w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                PDF Notes Title (Optional)
                <input
                  type="text"
                  value={chPdfTitle}
                  onChange={(e) => setChPdfTitle(e.target.value)}
                  placeholder="e.g., Ch 13 Formula & Notes PDF"
                  maxLength={200}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                PDF Notes URL (HTTPS link)
                <input
                  type="url"
                  value={chPdfUrl}
                  onChange={(e) => setChPdfUrl(e.target.value)}
                  placeholder="https://..."
                  maxLength={500}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Colorful Diagram Image URL (Optional)
                <input
                  type="text"
                  value={chDiagramUrl}
                  onChange={(e) => setChDiagramUrl(e.target.value)}
                  placeholder="https://... or /src/assets/images/..."
                  maxLength={500}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Diagram Caption
                <input
                  type="text"
                  value={chDiagramCaptionEn}
                  onChange={(e) => setChDiagramCaptionEn(e.target.value)}
                  maxLength={300}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Key Worked Question (Optional)
                <input
                  type="text"
                  value={chQuestionEn}
                  onChange={(e) => setChQuestionEn(e.target.value)}
                  maxLength={1000}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Complete Solution (Optional)
                <input
                  type="text"
                  value={chAnswerEn}
                  onChange={(e) => setChAnswerEn(e.target.value)}
                  maxLength={3000}
                  className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </label>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-700 mb-1.5">Applicable Boards</p>
              <div className="flex flex-wrap gap-2">
                {BOARDS.map((b) => (
                  <button
                    key={b.code}
                    type="button"
                    onClick={() => toggleBoardSelection(chBoards, setChBoards, b.code)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${
                      chBoards.includes(b.code)
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {b.shortName.en}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 disabled:opacity-50 inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              {saving ? 'Publishing...' : 'Publish Chapter Live'}
            </button>
          </form>

          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              Published CMS Chapters ({customChapters.length})
            </h3>
            {customChapters.length === 0 ? (
              <p className="text-sm text-slate-500 border border-slate-200 rounded-xl p-5">
                No custom CMS chapters added yet. Built-in NCERT/CBSE/State chapters remain active alongside any chapters you publish here.
              </p>
            ) : (
              customChapters.map((c) => (
                <div key={c.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      {c.subjectId} · Ch {c.chapterNumber}
                    </p>
                    <p className="font-semibold text-sm text-slate-900">{c.title[lang]}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteCms('cms_chapters', c.id)}
                    aria-label="Delete chapter"
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SUBJECTS */}
      {tab === 'subjects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleAddSubject} className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Add New Class 9 Subject</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Subject Name (English)
                <input type="text" value={subjNameEn} onChange={(e) => setSubjNameEn(e.target.value)} required maxLength={120} placeholder="e.g., Home Science" className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg" />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Subject Name (Hindi)
                <input type="text" value={subjNameHi} onChange={(e) => setSubjNameHi(e.target.value)} required maxLength={120} placeholder="जैसे: गृह विज्ञान" className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg" />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Description (English)
                <input type="text" value={subjDescEn} onChange={(e) => setSubjDescEn(e.target.value)} maxLength={500} className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg" />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Card Accent Color
                <select value={subjAccent} onChange={(e) => setSubjAccent(e.target.value as AccentColor)} className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg">
                  <option value="blue">Royal Blue</option>
                  <option value="green">Emerald Green</option>
                  <option value="orange">Warm Orange</option>
                  <option value="purple">Royal Purple</option>
                </select>
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              {BOARDS.map((b) => (
                <button
                  key={b.code}
                  type="button"
                  onClick={() => toggleBoardSelection(subjBoards, setSubjBoards, b.code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${
                    subjBoards.includes(b.code)
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {b.shortName.en}
                </button>
              ))}
            </div>
            <button type="submit" disabled={saving} className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 disabled:opacity-50 inline-flex items-center gap-2">
              <Plus className="w-4 h-4" />
              {saving ? 'Saving...' : 'Publish Subject'}
            </button>
          </form>

          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              Custom CMS Subjects ({customSubjects.length})
            </h3>
            {customSubjects.length === 0 ? (
              <p className="text-sm text-slate-500 border border-slate-200 rounded-xl p-5">
                All 8 default Class 9 subjects are active. Add State Board electives here (e.g., Home Science, Urdu, Marathi, Art).
              </p>
            ) : (
              customSubjects.map((s) => (
                <div key={s.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-slate-900">{s.name.en} ({s.name.hi})</p>
                    <p className="text-xs text-slate-500">{s.boards.join(', ')}</p>
                  </div>
                  <button type="button" onClick={() => void handleDeleteCms('cms_subjects', s.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: QUIZZES */}
      {tab === 'quizzes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleAddQuiz} className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Publish New Online MCQ Quiz</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Quiz Title (English)
                <input type="text" value={quizTitleEn} onChange={(e) => setQuizTitleEn(e.target.value)} required maxLength={200} className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg" />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Quiz Title (Hindi)
                <input type="text" value={quizTitleHi} onChange={(e) => setQuizTitleHi(e.target.value)} maxLength={200} className="mt-1 w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg" />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <select value={quizSubjectId} onChange={(e) => setQuizSubjectId(e.target.value)} className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg">
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name.en}</option>
                ))}
              </select>
              <select value={quizBoard} onChange={(e) => setQuizBoard(e.target.value as BoardCode)} className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg">
                {BOARDS.map((b) => (
                  <option key={b.code} value={b.code}>{b.shortName.en}</option>
                ))}
              </select>
              <input type="number" min={1} max={180} value={quizDuration} onChange={(e) => setQuizDuration(Number(e.target.value))} className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" placeholder="Min" />
            </div>

            <label className="block text-xs font-semibold text-slate-700">
              MCQ Question (English)
              <input type="text" value={qTextEn} onChange={(e) => setQTextEn(e.target.value)} required className="mt-1 w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              MCQ Question (Hindi)
              <input type="text" value={qTextHi} onChange={(e) => setQTextHi(e.target.value)} className="mt-1 w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input type="text" value={qOpt0} onChange={(e) => setQOpt0(e.target.value)} required placeholder="Option A" className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
              <input type="text" value={qOpt1} onChange={(e) => setQOpt1(e.target.value)} required placeholder="Option B" className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
              <input type="text" value={qOpt2} onChange={(e) => setQOpt2(e.target.value)} placeholder="Option C" className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
              <input type="text" value={qOpt3} onChange={(e) => setQOpt3(e.target.value)} placeholder="Option D" className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block text-xs font-semibold text-slate-700">
                Correct Option
                <select value={qCorrect} onChange={(e) => setQCorrect(Number(e.target.value) as 0 | 1 | 2 | 3)} className="mt-1 w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg">
                  <option value={0}>Option A</option>
                  <option value={1}>Option B</option>
                  <option value={2}>Option C</option>
                  <option value={3}>Option D</option>
                </select>
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Answer Explanation
                <input type="text" value={qExpEn} onChange={(e) => setQExpEn(e.target.value)} placeholder="Why this option is right" className="mt-1 w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
              </label>
            </div>
            <button type="submit" disabled={saving} className="px-5 py-2.5 text-sm font-semibold text-white bg-purple-600 rounded-xl hover:bg-purple-700 disabled:opacity-50 inline-flex items-center gap-2">
              <Plus className="w-4 h-4" />
              {saving ? 'Publishing...' : 'Publish Quiz'}
            </button>
          </form>

          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              Custom CMS Quizzes ({customQuizzes.length})
            </h3>
            {customQuizzes.length === 0 ? (
              <p className="text-sm text-slate-500 border border-slate-200 rounded-xl p-5">
                No custom quizzes published yet. Quizzes added here appear immediately in the Online Test Center.
              </p>
            ) : (
              customQuizzes.map((qz) => (
                <div key={qz.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-slate-900">{qz.title[lang]}</p>
                    <p className="text-xs text-slate-500">{qz.board} · {qz.questions.length} Qs</p>
                  </div>
                  <button type="button" onClick={() => void handleDeleteCms('cms_quizzes', qz.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: BOARD UPDATES */}
      {tab === 'boards' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleAddBoardUpdate} className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Publish Board Syllabus Circular / Update</h2>
            <div className="grid grid-cols-2 gap-4">
              <select value={updBoardCode} onChange={(e) => setUpdBoardCode(e.target.value as BoardCode)} className="px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg">
                {BOARDS.map((b) => (
                  <option key={b.code} value={b.code}>{b.name.en}</option>
                ))}
              </select>
              <input type="text" value={updYear} onChange={(e) => setUpdYear(e.target.value)} required maxLength={20} placeholder="2025–26" className="px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg" />
            </div>
            <input type="text" value={updTitleEn} onChange={(e) => setUpdTitleEn(e.target.value)} required maxLength={200} placeholder="Circular Headline (English)" className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg" />
            <input type="text" value={updTitleHi} onChange={(e) => setUpdTitleHi(e.target.value)} maxLength={200} placeholder="शीर्षक (हिन्दी)" className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg" />
            <textarea rows={3} value={updNotesEn} onChange={(e) => setUpdNotesEn(e.target.value)} required maxLength={2000} placeholder="Official syllabus changes or exam guidelines (English)" className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
            <textarea rows={2} value={updNotesHi} onChange={(e) => setUpdNotesHi(e.target.value)} maxLength={2000} placeholder="विवरण (हिन्दी)" className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
            <button type="submit" disabled={saving} className="px-5 py-2.5 text-sm font-semibold text-white bg-orange-600 rounded-xl hover:bg-orange-700 disabled:opacity-50 inline-flex items-center gap-2">
              <Plus className="w-4 h-4" />
              {saving ? 'Publishing...' : 'Publish Syllabus Update'}
            </button>
          </form>

          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              Custom Board Circulars ({customBoards.length})
            </h3>
            {customBoards.length === 0 ? (
              <p className="text-sm text-slate-500 border border-slate-200 rounded-xl p-5">
                Default 2025–26 CBSE, UP Board & Maharashtra Board notices are live. Publish new official circulars here.
              </p>
            ) : (
              customBoards.map((bu) => (
                <div key={bu.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-orange-700">{bu.boardCode} · {bu.academicYear}</p>
                    <p className="font-semibold text-sm text-slate-900">{lang === 'hi' ? bu.titleHi : bu.titleEn}</p>
                  </div>
                  <button type="button" onClick={() => void handleDeleteCms('cms_boards', bu.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
