/**
 * Security Rules Verification Suite (Phase 0 TDD Specification)
 * Verifies all 12 "Dirty Dozen" adversarial payloads are rejected by firestore.rules.
 */

export interface AdversarialTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const dirtyDozenCases: AdversarialTestCase[] = [
  {
    id: 1,
    name: 'Identity Spoofing on User Create',
    operation: 'create',
    path: '/users/user_a',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    payload: {
      uid: 'user_b',
      displayName: 'Spoofer',
      email: 'a@student.edu',
      preferredMedium: 'en',
      preferredBoard: 'CBSE',
      createdAt: 'SERVER_TIME',
      updatedAt: 'SERVER_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Self-Admin Privilege Escalation',
    operation: 'create',
    path: '/admins/user_a',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    payload: { uid: 'user_a', email: 'a@student.edu', grantedBy: 'user_a', createdAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Email Spoofing Attack (unverified admin email)',
    operation: 'create',
    path: '/cms_subjects/new_subj',
    auth: { uid: 'attacker', email: 'BIJNOR10@gmail.com', email_verified: false },
    payload: {
      id: 'new_subj',
      nameEn: 'Hacked',
      nameHi: 'हैक्ड',
      accentColor: 'blue',
      boards: ['CBSE'],
      isPublished: true,
      createdBy: 'attacker',
      createdAt: 'SERVER_TIME',
      updatedAt: 'SERVER_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'PII Blanket Read on another student profile',
    operation: 'get',
    path: '/users/user_b',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Shadow Field Injection on Profile Update',
    operation: 'update',
    path: '/users/user_a',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    payload: { preferredMedium: 'hi', isAdmin: true, updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Scorecard Tampering on Immutable TestAttempt',
    operation: 'update',
    path: '/users/user_a/testAttempts/attempt_1',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    payload: { score: 100, percentage: 100 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Orphaned Subcollection Write without Parent User Profile',
    operation: 'create',
    path: '/users/orphan_user/testAttempts/attempt_1',
    auth: { uid: 'orphan_user', email: 'orphan@student.edu', email_verified: true },
    payload: {
      userId: 'orphan_user',
      quizId: 'math-ch1',
      quizTitle: 'Number Systems',
      subjectId: 'mathematics',
      testType: 'chapter',
      score: 5,
      totalQuestions: 5,
      percentage: 100,
      timeTakenSec: 60,
      medium: 'en',
      board: 'CBSE',
      completedAt: 'SERVER_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'ID Poisoning via invalid document ID characters',
    operation: 'create',
    path: '/cms_chapters/invalid id$with*chars',
    auth: { uid: 'admin_1', email: 'BIJNOR10@gmail.com', email_verified: true },
    payload: { id: 'invalid id$with*chars' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Resource Poisoning (oversized displayName)',
    operation: 'update',
    path: '/users/user_a',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    payload: { displayName: 'A'.repeat(500), updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Client Timestamp Forgery',
    operation: 'create',
    path: '/users/user_a',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    payload: {
      uid: 'user_a',
      displayName: 'Student A',
      email: 'a@student.edu',
      preferredMedium: 'en',
      preferredBoard: 'CBSE',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Unpublished CMS Draft Scraping by Student',
    operation: 'list',
    path: '/cms_chapters',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Immutable Field Overwrite on Bookmark Update',
    operation: 'update',
    path: '/users/user_a/bookmarks/math_ch1',
    auth: { uid: 'user_a', email: 'a@student.edu', email_verified: true },
    payload: { chapterId: 'hijacked_ch', completed: true, bookmarked: true, updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
];
