import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import {
  BUILTIN_CHAPTERS,
  CLASS9_TEXTBOOKS,
  DEFAULT_BOARD_UPDATES,
  INDIAN_SCHOOL_PROFILES,
  SUBJECTS,
  buildDefaultTests,
} from '../data/curriculumIndex';
import {
  AccentColor,
  BoardCode,
  BoardSyllabusUpdate,
  Chapter,
  Language,
  MCQItem,
  OnlineTest,
  SchoolProfile,
  StudentChapterProgress,
  StudentTestAttempt,
  Subject,
  TextbookItem,
} from '../types/curriculum';

interface AppContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  board: BoardCode;
  setBoard: (b: BoardCode) => void;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  subjects: Subject[];
  chapters: Chapter[];
  textbooks: TextbookItem[];
  schools: SchoolProfile[];
  selectedSchool: SchoolProfile | null;
  selectSchool: (schoolId: string) => void;
  clearSelectedSchool: () => void;
  addCustomSchool: (school: Omit<SchoolProfile, 'id' | 'isCustom'>) => SchoolProfile;
  tests: OnlineTest[];
  boardUpdates: BoardSyllabusUpdate[];
  testAttempts: StudentTestAttempt[];
  chapterProgress: Record<string, StudentChapterProgress>;
  saveTestAttempt: (attempt: Omit<StudentTestAttempt, 'id' | 'userId' | 'completedAtMs'>) => Promise<void>;
  toggleChapterProgress: (subjectId: string, chapterId: string, field: 'completed' | 'bookmarked') => Promise<void>;
  refreshCmsData: () => Promise<void>;
  cmsLoading: boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const LOCAL_ATTEMPTS_KEY = 'c9_smart_attempts_v1';
const LOCAL_PROGRESS_KEY = 'c9_smart_progress_v1';
const LOCAL_LANG_KEY = 'c9_smart_lang_v1';
const LOCAL_BOARD_KEY = 'c9_smart_board_v1';
const LOCAL_SCHOOL_ID_KEY = 'c9_smart_school_id_v1';
const LOCAL_CUSTOM_SCHOOLS_KEY = 'c9_smart_custom_schools_v1';

function sanitizeId(input: string): string {
  const cleaned = input.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100);
  return cleaned.length > 0 ? cleaned : `id_${Date.now()}`;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(LOCAL_LANG_KEY);
    return saved === 'hi' ? 'hi' : 'en';
  });
  const [board, setBoardState] = useState<BoardCode>(() => {
    const saved = localStorage.getItem(LOCAL_BOARD_KEY) as BoardCode | null;
    const valid: BoardCode[] = ['CBSE', 'NCERT', 'UP_BOARD', 'RBSE', 'MP_BOARD', 'MAHA_BOARD', 'BIHAR_BOARD'];
    return saved && valid.includes(saved) ? saved : 'CBSE';
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [cmsSubjects, setCmsSubjects] = useState<Subject[]>([]);
  const [cmsChapters, setCmsChapters] = useState<Chapter[]>([]);
  const [cmsQuizzes, setCmsQuizzes] = useState<OnlineTest[]>([]);
  const [cmsBoardUpdates, setCmsBoardUpdates] = useState<BoardSyllabusUpdate[]>([]);
  const [cmsLoading, setCmsLoading] = useState(false);

  const [customSchools, setCustomSchools] = useState<SchoolProfile[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_CUSTOM_SCHOOLS_KEY);
      return raw ? (JSON.parse(raw) as SchoolProfile[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(() => {
    return localStorage.getItem(LOCAL_SCHOOL_ID_KEY);
  });

  const [testAttempts, setTestAttempts] = useState<StudentTestAttempt[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_ATTEMPTS_KEY);
      return raw ? (JSON.parse(raw) as StudentTestAttempt[]) : [];
    } catch {
      return [];
    }
  });

  const [chapterProgress, setChapterProgress] = useState<Record<string, StudentChapterProgress>>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, StudentChapterProgress>) : {};
    } catch {
      return {};
    }
  });

  const refreshCmsData = useCallback(async () => {
    setCmsLoading(true);
    try {
      const [subjSnap, chapSnap, quizSnap, boardSnap] = await Promise.all([
        getDocs(query(collection(db, 'cms_subjects'), where('isPublished', '==', true), limit(30))),
        getDocs(query(collection(db, 'cms_chapters'), where('isPublished', '==', true), limit(50))),
        getDocs(query(collection(db, 'cms_quizzes'), where('isPublished', '==', true), limit(30))),
        getDocs(query(collection(db, 'cms_boards'), where('isPublished', '==', true), limit(25))),
      ]);

      const loadedSubjects: Subject[] = subjSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: String(data.id || d.id),
          name: { en: String(data.nameEn || ''), hi: String(data.nameHi || '') },
          shortDesc: {
            en: String(data.descriptionEn || 'Custom syllabus subject managed by school admin.'),
            hi: String(data.descriptionHi || 'प्रशासक द्वारा जोड़ा गया अतिरिक्त विषय।'),
          },
          accent: (['blue', 'green', 'orange', 'purple'].includes(data.accentColor)
            ? data.accentColor
            : 'blue') as AccentColor,
          boards: Array.isArray(data.boards) ? (data.boards as BoardCode[]) : ['CBSE'],
          bookTitle: { en: 'Admin Curated Syllabus', hi: 'एडमिन द्वारा अद्यतन पाठ्यक्रम' },
          isCustomCms: true,
        };
      });

      const loadedChapters: Chapter[] = chapSnap.docs.map((d) => {
        const data = d.data();
        const qEn = String(data.sampleQuestionEn || '').trim();
        const aEn = String(data.sampleAnswerEn || '').trim();
        const qHi = String(data.sampleQuestionHi || qEn).trim();
        const aHi = String(data.sampleAnswerHi || aEn).trim();
        return {
          id: String(data.id || d.id),
          subjectId: String(data.subjectId || 'mathematics'),
          chapterNumber: Number(data.chapterNumber || 1),
          title: { en: String(data.titleEn || ''), hi: String(data.titleHi || '') },
          boards: Array.isArray(data.boards) ? (data.boards as BoardCode[]) : ['CBSE'],
          boardSpecificNote: {
            en: `Published via Admin CMS for ${(Array.isArray(data.boards) ? data.boards.join(', ') : 'CBSE')}.`,
            hi: `एडमिन CMS द्वारा प्रकाशित (${Array.isArray(data.boards) ? data.boards.join(', ') : 'CBSE'})।`,
          },
          exerciseNumbers: [`Ch ${data.chapterNumber || 1} Notes`],
          topics: [{ en: String(data.titleEn || ''), hi: String(data.titleHi || '') }],
          overview: { en: String(data.summaryEn || ''), hi: String(data.summaryHi || '') },
          notes: [
            {
              heading: { en: 'Chapter Study Notes', hi: 'अध्याय के मुख्य नोट्स' },
              points: [{ en: String(data.summaryEn || ''), hi: String(data.summaryHi || '') }],
            },
          ],
          definitions: [],
          workedSolutions: qEn
            ? [
                {
                  exerciseRef: `CMS Ch ${data.chapterNumber || 1}`,
                  question: { en: qEn, hi: qHi },
                  steps: [{ en: aEn, hi: aHi }],
                  finalAnswer: { en: aEn, hi: aHi },
                },
              ]
            : [],
          vsaQuestions: qEn ? [{ q: { en: qEn, hi: qHi }, a: { en: aEn, hi: aHi } }] : [],
          saQuestions: [],
          laQuestions: [],
          mcqs: [],
          fillBlanks: [],
          trueFalse: [],
          examPyqs: [],
          mindMap: {
            center: { en: String(data.titleEn || ''), hi: String(data.titleHi || '') },
            branches: [
              {
                label: { en: 'Key Summary', hi: 'मुख्य सारांश' },
                color: 'blue',
                items: [{ en: String(data.summaryEn || '').slice(0, 110), hi: String(data.summaryHi || '').slice(0, 110) }],
              },
            ],
          },
          pdfNoteUrl: data.pdfNoteUrl ? String(data.pdfNoteUrl) : undefined,
          pdfNoteTitle: data.pdfNoteTitle ? String(data.pdfNoteTitle) : undefined,
          diagramUrl: data.diagramUrl ? String(data.diagramUrl) : undefined,
          diagramCaption: data.diagramCaptionEn
            ? { en: String(data.diagramCaptionEn), hi: String(data.diagramCaptionHi || data.diagramCaptionEn) }
            : undefined,
          isCustomCms: true,
        };
      });

      const loadedQuizzes: OnlineTest[] = quizSnap.docs.map((d) => {
        const data = d.data();
        const rawQs = Array.isArray(data.questions) ? data.questions : [];
        const parsedQs: MCQItem[] = rawQs.map((qItem: Record<string, unknown>, idx: number) => ({
          id: `${d.id}-q-${idx}`,
          question: { en: String(qItem.questionEn || ''), hi: String(qItem.questionHi || qItem.questionEn || '') },
          options: [
            { en: String(qItem.opt0En || 'Option A'), hi: String(qItem.opt0Hi || qItem.opt0En || 'विकल्प A') },
            { en: String(qItem.opt1En || 'Option B'), hi: String(qItem.opt1Hi || qItem.opt1En || 'विकल्प B') },
            { en: String(qItem.opt2En || 'Option C'), hi: String(qItem.opt2Hi || qItem.opt2En || 'विकल्प C') },
            { en: String(qItem.opt3En || 'Option D'), hi: String(qItem.opt3Hi || qItem.opt3En || 'विकल्प D') },
          ],
          correctIndex: ([0, 1, 2, 3].includes(Number(qItem.correctIndex)) ? Number(qItem.correctIndex) : 0) as
            | 0
            | 1
            | 2
            | 3,
          explanation: {
            en: String(qItem.explanationEn || 'Verified by Admin CMS.'),
            hi: String(qItem.explanationHi || qItem.explanationEn || 'एडमिन द्वारा सत्यापित उत्तर।'),
          },
        }));

        return {
          id: String(data.id || d.id),
          title: { en: String(data.titleEn || ''), hi: String(data.titleHi || '') },
          subjectId: String(data.subjectId || 'mathematics'),
          testType: 'chapter',
          board: (data.board || 'ALL') as BoardCode | 'ALL',
          durationMin: Number(data.durationMin || 10),
          questions: parsedQs,
          isCustomCms: true,
        };
      });

      const loadedBoards: BoardSyllabusUpdate[] = boardSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: String(data.id || d.id),
          boardCode: String(data.boardCode || 'CBSE'),
          academicYear: String(data.academicYear || '2025–26'),
          titleEn: String(data.titleEn || ''),
          titleHi: String(data.titleHi || ''),
          notesEn: String(data.notesEn || ''),
          notesHi: String(data.notesHi || ''),
          isPublished: true,
          isCustomCms: true,
        };
      });

      setCmsSubjects(loadedSubjects);
      setCmsChapters(loadedChapters);
      setCmsQuizzes(loadedQuizzes);
      setCmsBoardUpdates(loadedBoards);
    } catch (err) {
      console.error('CMS read fallback active:', err);
    } finally {
      setCmsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCmsData();
  }, [refreshCmsData]);

  // Auth state listener + User Profile bootstrap + Progress loading
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      try {
        const userEmail = (firebaseUser.email || '').toLowerCase();
        let adminFlag = Boolean(firebaseUser.emailVerified && userEmail === BOOTSTRAPPED_ADMIN_EMAIL);

        if (!adminFlag) {
          try {
            const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid));
            if (adminDoc.exists()) {
              adminFlag = true;
            }
          } catch {
            // Non-admin user simply has no admin doc
          }
        }
        setIsAdmin(adminFlag);

        // Ensure user profile exists in /users/{uid}
        const userRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userSnap = await getDoc(userRef);
          if (!userSnap.exists()) {
            await setDoc(userRef, {
              uid: firebaseUser.uid,
              displayName: (firebaseUser.displayName || 'Class 9 Student').slice(0, 100),
              email: (firebaseUser.email || 'student@example.com').slice(0, 200),
              preferredMedium: lang,
              preferredBoard: board,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            const uData = userSnap.data();
            if (uData.preferredMedium === 'en' || uData.preferredMedium === 'hi') {
              setLangState(uData.preferredMedium);
            }
            if (uData.preferredBoard) {
              setBoardState(uData.preferredBoard as BoardCode);
            }
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
        }

        // Load user's saved test attempts & chapter progress
        try {
          const attemptsQ = query(
            collection(db, 'users', firebaseUser.uid, 'testAttempts'),
            where('userId', '==', firebaseUser.uid),
            limit(40)
          );
          const attemptsSnap = await getDocs(attemptsQ);
          const remoteAttempts: StudentTestAttempt[] = attemptsSnap.docs
            .map((d) => {
              const data = d.data();
              const ts = data.completedAt?.toMillis ? data.completedAt.toMillis() : Date.now();
              return {
                id: d.id,
                userId: String(data.userId),
                quizId: String(data.quizId),
                quizTitle: String(data.quizTitle),
                subjectId: String(data.subjectId),
                chapterId: data.chapterId ? String(data.chapterId) : undefined,
                testType: data.testType as 'chapter' | 'subject' | 'mock',
                score: Number(data.score),
                totalQuestions: Number(data.totalQuestions),
                percentage: Number(data.percentage),
                timeTakenSec: Number(data.timeTakenSec),
                medium: (data.medium === 'hi' ? 'hi' : 'en') as Language,
                board: String(data.board || 'CBSE'),
                completedAtMs: ts,
              };
            })
            .sort((a, b) => b.completedAtMs - a.completedAtMs);
          setTestAttempts(remoteAttempts);
        } catch (err) {
          console.error('Could not load remote test attempts:', err);
        }

        try {
          const bmQ = query(
            collection(db, 'users', firebaseUser.uid, 'bookmarks'),
            where('userId', '==', firebaseUser.uid),
            limit(60)
          );
          const bmSnap = await getDocs(bmQ);
          const map: Record<string, StudentChapterProgress> = {};
          bmSnap.docs.forEach((d) => {
            const data = d.data();
            map[String(data.chapterId)] = {
              chapterId: String(data.chapterId),
              subjectId: String(data.subjectId),
              completed: Boolean(data.completed),
              bookmarked: Boolean(data.bookmarked),
            };
          });
          setChapterProgress(map);
        } catch (err) {
          console.error('Could not load remote bookmarks:', err);
        }
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  const setLang = useCallback(
    (nextLang: Language) => {
      setLangState(nextLang);
      localStorage.setItem(LOCAL_LANG_KEY, nextLang);
      if (user) {
        updateDoc(doc(db, 'users', user.uid), {
          preferredMedium: nextLang,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    },
    [user]
  );

  const setBoard = useCallback(
    (nextBoard: BoardCode) => {
      setBoardState(nextBoard);
      localStorage.setItem(LOCAL_BOARD_KEY, nextBoard);
      if (user) {
        updateDoc(doc(db, 'users', user.uid), {
          preferredBoard: nextBoard,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    },
    [user]
  );

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed. Please allow popups and try again.';
      setAuthError(msg);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const saveTestAttempt = useCallback(
    async (attempt: Omit<StudentTestAttempt, 'id' | 'userId' | 'completedAtMs'>) => {
      const attemptId = sanitizeId(`att_${Date.now()}_${Math.floor(Math.random() * 1000)}`);
      const localRecord: StudentTestAttempt = {
        ...attempt,
        id: attemptId,
        userId: user?.uid || 'guest',
        completedAtMs: Date.now(),
      };

      setTestAttempts((prev) => {
        const updated = [localRecord, ...prev].slice(0, 50);
        if (!user) {
          localStorage.setItem(LOCAL_ATTEMPTS_KEY, JSON.stringify(updated));
        }
        return updated;
      });

      if (user) {
        const path = `users/${user.uid}/testAttempts/${attemptId}`;
        try {
          const payload: Record<string, unknown> = {
            userId: user.uid,
            quizId: sanitizeId(attempt.quizId),
            quizTitle: attempt.quizTitle.slice(0, 200),
            subjectId: sanitizeId(attempt.subjectId).slice(0, 64),
            testType: attempt.testType,
            score: Math.max(0, Math.min(200, Math.round(attempt.score))),
            totalQuestions: Math.max(1, Math.min(200, Math.round(attempt.totalQuestions))),
            percentage: Math.max(0, Math.min(100, Math.round(attempt.percentage * 10) / 10)),
            timeTakenSec: Math.max(0, Math.min(14400, Math.round(attempt.timeTakenSec))),
            medium: attempt.medium,
            board: attempt.board.slice(0, 40),
            completedAt: serverTimestamp(),
          };
          if (attempt.chapterId) {
            payload.chapterId = attempt.chapterId.slice(0, 128);
          }
          await setDoc(doc(db, 'users', user.uid, 'testAttempts', attemptId), payload);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      }
    },
    [user]
  );

  const toggleChapterProgress = useCallback(
    async (subjectId: string, chapterId: string, field: 'completed' | 'bookmarked') => {
      const existing = chapterProgress[chapterId] || {
        chapterId,
        subjectId,
        completed: false,
        bookmarked: false,
      };
      const updatedItem: StudentChapterProgress = {
        ...existing,
        [field]: !existing[field],
      };

      setChapterProgress((prev) => {
        const next = { ...prev, [chapterId]: updatedItem };
        if (!user) {
          localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(next));
        }
        return next;
      });

      if (user) {
        const bmId = sanitizeId(chapterId);
        const ref = doc(db, 'users', user.uid, 'bookmarks', bmId);
        try {
          const snap = await getDoc(ref);
          if (snap.exists()) {
            await updateDoc(ref, {
              completed: updatedItem.completed,
              bookmarked: updatedItem.bookmarked,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(ref, {
              userId: user.uid,
              subjectId: sanitizeId(subjectId).slice(0, 64),
              chapterId: bmId,
              completed: updatedItem.completed,
              bookmarked: updatedItem.bookmarked,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/bookmarks/${bmId}`);
        }
      }
    },
    [chapterProgress, user]
  );

  const subjects = useMemo(() => {
    const map = new Map<string, Subject>();
    SUBJECTS.forEach((s) => map.set(s.id, s));
    cmsSubjects.forEach((s) => map.set(s.id, s));
    return Array.from(map.values());
  }, [cmsSubjects]);

  const chapters = useMemo(() => {
    const map = new Map<string, Chapter>();
    BUILTIN_CHAPTERS.forEach((c) => map.set(c.id, c));
    cmsChapters.forEach((c) => map.set(c.id, c));
    return Array.from(map.values());
  }, [cmsChapters]);

  const schools = useMemo(() => {
    return [...customSchools, ...INDIAN_SCHOOL_PROFILES];
  }, [customSchools]);

  const selectedSchool = useMemo(() => {
    if (!selectedSchoolId) return null;
    return schools.find((s) => s.id === selectedSchoolId) || null;
  }, [schools, selectedSchoolId]);

  const selectSchool = useCallback(
    (schoolId: string) => {
      const found = schools.find((s) => s.id === schoolId);
      if (!found) return;
      setSelectedSchoolId(found.id);
      localStorage.setItem(LOCAL_SCHOOL_ID_KEY, found.id);
      setBoard(found.board);
      if (found.medium === 'en' || found.medium === 'hi') {
        setLang(found.medium);
      }
    },
    [schools, setBoard, setLang]
  );

  const clearSelectedSchool = useCallback(() => {
    setSelectedSchoolId(null);
    localStorage.removeItem(LOCAL_SCHOOL_ID_KEY);
  }, []);

  const addCustomSchool = useCallback(
    (input: Omit<SchoolProfile, 'id' | 'isCustom'>): SchoolProfile => {
      const created: SchoolProfile = {
        ...input,
        id: sanitizeId(`custom_school_${Date.now()}`),
        isCustom: true,
      };
      setCustomSchools((prev) => {
        const next = [created, ...prev].slice(0, 20);
        localStorage.setItem(LOCAL_CUSTOM_SCHOOLS_KEY, JSON.stringify(next));
        return next;
      });
      setSelectedSchoolId(created.id);
      localStorage.setItem(LOCAL_SCHOOL_ID_KEY, created.id);
      setBoard(created.board);
      if (created.medium === 'en' || created.medium === 'hi') {
        setLang(created.medium);
      }
      return created;
    },
    [setBoard, setLang]
  );

  const tests = useMemo(() => {
    const defaults = buildDefaultTests(chapters);
    return [...cmsQuizzes, ...defaults];
  }, [chapters, cmsQuizzes]);

  const boardUpdates = useMemo(() => {
    return [...cmsBoardUpdates, ...DEFAULT_BOARD_UPDATES];
  }, [cmsBoardUpdates]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        board,
        setBoard,
        user,
        authReady,
        isAdmin,
        authError,
        signInWithGoogle,
        logout,
        subjects,
        chapters,
        textbooks: CLASS9_TEXTBOOKS,
        schools,
        selectedSchool,
        selectSchool,
        clearSelectedSchool,
        addCustomSchool,
        tests,
        boardUpdates,
        testAttempts,
        chapterProgress,
        saveTestAttempt,
        toggleChapterProgress,
        refreshCmsData,
        cmsLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
