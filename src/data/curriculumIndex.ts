import { BOARDS, DEFAULT_BOARD_UPDATES, SUBJECTS } from './boardsAndSubjects';
import { MATH_CHAPTERS } from './chaptersMath';
import { MATH_EXTRA_CHAPTERS } from './chaptersMathExtra';
import { SCIENCE_CHAPTERS } from './chaptersScience';
import { SCIENCE_EXTRA_CHAPTERS } from './chaptersScienceExtra';
import { SOCIAL_SCIENCE_CHAPTERS } from './chaptersSocialScience';
import { SST_HISTORY_GEO_CHAPTERS } from './chaptersSstHistoryGeo';
import { SST_CIVICS_ECO_CHAPTERS } from './chaptersSstCivicsEco';
import { LANGUAGES_AND_IT_CHAPTERS } from './chaptersLanguagesAndIT';
import { ENGLISH_EXTRA_CHAPTERS } from './chaptersEnglishExtra';
import { HINDI_SANSKRIT_CHAPTERS } from './chaptersHindiSanskritExtra';
import { IT_AND_ADDITIONAL_CHAPTERS } from './chaptersItAndAdditionalExtra';
import { CORE_SAMPLE_PAPERS } from './samplePapersCore';
import { LANG_AND_TECH_SAMPLE_PAPERS } from './samplePapersLanguagesAndTech';
import { CLASS9_TEXTBOOKS, INDIAN_SCHOOL_PROFILES } from './schoolsAndBooks';
import { Chapter, MCQItem, OnlineTest, SamplePaper } from '../types/curriculum';

export { BOARDS, DEFAULT_BOARD_UPDATES, SUBJECTS, CLASS9_TEXTBOOKS, INDIAN_SCHOOL_PROFILES };

export const BRAND_LOGO_PATH = '/src/assets/images/sharma_classes_logo_1797572876618.jpg';
export const HERO_IMAGE_PATH = '/src/assets/images/hero_smart_study_1797523685093.jpg';
export const CELL_IMAGE_PATH = '/src/assets/images/diagram_plant_animal_cell_1797523687772.jpg';
export const GEOMETRY_IMAGE_PATH = '/src/assets/images/diagram_geometry_solids_1797523687398.jpg';
export const TISSUES_IMAGE_PATH = '/src/assets/images/diagram_human_tissues_1797523687990.jpg';
export const INDIA_MAP_IMAGE_PATH = '/src/assets/images/diagram_india_physical_relief_1797523687496.jpg';

const REPLACED_COMBINED_CHAPTER_IDS = new Set([
  'math-ch6-lines-angles-heron-stats',
  'sci-ch1-matter-atoms',
  'sci-ch7-motion-force-gravitation',
  'sst-civics-economics-core',
  'hin-ch1-do-bailon-kabir',
  'san-ch1-bharati-vasant-vyakaran',
  'it-ch1-fundamentals-spreadsheet',
  'add-ch1-commerce-evs',
]);

const sortByChapterNumber = (list: Chapter[]) =>
  [...list].sort((a, b) => a.chapterNumber - b.chapterNumber);

const COMPLETE_MATH_CHAPTERS = sortByChapterNumber([
  ...MATH_CHAPTERS.filter((c) => !REPLACED_COMBINED_CHAPTER_IDS.has(c.id)),
  ...MATH_EXTRA_CHAPTERS,
]);

const COMPLETE_SCIENCE_CHAPTERS = sortByChapterNumber([
  ...SCIENCE_CHAPTERS.filter((c) => !REPLACED_COMBINED_CHAPTER_IDS.has(c.id)),
  ...SCIENCE_EXTRA_CHAPTERS,
]);

const COMPLETE_SST_CHAPTERS = sortByChapterNumber([
  ...SOCIAL_SCIENCE_CHAPTERS.filter((c) => !REPLACED_COMBINED_CHAPTER_IDS.has(c.id)).map((c) =>
    c.id === 'sst-geo-physical-features'
      ? {
          ...c,
          chapterNumber: 7,
          title: {
            en: 'Geography Ch 2: Physical Features of India',
            hi: 'भूगोल पाठ 2: भारत का भौतिक स्वरूप',
          },
        }
      : c
  ),
  ...SST_HISTORY_GEO_CHAPTERS,
  ...SST_CIVICS_ECO_CHAPTERS,
]);

const COMPLETE_ENGLISH_CHAPTERS = sortByChapterNumber([
  ...LANGUAGES_AND_IT_CHAPTERS.filter((c) => c.subjectId === 'english').map((c) =>
    c.id === 'eng-ch2-grammar-writing'
      ? {
          ...c,
          chapterNumber: 12,
          subDiscipline: 'Grammar & Writing',
        }
      : c
  ),
  ...ENGLISH_EXTRA_CHAPTERS,
]);

export const BUILTIN_CHAPTERS: Chapter[] = [
  ...COMPLETE_MATH_CHAPTERS,
  ...COMPLETE_SCIENCE_CHAPTERS,
  ...COMPLETE_SST_CHAPTERS,
  ...COMPLETE_ENGLISH_CHAPTERS,
  ...HINDI_SANSKRIT_CHAPTERS,
  ...IT_AND_ADDITIONAL_CHAPTERS,
];

export const SAMPLE_PAPERS: SamplePaper[] = [
  ...CORE_SAMPLE_PAPERS,
  ...LANG_AND_TECH_SAMPLE_PAPERS,
];

export function buildDefaultTests(chapters: Chapter[]): OnlineTest[] {
  const tests: OnlineTest[] = [];

  // 1. Chapter-wise MCQ Tests (every individual chapter)
  for (const ch of chapters) {
    if (ch.mcqs.length > 0) {
      tests.push({
        id: `test-ch-${ch.id}`,
        title: {
          en: `Chapter Quiz: ${ch.title.en}`,
          hi: `अध्याय परीक्षा: ${ch.title.hi}`,
        },
        subjectId: ch.subjectId,
        chapterId: ch.id,
        testType: 'chapter',
        board: 'ALL',
        durationMin: Math.max(5, ch.mcqs.length * 2),
        questions: ch.mcqs,
      });
    }
  }

  // 2. Subject-wise Tests
  for (const subj of SUBJECTS) {
    const subjQuestions: MCQItem[] = chapters
      .filter((c) => c.subjectId === subj.id)
      .flatMap((c) => c.mcqs);
    if (subjQuestions.length > 0) {
      const selectedQuestions = subjQuestions.slice(0, 20);
      tests.push({
        id: `test-subj-${subj.id}`,
        title: {
          en: `${subj.name.en} Complete Subject Test`,
          hi: `${subj.name.hi} संपूर्ण विषय परीक्षा`,
        },
        subjectId: subj.id,
        testType: 'subject',
        board: 'ALL',
        durationMin: Math.min(35, Math.max(10, selectedQuestions.length * 2)),
        questions: selectedQuestions,
      });
    }
  }

  // 3. Full Syllabus Class 9 Annual Mock Tests (balanced across all 8 subjects)
  const cbseBalancedMcqs: MCQItem[] = SUBJECTS.flatMap((subj) =>
    chapters
      .filter((c) => c.subjectId === subj.id)
      .flatMap((c) => c.mcqs)
      .slice(0, 2)
  );

  const stateBalancedMcqs: MCQItem[] = SUBJECTS.flatMap((subj) =>
    chapters
      .filter((c) => c.subjectId === subj.id)
      .flatMap((c) => c.mcqs)
      .reverse()
      .slice(0, 2)
  );

  tests.push({
    id: 'mock-class9-cbse-annual',
    title: {
      en: 'Class 9 Full Syllabus Annual Mock Test (All Subjects)',
      hi: 'कक्षा 9 संपूर्ण पाठ्यक्रम वार्षिक मॉक टेस्ट (सभी विषय)',
    },
    subjectId: 'all',
    testType: 'mock',
    board: 'CBSE',
    durationMin: 25,
    questions: cbseBalancedMcqs,
  });

  tests.push({
    id: 'mock-class9-state-omr',
    title: {
      en: 'State Board (UP / RBSE / MP / Bihar) OMR Objective Mock Test',
      hi: 'राज्य बोर्ड (यूपी / आरबीएसई / एमपी / बिहार) OMR वस्तुनिष्ठ मॉक टेस्ट',
    },
    subjectId: 'all',
    testType: 'mock',
    board: 'UP_BOARD',
    durationMin: 25,
    questions: stateBalancedMcqs,
  });

  return tests;
}
