import React, { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar, PageView } from './components/Navbar';
import { LanguageSpeakerTool } from './components/LanguageSpeakerTool';
import { BrandLogo } from './components/BrandLogo';
import { stopSpeech } from './lib/speech';
import { HomePage } from './pages/HomePage';
import { SubjectDashboardPage } from './pages/SubjectDashboardPage';
import { ChapterStudyPage } from './pages/ChapterStudyPage';
import { OnlineTestsPage } from './pages/OnlineTestsPage';
import { SamplePapersPage } from './pages/SamplePapersPage';
import { VisualLabPage } from './pages/VisualLabPage';
import { StudentProgressPage } from './pages/StudentProgressPage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { SchoolAndBooksPage } from './pages/SchoolAndBooksPage';

const AppShell: React.FC = () => {
  const { lang, setLang, chapters } = useApp();
  const [page, setPage] = useState<PageView>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('mathematics');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('math-ch1-number-systems');
  const [pendingTestId, setPendingTestId] = useState<string | null>(null);
  const [pendingSamplePaperSubjectId, setPendingSamplePaperSubjectId] = useState<string | null>(null);
  const [pendingSamplePaperId, setPendingSamplePaperId] = useState<string | null>(null);

  useEffect(() => {
    stopSpeech();
  }, [page, selectedChapterId, lang]);

  const openSubject = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setPage('subject');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openChapter = (chapterId: string) => {
    const found = chapters.find((c) => c.id === chapterId);
    if (found) setSelectedSubjectId(found.subjectId);
    setSelectedChapterId(chapterId);
    setPage('chapter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSubjectSamplePapers = (subjectId: string) => {
    setPendingSamplePaperId(null);
    setPendingSamplePaperSubjectId(subjectId);
    setPage('sample-papers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSamplePaperById = (paperId: string) => {
    setPendingSamplePaperSubjectId(null);
    setPendingSamplePaperId(paperId);
    setPage('sample-papers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startChapterTest = (chapterId: string) => {
    setPendingTestId(`test-ch-${chapterId}`);
    setPage('tests');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startSubjectTest = (subjectId: string) => {
    setPendingTestId(`test-subj-${subjectId}`);
    setPage('tests');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar currentPage={page} onNavigate={setPage} />
      <LanguageSpeakerTool />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            onOpenSubject={openSubject}
            onOpenChapter={openChapter}
            onOpenSubjectSamplePapers={openSubjectSamplePapers}
            onOpenSamplePaper={openSamplePaperById}
            onNavigate={setPage}
          />
        )}

        {page === 'books' && (
          <SchoolAndBooksPage
            onOpenChapter={openChapter}
            onStartChapterTest={startChapterTest}
            onOpenSubject={openSubject}
          />
        )}

        {page === 'subject' && (
          <SubjectDashboardPage
            subjectId={selectedSubjectId}
            onSelectSubject={setSelectedSubjectId}
            onOpenChapter={openChapter}
            onStartSubjectTest={startSubjectTest}
            onOpenSamplePapers={openSubjectSamplePapers}
          />
        )}

        {page === 'chapter' && (
          <ChapterStudyPage
            chapterId={selectedChapterId}
            onBackToSubject={openSubject}
            onStartChapterTest={startChapterTest}
          />
        )}

        {page === 'sample-papers' && (
          <SamplePapersPage
            initialSubjectId={pendingSamplePaperSubjectId}
            initialPaperId={pendingSamplePaperId}
            onClearInitial={() => {
              setPendingSamplePaperSubjectId(null);
              setPendingSamplePaperId(null);
            }}
          />
        )}

        {page === 'tests' && (
          <OnlineTestsPage
            initialTestId={pendingTestId}
            onClearInitialTest={() => setPendingTestId(null)}
          />
        )}

        {page === 'visuals' && <VisualLabPage />}

        {page === 'progress' && (
          <StudentProgressPage
            onOpenChapter={openChapter}
            onGoToTests={() => setPage('tests')}
          />
        )}

        {page === 'admin' && <AdminPanelPage />}
      </main>

      <footer className="bg-slate-50 border-t border-slate-200 mt-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-start gap-3.5">
            <BrandLogo size="md" />
            <div>
              <p className="font-display font-bold text-sm text-slate-900">
                Sharma Classes for Ninth Class
              </p>
              <p className="mt-1 max-w-xl">
                {lang === 'hi'
                  ? 'सीबीएसई, एनसीईआरटी व राज्य बोर्ड पाठ्यक्रम पर आधारित 100% मौलिक नोट्स, चरणबद्ध हल, सैंपल पेपर एवं ऑनलाइन टेस्ट। इसमें किसी भी निजी प्रकाशक की कॉपीराइट सामग्री स्कैन या कॉपी नहीं की गई है।'
                  : '100% original, independently written notes, step-by-step solutions, solved sample papers, and online tests aligned with CBSE, NCERT & State Board syllabi. No copyrighted third-party textbook scans are reproduced.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => setPage('home')} className="hover:text-slate-900">
              {lang === 'hi' ? 'होम' : 'Home'}
            </button>
            <button type="button" onClick={() => setPage('books')} className="hover:text-slate-900">
              {lang === 'hi' ? 'स्कूल व पुस्तकें' : 'Schools & Books'}
            </button>
            <button
              type="button"
              onClick={() => setPage('sample-papers')}
              className="hover:text-slate-900"
            >
              {lang === 'hi' ? 'सैंपल पेपर' : 'Sample Papers'}
            </button>
            <button type="button" onClick={() => setPage('tests')} className="hover:text-slate-900">
              {lang === 'hi' ? 'ऑनलाइन टेस्ट' : 'Online Tests'}
            </button>
            <button type="button" onClick={() => setPage('visuals')} className="hover:text-slate-900">
              {lang === 'hi' ? 'चित्र व मॉडल' : 'Visual Lab'}
            </button>
            <button type="button" onClick={() => setPage('progress')} className="hover:text-slate-900">
              {lang === 'hi' ? 'मेरी प्रगति' : 'My Progress'}
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="font-semibold text-blue-700 hover:underline"
            >
              {lang === 'en' ? 'हिन्दी माध्यम में बदलें' : 'Switch to English Medium'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
