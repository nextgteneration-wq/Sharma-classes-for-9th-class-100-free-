import React from 'react';
import { ArrowRight, Bookmark, CheckCircle2, LogOut, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface StudentProgressPageProps {
  onOpenChapter: (chapterId: string) => void;
  onGoToTests: () => void;
}

export const StudentProgressPage: React.FC<StudentProgressPageProps> = ({
  onOpenChapter,
  onGoToTests,
}) => {
  const {
    lang,
    user,
    authError,
    signInWithGoogle,
    logout,
    subjects,
    chapters,
    testAttempts,
    chapterProgress,
  } = useApp();

  const completedChapters = chapters.filter((c) => chapterProgress[c.id]?.completed);
  const bookmarkedChapters = chapters.filter((c) => chapterProgress[c.id]?.bookmarked);

  const avgScore =
    testAttempts.length > 0
      ? Math.round(testAttempts.reduce((acc, a) => acc + a.percentage, 0) / testAttempts.length)
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Profile & Sync Header */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            {user
              ? lang === 'hi' ? 'क्लाउड सिंक सक्रिय (सभी डिवाइस पर सुरक्षित)' : 'Cloud Sync Active Across Devices'
              : lang === 'hi' ? 'गेस्ट मोड (लोकल डिवाइस प्रगति)' : 'Guest Mode (Saved on This Device)'}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            {user
              ? user.displayName || user.email
              : lang === 'hi' ? 'छात्र प्रगति एवं स्कोरकार्ड' : 'Student Progress & Scorecards'}
          </h1>
          {authError && <p className="text-xs text-red-600 mt-2">{authError}</p>}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <button
              type="button"
              onClick={() => void logout()}
              className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 inline-flex items-center gap-2 min-h-[44px]"
            >
              <LogOut className="w-4 h-4" />
              {lang === 'hi' ? 'साइन आउट' : 'Sign Out'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 min-h-[44px]"
            >
              {lang === 'hi' ? 'Google से सिंक करें' : 'Sign In with Google to Sync'}
            </button>
          )}
        </div>
      </div>

      {/* 4 KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">{lang === 'hi' ? 'दिए गए ऑनलाइन टेस्ट' : 'Online Tests Taken'}</p>
          <p className="font-display text-3xl font-bold text-blue-700 tabular-nums mt-1">{testAttempts.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">{lang === 'hi' ? 'औसत स्कोर' : 'Average Score'}</p>
          <p className="font-display text-3xl font-bold text-emerald-700 tabular-nums mt-1">{avgScore}%</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">{lang === 'hi' ? 'पूर्ण किए गए अध्याय' : 'Chapters Completed'}</p>
          <p className="font-display text-3xl font-bold text-purple-700 tabular-nums mt-1">
            {completedChapters.length} / {chapters.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">{lang === 'hi' ? 'बुकमार्क अध्याय' : 'Bookmarked Chapters'}</p>
          <p className="font-display text-3xl font-bold text-orange-600 tabular-nums mt-1">
            {bookmarkedChapters.length}
          </p>
        </div>
      </div>

      {/* Subject-wise Completion */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">
          {lang === 'hi' ? 'विषयवार अध्ययन प्रगति' : 'Subject-wise Completion'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subjects.map((subj) => {
            const subjCh = chapters.filter((c) => c.subjectId === subj.id);
            const done = subjCh.filter((c) => chapterProgress[c.id]?.completed).length;
            const pct = subjCh.length > 0 ? Math.round((done / subjCh.length) * 100) : 0;
            return (
              <div key={subj.id} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm font-semibold text-slate-800 tabular-nums">
                  <span>{subj.name[lang]}</span>
                  <span>
                    {done}/{subjCh.length} ({pct}%)
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bookmarked Chapters */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900 inline-flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-orange-600" />
          {lang === 'hi' ? 'सहेजे गए (बुकमार्क) अध्याय' : 'Bookmarked Chapters'}
        </h2>
        {bookmarkedChapters.length === 0 ? (
          <p className="text-sm text-slate-500">
            {lang === 'hi'
              ? 'अभी कोई अध्याय बुकमार्क नहीं है। त्वरित पुनरावृत्ति के लिए किसी भी अध्याय को बुकमार्क करें।'
              : 'No chapters bookmarked yet. Click the bookmark button on any chapter to save it here for quick exam revision.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarkedChapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onOpenChapter(ch.id)}
                className="text-left bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs text-slate-500">Ch {ch.chapterNumber}</p>
                  <p className="font-display font-bold text-sm text-slate-900 mt-0.5">{ch.title[lang]}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Test Scorecards History Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-slate-900 inline-flex items-center gap-2">
            <Trophy className="w-5 h-5 text-emerald-600" />
            {lang === 'hi' ? 'ऑनलाइन टेस्ट स्कोरकार्ड इतिहास' : 'Online Test Scorecards History'}
          </h2>
          <button
            type="button"
            onClick={onGoToTests}
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            {lang === 'hi' ? 'नया टेस्ट दें →' : 'Take New Test →'}
          </button>
        </div>

        {testAttempts.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
            <p className="text-sm text-slate-600 mb-3">
              {lang === 'hi'
                ? 'आपने अभी तक कोई ऑनलाइन टेस्ट पूरा नहीं किया है।'
                : 'You have not completed any online tests yet.'}
            </p>
            <button
              type="button"
              onClick={onGoToTests}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              {lang === 'hi' ? 'पहला टेस्ट शुरू करें' : 'Start Your First Test'}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                <tr>
                  <th className="py-3 px-4 font-semibold">{lang === 'hi' ? 'परीक्षा का नाम' : 'Test Title'}</th>
                  <th className="py-3 px-4 font-semibold">{lang === 'hi' ? 'बोर्ड' : 'Board'}</th>
                  <th className="py-3 px-4 font-semibold">{lang === 'hi' ? 'स्कोर' : 'Score'}</th>
                  <th className="py-3 px-4 font-semibold">{lang === 'hi' ? 'प्रतिशत' : 'Percentage'}</th>
                  <th className="py-3 px-4 font-semibold">{lang === 'hi' ? 'दिनांक' : 'Date'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {testAttempts.map((att) => (
                  <tr key={att.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-medium text-slate-900">{att.quizTitle}</td>
                    <td className="py-3 px-4 text-slate-600">{att.board.replace('_', ' ')}</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-slate-800">
                      {att.score}/{att.totalQuestions}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold tabular-nums text-emerald-700">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {att.percentage}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 tabular-nums">
                      {new Date(att.completedAtMs).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
