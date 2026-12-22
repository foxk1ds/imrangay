import { SignIn, SignUp, GoogleOneTap, useUser, useClerk, useSession } from '@clerk/react';
import { CLOUD_ON, SUPABASE_URL, SUPABASE_KEY, cloudClient, ensureProfile, pullState, pushState } from './cloud';
import { CLERK_ON } from './clerk';
import { saveClip, loadClip } from './localAudio';
import { canOpen, distrustRoles, pickPublic } from './access';
import { friendly, kzDeadline, kzInputToIso, isoToKzInput, setDeadline, syncRole, myProfileId, listClasses, createClass, setArchived, joinClass, leaveClass, listMembers, listAssignments, createAssignment, deleteAssignment, listSubmissions, submitWriting, submitSpeaking, recordingUrl, gradeSubmission, classLeaderboard, friendsData, friendAction, normCode, isCodeShape, wordCount, audioType, dueState } from './school';
import { homeworkState } from './school';
import type { HomeworkState } from './school';
import type { SchoolClass, Member, Assignment, Submission, LeaderRow, Mate } from './school';
import { wipeDevice, idleExpired, ACTIVE_KEY } from './device';
import { createPortal } from 'react-dom';
import React, { useState, useEffect, useMemo, useRef, useReducer, useContext, createContext, useCallback } from 'react';
import { BANK, BANK_BY_ID, CEFR, CI, CEFR_TITLE, CEFR_CAN_DO, ASKILL_LABEL, isCorrect, norm, seededShuffle, isDone as placementDone, pickNextId, computePlacement, analyseWriting, writingTaskFor, PLACEMENT_WRITING, bounds as placementBounds, maxItemsFor } from './assessment';
import type { Cefr, PAns, PlacementResult, WritingEval, Line, WritingTask, ASkill } from './assessment';
import { vocabProfile } from './assessment';
import { MOCK_EXAMS, questionsOf, bandFor, SPEAKING_CRITERIA, SPEAKING_HINT } from './mockExams';
import type { Topic, TQ, LevelMock, TSkill } from './topics/types';
import { TOPIC_TEST_SIZE, SKILL_NAME } from './topics/types';
import { prepTopics, prepMock, prepQ } from './topics/prepare';
import { AUTHENTIC } from './listening/authentic';
import { scriptKey } from './listenKey';
import type { AuthenticListening } from './listening/authentic';
import { WRITING_TASKS as WRITING_TASKS_1, SPEAKING_DEFS as SPEAKING_DEFS_1 } from './learnContent';
import { ITEMS, LESSONS, TEST_IDS, RULES, DICT, SPEAKING_PROMPTS } from './items';
import type { Item, Lesson, Level, Skill } from './items';
import { noteAnswer, flushAnswers, choiceText } from './points';
import { SERVER_GRADING, hasKey, serverRight, gradeOnServer } from './grading';
import { READER_BOOKS } from './readers';
import { chaptersOf, isScrap, paginate, splitParas, type Para } from './reading';
import type { ReaderBook } from './readers';
import { STORY_QUIZ } from './stories';
import { LANGS, currentLang, savedLang, setLang, type Lang } from './i18n';
import { FinishSignIn, WaitCard, isCallback, providerOf, useProviderSignIn } from './oauth';
import { AdminNumbers, AdminPanels, ClassAnalytics, Materials, PrivacyPanel, SchoolReport, SendSupport } from './panels';
import { AI_POLICY, aiPolicies, setAiPolicy, aiStatements, sayAi } from './schoolExtra';
import { StudentTutor, AiStatement, openTutor } from './tutor';
import { useAiActive } from './aiStatus';
import { ConsentDraft } from './consentDraft';
import type { AiPolicy } from './schoolExtra';
import { WRITING_TASKS_2, SPEAKING_DEFS_2 } from './learnContent2';
import { addEntry as addSpeakingEntry, type Entry as SpeakingEntry } from './speaking/store';
// The Speaking studio (four modes, reports, progress) is a separate chunk, loaded only when Learn → Speaking opens.
const SpeakingHub = React.lazy(() => import('./speaking/SpeakingHub'));
const WRITING_TASKS = [...WRITING_TASKS_1, ...WRITING_TASKS_2];
const SPEAKING_DEFS = [...SPEAKING_DEFS_1, ...SPEAKING_DEFS_2];
import type { Row, Theory } from './learnContent';
import { ErrorScreen } from './ErrorScreen';
import { collectMyData } from './exportData';
import { addWord, removeWord, reviewWord, dueWords, nextDue, cleanWords, hasWord, MAX_WORDS, GAPS_DAYS } from './srs';
import type { WordCard } from './srs';
import { BOOKS, PLAN_MONTHS, PLAN_STAGES, planWeek, targetAt } from './books';
import type { Book, BookLevel } from './books';
import type { MockExam, MQ } from './mockExams';
import { classify as tutorTopic, REDIRECT as TUTOR_REDIRECT } from '../api/_tutor.js';

// ============================================================
// 01 · ТИПЫ, КОНСТАНТЫ И БАНК ЗАДАНИЙ
// ============================================================

type Role = 'Student' | 'Teacher' | 'Moderator' | 'Director' | 'Admin';

const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LI = (l: Level) => LEVELS.indexOf(l);
// Порог заданий для перехода на следующий уровень (диапазон 50–250)
const THRESHOLD: Record<Level, number | null> = { A1: 60, A2: 100, B1: 160, B2: 220, C1: 260, C2: null };
const LEVEL_TITLE: Record<Level, string> = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper-Intermediate', C1: 'Advanced', C2: 'Proficiency' };
const SKILL_LABEL: Record<Skill, string> = { vocab: 'Vocabulary', grammar: 'Grammar', reading: 'Reading', context: 'Context', listening: 'Listening' };
const ROLE_LABEL: Record<Role, string> = { Student: 'Student', Teacher: 'Teacher', Moderator: 'Moderator', Director: 'School administration', Admin: 'Admin' };
const TEST_LEN = 25;

// questions, lessons and grammar rules live in items.ts (also read by supabase/export-keys.ts)

// ---------- Даты ----------
function dkey(d: Date) { const m = d.getMonth() + 1, day = d.getDate(); return `${d.getFullYear()}-${m < 10 ? '0' : ''}${m}-${day < 10 ? '0' : ''}${day}`; }
function addDays(d: Date, n: number) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function daysBetween(a: string, b: string) { return Math.round((new Date(b + 'T00:00:00').getTime() - new Date(a + 'T00:00:00').getTime()) / 86400000); }
const todayKey = () => dkey(new Date());
function timeAgo(t: number) {
  const s = Math.max(1, Math.round((Date.now() - t) / 1000));
  if (s < 60) return 'just now'; if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`; return `${Math.floor(s / 86400)} d ago`;
}

// ============================================================
// 02 · МОДЕЛЬ ДАННЫХ, РЕДЬЮСЕР, ТЕСТ, МОК-СЕРВЕР
// ============================================================
interface Mistake { id: string; box: number }
interface Ans { qid: string; choice: number; correct: boolean }
interface TestResult {
  level: Level; byLevel: Record<string, [number, number]>; bySkill: Record<string, [number, number]>;
  strengths: any[]; weak: any[]; confidence: number; pool: number; mistakes: number;
  v?: number; cefr?: Cefr; placement?: PlacementResult; t?: number;
}
interface TestState {
  status: 'running' | 'done'; answers: any[]; seenAt: number; savedAt: number; result?: TestResult;
  v?: number; stage?: 'items' | 'writing'; audio?: boolean; startedAt?: number;
}
interface TestHistoryEntry { t: number; cefr: string; confidence: string; items: number; v: number }
interface TopicAttempt { t: number; score: number; max: number; wrong: string[] }
interface LevelMockAttempt { id: string; level: Level; t: number; seconds: number; score: number; max: number; skills: Record<string, [number, number]>; writing: { title: string; words: number; est: string | null }[]; spoken: number; verdict: string }
interface MockAttempt { id: string; examId: string; t: number; score: number | null; max: number | null; estimate: string | null; seconds: number; detail?: any }
interface User {
  id: string; name: string; role: Role; level: Level; progress: number; placed: boolean;
  xp: number; xpAll: number; xpWeek: number; tasksAll: number; tasksWeek: number;
  streak: number; bestStreak: number; lastDay: string; freezes: number;
  friends: string[]; badges: string[]; activity: Record<string, number>; done: Record<string, number>;
  mistakes: Mistake[]; mastered: number; levelUps: number; online: boolean;
  warnings: number; restrictedUntil: number; autoShare: boolean; bio: string; test: TestState | null;
  badgeAt?: Record<string, number>; lvlLog?: { level: Level; t: number }[];
  email?: string; emailOk?: boolean; application?: Application | null;
  nick?: string; nickAt?: number; username?: string; avatar?: Avatar | null; verified?: boolean; registered?: boolean;
  testHistory?: TestHistoryEntry[]; mocks?: MockAttempt[];
  topics?: Record<string, TopicAttempt[]>; levelMocks?: LevelMockAttempt[];
  clerkId?: string;
  writings?: { id: string; t: number; words: number; est: string | null }[]; spoken?: Record<string, number>; books?: Record<string, number>;
  reading?: Record<string, { para: number; pct: number; t: number }>; bookmarks?: Record<string, number[]>;
  words?: WordCard[]; // "My words": saved vocabulary with spaced repetition (src/srs.ts)
  speakingLog?: SpeakingEntry[]; // Speaking studio results (src/speaking/store.ts): scores and short feedback, no audio
}
interface Application { status: 'pending' | 'approved' | 'rejected'; subject: string; years: number; text: string; cert: string; t: number; reviewedBy?: string; reviewedAt?: number; note?: string }
interface Account { email: string; salt: string; hash: string; fails: number; lockUntil: number }
interface CodeRec { code: string; exp: number; tries: number; sentAt: number; purpose: 'verify' | 'reset' }
interface Mail { id: string; to: string; subject: string; body: string; t: number; read: boolean }
interface AuthMsg { text: string; kind: 'err' | 'ok'; n: number; next?: 'code' | 'reset' | 'login'; email?: string; send?: 'verify' | 'reset' }
type Avatar = { kind: 'preset'; id: number } | { kind: 'image'; data: string; status: 'pending' | 'ok' };
interface Cmt { id: string; by: string; text: string; t: number; hidden: boolean }
interface Post { id: string; by: string; text: string; t: number; kind: 'text' | 'achievement'; react: Record<string, string[]>; comments: Cmt[]; hidden: boolean }
interface Msg { id: string; from: string; to: string; text: string; t: number; status: 'sent' | 'read' }
interface Sub { id: string; student: string; teacher: string; prompt: string; text: string; file: string; audio?: string; t: number; level: Level; status: 'pending' | 'graded'; score: number; comment: string }
interface Report { id: string; kind: 'post' | 'comment' | 'profile'; targetId: string; postId: string; by: string; reason: string; status: 'open' | 'resolved' | 'dismissed'; t: number }
interface State {
  v: number; meId: string; users: Record<string, User>; posts: Post[]; msgs: Msg[]; subs: Sub[]; reports: Report[];
  audit: { t: number; text: string }[]; events: { id: number; text: string; kind: string }[];
  accounts: Record<string, Account>; codes: Record<string, CodeRec>; mail: Mail[]; authMsg: AuthMsg | null;
  freqs: FriendReq[];
  wk?: string; // Monday of the week the weekly counters belong to
  onboard?: string; // id of a just-registered user: open the placement test once
}
interface FriendReq { from: string; to: string; t: number }
type Action = { type: string; [k: string]: any };

const DEMO: Record<Role, string> = { Student: 's1', Teacher: 't1', Moderator: 'm1', Director: '', Admin: 'a1' };
const STORE_KEY = 'levelup-v1';
let _c = 0;
const uid = (p: string) => p + Date.now().toString(36) + (_c++).toString(36);

// ---------- Мок-данные ----------
function seedAct(seed: number, density: number) {
  const a: Record<string, number> = {};
  for (let i = 1; i <= 34; i++) {
    const r = Math.abs(Math.sin(seed * 97 + i * 13.7)) * 10;
    if (r < density) a[dkey(addDays(new Date(), -i))] = Math.floor(r * 1.4) + 1;
  }
  return a;
}
function mkUser(p: Partial<User> & { id: string; name: string; role: Role }): User {
  return {
    level: 'A1', progress: 0, placed: true, xp: 0, xpAll: 0, xpWeek: 0, tasksAll: 0, tasksWeek: 0, streak: 0, bestStreak: 0, lastDay: '', freezes: 0,
    friends: [], badges: [], activity: {}, done: {}, mistakes: [], mastered: 0, levelUps: 0, online: false, warnings: 0, restrictedUntil: 0,
    autoShare: false, bio: '', test: null, ...p
  };
}
// Public profile fields that other people on the device may still see after the owner signs out (cloud mode only).
function publicCard(u: User): User {
  return { ...mkUser({ id: u.id, name: u.name, role: u.role }), ...pickPublic(u), purged: true } as User;
}
function initialState(): State {
  // No demo people: every account is a real Clerk user who signed in on this device.
  return { v: 5, meId: '', users: {}, posts: [], msgs: [], subs: [], reports: [], audit: [], events: [], accounts: {}, codes: {}, mail: [], authMsg: null, freqs: [], wk: weekKey() };
}
// Ids of the demo accounts that older versions created; removed from saved data on load.
const SEED_IDS = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11', 't1', 't2', 't3', 'm1', 'a1'];
function stripSeed(o: State): State {
  const gone = new Set(SEED_IDS.filter(id => o.users[id] && !o.users[id].clerkId));
  if (!gone.size) return o;
  const users: Record<string, User> = {};
  Object.keys(o.users).forEach(id => { if (!gone.has(id)) { const u = o.users[id]; users[id] = { ...u, friends: (u.friends || []).filter(f => !gone.has(f)) }; } });
  const accounts: Record<string, Account> = {};
  Object.keys(o.accounts || {}).forEach(id => { if (!gone.has(id)) accounts[id] = o.accounts[id]; });
  const posts = (o.posts || []).filter(p => !gone.has(p.by)).map(p => ({ ...p, comments: (p.comments || []).filter(c => !gone.has(c.by)),
    react: Object.fromEntries(Object.entries(p.react || {}).map(([k, v]) => [k, (v as string[]).filter(x => !gone.has(x))]).filter(([, v]) => (v as string[]).length)) }));
  return { ...o, users, accounts, posts, meId: gone.has(o.meId) ? '' : o.meId,
    msgs: (o.msgs || []).filter(m => !gone.has(m.from) && !gone.has(m.to)),
    subs: (o.subs || []).filter(x => !gone.has(x.student) && !gone.has(x.teacher)),
    reports: (o.reports || []).filter(r => !gone.has(r.by) && !gone.has(r.targetId) && (!r.postId || posts.some(p => p.id === r.postId))),
    codes: Object.fromEntries(Object.entries(o.codes || {}).filter(([k]) => !gone.has(k))),
    freqs: (o.freqs || []).filter(r => !gone.has(r.from) && !gone.has(r.to)),
    mail: (o.mail || []).filter(m => !/@levelup\.demo$/.test(m.to || '')) };
}
function loadState(): State {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) { const o = JSON.parse(raw); if (o && (o.v === 4 || o.v === 5) && o.users) return distrustRoles(rollWeek(stripSeed({ ...o, v: 5, freqs: Array.isArray(o.freqs) ? o.freqs : [], events: [], authMsg: null })), CLERK_ON); }
  } catch (e) { /* хранилище может быть недоступно */ }
  return initialState();
}
function weekKey(d = new Date()) { const x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dkey(x); }
function rollWeek(o: State): State {
  const wk = weekKey();
  if (o.wk === wk) return o;
  const users: Record<string, User> = {};
  Object.keys(o.users).forEach(id => { users[id] = o.wk ? { ...o.users[id], xpWeek: 0, tasksWeek: 0 } : o.users[id]; });
  return { ...o, users, wk };
}
let SAVE_FAILED = false;
function saveState(s: State) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ ...s, events: [] })); SAVE_FAILED = false; }
  catch (e) {
    // storage full or blocked (private mode): tell the learner once instead of silently losing progress
    if (!SAVE_FAILED) { SAVE_FAILED = true; try { window.alert('LEVEL UP could not save your progress in this browser (storage is full or blocked). Free some space or leave private mode, otherwise new progress may be lost.'); } catch (x) { /* ignore */ } }
  }
}

// ---------- Учётные записи: хэш пароля, коды из письма, проверки ----------
const SHA_K: number[] = (() => { const k: number[] = []; let n = 2; while (k.length < 64) { let p = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) k.push(Math.floor((Math.cbrt(n) % 1) * 4294967296)); n++; } return k; })();
const SHA_H: number[] = (() => { const h: number[] = []; let n = 2; while (h.length < 8) { let p = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) h.push(Math.floor((Math.sqrt(n) % 1) * 4294967296)); n++; } return h; })();
function sha256(msg: string): string {
  const b = Array.from(unescape(encodeURIComponent(msg))).map(c => c.charCodeAt(0)), l = b.length * 8;
  b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  const H = SHA_H.slice(), w = new Array(64), rot = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < b.length; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3];
    for (let i = 16; i < 64; i++) { const s0 = rot(w[i - 15], 7) ^ rot(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rot(w[i - 2], 17) ^ rot(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
    let [a, bb, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rot(e, 6) ^ rot(e, 11) ^ rot(e, 25), ch = (e & f) ^ (~e & g), t1 = (h + S1 + ch + SHA_K[i] + w[i]) | 0;
      const S0 = rot(a, 2) ^ rot(a, 13) ^ rot(a, 22), mj = (a & bb) ^ (a & c) ^ (bb & c), t2 = (S0 + mj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    [a, bb, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
  }
  return H.map(x => ('00000000' + (x >>> 0).toString(16)).slice(-8)).join('');
}
function hashPw(pw: string, salt: string) { let h = sha256(salt + ':' + pw); for (let i = 0; i < 1500; i++) h = sha256(h + salt); return h; }
function randCode() { try { const a = new Uint32Array(1); crypto.getRandomValues(a); return String(100000 + (a[0] % 900000)); } catch (e) { return String(100000 + Math.floor(Math.random() * 900000)); } }
function randSalt() { return uid('x') + Math.random().toString(36).slice(2, 10); }
// Адрес почтового сервиса (server/server.js). Пусто = демо-режим с имитацией почтового ящика на экране
const MAIL_API: string = String(((import.meta as any).env && (import.meta as any).env.VITE_MAIL_API) || (((typeof window !== 'undefined' ? (window as any).LEVELUP_CONFIG : null) || {}).mailApi) || '').replace(/\/$/, '');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const normEmail = (e: string) => (e || '').trim().toLowerCase();
const CODE_TTL = 10 * 60000, CODE_GAP = 30000, CODE_TRIES = 5, LOCK_AFTER = 5, LOCK_MS = 60000;
const COMMON_PW = ['password', 'password1', '12345678', '123456789', 'qwerty123', 'qwertyui', 'iloveyou1', 'abc12345', 'admin123', 'letmein1'];
function checkPassword(p: string): string | null {
  if (p.length < 8) return 'Password must be at least 8 characters';
  if (p.length > 72) return 'Password must be at most 72 characters';
  if (!/[A-Za-z\p{L}]/u.test(p) || !/\d/.test(p)) return 'Password must contain letters and digits';
  if (COMMON_PW.indexOf(p.toLowerCase()) >= 0) return 'This password is too common';
  return null;
}
function accountByEmail(s: State, email: string): string | null {
  const e = normEmail(email);
  for (const id of Object.keys(s.accounts)) if (s.accounts[id].email === e) return id;
  return null;
}
const TEACHER_SUBJECTS = ['General English', 'IELTS / TOEFL', 'Speaking and pronunciation', 'Grammar', 'Academic writing', 'Business English'];
function checkApplication(a: { subject: string; years: number; text: string }): string | null {
  if (TEACHER_SUBJECTS.indexOf(a.subject) < 0) return 'Choose a teaching specialisation';
  if (!(a.years >= 0 && a.years <= 60) || Math.floor(a.years) !== a.years) return 'Experience must be a whole number of years from 0 to 60';
  if (a.text.trim().length < 40) return 'Describe your qualifications in at least 40 characters';
  if (a.text.length > 1500) return 'The description is too long (1500 characters max)';
  return null;
}
function checkSignup(s: State, f: { first: string; last: string; email: string; password: string; confirm?: string; teacher?: { subject: string; years: number; text: string } | null }): string | null {
  const n = validRealName(f.first, f.last, s); if (n) return n;
  if (!EMAIL_RE.test(normEmail(f.email))) return 'Enter a valid email address';
  if (accountByEmail(s, f.email)) return 'This email is already registered. Sign in instead';
  const p = checkPassword(f.password); if (p) return p;
  if (f.confirm !== undefined && f.confirm !== f.password) return 'Passwords do not match';
  if (f.teacher) { const e = checkApplication(f.teacher); if (e) return e; }
  return null;
}
let _am = 0;
const am = (text: string, kind: 'err' | 'ok', extra: Partial<AuthMsg> = {}): AuthMsg => ({ text, kind, n: ++_am, ...extra });
function sendCode(s: State, uidv: string, purpose: 'verify' | 'reset'): State {
  const acc = s.accounts[uidv], code = MAIL_API ? '' : randCode(), now = Date.now();
  if (MAIL_API) return { ...s, codes: { ...s.codes, [uidv]: { code, exp: now + CODE_TTL, tries: 0, sentAt: now, purpose } } };
  const mail: Mail = { id: uid('ml'), to: acc.email, t: now, read: false,
    subject: purpose === 'verify' ? 'Your LEVEL UP verification code' : 'Reset your LEVEL UP password',
    body: `Your code is ${code}. It expires in 10 minutes. If you did not request it, you can ignore this message.` };
  return { ...s, codes: { ...s.codes, [uidv]: { code, exp: now + CODE_TTL, tries: 0, sentAt: now, purpose } }, mail: [mail, ...s.mail].slice(0, 60) };
}
function checkCode(s: State, email: string, code: string, purpose: 'verify' | 'reset'): { id?: string; s: State; err?: string } {
  const id = accountByEmail(s, email), rec = id ? s.codes[id] : null;
  if (!id || !rec || rec.purpose !== purpose) return { s, err: 'Invalid or expired code. Request a new one' };
  if (Date.now() > rec.exp) return { s, err: 'The code has expired. Request a new one' };
  if (rec.tries >= CODE_TRIES) return { s, err: 'Too many wrong attempts. Request a new code' };
  if (!/^\d{6}$/.test(code.trim()) || code.trim() !== rec.code) {
    const left = CODE_TRIES - rec.tries - 1;
    return { id, s: { ...s, codes: { ...s.codes, [id]: { ...rec, tries: rec.tries + 1 } } }, err: left > 0 ? `Wrong code. ${left} attempt${left === 1 ? '' : 's'} left` : 'Too many wrong attempts. Request a new code' };
  }
  const codes = { ...s.codes }; delete codes[id];
  return { id, s: { ...s, codes } };
}
const pendingApps = (s: State) => Object.values(s.users).filter(u => u.application && u.application.status === 'pending' && u.emailOk);

// ---------- Профили: имя, никнейм, аватарки ----------
const AVATAR_DEMO = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#0F5D77"/><circle cx="40" cy="32" r="14" fill="#fff"/><path d="M12 80c4-20 20-24 28-24s24 4 28 24z" fill="#fff"/></svg>');
const PRESET_AV: [string, string, string][] = [
  ['#0C2A38', '#FFFFFF', 'book'], ['#0B4F66', '#FFFFFF', 'star'], ['#F5B301', '#1F1A05', 'bolt'],
  ['#0F5D77', '#FFFFFF', 'flame'], ['#D7E6EE', '#0C2A38', 'trophy'], ['#156B87', '#FFFFFF', 'mic'],
  ['#0C2A38', '#FFC93C', 'bot'], ['#F3F8FB', '#0B4F66', 'snow']
];
const NICK_COOLDOWN = 7 * 86400000;
const BAD_STEMS = ['хуй', 'хуе', 'пизд', 'еба', 'ебл', 'сука', 'суки', 'бляд', 'говно', 'мразь', 'долбо', 'идиот', 'дебил', 'fuck', 'shit', 'bitch', 'cunt', 'nigg', 'faggot', 'whore', 'rape', 'nazi', 'hitler', 'killer', 'noob'];
const RESERVED = ['admin', 'administrator', 'moderator', 'support', 'teacher', 'staff', 'catalyst', 'levelup', 'level up', 'админ', 'администратор', 'модератор', 'учитель', 'преподаватель', 'поддержка'];
const squash = (x: string) => x.toLowerCase().replace(/[0@]/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/[4]/g, 'a').replace(/\$/g, 's').replace(/[^\p{L}]/gu, '');
function hasBad(x: string) { const q = squash(x); return BAD_STEMS.some(b => q.indexOf(b) >= 0); }
function mixedScript(x: string) { return /\p{Script=Latin}/u.test(x) && /\p{Script=Cyrillic}/u.test(x); }
// Capitalise the first letter; keep the rest as typed (QA, McLeod, DeShawn), but tame names typed all in capitals.
const capName = (x: string) => x.trim().replace(/\s+/g, ' ').split(/([-' ])/).map(w => w.length > 3 && w === w.toUpperCase() ? w[0] + w.slice(1).toLowerCase() : w ? w[0].toUpperCase() + w.slice(1) : w).join('');
/** Adds a full stop unless the text already ends with punctuation (answers that are whole sentences). */
const endDot = (t: string) => /[.!?…]['"”’)]*$/.test(t.trim()) ? t.trim() : t.trim() + '.';
/** Rules for one name part; null when it is fine. */
function namePartError(first: string, last: string): string | null {
  for (const [lab, v] of [['First name', first], ['Last name', last]] as [string, string][]) {
    const x = v.trim();
    if (x.length < 2) return lab + ': at least 2 letters';
    if (x.length > 30) return lab + ': no longer than 30 characters';
    if (!/^\p{L}+(?:[-'’]\p{L}+)?$/u.test(x)) return lab + ': letters only (one hyphen or apostrophe allowed), no digits, spaces or symbols';
    if (mixedScript(x)) return lab + ': do not mix Latin and Cyrillic letters';
    if (/(.)\1{3,}/u.test(x.toLowerCase())) return lab + ': too many identical letters in a row';
    if (hasBad(x) || /^(test|asdf|qwer|admin|user|name|noname|тест|аааа|ыыыы)/i.test(x)) return lab + ': looks fictional or invalid';
  }
  return null;
}
function validRealName(first: string, last: string, s: State): string | null {
  const part = namePartError(first, last); if (part) return part;
  const full = capName(first) + ' ' + capName(last);
  if (Object.values(s.users).some(u => u.name.toLowerCase() === full.toLowerCase())) return 'A student with this name is already registered. If it is you, pick your account in the list';
  return null;
}
function checkNick(raw: string, s: State, me: User): string | null {
  const x = raw.trim();
  if (x.length < 3 || x.length > 20) return 'The nickname must be 3 to 20 characters long';
  if (!/^[\p{L}\p{N}_.\-]+(?: [\p{L}\p{N}_.\-]+)?$/u.test(x)) return 'Allowed: letters, digits, "_", ".", "-" and one space';
  if (!/\p{L}{2}/u.test(x)) return 'The nickname must contain at least two letters';
  if (mixedScript(x)) return 'Do not mix Latin and Cyrillic letters in one nickname';
  if (/https?:|www\.|@|\.(com|ru|kz|net|org)\b/i.test(x)) return 'Links and contacts are not allowed in nicknames';
  if (hasBad(x)) return 'The nickname contains forbidden words';
  const q = squash(x);
  if (RESERVED.some(r => q.indexOf(squash(r)) >= 0)) return 'The nickname must not impersonate staff or teachers';
  const low = x.toLowerCase();
  for (const u of Object.values(s.users)) {
    if (u.id === me.id) continue;
    if ((u.nick || '').toLowerCase() === low) return 'This nickname is already taken';
    if (u.name.toLowerCase() === low || squash(u.name) === q) return 'You cannot use someone else\'s real name';
  }
  return null;
}
// LEVEL UP username: the public identity. Uniqueness (case-insensitive) is enforced by the sign-in service (Clerk) on its server;
// these local rules mirror its settings and add LEVEL UP's reserved/inappropriate words.
const USERNAME_MIN = 4, USERNAME_MAX = 20;
function checkUsername(raw: string): string | null {
  const x = raw.trim().toLowerCase();
  if (x.length < USERNAME_MIN || x.length > USERNAME_MAX) return `The username must be ${USERNAME_MIN} to ${USERNAME_MAX} characters long`;
  if (!/^[a-z0-9_]+$/.test(x)) return 'Use only English letters, digits and "_"';
  if (!/^[a-z]/.test(x)) return 'The username must start with a letter';
  if (/__/.test(x) || /_$/.test(x)) return 'Do not end with "_" or use "__"';
  if (hasBad(x)) return 'The username contains forbidden words';
  const q = squash(x);
  if (RESERVED.some(r => q.indexOf(squash(r)) >= 0)) return 'This username is reserved';
  return null;
}
const nickWait = (u: User) => u.nickAt ? Math.max(0, u.nickAt + NICK_COOLDOWN - Date.now()) : 0;
const dname = (u: User) => u.username || u.nick || u.name;
// Кому что видно: ученики видят никнейм, преподаватели и модерация видят ещё и настоящее имя
let VIEWER_ROLE: Role = 'Student';
const dn = (u: User) => VIEWER_ROLE !== 'Student' && (u.username || u.nick) && u.role === 'Student' ? `${dname(u)} (${u.name})` : dname(u);
const isStaff = (u: User) => u.role === 'Moderator' || u.role === 'Admin';
// Teacher Access (profile card and applyTeacher action) is for teachers and administrators only.
const canTeacherAccess = (u: User) => u.role === 'Teacher' || u.role === 'Admin';

// ---------- Вспомогательные ----------
const restricted = (u: User) => u.restrictedUntil > Date.now();
const need = (l: Level) => THRESHOLD[l];
function ev(s: State, text: string, kind = 'info'): State { return { ...s, events: [...s.events, { id: _c++, text, kind }] }; }
function audit(s: State, text: string): State { return { ...s, audit: [{ t: Date.now(), text }, ...s.audit].slice(0, 40) }; }
function setU(s: State, u: User): State { return { ...s, users: { ...s.users, [u.id]: u } }; }
function newPost(s: State, by: string, text: string, kind: 'text' | 'achievement'): State {
  return { ...s, posts: [{ id: uid('p'), by, text, t: Date.now(), kind, react: {}, comments: [], hidden: false }, ...s.posts] };
}
function speakingOf(s: State, id: string) {
  const mine = s.subs.filter(x => x.student === id), graded = mine.filter(x => x.status === 'graded');
  const score = graded.length ? Math.round(graded.reduce((a, b) => a + b.score, 0) / graded.length) : 0;
  const pending = mine.filter(x => x.status === 'pending').length;
  return { score, graded: graded.length, pending, status: graded.length ? 'graded' : pending ? 'pending' : 'none' };
}
function isStaffRole(r: Role) { return r === 'Moderator' || r === 'Admin'; }
function weekRank(s: State, id: string) {
  const arr = Object.values(s.users).filter(u => u.role === 'Student').sort((a, b) => b.xpWeek - a.xpWeek);
  return arr.findIndex(u => u.id === id) + 1;
}
const BADGES: { id: string; name: string; desc: string; prog: (s: State, u: User) => [number, number] }[] = [
  { id: 'test', name: 'Level Assessed', desc: 'Take the placement test', prog: (s, u) => [(u.test && u.test.status === 'done') || (u.testHistory || []).length ? 1 : 0, 1] },
  { id: 'streak7', name: 'Seven Days in a Row', desc: 'Study 7 days in a row', prog: (s, u) => [Math.min(7, u.bestStreak), 7] },
  { id: 'speak1', name: "Teacher's Grade", desc: 'Get a grade from a live teacher', prog: (s, u) => [Math.min(1, speakingOf(s, u.id).graded), 1] },
  { id: 'top3', name: 'Top Three of the Week', desc: 'Reach the top three of the week', prog: (s, u) => [u.xpWeek > 0 && (Object.values(s.users) as User[]).filter(x => x.role === 'Student').length >= 4 && weekRank(s, u.id) <= 3 ? 1 : 0, 1] },
  { id: 'tasks50', name: '50 Tasks Completed', desc: 'Complete 50 tasks', prog: (s, u) => [Math.min(50, u.tasksAll), 50] },
  { id: 'lvl', name: 'New CEFR Level', desc: 'Raise your CEFR level', prog: (s, u) => [Math.min(1, u.levelUps), 1] },
  { id: 'fix5', name: 'Mistakes Mastered', desc: 'Master 5 mistakes from the mistake bank', prog: (s, u) => [Math.min(5, u.mastered), 5] },
  { id: 'poster', name: 'First Post', desc: 'Write a post on the wall', prog: (s, u) => [Math.min(1, s.posts.filter(p => p.by === u.id).length), 1] }
];
// Badges that need the wall or the shared leaderboard are hidden while those features are off (SOCIAL_ON).
const SOCIAL_BADGES = ['top3', 'poster'];
const activeBadges = () => BADGES.filter(b => SOCIAL_ON || SOCIAL_BADGES.indexOf(b.id) < 0);
function evalBadges(s: State, id: string): State {
  let u = s.users[id], out = s;
  if (!u || u.role !== 'Student') return s;
  activeBadges().forEach(b => {
    const [c, m] = b.prog(out, u);
    if (c >= m && u.badges.indexOf(b.id) < 0) {
      u = { ...u, badges: [...u.badges, b.id], badgeAt: { ...(u.badgeAt || {}), [b.id]: Date.now() } };
      out = setU(out, u);
      out = ev(out, `New badge: ${b.name}`, 'badge');
      if (u.autoShare) out = newPost(out, id, `Badge earned: "${b.name}"`, 'achievement');
    }
  });
  return out;
}
function touchStreak(u: User): [User, string | null] {
  const t = todayKey();
  if (u.lastDay === t) return [u, null];
  let streak = u.streak, freezes = u.freezes, note: string | null = null;
  if (!u.lastDay) streak = 1;
  else {
    const gap = daysBetween(u.lastDay, t);
    if (gap === 1) streak += 1;
    else if (gap === 2 && freezes > 0) { freezes -= 1; streak += 1; note = 'The streak freeze saved your streak'; }
    else streak = 1;
  }
  return [{ ...u, streak, freezes, lastDay: t, bestStreak: Math.max(u.bestStreak, streak) }, note];
}
function gainXp(u: User, n: number): User { return { ...u, xp: u.xp + n, xpAll: u.xpAll + n, xpWeek: u.xpWeek + n }; }

// ---------- Mock Test: адаптивный выбор вопроса и подсчёт результата ----------
function pickNext(answers: Ans[]): Item | null {
  if (answers.length >= TEST_LEN) return null;
  const used = new Set(answers.map(a => a.qid));
  let idx = 1;
  if (answers.length) { const last = answers[answers.length - 1]; idx = Math.max(0, Math.min(4, LI(ITEMS[last.qid].level) + (last.correct ? 1 : -1))); }
  const sc: Record<string, number> = {};
  answers.forEach(a => { const k = ITEMS[a.qid].skill; sc[k] = (sc[k] || 0) + 1; });
  for (let dist = 0; dist < 5; dist++) {
    for (const sign of (dist === 0 ? [0] : [-1, 1])) {
      const li = idx + sign * dist;
      if (li < 0 || li > 4) continue;
      const pool = TEST_IDS.filter(id => ITEMS[id].level === LEVELS[li] && !used.has(id));
      if (pool.length) { pool.sort((a, b) => (sc[ITEMS[a].skill] || 0) - (sc[ITEMS[b].skill] || 0)); return ITEMS[pool[0]]; }
    }
  }
  return null;
}
function computeResult(answers: Ans[], mistakes: number): TestResult {
  const byLevel: Record<string, [number, number]> = {}, bySkill: Record<string, [number, number]> = {};
  LEVELS.forEach(l => byLevel[l] = [0, 0]);
  (['vocab', 'grammar', 'reading', 'context'] as Skill[]).forEach(k => bySkill[k] = [0, 0]);
  answers.forEach(a => {
    const it = ITEMS[a.qid];
    byLevel[it.level][1]++; bySkill[it.skill][1]++;
    if (a.correct) { byLevel[it.level][0]++; bySkill[it.skill][0]++; }
  });
  let level: Level = 'A1';
  LEVELS.forEach(l => {
    const [c, n] = byLevel[l], min = LI(l) >= 3 ? 2 : 1;
    if (n >= min && c / n >= 0.6) level = l;
  });
  const sk = Object.keys(bySkill) as Skill[];
  const strengths = sk.filter(k => bySkill[k][1] >= 2 && bySkill[k][0] / bySkill[k][1] >= 0.75);
  const weak = sk.filter(k => bySkill[k][1] >= 1 && bySkill[k][0] / bySkill[k][1] <= 0.5);
  const pool = LESSONS.filter(l => l.level === level).reduce((n, l) => n + l.items.length, 0);
  return { level, byLevel, bySkill, strengths, weak, confidence: Math.min(97, Math.round(35 + answers.length * 2.5)), pool, mistakes };
}
function finishPlacement(s: State, id: string, writingText: string | null): State {
  let u = s.users[id];
  const t = u.test as TestState;
  const est = computePlacement(t.answers as PAns[], null);
  const task = writingTaskFor(est.cefr);
  const writing: WritingEval | null = writingText && writingText.trim() ? analyseWriting(writingText, task) : null;
  const pr = computePlacement(t.answers as PAns[], writing);
  const appLevel = LEVELS[Math.min(LEVELS.length - 1, CI(pr.cefr))];
  const bySkill: Record<string, [number, number]> = {};
  (Object.keys(pr.skills) as ASkill[]).forEach(k => { bySkill[k] = [pr.skills[k].c, pr.skills[k].n]; });
  const result: TestResult = {
    v: 2, t: Date.now(), level: appLevel, cefr: pr.cefr, placement: pr, byLevel: pr.byLevel, bySkill,
    strengths: pr.strengths, weak: pr.weaknesses, confidence: pr.confidence === 'high' ? 85 : pr.confidence === 'medium' ? 65 : 45,
    pool: LESSONS.filter(l => l.level === appLevel).reduce((n, l) => n + l.items.length, 0), mistakes: u.mistakes.length
  };
  const higher = LI(appLevel) > LI(u.level);
  const hist: TestHistoryEntry[] = [...(u.testHistory || []), { t: Date.now(), cefr: pr.cefr, confidence: pr.confidence, items: pr.items, v: 2 }].slice(-20);
  u = { ...u, test: { ...t, status: 'done', result }, testHistory: hist, placed: true, level: higher || !u.placed ? appLevel : u.level };
  if (u.level !== s.users[id].level) u.progress = 0;
  let out = setU(s, u);
  out = ev(out, `Placement complete. Estimated level: ${pr.cefr} (${pr.confidence} confidence)`, 'level');
  return evalBadges(out, id);
}
function finishTest(s: State, id: string): State {
  let u = s.users[id];
  const t = u.test as TestState;
  const result = computeResult(t.answers, u.mistakes.length);
  const higher = LI(result.level) > LI(u.level);
  u = { ...u, test: { ...t, status: 'done', result }, placed: true, level: higher || !u.placed ? result.level : u.level };
  if (u.level !== s.users[id].level) u.progress = 0;
  let out = setU(s, u);
  out = ev(out, `Test complete. Provisional level: ${result.level}`, 'level');
  return evalBadges(out, id);
}

// ---------- Выполнение задания ----------
function completeTask(s: State, id: string, itemId: string | null, correct: boolean, mode: 'lesson' | 'review' | 'demo'): State {
  let u = s.users[id], out = s;
  const item = itemId ? ITEMS[itemId] : null;
  const [u1, note] = touchStreak(u); u = u1;
  if (note) out = ev(out, note, 'good');
  if (correct) {
    const first = item ? !u.done[item.id] : true;
    const gain = mode === 'review' ? 3 : mode === 'demo' ? 10 : first ? 10 : 4;
    const k = todayKey();
    u = { ...gainXp(u, gain), tasksAll: u.tasksAll + 1, tasksWeek: u.tasksWeek + 1, activity: { ...u.activity, [k]: (u.activity[k] || 0) + 1 } };
    if (item) u.done = { ...u.done, [item.id]: (u.done[item.id] || 0) + 1 };
    if (mode === 'demo' || (mode === 'lesson' && item && item.level === u.level)) {
      u = { ...u, progress: u.progress + 1 };
      const n = need(u.level);
      if (n !== null && u.progress >= n) {
        const nl = LEVELS[LI(u.level) + 1];
        u = { ...gainXp(u, 50), level: nl, progress: 0, levelUps: u.levelUps + 1, lvlLog: [...(u.lvlLog || []), { level: nl, t: Date.now() }] };
        out = ev(out, `New CEFR level: ${nl}. Bonus +50 XP.`, 'level');
        if (u.autoShare) out = newPost(setU(out, u), id, `I moved up to CEFR level ${nl}!`, 'achievement');
      }
    }
    if (mode === 'review' && item) {
      const m = u.mistakes.find(x => x.id === item.id);
      if (m) {
        if (m.box + 1 >= 3) { u = { ...u, mistakes: u.mistakes.filter(x => x.id !== item.id), mastered: u.mastered + 1 }; }
        else u = { ...u, mistakes: u.mistakes.map(x => x.id === item.id ? { ...x, box: x.box + 1 } : x) };
      }
    }
  } else if (item) {
    const ex = u.mistakes.find(x => x.id === item.id);
    u = { ...u, mistakes: ex ? u.mistakes.map(x => x.id === item.id ? { ...x, box: 0 } : x) : [...u.mistakes, { id: item.id, box: 0 }] };
  }
  return evalBadges(setU(out, u), id);
}

// ---------- Редьюсер ----------
const AUTH_FREE = ['clerkLogin', 'authClear', 'dismiss', 'wipeLocal']; // sign-in happens only through Clerk
function reducer(s: State, a: Action): State {
  const me = s.users[s.meId];
  if (!me && AUTH_FREE.indexOf(a.type) < 0) return s;
  if (!SOCIAL_ON && SOCIAL_ACTIONS.indexOf(a.type) >= 0) return ev(s, 'Messages, friends and the wall are turned off for now.', 'warn');
  switch (a.type) {
    case 'authClear': return { ...s, authMsg: null };
    case 'signout': return { ...s, meId: '', authMsg: null };
    // Shared computers (school database connected): forget every account on this device after sign-out.
    case 'wipeLocal': return s.meId ? s : { ...initialState(), meId: '' };
    case 'purgeLocal': {
      // Shared computers: after the account was saved to the shared database, keep only the public card of a signed-out
      // user on this device. Progress, mistakes, test results and texts come back from the database at the next sign-in.
      const u = s.users[a.id];
      if (!u || s.meId === a.id) return s;
      return setU(s, publicCard(u));
    }
    case 'cloudLoad': {
      // newer copy from Supabase (another device): adopt it, but never let it change identity or role
      const r = a.data; if (!r || typeof r !== 'object' || Array.isArray(r)) return s;
      const lvl = LEVELS.includes(r.level) ? r.level : me.level;
      const topics: Record<string, TopicAttempt[]> = { ...(r.topics || {}) };
      for (const [k, v] of Object.entries(me.topics || {})) { const seen = new Set((topics[k] || []).map(x => x.t)); topics[k] = [...(topics[k] || []), ...v.filter(x => !seen.has(x.t))].sort((x, y) => x.t - y.t).slice(-10); }
      const lmSeen = new Set((r.levelMocks || []).map((x: LevelMockAttempt) => x.id));
      const levelMocks = [...(r.levelMocks || []), ...(me.levelMocks || []).filter(x => !lmSeen.has(x.id))].sort((x, y) => x.t - y.t).slice(-30);
      return ev(setU(s, { ...me, ...r, topics, levelMocks, words: cleanWords(r.words !== undefined ? r.words : me.words), id: me.id, clerkId: me.clerkId, role: me.role, email: me.email, level: lvl, purged: false } as User), 'Progress restored from your account', 'good');
    }
    case 'clerkLogin': {
      // Clerk has already verified the email (or the Google/Apple account).
      const cid = String(a.clerkId || ''), email = normEmail(String(a.email || ''));
      if (!cid) return s;
      let id = Object.keys(s.users).find(k => s.users[k].clerkId === cid) || '';
      if (!id && email) id = Object.keys(s.users).find(k => !s.users[k].clerkId && (s.users[k].email || '') === email) || '';
      const username = String(a.username || '').toLowerCase();
      // Roles other than Student come ONLY from Clerk publicMetadata.role, which can be set only by an administrator in the
      // Clerk dashboard (or a backend) — never from the browser. Choosing "Teacher" at sign-up only sends a request.
      const serverRole: Role = a.serverRole === 'Admin' || a.serverRole === 'Moderator' || a.serverRole === 'Director' || a.serverRole === 'Teacher' ? a.serverRole : 'Student';
      const wantsT = a.role === 'Teacher';
      const request = (prev: Application | null | undefined): Application | null => serverRole !== 'Student' ? (prev && prev.status === 'pending' ? { ...prev, status: 'approved', reviewedAt: Date.now() } : prev || null)
        : prev && prev.status === 'pending' ? prev : wantsT && !(prev && prev.status !== 'pending') ? { status: 'pending', subject: 'General English', years: 0, text: 'Teacher account requested at sign-up', cert: '', t: Date.now() } : prev || null;
      const teach = (u: User) => serverRole === 'Teacher' && u.role !== 'Teacher' ? { level: 'C1' as Level, placed: true } : {};
      if (id) {
        const u = s.users[id], given = (capName(String(a.first || '').trim()) + ' ' + capName(String(a.last || '').trim())).trim();
        return setU({ ...s, meId: id, authMsg: null }, { ...u, name: given || u.name, ...teach(u), role: serverRole, application: request(u.application), username: username || u.username, clerkId: cid, email: u.email || email, emailOk: true, registered: true, online: true });
      }
      const nid = uid('s');
      const first = capName(String(a.first || '').trim()), last = capName(String(a.last || '').trim());
      const name = (first + ' ' + last).trim() || (email ? email.split('@')[0] : 'New student');
      const base = mkUser({ id: nid, name, role: serverRole, placed: false, username: username || undefined, online: true, registered: true, verified: false, emailOk: true, email, application: null });
      const u = { ...base, ...teach(base), application: request(null) };
      const asked = !!(u.application && u.application.status === 'pending');
      const out = audit({ ...s, users: { ...s.users, [nid]: { ...u, clerkId: cid } }, meId: nid, authMsg: null, onboard: nid }, `New registration: ${name}${asked ? ' (teacher request)' : ''} (${a.provider || 'Clerk'})`);
      return ev(out, asked ? 'Welcome to LEVEL UP! You have a student account for now. Ask the LEVEL UP administrator to turn on teacher access: see Classes.' : serverRole !== 'Student' ? 'Welcome to LEVEL UP! Create your first class in Classes and share its code with your students.' : 'Welcome to LEVEL UP! Start with the placement test to find your level.', 'good');
    }
    case 'setUsername': {
      const x = String(a.username || '').toLowerCase();
      if (!x || checkUsername(x)) return s;
      return ev(audit(setU(s, { ...me, username: x }), `${me.name}: username → ${x}`), 'Username saved', 'good');
    }
    case 'signup': {
      const err = checkSignup(s, a as any);
      if (err) return { ...s, authMsg: am(err, 'err') };
      const id = uid('s'), name = capName(a.first) + ' ' + capName(a.last), salt = randSalt(), email = normEmail(a.email);
      const app: Application | null = a.teacher ? { status: 'pending', subject: a.teacher.subject, years: a.teacher.years, text: a.teacher.text.trim(), cert: String(a.teacher.cert || '').slice(0, 120), t: Date.now() } : null;
      const u = mkUser({ id, name, role: 'Student', placed: false, online: false, registered: false, verified: false, emailOk: false, email, application: app });
      let out: State = { ...s, users: { ...s.users, [id]: u }, accounts: { ...s.accounts, [id]: { email, salt, hash: hashPw(a.password, salt), fails: 0, lockUntil: 0 } } };
      out = sendCode(out, id, 'verify');
      return { ...out, authMsg: am(`We sent a 6-digit code to ${email}`, 'ok', { next: 'code', email, send: 'verify' }) };
    }
    case 'confirmEmail': {
      const rid = accountByEmail(s, a.email);
      const r = MAIL_API ? (a.remote === true && rid && !s.users[rid].emailOk ? { id: rid, s } : { s, err: 'Invalid or expired code. Request a new one' }) : checkCode(s, a.email, a.code, 'verify');
      if (r.err || !r.id) return { ...r.s, authMsg: am(r.err || 'Invalid code', 'err') };
      const u = r.s.users[r.id];
      let out = setU(r.s, { ...u, emailOk: true, registered: true, online: true });
      out = audit({ ...out, meId: r.id, authMsg: null }, `New registration: ${u.name}${u.application ? ' (teacher application)' : ''}`);
      return ev(out, u.application ? 'Email confirmed. Your teacher application was sent to the administrators' : 'Email confirmed. Welcome to LEVEL UP!', 'good');
    }
    case 'resendCode': {
      const id = accountByEmail(s, a.email), rec = id ? s.codes[id] : null;
      if (!id || !rec) return { ...s, authMsg: am('Nothing to resend. Start again', 'err') };
      const wait = rec.sentAt + CODE_GAP - Date.now();
      if (wait > 0) return { ...s, authMsg: am(`Wait ${Math.ceil(wait / 1000)} s before requesting a new code`, 'err', { next: rec.purpose === 'reset' ? 'reset' : 'code', email: normEmail(a.email) }) };
      return { ...sendCode(s, id, rec.purpose), authMsg: am('A new code was sent', 'ok', { next: rec.purpose === 'reset' ? 'reset' : 'code', email: normEmail(a.email), send: rec.purpose }) };
    }
    case 'signin': {
      const id = accountByEmail(s, a.email), bad = 'Invalid email or password';
      if (!id) return { ...s, authMsg: am(bad, 'err') };
      const acc = s.accounts[id], now = Date.now();
      if (acc.lockUntil > now) return { ...s, authMsg: am(`Too many attempts. Try again in ${Math.ceil((acc.lockUntil - now) / 1000)} s`, 'err') };
      if (hashPw(a.password, acc.salt) !== acc.hash) {
        const fails = acc.fails + 1, lock = fails >= LOCK_AFTER;
        return { ...s, accounts: { ...s.accounts, [id]: { ...acc, fails: lock ? 0 : fails, lockUntil: lock ? now + LOCK_MS : 0 } }, authMsg: am(lock ? 'Too many attempts. Try again in 60 s' : bad, 'err') };
      }
      const okAcc = { ...s, accounts: { ...s.accounts, [id]: { ...acc, fails: 0, lockUntil: 0 } } };
      if (!s.users[id].emailOk) return { ...sendCode(okAcc, id, 'verify'), authMsg: am(`Confirm your email first: we sent a new code to ${acc.email}`, 'ok', { next: 'code', email: acc.email, send: 'verify' }) };
      return setU({ ...okAcc, meId: id, authMsg: null }, { ...s.users[id], online: true });
    }
    case 'resetRequest': {
      const id = accountByEmail(s, a.email), email = normEmail(a.email);
      const msg = am('If this email is registered, a code was sent to it', 'ok', { next: 'reset', email });
      if (!id || !s.users[id].emailOk) return { ...s, authMsg: msg };
      msg.send = 'reset';
      const rec = s.codes[id];
      if (rec && rec.purpose === 'reset' && rec.sentAt + CODE_GAP > Date.now()) return { ...s, authMsg: { ...msg, send: undefined } };
      return { ...sendCode(s, id, 'reset'), authMsg: msg };
    }
    case 'resetConfirm': {
      const pe = checkPassword(a.password);
      if (pe) return { ...s, authMsg: am(pe, 'err', { next: 'reset', email: normEmail(a.email) }) };
      const rid = accountByEmail(s, a.email);
      const r = MAIL_API ? (a.remote === true && rid && s.users[rid].emailOk ? { id: rid, s } : { s, err: 'Invalid or expired code. Request a new one' }) : checkCode(s, a.email, a.code, 'reset');
      if (r.err || !r.id) return { ...r.s, authMsg: am(r.err || 'Invalid code', 'err', { next: 'reset', email: normEmail(a.email) }) };
      const salt = randSalt();
      return { ...r.s, accounts: { ...r.s.accounts, [r.id]: { ...r.s.accounts[r.id], salt, hash: hashPw(a.password, salt), fails: 0, lockUntil: 0 } }, authMsg: am('Password changed. Sign in with the new password', 'ok', { next: 'login' }) };
    }
    case 'mailRead': return { ...s, mail: s.mail.map(m => me.email && m.to === me.email ? { ...m, read: true } : m) };
    case 'applyTeacher': {
      if (!canTeacherAccess(me)) return ev(s, 'Teacher access is available to teachers and administrators only', 'warn');
      const old = me.application;
      if (old && old.status === 'pending') return ev(s, 'Your application is already under review', 'warn');
      if (old && old.status === 'rejected' && old.reviewedAt && Date.now() - old.reviewedAt < 7 * 86400000) return ev(s, 'You can re-apply 7 days after a rejection', 'warn');
      const err = checkApplication(a as any); if (err) return ev(s, err, 'warn');
      return ev(audit(setU(s, { ...me, application: { status: 'pending', subject: a.subject, years: a.years, text: a.text.trim(), cert: String(a.cert || '').slice(0, 120), t: Date.now() } }), `${me.name} applied to become a teacher`), 'Application sent to the administrators', 'good');
    }
    case 'appReview': {
      const u = s.users[a.id];
      if (me.role !== 'Admin') return ev(s, 'Only administrators can review applications', 'warn');
      if (!u || !u.application || u.application.status !== 'pending' || !u.emailOk) return ev(s, 'This application is no longer pending', 'warn');
      if (a.approve && CLERK_ON && u.clerkId) return ev(s, 'Roles are set by an administrator in the Clerk dashboard: Users → the user → Metadata → Public → {"role": "Teacher"}. The change applies at their next sign-in.', 'warn');
      if (!a.approve && String(a.note || '').trim().length < 5) return ev(s, 'Write a short reason for the rejection', 'warn');
      const app: Application = { ...u.application, status: a.approve ? 'approved' : 'rejected', reviewedBy: me.id, reviewedAt: Date.now(), note: String(a.note || '').trim().slice(0, 300) };
      const next: User = a.approve ? { ...u, role: u.role === 'Admin' ? 'Admin' : 'Teacher', application: app, level: 'C1' } : { ...u, application: app };
      const mail: Mail = { id: uid('ml'), to: u.email || '', t: Date.now(), read: false, subject: a.approve ? 'Your teacher application was approved' : 'Your teacher application was not approved',
        body: a.approve ? `Congratulations, ${u.name}! An administrator approved your application. You now have teacher access: sign in again to see your new tools.${app.note ? ' Note: ' + app.note : ''}` : `Hello ${u.name}, your application was not approved. Reason: ${app.note}. You can apply again after 7 days.` };
      return ev(audit({ ...setU(s, next), mail: [mail, ...s.mail].slice(0, 60) }, `${me.name}: teacher application of ${u.name} ${a.approve ? 'approved' : 'rejected'}`), a.approve ? `${u.name} is now a teacher` : 'Application rejected', 'good');
    }
    case 'dismiss': return { ...s, events: s.events.filter(e => e.id !== a.id) };
    case 'writingDone':
    case 'speakDone': {
      const isW = a.type === 'writingDone', day = todayKey();
      const key = `${a.id}@${day}`;
      const seen = isW ? (me.writings || []).some(w => w.id === a.id && dkey(new Date(w.t)) === day && (w as any).h === a.h) : ((me as any).spokenDays || {})[key];
      const firstEver = isW ? !(me.writings || []).some(w => w.id === a.id) : !(me.spoken || {})[a.id];
      let u: User = me;
      if (isW) u = { ...u, writings: [{ id: a.id, t: Date.now(), words: a.words, est: a.est || null, h: a.h } as any, ...(me.writings || [])].slice(0, 40) };
      else u = { ...u, spoken: { ...(me.spoken || {}), [a.id]: ((me.spoken || {})[a.id] || 0) + 1 }, spokenDays: { ...((me as any).spokenDays || {}), [key]: 1 } } as any;
      if (seen) return ev(setU(s, u), isW ? 'Feedback updated · no extra XP for the same text today' : 'Practice saved · XP is given once per task per day', 'warn');
      const [u0, note] = touchStreak(u);
      const gain = isW ? (firstEver ? 20 : 5) : (firstEver ? 15 : 5);
      u = gainXp(u0, gain);
      u = { ...u, tasksAll: u.tasksAll + 1, tasksWeek: u.tasksWeek + 1, activity: { ...u.activity, [day]: (u.activity[day] || 0) + 1 } };
      const out = note ? ev(s, note, 'good') : s;
      return evalBadges(ev(setU(out, u), `${isW ? 'Writing' : 'Speaking practice'} saved · +${gain} XP`, 'good'), me.id);
    }
    case 'speakingSaved': {
      // the result is kept in the profile (and its cloud copy); XP follows the usual Speaking rule: once per task per day
      const e = a.entry as SpeakingEntry; if (!e || !e.id) return s;
      const withLog = setU(s, { ...me, speakingLog: addSpeakingEntry(me.speakingLog, e) });
      return reducer(withLog, { type: 'speakDone', id: `ai-${e.mode}-${e.scenario || e.part || 'free'}` });
    }
    case 'speakingDelete': {
      const log = a.id ? (me.speakingLog || []).filter(x => x.id !== a.id) : [];
      return ev(setU(s, { ...me, speakingLog: log }), a.id ? 'Speaking result deleted' : 'All Speaking results deleted', 'info');
    }
    case 'bookProgress': {
      const b = BOOKS.find(x => x.id === a.id); if (!b) return s;
      const n = Math.max(0, Math.min(b.units, Math.round(Number(a.n) || 0)));
      return setU(s, { ...me, books: { ...(me.books || {}), [b.id]: n } });
    }
    case 'readProgress': {
      if (!READER_BOOKS.some(x => x.id === a.id)) return s;
      const para = Math.max(0, Math.floor(Number(a.para) || 0)), pct = Math.max(0, Math.min(1, Number(a.pct) || 0));
      return setU(s, { ...me, reading: { ...(me.reading || {}), [a.id]: { para, pct, t: Date.now() } } });
    }
    case 'bookmark': {
      if (!READER_BOOKS.some(x => x.id === a.id)) return s;
      const para = Math.max(0, Math.floor(Number(a.para) || 0)), cur = (me.bookmarks || {})[a.id] || [];
      const next = cur.includes(para) ? cur.filter(x => x !== para) : [...cur, para].slice(-50);
      return setU(s, { ...me, bookmarks: { ...(me.bookmarks || {}), [a.id]: next } });
    }
    case 'onboardDone': return s.onboard ? { ...s, onboard: undefined } : s;
    case 'testStart': return setU(s, { ...me, test: { v: 2, status: 'running', stage: 'items', answers: [], seenAt: 0, savedAt: 0, audio: true, startedAt: Date.now() } });
    case 'testNoAudio': return me.test ? setU(s, { ...me, test: { ...me.test, audio: false } }) : s;
    case 'placementAnswer': {
      const t = me.test as TestState;
      if (!t || t.status !== 'running' || t.v !== 2 || t.stage !== 'items') return s;
      const it = BANK_BY_ID[a.qid]; if (!it || t.answers.some((x: PAns) => x.qid === a.qid)) return s;
      const skipped = !!a.skipped, correct = !skipped && (hasKey(it) ? isCorrect(it, a.value) : a.correct === true);
      let u: User = gainXp({ ...me }, correct && !(me.testHistory || []).length ? 2 : 0);
      if (!skipped && !correct && ITEMS[it.id] && !u.mistakes.some(m => m.id === it.id)) u.mistakes = [...u.mistakes, { id: it.id, box: 0 }];
      if (!skipped) { const [u2] = touchStreak(u); u = u2; }
      const answers: PAns[] = [...t.answers, { qid: it.id, value: skipped ? null : a.value, correct, skipped, ms: a.ms || 0 }];
      const audio = t.audio !== false && !(skipped && it.skill === 'listening');
      const stage = placementDone(answers, audio) ? 'writing' : 'items';
      u.test = { ...t, answers, audio, stage };
      return setU(s, u);
    }
    case 'placementFinish': {
      const t = me.test as TestState;
      if (!t || t.status !== 'running' || t.v !== 2) return s;
      return finishPlacement(s, me.id, a.skipWriting ? null : String(a.text || '').slice(0, 6000));
    }
    case 'mockSave': {
      const at: MockAttempt = { ...a.attempt, id: uid('mk'), t: Date.now() };
      return ev(setU(s, { ...me, mocks: [...(me.mocks || []), at].slice(-30) }), 'Mock exam result saved', 'good');
    }
    case 'topicSave': { // Topic Tests record mastery of one topic; they never change the CEFR level
      const prev = (me.topics || {})[a.id] || [];
      const best = prev.reduce((m: number, x: TopicAttempt) => Math.max(m, x.score), 0);
      const list = [...prev, a.attempt as TopicAttempt].slice(-10);
      const u = gainXp({ ...me, topics: { ...(me.topics || {}), [a.id]: list } }, Math.min(20, Math.max(0, a.attempt.score - best))); // XP only for improving the best score
      return ev(setU(s, u), a.label || 'Topic Test result saved', 'good');
    }
    case 'levelMockSave': { // Mock Tests are practice exams; they never change the CEFR level
      const at: LevelMockAttempt = { ...a.attempt, id: uid('lm'), t: Date.now() };
      const today = dkey(new Date());
      const again = (me.levelMocks || []).some(x => x.level === at.level && dkey(new Date(x.t)) === today);
      return ev(setU(s, gainXp({ ...me, levelMocks: [...(me.levelMocks || []), at].slice(-30) }, again ? 0 : Math.min(30, Math.round(at.score / 2)))), 'Mock Test result saved', 'good');
    }
    case 'testReset': return setU(s, { ...me, test: null });
    case 'testSeen': return me.test ? setU(s, { ...me, test: { ...me.test, seenAt: me.test.answers.length } }) : s;
    case 'testSave': return me.test ? ev(setU(s, { ...me, test: { ...me.test, savedAt: Date.now() } }), 'Progress saved. You can return to the test at any time', 'good') : s;
    case 'testAnswer': {
      if (!me.test || me.test.status !== 'running') return s;
      const it = ITEMS[a.qid], correct = a.choice === it.answer;
      let u: User = gainXp({ ...me }, 2);
      if (!correct && !u.mistakes.some(m => m.id === it.id)) u.mistakes = [...u.mistakes, { id: it.id, box: 0 }];
      const [u2] = touchStreak(u); u = u2;
      u.test = { ...me.test, answers: [...me.test.answers, { qid: a.qid, choice: a.choice, correct }] };
      let out = setU(s, u);
      if (u.test.answers.length >= TEST_LEN) out = finishTest(out, me.id);
      return out;
    }
    case 'task': return completeTask(s, me.id, a.itemId, a.correct, a.mode);
    case 'wordSave': {
      const words = cleanWords(me.words);
      if (hasWord(words, String(a.w || ''))) return s;
      if (words.length >= MAX_WORDS) return ev(s, `My words is full (${MAX_WORDS}). Remove words you already know.`, 'warn');
      return setU(s, { ...me, words: addWord(words, a.w, a.m, Date.now(), a.src) }); // the button itself shows "Saved"
    }
    case 'wordRemove': return setU(s, { ...me, words: removeWord(cleanWords(me.words), String(a.w || '')) });
    case 'wordCheck': return setU(s, { ...me, words: reviewWord(cleanWords(me.words), String(a.w || ''), !!a.known, Date.now()) });
    case 'buyFreeze': {
      if (me.xp < 100) return ev(s, 'Not enough XP: a freeze costs 100 XP', 'warn');
      return ev(setU(s, { ...me, xp: me.xp - 100, freezes: me.freezes + 1 }), 'Streak freeze purchased', 'good');
    }
    case 'autoShare': return setU(s, { ...me, autoShare: !me.autoShare });
    case 'speakSubmit': {
      const sub: Sub = { id: uid('sp'), student: me.id, teacher: a.teacher, prompt: a.prompt, text: a.text, file: a.file || '', audio: typeof a.audio === 'string' ? a.audio : undefined, t: Date.now(), level: a.level, status: 'pending', score: 0, comment: '' };
      return ev({ ...s, subs: [sub, ...s.subs] }, 'Speaking sent to the teacher. The scale stays at 0 until it is graded', 'good');
    }
    case 'speakGrade': {
      const sub = s.subs.find(x => x.id === a.id);
      if (!sub || me.role !== 'Teacher') return s;
      let out: State = { ...s, subs: s.subs.map(x => x.id === a.id ? { ...x, status: 'graded', score: a.score, comment: a.comment } : x) };
      out = setU(out, gainXp(out.users[sub.student], 30));
      out = { ...out, msgs: [...out.msgs, { id: uid('m'), from: me.id, to: sub.student, text: `Your Speaking was graded: ${a.score}/100. ${a.comment}`, t: Date.now(), status: 'sent' }] };
      out = ev(out, `Grade submitted: ${a.score}/100`, 'good');
      return evalBadges(out, sub.student);
    }
    case 'send': {
      if (restricted(me)) return ev(s, 'You have a temporary restriction: sending messages is unavailable', 'warn');
      return { ...s, msgs: [...s.msgs, { id: uid('m'), from: me.id, to: a.to, text: a.text, t: Date.now(), status: 'sent' }] };
    }
    case 'markRead': return { ...s, msgs: s.msgs.map(m => m.from === a.peer && m.to === me.id && m.status === 'sent' ? { ...m, status: 'read' as const } : m) };
    case 'friend': {
      const other = s.users[a.id];
      if (!other || other.id === me.id) return s;
      const on = a.on;
      if (on && me.role === 'Student' && other.role === 'Student' && !me.friends.includes(other.id)) {
        const reqs = s.freqs || [];
        if (reqs.some(r => r.from === other.id && r.to === me.id)) return reducer(s, { type: 'freqAccept', from: other.id });
        if (reqs.some(r => r.from === me.id && r.to === other.id)) return ev(s, `Request to ${dname(other)} is already pending`, 'warn');
        return ev({ ...s, freqs: [...reqs, { from: me.id, to: other.id, t: Date.now() }] }, `Friend request sent to ${dname(other)}`, 'good');
      }
      const f1 = on ? Array.from(new Set([...me.friends, other.id])) : me.friends.filter(x => x !== other.id);
      const f2 = on ? Array.from(new Set([...other.friends, me.id])) : other.friends.filter(x => x !== me.id);
      return ev(setU(setU(s, { ...me, friends: f1 }), { ...other, friends: f2 }), on ? `${dname(other)} added to friends` : `${dname(other)} removed from friends`, 'good');
    }
    case 'freqAccept': {
      const other = s.users[a.from];
      const reqs = (s.freqs || []).filter(r => !(r.from === a.from && r.to === me.id));
      if (!other) return { ...s, freqs: reqs };
      const f1 = Array.from(new Set([...me.friends, other.id])), f2 = Array.from(new Set([...other.friends, me.id]));
      return ev(setU(setU({ ...s, freqs: reqs }, { ...me, friends: f1 }), { ...other, friends: f2 }), `${dname(other)} is now your friend`, 'good');
    }
    case 'freqDecline': return { ...s, freqs: (s.freqs || []).filter(r => !(r.from === a.from && r.to === me.id)) };
    case 'freqCancel': return { ...s, freqs: (s.freqs || []).filter(r => !(r.from === me.id && r.to === a.to)) };
    case 'post': {
      if (restricted(me)) return ev(s, 'You have a temporary restriction: posting is unavailable', 'warn');
      return evalBadges(newPost(s, me.id, a.text, 'text'), me.id);
    }
    case 'react': return { ...s, posts: s.posts.map(p => {
      if (p.id !== a.postId) return p;
      const cur = p.react[a.emoji] || [], has = cur.indexOf(me.id) >= 0;
      return { ...p, react: { ...p.react, [a.emoji]: has ? cur.filter(x => x !== me.id) : [...cur, me.id] } };
    }) };
    case 'comment': {
      if (restricted(me)) return ev(s, 'You have a temporary restriction: commenting is unavailable', 'warn');
      return { ...s, posts: s.posts.map(p => p.id === a.postId ? { ...p, comments: [...p.comments, { id: uid('c'), by: me.id, text: a.text, t: Date.now(), hidden: false }] } : p) };
    }
    case 'report': {
      if (s.reports.some(r => r.targetId === a.targetId && r.status === 'open')) return ev(s, 'A report on this item has already been sent', 'warn');
      return ev({ ...s, reports: [{ id: uid('r'), kind: a.kind, targetId: a.targetId, postId: a.postId, by: me.id, reason: a.reason, status: 'open', t: Date.now() }, ...s.reports] }, 'Report sent to moderators', 'good');
    }
    // модерация (Moderator / Admin)
    case 'hidePost': if (!isStaffRole(me.role)) return s; return audit({ ...s, posts: s.posts.map(p => p.id === a.id ? { ...p, hidden: a.hidden } : p) }, `${me.name}: ${a.hidden ? 'hid' : 'restored'} post ${a.id}`);
    case 'delPost': if (!isStaffRole(me.role)) return s; return audit({ ...s, posts: s.posts.filter(p => p.id !== a.id) }, `${me.name}: deleted post ${a.id}`);
    case 'hideComment': if (!isStaffRole(me.role)) return s; return audit({ ...s, posts: s.posts.map(p => p.id === a.postId ? { ...p, comments: p.comments.map(c => c.id === a.id ? { ...c, hidden: a.hidden } : c) } : p) }, `${me.name}: ${a.hidden ? 'hid' : 'restored'} a comment`);
    case 'delComment': if (!isStaffRole(me.role)) return s; return audit({ ...s, posts: s.posts.map(p => p.id === a.postId ? { ...p, comments: p.comments.filter(c => c.id !== a.id) } : p) }, `${me.name}: deleted a comment`);
    case 'warn': if (!isStaffRole(me.role)) return s; return ev(audit(setU(s, { ...s.users[a.id], warnings: s.users[a.id].warnings + 1 }), `${me.name}: warning for ${s.users[a.id].name}`), 'Warning issued', 'good');
    case 'restrict': if (!isStaffRole(me.role)) return s; return ev(audit(setU(s, { ...s.users[a.id], restrictedUntil: Date.now() + a.hours * 3600000 }), `${me.name}: restricted ${s.users[a.id].name} for ${a.hours} h`), 'Restriction applied', 'good');
    case 'unrestrict': if (!isStaffRole(me.role)) return s; return audit(setU(s, { ...s.users[a.id], restrictedUntil: 0 }), `${me.name}: lifted the restriction for ${s.users[a.id].name}`);
    case 'reportResolve': if (!isStaffRole(me.role)) return s; return audit({ ...s, reports: s.reports.map(r => r.id === a.id ? { ...r, status: a.status } : r) }, `${me.name}: report ${a.id} → ${a.status === 'resolved' ? 'resolved' : 'dismissed'}`);
    // регистрация, никнейм, аватарка
    case 'setNick': {
      if (!me.registered) return ev(s, 'A nickname can only be set after registration', 'warn');
      if (restricted(me)) return ev(s, 'You have a temporary restriction: the profile cannot be changed', 'warn');
      if (nickWait(me) > 0) return ev(s, 'A nickname can be changed once every 7 days', 'warn');
      const err = checkNick(a.nick, s, me);
      if (err) return ev(s, err, 'warn');
      return ev(setU(s, { ...me, nick: a.nick.trim(), nickAt: Date.now() }), 'Nickname saved', 'good');
    }
    case 'clearNick': return nickWait(me) > 0 ? ev(s, 'A nickname can be changed once every 7 days', 'warn') : setU(s, { ...me, nick: '', nickAt: Date.now() });
    case 'setAvatar': {
      if (restricted(me)) return ev(s, 'You have a temporary restriction: the profile cannot be changed', 'warn');
      const av: Avatar = a.avatar.kind === 'image' ? { kind: 'image', data: String(a.avatar.data).slice(0, 400000), status: 'pending' } : { kind: 'preset', id: Math.max(0, Math.min(PRESET_AV.length - 1, a.avatar.id | 0)) };
      return ev(setU(s, { ...me, avatar: av }), av.kind === 'image' ? 'Photo sent to a moderator for review' : 'Avatar updated', 'good');
    }
    case 'clearAvatar': return setU(s, { ...me, avatar: null });
    case 'reportProfile': {
      if (s.reports.some(r => r.kind === 'profile' && r.targetId === a.id && r.status === 'open')) return ev(s, 'A report on this profile has already been sent', 'warn');
      return ev({ ...s, reports: [{ id: uid('r'), kind: 'profile', targetId: a.id, postId: '', by: me.id, reason: a.reason, status: 'open', t: Date.now() }, ...s.reports] }, 'Report sent to moderators', 'good');
    }
    case 'modAvatar': {
      const u = s.users[a.id];
      if (!isStaff(me) || !u || !u.avatar || u.avatar.kind !== 'image') return s;
      const next: User = a.ok ? { ...u, avatar: { ...u.avatar, status: 'ok' } } : { ...u, avatar: null };
      return ev(audit(setU(s, next), `${me.name}: photo of ${u.name} ${a.ok ? 'approved' : 'rejected'}`), a.ok ? 'Photo approved' : 'Photo rejected', 'good');
    }
    case 'modNick': {
      const u = s.users[a.id];
      if (!isStaff(me) || !u || !u.nick) return s;
      return ev(audit(setU(s, { ...u, nick: '', nickAt: Date.now() }), `${me.name}: reset nickname "${u.nick}" of ${u.name}`), 'Nickname reset', 'good');
    }
    case 'modAvatarReset': {
      const u = s.users[a.id];
      if (!isStaff(me) || !u || !u.avatar) return s;
      return ev(audit(setU(s, { ...u, avatar: null }), `${me.name}: removed the avatar of ${u.name}`), 'Avatar removed', 'good');
    }
    case 'verify': {
      const u = s.users[a.id];
      if (me.role !== 'Admin' || !u) return s;
      return audit(setU(s, { ...u, verified: !!a.verified }), `${me.name}: name of ${u.name} ${a.verified ? 'verified' : 'unverified'}`);
    }
    case 'setRole': {
      if (CLERK_ON && s.users[a.id] && s.users[a.id].clerkId) return ev(s, 'Roles are set by an administrator in the Clerk dashboard: Users → the user → Metadata → Public → {"role": "Teacher"}. The change applies at their next sign-in.', 'warn');
      if (me.role !== 'Admin' || Object.values(DEMO).indexOf(a.id) >= 0) return s;
      return ev(audit(setU(s, { ...s.users[a.id], role: a.role }), `${me.name}: role of ${s.users[a.id].name} → ${ROLE_LABEL[a.role as Role]}`), 'Role changed', 'good');
    }
    default: return s;
  }
}

// ---------- Мок «сервера»: рейтинг запрашивается асинхронно ----------
const api = {
  leaderboard(s: State, period: 'week' | 'all', metric: 'xp' | 'tasks' | 'streak') {
    return new Promise<{ rows: { u: User; v: number }[]; ms: number }>(res => {
      const ms = 120 + Math.round(Math.random() * 180);
      setTimeout(() => {
        const rows = Object.values(s.users).filter(u => u.role === 'Student').map(u => ({
          u, v: metric === 'xp' ? (period === 'week' ? u.xpWeek : u.xpAll) : metric === 'tasks' ? (period === 'week' ? u.tasksWeek : u.tasksAll) : u.streak
        })).sort((a, b) => b.v - a.v);
        res({ rows, ms });
      }, ms);
    });
  }
};

// ---------- Документы общей базы данных ----------
function studentDoc(s: State, u: User) {
  const sp = speakingOf(s, u.id), r = u.test && u.test.result ? u.test.result : null;
  return {
    id: u.id, name: u.name, nick: u.nick || '', verified: !!u.verified, level: u.level, placed: u.placed, progress: u.progress, need: need(u.level) || 0,
    xpAll: u.xpAll, xpWeek: u.xpWeek, tasksAll: u.tasksAll, tasksWeek: u.tasksWeek, streak: u.streak, bestStreak: u.bestStreak,
    levelUps: u.levelUps, mistakes: u.mistakes.length, mastered: u.mastered,
    speaking: { score: sp.score, graded: sp.graded, pending: sp.pending },
    badges: u.badges.map(b => ({ id: b, name: (BADGES.find(x => x.id === b) || { name: b }).name, t: (u.badgeAt || {})[b] || 0 })),
    levels: u.lvlLog || [],
    test: r ? (r.v === 2 && r.placement
      ? { version: 2, level: r.level, cefr: r.cefr, confidence: r.placement.confidence, items: r.placement.items, vocab: r.bySkill.vocab, grammar: r.bySkill.grammar, reading: r.bySkill.reading, listening: r.bySkill.listening, writing: r.placement.writing ? r.placement.writing.estimate : null }
      : { level: r.level, confidence: r.confidence, vocab: r.bySkill.vocab, grammar: r.bySkill.grammar, reading: r.bySkill.reading, context: r.bySkill.context }) : null,
    updatedAt: Date.now()
  };
}
function gradeDoc(s: State, x: Sub) {
  return {
    id: x.id, student: x.student, studentName: s.users[x.student] ? s.users[x.student].name : x.student,
    teacher: x.teacher, teacherName: s.users[x.teacher] ? s.users[x.teacher].name : x.teacher,
    level: x.level, status: x.status, score: x.score, comment: x.comment, prompt: x.prompt, text: x.text, file: x.file, t: x.t
  };
}

// ============================================================
// 03 · AI ASSISTANT (rule-based; replaced by an LLM call in production)
// Hard limits: never grades Speaking and never gives away task answers
// ============================================================
export interface AiCtx { item: Item | null; answered: boolean; inTest: boolean }
export interface AiReply { text: string; goto?: { label: string; tab: string }; html?: string }

const TOPIC_KEYS: [RegExp, string][] = [
  [/present perfect|perfect tense/i, 'perfect'], [/past simple|simple past|past tense/i, 'pastsimple'],
  [/past continuous|past progressive/i, 'pastcont'], [/present simple|simple present/i, 'presimple'],
  [/to be|\bam is are\b/i, 'tobe'], [/conditional|if-?clause/i, 'cond'], [/passive/i, 'passive'],
  [/modal|\bmust\b|should|can't/i, 'modal'], [/gerund|infinitive/i, 'gerund'], [/compar|superlative/i, 'compare'],
  [/preposition|going to/i, 'prep'], [/inversion/i, 'inversion'], [/subjunctive/i, 'subj'],
  [/countable|\bsome\b|\bmany\b|\bmuch\b/i, 'quant'], [/collocation|vocabulary/i, 'vocab']
];
function ruleText(key?: string) {
  const r = key && RULES[key];
  return r ? `${r.title}. ${r.text} Examples: ${r.ex.join(' · ')}` : '';
}
export function assistantReply(raw: string, ctx: AiCtx): AiReply {
  const t = raw.toLowerCase().trim();
  if (ctx.inTest) return { text: 'The assistant is switched off during the Mock Test so that the result reflects your real level. I will be back right after the test: we will go through your mistakes and weak spots.' };
  if (/(speaking|speech|pronunciation|oral)/.test(t) && /(grade|score|mark|rate|check|how many|how much)/.test(t))
    return { text: 'I do not score Speaking. You can practise on your own in Learn → Speaking: prepare, record yourself, listen back, use the self-check and compare with a model answer. A teacher review is optional. I can suggest phrases, an answer structure and common mistakes.', goto: { label: 'Open Speaking', tab: 'speaking' } };
  const askAnswer = /(answer|which option|which one|solve|do it for me|tell me the correct|what to choose|what should i choose|choose for me|correct option)/.test(t);
  if (askAnswer && ctx.item && !ctx.answered) {
    const it = ctx.item, rule = ruleText(it.topic);
    const wrong = it.kind === 'mcq' && it.options ? it.options.find((o, i) => i !== it.answer) : null;
    return { text: `I will not give a ready answer: the task should be yours. Hint: ${rule || 'look at the signal words in the sentence and at the verb form.'}${wrong ? ` One of the wrong options is "${wrong}".` : ''}` };
  }
  if (askAnswer && ctx.item && ctx.answered) return { text: `Let's go through it. ${ctx.item.explain} ${ruleText(ctx.item.topic)}` };
  if (/(hint|clue|i don't know|i do not know|help)/.test(t) && ctx.item && !ctx.answered)
    return { text: `Hint. ${ruleText(ctx.item.topic) || 'Read the whole sentence and find the words that show time or number.'}` };
  if (/(mistake|error|why|explain|break (it )?down|wrong)/.test(t) && ctx.item && ctx.answered) return { text: `${ctx.item.explain} ${ruleText(ctx.item.topic)}` };
  for (const [re, key] of TOPIC_KEYS) if (re.test(t)) return { text: ruleText(key) };
  const words = t.replace(/[^a-z\s'-]/g, ' ').split(/\s+/).filter(Boolean);
  for (const w of words) if (DICT[w]) return { text: `${w}: ${DICT[w][0]}. Example: ${DICT[w][1]}` };
  if (/(what does|meaning|translate|define|word)/.test(t)) return { text: 'This word is not in my mini-dictionary. Try another one, for example: "What does reluctant mean?"' };
  if (/example/.test(t)) return { text: ctx.item && ctx.item.topic ? `Examples for this topic: ${RULES[ctx.item.topic].ex.join(' · ')}` : 'Name a topic, for example "examples of Present Perfect", and I will give short examples.' };
  if (/(hello|hi$|^hi\b|hey)/.test(t)) return { text: 'Hi! I can explain a rule, go through a mistake or define a word. I do not solve tasks for you, but I can show how to approach them.' };
  return { text: 'I can explain grammar ("explain Present Perfect"), define a word ("what does cogent mean?"), give a hint for the current task or go through your mistake.' };
}

// ============================================================
// 04 · APP CONTEXT, ICONS, PRIMITIVES, HEADER / HUD, NAV, ASSISTANT
// ============================================================
const AppCtx = createContext<any>(null);
// An unfinished Topic/Mock test registers a guard so in-app navigation, Back and reload ask before discarding it.
let NAV_GUARD: string | null = null;
function setNavGuard(msg: string | null) { NAV_GUARD = msg; }
function passGuard() { if (!NAV_GUARD) return true; if (!window.confirm(NAV_GUARD)) return false; NAV_GUARD = null; return true; }
if (typeof window !== 'undefined') window.addEventListener('beforeunload', e => { if (NAV_GUARD) { e.preventDefault(); e.returnValue = ''; } });
function useNavGuard(active: boolean, msg: string) { useEffect(() => { setNavGuard(active ? msg : null); return () => setNavGuard(null); }, [active]); }
// #tab, #test/mock, #learn/topic/<level>/<topic-id>, #library/read/<book-id>, #library/plans, #library/plan/<book-id>
function parseHash(h: string): { tab: string; param: any } | null {
  const m = h.match(/^([a-z]+)(?:\/(.+))?$/); if (!m || m[1] === 'main') return null;
  const sub = m[2] || '';
  if (m[1] === 'test' && sub === 'mock') return { tab: 'test', param: { mock: true } };
  if (m[1] === 'profile' && /^[A-Za-z0-9_-]+$/.test(sub)) return { tab: 'profile', param: { id: sub } };
  const bk = sub.match(/^(read|plan)\/([a-z0-9-]+)$/); if (m[1] === 'library' && bk) return { tab: 'library', param: { [bk[1]]: bk[2] } };
  if (m[1] === 'library' && sub === 'plans') return { tab: 'library', param: { plans: true } };
  const t = sub.match(/^topic\/([A-C][12])\/([a-z0-9-]+)$/); if (m[1] === 'learn' && t) return { tab: 'learn', param: { topic: t[2], l: t[1] } };
  return { tab: m[1], param: null };
}
function hashFor(tab: string, param: any) { return '#' + tab + (param && param.mock ? '/mock' : param && param.topic ? `/topic/${param.l}/${param.topic}` : tab === 'library' && param && (param.read || param.plan) ? `/${param.read ? 'read' : 'plan'}/${param.read || param.plan}` : tab === 'library' && param && param.plans ? '/plans' : tab === 'profile' && param && param.id && /^[A-Za-z0-9_-]+$/.test(param.id) ? `/${param.id}` : ''); }
export const useApp = () => useContext(AppCtx);

const ICONS: Record<string, string> = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  chevR: 'M9 6l6 6-6 6',
  arrowR: 'M5 12h14M13 6l6 6-6 6',
  ear: 'M4 15v-3a8 8 0 0116 0v3M4 15h3v5H5a1 1 0 01-1-1zM20 15h-3v5h2a1 1 0 001-1z',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  test: 'M9 3h6v3H9zM6 5H5a1 1 0 00-1 1v14a1 1 0 001 1h14a1 1 0 001-1V6a1 1 0 00-1-1h-1M9 14l2 2 4-4',
  book: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13',
  repeat: 'M17 2l3 3-3 3M4 11V9a4 4 0 014-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 01-4 4H4',
  mic: 'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3',
  trophy: 'M8 4h8v6a4 4 0 01-8 0zM8 6H4v1a4 4 0 004 4M16 6h4v1a4 4 0 01-4 4M12 14v4M8 21h8',
  users: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20a7 7 0 0114 0M17 4.5a3.5 3.5 0 010 6.5M19 14.5a7 7 0 013 5.5',
  chat: 'M4 5h16v11H9l-5 4z',
  feed: 'M4 5h16M4 10h16M4 15h10M4 20h7',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  palette: 'M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2-.5-1.2 0-2.5 1.5-2.5H17a4 4 0 004-4c0-5-4-9.5-9-9.5zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01',
  sliders: 'M4 6h16M4 12h16M4 18h16M9 4v4M15 10v4M8 16v4',
  flame: 'M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',
  check: 'M5 12l5 5 9-10', x: 'M6 6l12 12M18 6L6 18',
  send: 'M3 11l18-8-8 18-2-8z',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',
  eyeoff: 'M3 3l18 18M10 6a9 9 0 0112 6 12 12 0 01-3 3.5M6 8a12 12 0 00-4 4s4 7 10 7a9 9 0 004-1',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  plus: 'M12 5v14M5 12h14',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  star: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5l-5.4 3 1.2-6L3.3 9.3l6.1-.7z',
  bot: 'M5 8h14v11H5zM12 4v4M9 13h.01M15 13h.01M9 17h6',
  snow: 'M12 3v18M4 7.5l16 9M4 16.5l16-9',
  back: 'M15 5l-7 7 7 7', warn: 'M12 4l9 16H3zM12 10v4M12 17.5v.01',
  download: 'M12 3v12M7 10l5 5 5-5M4 21h16',
  arrowUp: 'M12 19V5M5 12l7-7 7 7', arrowDown: 'M12 5v14M19 12l-7 7-7-7',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',
  spark: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  refresh: 'M20 11a8 8 0 10-2 5.5M20 4v7h-7',
  logout: 'M9 4H5v16h4M16 16l4-4-4-4M20 12H9',
  target: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 13a1 1 0 100-2 1 1 0 000 2z',
  heart: 'M12 20s-7-4.5-7-9a4 4 0 017-2.5A4 4 0 0119 11c0 4.5-7 9-7 9z',
  edit: 'M4 20h4l11-11-4-4L4 16zM14 5l4 4',
  file: 'M6 3h8l4 4v14H6zM14 3v5h5',
  image: 'M3 5h18v14H3zM8 11a2 2 0 100-4 2 2 0 000 4zM21 16l-5-5L5 21',
  play: 'M8 5l11 7-11 7z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  award: 'M12 14a5 5 0 100-10 5 5 0 000 10zM9 13l-2 8 5-3 5 3-2-8',
  quote: 'M9 5H4v6h5v3c0 2-1 3-3 3M20 5h-5v6h5v3c0 2-1 3-3 3'
};
// Learn skill artwork: one consistent set of line drawings on a navy panel (no photos)
const SKILL_GLYPHS: Record<string, string[]> = {
  reading: ['M4 6.2c2.6-1.1 5.3-.9 8 .9v12.6c-2.7-1.8-5.4-2-8-.9z', 'M20 6.2c-2.6-1.1-5.3-.9-8 .9v12.6c2.7-1.8 5.4-2 8-.9z', 'M6.5 10.2c1.2-.3 2.4-.2 3.5.3M6.5 13.2c1.2-.3 2.4-.2 3.5.3'],
  writing: ['M12 2.8l5.6 6.7-4.6 10.7h-2L6.4 9.5z', 'M12 10.9v4.4', 'M13.3 9.6a1.3 1.3 0 11-2.6 0 1.3 1.3 0 012.6 0z', 'M8.5 21.2h7'],
  listening: ['M4.5 15.5v-3a7.5 7.5 0 0115 0v3', 'M4.5 15a2 2 0 012-2h1.2v7.2H6.5a2 2 0 01-2-2z', 'M19.5 15a2 2 0 00-2-2h-1.2v7.2h1.2a2 2 0 002-2z'],
  speaking: ['M9 5.5a3 3 0 016 0v6a3 3 0 01-6 0z', 'M9.2 8h1.8M13 8h1.8M9.2 10.4h1.8M13 10.4h1.8', 'M5.8 11a6.2 6.2 0 0012.4 0', 'M12 17.2v3.6M9 20.8h6']
};
function SkillGlyph({ k }: { k: string }) {
  return (
    <span className="skill-art" data-k={k} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        {(SKILL_GLYPHS[k] || []).map((d, i) => <path key={i} d={d} />)}
      </svg>
    </span>
  );
}
export function Ic({ n, s = 18, sw = 1.8, className = '' }: { n: string; s?: number; sw?: number; className?: string }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} style={{ flex: 'none' }}>
      <path d={ICONS[n] || ICONS.spark} />
    </svg>
  );
}
function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
      <path d="M3.5 9.5 9.5 3.5h15v15l-6 6v-11l-9.5 9.5-4.5-4.5 9.5-9.5z" fill="#F5B301" />
      <path d="M12.2 15.8 19.6 8.4" stroke="#1F1A05" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function Avatar({ u, size = 36, ring = false }: { u?: User; size?: number; ring?: boolean }) {
  const app = useApp();
  const viewer: User | undefined = app && app.me;
  if (!u) return <span className="ava" style={{ width: size, height: size, background: '#156B87' }} aria-hidden="true" />;
  const av = u.avatar;
  const sees = !!av && av.kind === 'image' && (av.status === 'ok' || (!!viewer && (viewer.id === u.id || isStaff(viewer))));
  const dot = u.online ? <i className="dot" /> : null;
  const style: any = { width: size, height: size, ...(ring ? { outline: '1.5px solid var(--line-strong)', outlineOffset: 3 } : {}) };
  if (av && av.kind === 'preset') {
    const p = PRESET_AV[av.id] || PRESET_AV[0];
    return <span className="ava" style={{ ...style, background: p[0], color: p[1] }} title={dname(u)}><Ic n={p[2]} s={Math.round(size * 0.5)} />{dot}</span>;
  }
  if (sees && av && av.kind === 'image') {
    return <span className="ava" style={style} title={dname(u)}><img src={av.data} alt="" className="ava-img" />{dot}</span>;
  }
  let h = 0; for (const c of u.id + u.name) h = (h * 31 + c.charCodeAt(0)) % 360;
  const ini = dname(u).split(' ').map(x => x[0]).slice(0, 2).join('').toUpperCase();
  return <span className="ava" style={{ ...style, background: `hsl(197 ${62 + (h % 16)}% ${20 + (h % 12)}%)`, color: '#FFFFFF', fontSize: size * 0.37 }} title={dname(u)}>{ini}{dot}</span>;
}
function LvChip({ l }: { l: Level }) { return <span className="lv" data-l={l}>{l}</span>; }
// a student's level is shown only after a completed assessment (placed); before that there is no level
function UserLv({ u }: { u: { level: Level; placed?: boolean } }) { return u.placed ? <LvChip l={u.level} /> : <span className="pill">not assessed</span>; }
function LevelPrompt() {
  const { me, d, go } = useApp();
  const t = me.test && me.test.status === 'running' ? me.test : null;
  return (
    <div className="card flex flex-col gap-2 mt-3">
      <b>Your English level hasn't been assessed yet.</b>
      <p className="muted small">{t ? `Your test is saved (${t.answers.length} answered). Continue it to discover your English level and get a personalised learning path.` : 'Take a placement test to discover your English level and get a personalised learning path.'}</p>
      <div><Btn kind="p" onClick={() => { if (!t) d({ type: 'testStart' }); go('test'); }}>{t ? 'Continue Placement Test' : 'Start Placement Test Now'} <Ic n="arrowR" s={16} /></Btn></div>
    </div>
  );
}
function RoleTag({ r }: { r: Role }) { return <span className="role" data-r={r}>{ROLE_LABEL[r]}</span>; }
const roleText = (u: User) => ROLE_LABEL[u.role];
export function Bar({ v, max, h = 8, tone, className = '' }: { v: number; max: number; h?: number; tone?: string; className?: string }) {
  const p = max > 0 ? Math.max(0, Math.min(100, (v / max) * 100)) : 0;
  return <div className={'bar ' + className} style={{ height: h }} role="presentation"><i style={{ width: p + '%', background: tone || 'var(--accent)' }} /></div>;
}
export function Btn(p: any) {
  const { kind = 'g', icon, children, className = '', ...r } = p;
  return <button {...r} className={`btn btn-${kind} ${className}`}>{icon && <Ic n={icon} s={16} />}{children}</button>;
}
export function Section({ title, right, sub, children }: any) {
  return (
    <section className="flex flex-col gap-3 min-w-0">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div className="min-w-0"><h2 className="h2">{title}</h2>{sub && <p className="muted small mt-1">{sub}</p>}</div>
        {right}
      </div>
      {children}
    </section>
  );
}
export function Page({ title, subtitle, actions, children }: any) {
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <h1 className="h1">{title}</h1>
          {subtitle && <p className="lead mt-1 max-w-2xl">{subtitle}</p>}
        </div>
        {actions && <div className="row">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
function PageOr({ embedded, children, ...rest }: any) {
  return embedded ? <div className="flex flex-col gap-5 min-w-0">{children}</div> : <Page {...rest}>{children}</Page>;
}
export function Empty({ icon = 'spark', title, text, action }: { icon?: string; title: string; text?: string; action?: any }) {
  return (
    <div className="empty">
      <span className="empty-ico"><Ic n={icon} s={20} /></span>
      <b>{title}</b>
      {text && <span className="small max-w-sm">{text}</span>}
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
function Tabs({ value, onChange, items, label }: { value: string; onChange: (v: string) => void; items: [string, string][]; label: string }) {
  return (
    <div className="segctl" role="tablist" aria-label={label}>
      {items.map(([k, l]) => (
        <button key={k} role="tab" aria-selected={value === k} className={value === k ? 'on' : ''} onClick={() => onChange(k)}>{l}</button>
      ))}
    </div>
  );
}
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Modal({ onClose, children, label, wide = false }: { onClose: () => void; children: any; label: string; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    const prev = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      const first = node && node.querySelector<HTMLElement>(FOCUSABLE);
      if (first) first.focus();
    }, 40);
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab' || !node) return;
      const f = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !node.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t); document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (prev && prev.focus) prev.focus();
    };
  }, [onClose]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={label}
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-card" ref={ref} style={wide ? { maxWidth: '46rem' } : undefined}>{children}</div>
    </div>
  );
}
function fmtDate(t: number) { return t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'; }
function fmtTime(t: number) { return new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
function pct(c: number, n: number) { return n > 0 ? Math.round((c / n) * 100) : 0; }
function correctOf(r: TestResult) { return LEVELS.reduce((a, l) => a + r.byLevel[l][0], 0); }
function askedOf(r: TestResult) { return LEVELS.reduce((a, l) => a + r.byLevel[l][1], 0); }

// ---------- Inbox ----------
function InboxModal({ onClose }: { onClose: () => void }) {
  const { me, s, d } = useApp();
  const list = s.mail.filter((m: Mail) => m.to === me.email);
  useEffect(() => { d({ type: 'mailRead' }); }, []);
  const unread = list.filter((m: Mail) => !m.read).length;
  return (
    <Modal onClose={onClose} label="Inbox">
      <div className="modal-head">
        <div>
          <h2 className="h2">Inbox</h2>
          <p className="muted tiny mt-1">Messages sent to {me.email || 'your address'}{unread ? ` · ${unread} unread` : ''}.</p>
        </div>
        <button className="icon-b" aria-label="Close inbox" onClick={onClose}><Ic n="x" /></button>
      </div>
      <div className="flex flex-col gap-2">
        {list.length ? list.map((m: Mail) => (
          <div key={m.id} className="mail">
            <div className="flex items-start justify-between gap-2">
              <b className="small">{m.subject}</b>
              <span className="muted tiny whitespace-nowrap">{timeAgo(m.t)}</span>
            </div>
            <div className="muted tiny mt-1">To: {m.to}</div>
            <div className="mail-b">{m.body}</div>
          </div>
        )) : <Empty icon="mail" title="No messages yet" text="Notifications about grading, applications and account changes will arrive here." />}
      </div>
    </Modal>
  );
}

// ---------- HUD ----------
function Hud() {
  const { me } = useApp();
  const n = need(me.level), nxt = LEVELS[LI(me.level) + 1], cur = LI(me.level);
  const p = n ? Math.min(100, (me.progress / n) * 100) : 100;
  return (
    <div className="hud">
      <div className="hud-row">
        <div className="ladder" role="img" aria-label={!me.placed ? 'CEFR ladder, level not assessed yet' : `CEFR ladder, current level ${me.level}${n ? `, ${me.progress} of ${n} tasks towards ${nxt}` : ', top level'}`}>
          {LEVELS.map((l, i) => (
            <React.Fragment key={l}>
              {i > 0 && <div className="seg" aria-hidden="true"><i style={{ width: (me.placed ? (i <= cur ? 100 : i === cur + 1 ? p : 0) : 0) + '%' }} /></div>}
              <div className={'node ' + (!me.placed ? '' : i < cur ? 'done' : i === cur ? 'active' : '')} data-l={l} title={LEVEL_TITLE[l]}>{l}</div>
            </React.Fragment>
          ))}
        </div>
        <span className="hud-next num">{!me.placed ? 'Level not assessed yet' : n ? `${me.progress} / ${n} to ${nxt}` : `Top level ${me.level}`}</span>
        <div className="hud-meta">
          <span className="stat" title="Experience points"><b className="num">{me.xp}</b> XP</span>
          <span className="stat" title="Current daily streak"><Ic n="flame" s={13} /> <b className="num">{me.streak}</b></span>
        </div>
      </div>
    </div>
  );
}
function StaffHud() {
  const { me, s, go } = useApp();
  const openReports = s.reports.filter((r: Report) => r.status === 'open').length;
  const pendingPhotos = (Object.values(s.users) as User[]).filter(u => u.avatar && u.avatar.kind === 'image' && u.avatar.status === 'pending').length;
  const queue = s.subs.filter((x: Sub) => x.teacher === me.id && x.status === 'pending').length;
  const apps = pendingApps(s).length;
  const students = Object.values(s.users).filter((u: User) => u.role === 'Student').length;
  return (
    <div className="hud">
      <div className="hud-row">
        <div className="hud-meta" style={{ marginLeft: 0 }}>
          {me.role === 'Teacher' && <span className="stat">queue <b className="num">{queue}</b></span>}
          {(me.role === 'Moderator' || me.role === 'Admin') && <span className="stat">reports <b className="num">{openReports}</b></span>}
          {me.role === 'Admin' && <span className="stat">students <b className="num">{students}</b></span>}
        </div>
        <div className="hud-actions" style={{ marginLeft: 'auto' }}>
          {me.role === 'Teacher' && <>
            <button className="hud-action" onClick={() => go('speaking')}><Ic n="mic" s={15} /> Speaking queue {queue > 0 && <em>{queue}</em>}</button>
            <button className="hud-action quiet" onClick={() => go('database')}><Ic n="db" s={15} /> Students</button>
            {SOCIAL_ON && <button className="hud-action quiet" onClick={() => go('feed')}><Ic n="feed" s={15} /> Wall</button>}
          </>}
          {me.role === 'Moderator' && <>
            <button className="hud-action" onClick={() => go('moderation')}><Ic n="shield" s={15} /> Reports {openReports > 0 && <em>{openReports}</em>}</button>
            <button className="hud-action quiet" onClick={() => go('moderation')}><Ic n="image" s={15} /> Photos {pendingPhotos > 0 && <em>{pendingPhotos}</em>}</button>
            {SOCIAL_ON && <button className="hud-action quiet" onClick={() => go('feed')}><Ic n="feed" s={15} /> Wall</button>}
          </>}
          {me.role === 'Admin' && <>
            <button className="hud-action" onClick={() => go('admin')}><Ic n="sliders" s={15} /> Applications {apps > 0 && <em>{apps}</em>}</button>
            <button className="hud-action quiet" onClick={() => go('moderation')}><Ic n="shield" s={15} /> Moderation</button>
            <button className="hud-action quiet" onClick={() => go('database')}><Ic n="db" s={15} /> Database</button>
          </>}
        </div>
      </div>
    </div>
  );
}

// ---------- Header ----------
function Header() {
  const { tab, me, d, go, s } = useApp();
  const [inbox, setInbox] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const unread = s.mail.filter((m: Mail) => m.to === me.email && !m.read).length;
  useEffect(() => {
    const el = ref.current; if (!el) return;
    function measure() {
      document.documentElement.style.setProperty('--header-h', Math.round(el!.getBoundingClientRect().height) + 'px');
    }
    measure();
    let ro: any = null;
    const RO = (window as any).ResizeObserver;
    if (RO) { ro = new RO(measure); ro.observe(el); }
    function onScroll() { el!.dataset.scrolled = window.scrollY > 8 ? '1' : '0'; }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, []);
  return (
    <>
      {inbox && <InboxModal onClose={() => setInbox(false)} />}
      <header className="top" ref={ref}>
        <div className="top-in">
          <div className="top-row">
            <a className="brand" href="#home" onClick={e => { e.preventDefault(); go('home'); }} aria-label="LEVEL UP home">
              <BrandMark /><span>LEVEL UP</span>
            </a>
            <div className="top-actions">
              <LangSelect />
              <button className="icon-b btn-inbox" onClick={() => setInbox(true)} aria-label={`Inbox, ${unread} unread`} title="Inbox">
                <Ic n="mail" s={17} />{unread > 0 && <span className="count-dot">{unread > 9 ? '9+' : unread}</span>}
              </button>
              <span id="tutor-slot" className="tutor-slot" />
              <button className="who-n" onClick={() => go('profile')} aria-label="Profile" title="Profile" aria-current={tab === 'profile' ? 'page' : undefined}><Avatar u={me} size={28} /><b className="truncate">{dname(me)}</b>{me.role !== 'Student' && <RoleTag r={me.role} />}</button>
              <button className="btn btn-sm btn-ghost" onClick={() => { d({ type: 'signout' }); go('home'); }} aria-label="Sign out" title="Sign out">
                <Ic n="logout" s={16} /><span className="hidden md:inline">Sign out</span>
              </button>
            </div>
          </div>
          {me.role === 'Student' ? <Hud /> : <StaffHud />}
        </div>
      </header>
    </>
  );
}

/** True on phones, where the top bar and the bottom section bar replace the sidebar. */
const PHONE = '(max-width: 767px)';
function usePhone(): boolean {
  const [on, setOn] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => { const m = window.matchMedia(PHONE), h = () => setOn(m.matches); h(); m.addEventListener('change', h); return () => m.removeEventListener('change', h); }, []);
  return on;
}
/** Opens the tutor or the teacher's assistant: a floating button on a computer, a button in the top bar on a phone, where it would cover the page. */
export function TutorButton({ open, onClick, label, text }: { open: boolean; onClick: () => void; label: string; text: string }) {
  const phone = usePhone(), [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => { setSlot(phone ? document.getElementById('tutor-slot') : null); }, [phone]);
  if (phone && slot) return createPortal(<button className="icon-b" onClick={onClick} aria-expanded={open} aria-label={label} title={label}><Ic n="bot" s={18} /></button>, slot);
  return phone ? null : <button className="ai-fab" onClick={onClick} aria-expanded={open} aria-label={label}><Ic n="bot" s={20} /><span>{text}</span></button>;
}

// ---------- Navigation ----------
// Social features (friends, private messages, the wall, the public leaderboard) are OFF until a moderated, database-backed
// version exists: these pages kept their data only in one browser and had no review of what minors send each other.
// The flag removes them from the menu and the routes, and the reducer refuses their actions (see SOCIAL_ACTIONS).
const SOCIAL_ON = false;
const SOCIAL_TABS = ['leaders', 'friends', 'people', 'chat', 'feed'];
const SOCIAL_ACTIONS = ['post', 'comment', 'send', 'friend', 'react', 'freqAccept', 'freqDecline', 'freqCancel'];
// The leaderboard is back as a CLASS leaderboard read from the database (migration 5): classmates' first names and
// counters only. Friends, messages and the wall stay off until they are database-backed and moderated.
const CLASS_BOARD = CLOUD_ON && CLERK_ON;
const socialOk = (tab: string) => SOCIAL_ON || SOCIAL_TABS.indexOf(tab) < 0 || ((tab === 'leaders' || tab === 'friends') && CLASS_BOARD);
function navFor(role: Role): { id: string; label: string; icon: string }[] {
  return navBase(role).filter(n => socialOk(n.id));
}
// Pages a role may open. Students reach these from Learn, Friends and Home instead of the menu.
function routesFor(role: Role): string[] {
  const ids = navFor(role).map(n => n.id);
  const all = [...(role === 'Student' ? [...ids, 'test', 'review', 'speaking', 'people', 'chat', 'feed'] : role === 'Teacher' ? [...ids, 'test', 'library', 'materials'] : ids), 'help'];
  return all.filter(socialOk);
}
// Menu item that owns a page, so the right destination stays highlighted.
function navOwner(role: Role, tab: string) {
  if (role === 'Teacher' && (tab === 'test' || tab === 'library')) return 'learn';
  if (role !== 'Student') return tab;
  if (tab === 'test' || tab === 'review' || tab === 'speaking') return 'learn';
  if (tab === 'people' || tab === 'chat') return 'friends';
  return tab;
}
function navBase(role: Role): { id: string; label: string; icon: string }[] {
  const common = [
    { id: 'leaders', label: 'Leaderboard', icon: 'trophy' },
    { id: 'people', label: 'People', icon: 'users' },
    { id: 'chat', label: 'Messenger', icon: 'chat' },
    { id: 'feed', label: 'Wall', icon: 'feed' },
    { id: 'profile', label: 'Profile', icon: 'user' }
  ];
  const home = { id: 'home', label: 'Home', icon: 'home' };
  if (role === 'Student') return [{ id: 'profile', label: 'Profile', icon: 'user' }, home, { id: 'learn', label: 'Learn', icon: 'test' }, { id: 'library', label: 'Library', icon: 'book' }, { id: 'classes', label: 'Classes', icon: 'file' }, { id: 'leaders', label: 'Leaderboard', icon: 'trophy' }, { id: 'friends', label: 'Friends', icon: 'users' }];
  if (role === 'Teacher') return [home, { id: 'classes', label: 'Classes', icon: 'file' }, { id: 'speaking', label: 'Speaking review', icon: 'mic' }, { id: 'database', label: 'Student database', icon: 'db' }, { id: 'learn', label: 'Course', icon: 'book' }, ...common];
  if (role === 'Director') return [{ ...home, label: 'School report' }, { id: 'profile', label: 'Profile', icon: 'user' }];
  if (role === 'Moderator') return [home, { id: 'moderation', label: 'Moderation', icon: 'shield' }, ...common];
  return [home, { id: 'admin', label: 'Administration', icon: 'sliders' }, { id: 'school', label: 'School report', icon: 'trophy' }, { id: 'materials', label: 'Material review', icon: 'test' }, { id: 'classes', label: 'Classes', icon: 'file' }, { id: 'database', label: 'Student database', icon: 'db' }, { id: 'moderation', label: 'Moderation', icon: 'shield' }, ...common];
}
function Nav() {
  const { me, tab, go, s, d, prefs } = useApp();
  const [inbox, setInbox] = useState(false);
  const unread = s.mail.filter((m: Mail) => m.to === me.email && !m.read).length;
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    // more items than fit (staff roles on phones): mark which edge hides items, so a fade + arrow show it scrolls
    function edges() {
      const fixed = window.getComputedStyle(el!).position === 'fixed';
      const over = fixed && el!.scrollWidth > el!.clientWidth + 1;
      const atStart = el!.scrollLeft <= 2, atEnd = el!.scrollLeft + el!.clientWidth >= el!.scrollWidth - 2;
      const more = !over ? '' : atStart ? 'end' : atEnd ? 'start' : 'both';
      if (more) el!.setAttribute('data-more', more); else el!.removeAttribute('data-more');
    }
    function measure() {
      const fixed = window.getComputedStyle(el!).position === 'fixed';
      document.documentElement.style.setProperty('--nav-h', fixed ? Math.round(el!.getBoundingClientRect().height) + 'px' : '0px');
      edges();
    }
    measure();
    el.addEventListener('scroll', edges, { passive: true });
    let ro: any = null;
    const RO = (window as any).ResizeObserver;
    if (RO) { ro = new RO(measure); ro.observe(el); }
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 60);
    return () => { if (ro) ro.disconnect(); window.removeEventListener('resize', measure); el.removeEventListener('scroll', edges); clearTimeout(t); };
  }, [prefs.navPos, prefs.navIcons, prefs.navOrder, prefs.navHidden, me.role]);
  // keep the current page's button visible in a scrolling bottom bar
  useEffect(() => {
    const el = ref.current; if (!el || window.getComputedStyle(el).position !== 'fixed') return;
    const on = el.querySelector('.nav-i.on') as HTMLElement | null;
    if (on && el.scrollWidth > el.clientWidth + 1) el.scrollLeft = Math.max(0, on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2);
  }, [tab, me.role]);
  const badge = (id: string) =>
    id === 'review' ? me.mistakes.length
      : id === 'speaking' && me.role === 'Teacher' ? s.subs.filter((x: Sub) => x.teacher === me.id && x.status === 'pending').length
        : id === 'admin' ? pendingApps(s).length
          : id === 'moderation' ? s.reports.filter((r: Report) => r.status === 'open').length
            : id === 'chat' ? s.msgs.filter((m: Msg) => m.to === me.id && m.status === 'sent').length
              : id === 'friends' ? s.msgs.filter((m: Msg) => m.to === me.id && m.status === 'sent').length + (s.freqs || []).filter((r: FriendReq) => r.to === me.id).length
                : 0;
  const items = me.role === 'Student' ? navFor(me.role) : orderNav(navFor(me.role), prefs);
  const active = navOwner(me.role, tab);
  const top = me.role === 'Student'; // on phones the student's profile is the button in the top bar
  return (
    <>
    {inbox && <InboxModal onClose={() => setInbox(false)} />}
    <nav className="nav" ref={ref} data-icons={prefs.navIcons ? 1 : 0} aria-label="Sections">
      <a className="nav-brand brand" href="#home" onClick={e => { e.preventDefault(); go('home'); }} aria-label="LEVEL UP home"><BrandMark /><span>LEVEL UP</span></a>
      {items.map(it => {
        const b = badge(it.id);
        const prof = it.id === 'profile';
        return (
          <button key={it.id} title={it.label} aria-label={it.label} aria-current={active === it.id ? 'page' : undefined}
            className={'nav-i ' + (prof ? 'nav-profile ' + (top ? 'nav-in-top ' : '') : '') + (active === it.id ? 'on' : '')} onClick={() => go(it.id)}>
            {prof ? <><span className="nav-ico"><Ic n={it.icon} s={18} /></span><span className="nav-ava"><Avatar u={me} size={34} /></span></> : <Ic n={it.icon} s={18} />}
            <span className={prefs.navIcons ? 'sr' : ''}>{it.label}</span>{b > 0 && <em>{b}</em>}
            {prof && <span className="nav-chev"><Ic n="chevR" s={15} /></span>}
          </button>
        );
      })}
      <div className="nav-foot">
        <button className={'nav-i' + (tab === 'help' ? ' on' : '')} onClick={() => go('help')} aria-label="Help"><Ic n="quote" s={18} /><span>Help</span></button>
        <button className="nav-i" onClick={() => setInbox(true)} aria-label={`Inbox, ${unread} unread`}><Ic n="mail" s={18} /><span>Inbox</span>{unread > 0 && <em>{unread}</em>}</button>
        <button className="nav-i" onClick={() => { d({ type: 'signout' }); go('home'); }} aria-label="Sign out"><Ic n="logout" s={18} /><span>Sign out</span></button>
        <LangSelect />
      </div>
    </nav>
    </>
  );
}


// ---------- Help ----------
// Optional support address (VITE_SUPPORT_EMAIL). Without it the report is copied for the teacher or school administrator.
// "Download my data": one JSON file with the signed-in person's own rows (src/exportData.ts).
function MyDataButton() {
  const { me } = useApp();
  const { session } = useSessionIfClerk();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  if (!CLOUD_ON || !CLERK_ON || !me.clerkId) return null;
  async function download() {
    if (busy || !session) return;
    setBusy(true); setMsg('');
    try {
      const c = await cloudClient(async () => await session.getToken()); if (!c) throw new Error('The school database is not available.');
      const data = await collectMyData(c, me.clerkId || '');
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a'); a.href = url; a.download = `level-up-my-data-${data.exported_at.slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
      setMsg('Your file is ready. On a shared computer, delete it from Downloads when you finish.');
    } catch (e) { setMsg('The file was not created. ' + friendly(e)); }
    setBusy(false);
  }
  return (
    <div className="flex flex-col gap-2">
      <div className="row flex-wrap"><Btn kind="s" icon="file" disabled={busy || !session} onClick={download}>{busy ? 'Preparing…' : 'Download my data'}</Btn></div>
      {msg && <p className="small" role="status">{msg}</p>}
    </div>
  );
}
const SUPPORT_EMAIL = String(((import.meta as any).env || {}).VITE_SUPPORT_EMAIL || '').trim();
const HELP_CATS = ['Cannot sign in', 'A page does not work', 'Homework or grades', 'Voice recording', 'Wrong answer in a task', 'Something else'];
function Help() {
  const { me } = useApp();
  const [cat, setCat] = useState(HELP_CATS[0]);
  const [what, setWhat] = useState('');
  const [copied, setCopied] = useState(false);
  // Only technical facts are attached: no account name, e-mail, homework text or recordings.
  const report = [`LEVEL UP problem report`, `Category: ${cat}`, `Role: ${me.role}`, `Page: ${location.hash || '#home'}`,
    `Time: ${new Date().toISOString()}`, `Browser: ${navigator.userAgent.slice(0, 160)}`, `Screen: ${window.innerWidth}×${window.innerHeight}`, '', `What happened: ${what.trim() || '(not described)'}`].join('\n');
  const copy = async () => { try { await navigator.clipboard.writeText(report); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch (e) { window.prompt('Copy this report:', report); } };
  const staff = me.role !== 'Student';
  return (
    <Page eyebrow="Support" title="Help" subtitle="Quick answers, how to keep your account safe on school computers, and how to report a problem.">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card flex flex-col gap-2">
          <h2 className="h2">Using a school computer</h2>
          <ul className="small flex flex-col gap-1" style={{ paddingLeft: 18, listStyle: 'disc' }}>
            <li>Always press <b>Sign out</b> when you finish. LEVEL UP then removes your data from this browser.</li>
            <li>If you forget, you are signed out automatically after 30 minutes without activity.</li>
            <li>Never let the browser save your password on a shared computer.</li>
            <li>Your work is saved in the school database, so you can continue on another computer.</li>
          </ul>
        </div>
        <div className="card flex flex-col gap-2">
          <h2 className="h2">{staff ? 'For teachers' : 'For students'}</h2>
          <ul className="small flex flex-col gap-1" style={{ paddingLeft: 18, listStyle: 'disc' }}>
            {staff ? <>
              <li><b>Classes</b>: create a class, share its 8-character code, set Writing or Speaking homework.</li>
              <li><b>Speaking review</b> and <b>Classes</b>: listen, give a score out of 100 and a comment. The student sees it at once.</li>
              <li><b>Student database</b>: results of your classes; <b>Export CSV</b> for your gradebook.</li>
              <li>Teacher access is confirmed by the LEVEL UP administrator. Ask them if Classes asks you to join with a code.</li>
            </> : <>
              <li>Join your class in <b>Classes</b> with the code from your teacher.</li>
              <li>Hand in Writing and Speaking homework there; your teacher's score and comment appear on the same card.</li>
              <li><b>Learn</b> has lessons from A1 to C2; the placement test shows your approximate level.</li>
              <li>Cannot sign in? Use a one-time code sent to your e-mail, or Google or Apple: you do not need a password.</li>
              <li>Lost access to your e-mail? Tell your teacher. The school administrator checks who you are and restores your access.</li>
              <li>Are you a teacher? Ask the LEVEL UP administrator to turn on teacher access for your account; then <b>Classes</b> lets you create a class.</li>
            </>}
          </ul>
        </div>
      </div>
      <div className="card flex flex-col gap-3">
        <h2 className="h2">Report a problem</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="fld">What kind of problem?
            <select className="inp" value={cat} onChange={e => setCat(e.target.value)}>{HELP_CATS.map(c => <option key={c} value={c}>{c}</option>)}</select>
          </label>
        </div>
        <label className="fld">What happened?
          <textarea className="inp" rows={4} maxLength={1500} value={what} onChange={e => setWhat(e.target.value)} placeholder="What did you do, and what went wrong? Please do not write passwords, phone numbers, addresses or other personal details." />
        </label>
        <p className="muted tiny">The report contains the category, your role, the page, the time and your browser. It does not include your name, e-mail, homework or recordings.</p>
        {me.clerkId && <SendSupport cat={cat} what={what} onSent={() => setWhat('')} />}
        <div className="row flex-wrap">
          <Btn icon="file" onClick={copy}>{copied ? 'Copied' : 'Copy report'}</Btn>
          {SUPPORT_EMAIL && <a className="btn" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('LEVEL UP: ' + cat)}&body=${encodeURIComponent(report)}`}>Send by e-mail</a>}
        </div>
        <p className="muted tiny">{SUPPORT_EMAIL ? 'Or paste the copied report into a message to your teacher or school coordinator.' : <>Copying does not send anything: paste the copied report into a message to your teacher or school coordinator; they pass it to the LEVEL UP team.</>}</p>
      </div>
      <div className="card flex flex-col gap-2">
        <h2 className="h2">Your data</h2>
        <p className="small">LEVEL UP stores your name, level, homework, grades and voice recordings in its database; sign-in is handled by Clerk. These services currently run outside Kazakhstan (database in the EU, sign-in service in the USA). Classmates see only your first name, the first letter of your surname and your points (Leaderboard and Friends). Private messages and the wall are turned off. To correct or delete your data, ask your teacher or school coordinator.</p>
        <MyDataButton />
        {me.clerkId && <PrivacyPanel />}
      </div>
    </Page>
  );
}

// ---------- Toasts ----------
function Toasts() {
  const { s, d } = useApp();
  useEffect(() => {
    const timers = s.events.map((e: any) => setTimeout(() => d({ type: 'dismiss', id: e.id }), 4800));
    return () => timers.forEach(clearTimeout);
  }, [s.events.length]);
  const iconFor = (kind: string) => kind === 'level' ? 'star' : kind === 'badge' ? 'trophy' : kind === 'warn' ? 'warn' : 'check';
  return (
    <div className="toasts" aria-live="polite" aria-atomic="false">
      {s.events.slice(-3).map((e: any) => (
        <div key={e.id} className={'toast ' + e.kind} role="status">
          <span className="toast-ico"><Ic n={iconFor(e.kind)} s={15} /></span>
          <span>{e.text}</span>
          <button aria-label="Dismiss notification" className="icon-b" style={{ width: 26, height: 26 }} onClick={() => d({ type: 'dismiss', id: e.id })}><Ic n="x" s={13} /></button>
        </div>
      ))}
    </div>
  );
}

// ---------- AI assistant widget ----------
// Rules that must never depend on the model: no Speaking grades, no ready answers for an unanswered task.
export function localOnlyReply(raw: string, ctx: AiCtx): AiReply | null {
  const t = raw.toLowerCase();
  if (ctx.inTest) return assistantReply(raw, ctx);
  if (/(speaking|speech|pronunciation|oral|говорени|произнош)/.test(t) && /(grade|score|mark|rate|оцен|балл)/.test(t)) return assistantReply('grade speaking', ctx);
  const askAnswer = /(answer|which option|which one|solve|do it for me|correct option|choose for me|ответ|какой вариант|реши за меня|правильный вариант)/.test(t);
  if (askAnswer && ctx.item && !ctx.answered) return assistantReply('which option', ctx);
  return null;
}
// Gemini through /api/assistant (server-side key). Returns null so the built-in rules answer instead.
let CLOUD_AI_OFF = false;
let CLOUD_AI_WHY = '';
async function cloudReply(text: string, history: any[], ctx: AiCtx, level: string | null): Promise<AiReply | null> {
  if (CLOUD_AI_OFF) return null;
  try {
    const clerk = (window as any).Clerk;
    const token: string | null = clerk && clerk.session ? await clerk.session.getToken() : null;
    if (!token) { CLOUD_AI_WHY = clerk ? 'not signed in' : 'sign-in service not loaded'; return null; }
    const messages = history.slice(1).slice(-8).map(m => ({ role: m.from === 'me' ? 'user' : 'model', text: String(m.text) })).concat([{ role: 'user', text }]);
    const it = ctx.item;
    const task = it ? { level: it.level, skill: it.skill, q: it.q, options: it.options, answered: ctx.answered, explain: ctx.answered ? it.explain : undefined } : undefined;
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 75000); // HTML learning pages can take up to a minute
    const r = await fetch('/api/assistant', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify({ messages, task, level }), signal: ctl.signal }).finally(() => clearTimeout(tm));
    const j0 = await r.json().catch(() => null);
    if (r.status === 403) return { text: 'The AI assistant is available to teachers only.' };
    if (r.status === 429 && j0 && j0.error === 'user_day') return { text: 'You have reached your limit of AI questions for today. It starts again tomorrow.' };
    if (r.status === 429 && j0 && j0.error === 'budget') return { text: 'The AI limit for the whole school has been reached. The administrator can see it. Built-in rules and the dictionary still work.' };
    if (r.status === 404 || r.status === 503) { CLOUD_AI_OFF = true; CLOUD_AI_WHY = r.status === 503 ? 'service not configured' : 'service not deployed'; return null; }
    const j = j0;
    if (r.status === 429 && j && j.error === 'project_limit') return { text: 'You have asked for several HTML pages this hour. Try again later; meanwhile I can help with grammar, vocabulary or writing.' };
    if (r.status === 429) return { text: j && j.error === 'quota' ? 'The smart assistant has used up its free daily quota. Try again later; meanwhile I can explain rules and words from my built-in dictionary.' : 'You have sent a lot of questions this hour. Try again a little later.' };
    if (!r.ok) { CLOUD_AI_WHY = `error ${r.status}${j && j.error ? ' ' + j.error : ''}`; console.warn('LEVEL UP assistant:', CLOUD_AI_WHY); return null; }
    CLOUD_AI_WHY = '';
    return j && j.text ? { text: String(j.text), html: j.html ? String(j.html) : undefined } : null;
  } catch (e: any) { CLOUD_AI_WHY = e && e.name === 'AbortError' ? 'timeout' : 'network error'; return null; }
}
// A whole HTML learning page from the tutor: preview in a sandboxed frame (no access to this site), download or copy.
function HtmlCard({ html }: { html: string }) {
  const [view, setView] = useState(false);
  const [copied, setCopied] = useState(false);
  const title = (/<title>([^<]{1,80})<\/title>/i.exec(html) || [])[1] || 'English learning page';
  function download() {
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const a = document.createElement('a'); a.href = url; a.download = (title.replace(/[^A-Za-z0-9 -]/g, '').trim().replace(/\s+/g, '-').toLowerCase() || 'learning-page') + '.html';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function copy() { try { await navigator.clipboard.writeText(html); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard blocked */ } }
  return (
    <div className="ai-html">
      <b className="small">{title}</b>
      <span className="muted tiny">HTML page · {Math.max(1, Math.round(html.length / 1024))} KB</span>
      <div className="flex gap-2 flex-wrap mt-2">
        <Btn kind="p" icon="book" onClick={() => setView(true)}>Preview</Btn>
        <Btn kind="s" onClick={download}>Download</Btn>
        <Btn kind="s" onClick={copy}>{copied ? 'Copied' : 'Copy code'}</Btn>
      </div>
      {view && (
        <Modal onClose={() => setView(false)} label={title} wide>
          <div className="card-head"><h3 className="h3">{title}</h3><button className="icon-b" onClick={() => setView(false)} aria-label="Close preview"><Ic n="x" s={16} /></button></div>
          <iframe className="ai-frame" title={title} sandbox="" srcDoc={html} />
          <p className="muted tiny">This is a safe preview: buttons and quizzes inside the page work after you download it.</p>
        </Modal>
      )}
    </div>
  );
}
function Assistant() {
  const { ctx, go, me } = useApp();
  const [open, setOpen] = useState(false), active = useAiActive(me.id);
  const [msgs, setMsgs] = useState<any[]>([{ from: 'ai', text: 'Hi, I am the LEVEL UP teacher assistant. I draft exercises, quizzes, lesson plans, differentiated tasks, rubrics and feedback for you to check before your students see them. Please do not paste student names or personal details. I always answer in English.' }]);
  const [val, setVal] = useState('');
  const [busy, setBusy] = useState(false);
  // The AI is used only after the teacher confirms the rules. Kept for this sign-in only: signing out removes it (device.ts).
  const okKey = 'levelup-ai-ok-v1-' + me.id;
  const [agreed, setAgreed] = useState(() => { try { return localStorage.getItem(okKey) === '1'; } catch (e) { return false; } });
  const [tick, setTick] = useState(false);
  const agree = () => { if (!tick) return; try { localStorage.setItem(okKey, '1'); } catch (e) { /* storage blocked: ask again next time */ } setAgreed(true); };
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, [msgs, open, busy]);
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') setOpen(false); }
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  async function send(text: string) {
    if (!text.trim() || busy || !agreed) return;
    const history = msgs;
    setMsgs(m => [...m, { from: 'me', text }]); setVal(''); setBusy(true);
    // Same topic rule as the server (api/_tutor.js): clearly unrelated requests get the tutor's redirect at once.
    const local = tutorTopic(text) === 'blocked' ? { text: TUTOR_REDIRECT } : localOnlyReply(text, ctx);
    let r: AiReply | null = local; let why = '';
    const level = null; // teacher mode: no learner level is sent
    if (!r) { const c = await cloudReply(text, history, ctx, level); why = c ? '' : CLOUD_AI_WHY; r = c || (/[\u0400-\u04FF]/.test(text) ? { text: 'I always answer in English. Translating from Russian or Kazakh needs the smart tutor, which is not available right now (you need to be signed in, or the service is not connected yet). Meanwhile I can explain English grammar and words, for example: "What does cogent mean?"' } : assistantReply(text, ctx)); }
    setMsgs(m => [...m, { from: 'ai', text: r!.text + (why ? '\n\n(The AI did not answer this time, so this reply comes from the built-in dictionary and rules. You can try again later.)' : ''), goto: r!.goto, html: r!.html }]); setBusy(false);
  }
  if (ctx.inTest || !active) return null; // no study help during tests; no button while the AI is not activated
  return (
    <>
      <TutorButton open={open} onClick={() => setOpen(o => !o)} label="Study assistant" text="Assistant" />
      {open && (
        <div className="ai-panel" role="dialog" aria-label="Study assistant">
          <div className="ai-head">
            <span className="empty-ico" style={{ width: 32, height: 32 }}><Ic n="bot" s={16} /></span>
            <div className="ai-title"><b>Teacher assistant</b><span>Drafts for you to check · no student data</span></div>
            <button className="icon-b" onClick={() => setOpen(false)} aria-label="Collapse assistant"><Ic n="x" s={16} /></button>
          </div>
          {!agreed ? (
            <div className="ai-body">
              <h2 className="h3">Before you start</h2>
              <ul className="small flex flex-col gap-1" style={{ paddingLeft: 18, listStyle: 'disc' }}>
                <li>You are writing to an AI (Google Gemini), not to a person.</li>
                <li>It can make mistakes. Check everything before students see it.</li>
                <li>Your messages are sent to Google, outside Kazakhstan.</li>
                <li>Never write student names, contacts or other personal details.</li>
                <li>The AI does not give grades. You decide.</li>
              </ul>
              <label className="small flex gap-2" style={{ alignItems: 'flex-start', cursor: 'pointer' }}>
                <input type="checkbox" checked={tick} onChange={e => setTick(e.target.checked)} style={{ width: 20, height: 20, flex: 'none', marginTop: 1 }} />
                <span>I am 18 or older, I have read these rules and I agree to follow them.</span>
              </label>
              <div><Btn kind="p" disabled={!tick} onClick={agree}>Start</Btn></div>
            </div>
          ) : <>
          <div className="ai-body" ref={ref} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={'ai-m ' + m.from}>{m.text}{m.html && <HtmlCard html={m.html} />}{m.goto && <button className="link" onClick={() => { go(m.goto.tab); setOpen(false); }}>{m.goto.label} →</button>}</div>
            ))}
            {busy && <div className="ai-m ai muted"><span className="typing"><i /><i /><i /></span></div>}
          </div>
          <div className="ai-chips">
            {['Make a B1 quiz on Present Perfect with answers', 'Plan a 40-minute A2 lesson about food', 'Write an IELTS-style Writing rubric', 'Make easier and harder versions of this task', 'Draft feedback on this anonymised essay'].map(c => (
              <button key={c} className="chip" onClick={() => send(c)} disabled={ctx.inTest}>{c}</button>
            ))}
          </div>
          <form className="ai-form" onSubmit={e => { e.preventDefault(); send(val); }}>
            <input id="ai-input" className="inp" value={val} onChange={e => setVal(e.target.value)} placeholder="Describe the material you need (no student names)" disabled={ctx.inTest} aria-label="Message the teacher assistant" />
            <Btn kind="p" icon="send" type="submit" disabled={ctx.inTest || busy || !val.trim()} aria-label="Send" />
          </form>
          </>}
        </div>
      )}
    </>
  );
}
// ============================================================
// 05 · DASHBOARD, MOCK TEST, LEARN, SMART REVIEW
// ============================================================
// Current calendar week in the user's local time, Monday first.
const WEEK_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEK_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
function currentWeek(now = new Date()) {
  const monday = addDays(now, -((now.getDay() + 6) % 7));
  const today = dkey(now);
  return WEEK_LETTERS.map((letter, i) => { const dt = addDays(monday, i), k = dkey(dt); return { k, letter, name: WEEK_NAMES[i], today: k === today, future: k > today }; });
}

function ActivityPanel({ u, compact = false, aside }: { u: User; compact?: boolean; aside?: any }) {
  const days = currentWeek().map(x => ({ ...x, n: x.future ? 0 : (u.activity[x.k] || 0) }));
  const max = Math.max(5, ...days.map(x => x.n)), wsum = days.reduce((a, b) => a + b.n, 0);
  const month = Array.from({ length: 35 }, (_, i) => { const dt = addDays(new Date(), i - 34); return { k: dkey(dt), n: u.activity[dkey(dt)] || 0, dt }; });
  const pad = (month[0].dt.getDay() + 6) % 7, msum = month.reduce((a, b) => a + b.n, 0), act = month.filter(x => x.n > 0).length;
  const bucket = (n: number) => n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4;
  const labelFor = (n: number) => n === 0 ? 'no tasks' : `${n} task${n === 1 ? '' : 's'}`;
  const week = (
    <div className={'card' + (compact ? ' week-compact' : '')}>
      <div className="card-head">
        <div><h3 className="h3">{compact ? 'Your weekly activity' : 'This week'}</h3>{!compact && <p className="muted small">{wsum} task{wsum === 1 ? '' : 's'} since Monday</p>}</div>
        {aside}
      </div>
        <div className="week" role="img" aria-label={`This week: ${days.map(x => `${x.name} ${x.n}`).join(', ')}`}>
          {days.map(x => (
            <div key={x.k} className={'wk ' + (x.today ? 'today ' : '') + (x.future ? 'future' : '')} tabIndex={0} aria-label={`${x.name} ${x.k}: ${labelFor(x.n)}`} title={`${x.name} ${x.k} · ${labelFor(x.n)}`}>
              <span className="num wk-n">{x.future ? '' : x.n}</span>
              <div className="wk-bar"><i style={{ height: x.future ? 0 : Math.max(x.n ? 7 : 2, (x.n / max) * 100) + '%' }} /></div>
              <span className="wk-d">{x.letter}</span>
            </div>
          ))}
        </div>
    </div>
  );
  if (compact) return week;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {week}
      <div className="card">
        <div className="card-head">
          <div><h3 className="h3">Last 35 days</h3><p className="muted small">{msum} tasks · {act} active day{act === 1 ? '' : 's'}</p></div>
        </div>
        <div className="heat" role="group" aria-label="Daily activity heat map, last 35 days">
          {Array.from({ length: pad }).map((_, i) => <span key={'p' + i} className="hm pad" aria-hidden="true" />)}
          {month.map(x => (
            <span key={x.k} className="hm" data-b={bucket(x.n)} role="img"
              aria-label={`${x.k}: ${labelFor(x.n)}`} title={`${x.k} · ${labelFor(x.n)}`} />
          ))}
        </div>
        <div className="heat-leg muted"><span>less</span>{[0, 1, 2, 3, 4].map(b => <span key={b} className="hm" data-b={b} aria-hidden="true" />)}<span>more</span></div>
      </div>
    </div>
  );
}

function BadgeSection({ u }: { u: User }) {
  const { s, me } = useApp();
  // Speaking homework is graded in the school database, so that badge also looks there (own profile only)
  const cls = useMyClassSpeaking(u.id === me.id && me.role === 'Student' && CLOUD_ON && CLERK_ON);
  const list = activeBadges().map(b => {
    const [c0, m] = b.prog(s, u), c = b.id === 'speak1' && cls && cls.scores.length ? m : c0;
    return { b, c, m, got: u.badges.indexOf(b.id) >= 0 || c >= m };
  });
  return (
    <Section title="Badges & goals" sub={`${list.filter(x => x.got).length} of ${list.length} earned`}>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {list.map(({ b, c, m, got }) => {
        return (
          <div key={b.id} className={'badge ' + (got ? 'got' : '')} aria-label={`${b.name}: ${got ? 'earned' : `${c} of ${m}`}`}>
            <span className="badge-i"><Ic n={got ? 'award' : 'lock'} s={16} /></span>
            <div className="min-w-0 grow">
              <b className="small">{b.name}</b>
              <div className="muted tiny mt-1">{b.desc}</div>
              {!got && <div className="mt-2"><Bar v={c} max={m} h={5} /><span className="muted tiny num">{c} / {m}</span></div>}
              {got && <span className="pill graded mt-2" style={{ minHeight: 20 }}>earned</span>}
            </div>
          </div>
        );
      })}
    </div>
    </Section>
  );
}

/** Speaking homework graded by a teacher in a school class (Supabase, read under Row Level Security). Only for the signed-in student's own scale. */
function useMyClassSpeaking(on: boolean): { scores: number[]; pending: number } | null {
  const { me } = useApp();
  const { session } = useSessionIfClerk();
  const [res, setRes] = useState<{ scores: number[]; pending: number } | null>(null);
  useEffect(() => {
    let live = true;
    if (!on || !session) { setRes(null); return; }
    (async () => {
      const c = await cloudClient(async () => await session.getToken()); if (!c) return;
      const pid = await myProfileId(c, me.clerkId || ''); if (!pid) return;
      const classes = await listClasses(c);
      const tasks = (await listAssignments(c, classes.map(x => x.id))).filter(t => t.kind === 'speaking');
      const subs = (await listSubmissions(c, tasks.map(t => t.id))).filter(x => x.student_id === pid);
      if (live) setRes({ scores: subs.filter(x => x.status === 'graded' && typeof x.score === 'number').map(x => x.score as number), pending: subs.filter(x => x.status === 'submitted').length });
    })().catch(() => { /* the scale falls back to local submissions */ });
    return () => { live = false; };
  }, [on, session && session.id, me.clerkId]);
  return res;
}
function SpeakingMeter({ id }: { id: string }) {
  const { s, me } = useApp();
  const local = speakingOf(s, id);
  const cls = useMyClassSpeaking(id === me.id && me.role === 'Student' && CLOUD_ON && CLERK_ON);
  const sp = (() => {
    if (!cls || (!cls.scores.length && !cls.pending)) return local;
    const localScores = s.subs.filter(x => x.student === id && x.status === 'graded').map(x => x.score);
    const all = [...localScores, ...cls.scores], pending = local.pending + cls.pending;
    return { score: all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : 0, graded: all.length, pending, status: all.length ? 'graded' : pending ? 'pending' : 'none' };
  })();
  const tone = sp.score >= 75 ? 'var(--good)' : sp.score >= 50 ? 'var(--l4)' : 'var(--accent)';
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 flex-wrap">
        <b className="num" style={{ font: '800 2rem/1 var(--font-display)' }}>{sp.score}<span className="muted small" style={{ fontWeight: 500 }}> / 100</span></b>
        <span className={'pill ' + sp.status}>{sp.status === 'graded' ? `${sp.graded} graded` : sp.status === 'pending' ? 'awaiting teacher' : 'not submitted'}</span>
      </div>
      <div className="mt-2"><Bar v={sp.score} max={100} h={10} tone={tone} /></div>
      <div className="meter-ticks"><span>0</span><span>50</span><span>100</span></div>
      <p className="muted tiny mt-1">Only a live teacher can change this scale. {' '}AI and auto-tests never do.</p>
      {sp.pending > 0 && <p className="muted tiny mt-1">{sp.pending} submission{sp.pending === 1 ? '' : 's'} still under review.</p>}
    </div>
  );
}

function streakStatus(me: User) {
  if (!me.lastDay || !me.streak) return { text: 'Complete one task today to start your streak.', tone: 'pending' };
  if (me.lastDay === todayKey()) return { text: 'Streak counted for today. Keep the rhythm going tomorrow.', tone: 'good' };
  if (me.lastDay === dkey(addDays(new Date(), -1))) return { text: 'Study today to extend your streak.', tone: 'pending' };
  if (me.freezes > 0) return { text: 'A day was missed. A freeze will save the streak at your next session.', tone: 'pending' };
  return { text: 'The streak will break at your next session: no freezes left.', tone: 'bad' };
}

function Dashboard() {
  const { me, s, d, go } = useApp();
  if (me.role !== 'Student') return <StaffHome />;
  const t = me.test, n = need(me.level), nxt = LEVELS[LI(me.level) + 1];
  const st = streakStatus(me);
  const lessons = LESSONS.filter(l => l.level === me.level);
  const nextLesson = lessons.find(l => l.items.some(i => !me.done[i])) || lessons[0];
  const nextDone = nextLesson ? nextLesson.items.filter(i => me.done[i]).length : 0;
  const sp = speakingOf(s, me.id);
  const today = me.activity[todayKey()] || 0;
  const weekXp = me.xpWeek;
  const lessonsDone = lessons.filter(l => l.items.every(i => me.done[i])).length;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const openItems = LESSONS.filter(l => LI(l.level) <= LI(me.level)).flatMap(l => l.items);
  const readingLeft = openItems.filter(id => ITEMS[id] && ['vocab', 'context', 'reading'].includes(ITEMS[id].skill) && !me.done[id]).length;
  const rec = me.mistakes.length >= 3
    ? { title: 'Review your mistakes', text: `${me.mistakes.length} questions you answered wrongly are waiting. A three-minute session fixes most of them.`, cta: 'Start review', to: 'review' }
    : sp.status === 'none'
      ? { title: 'Record a Speaking answer', text: `${me.placed ? `${me.level} task: ` : ''}${SPEAKING_PROMPTS[me.level]} Record yourself and use the self-check.`, cta: 'Open Speaking', to: 'speaking' }
      : readingLeft > 0
        ? { title: 'Practise words in context', text: `${readingLeft} Reading task${readingLeft === 1 ? '' : 's'} from your open levels are not done yet.`, cta: 'Open Learn', to: 'learn' }
        : me.mistakes.length > 0
          ? { title: 'Review your mistakes', text: `${me.mistakes.length} question${me.mistakes.length === 1 ? '' : 's'} left to master.`, cta: 'Start review', to: 'review' }
          : { title: nextLesson ? `Continue ${nextLesson.title}` : 'Browse all levels', text: 'Keep going with your current lesson.', cta: 'Open Learn', to: 'learn' };
  return (
    <div className="flex flex-col gap-6">
      {me.application && me.application.status === 'pending' && (
        <div className="card hintbox"><Ic n="clock" s={17} /><TeacherAccessNote /></div>
      )}

      <section className="home-hero" aria-label="Continue learning">
        <div className="home-greet">
          <h1 className="h1">{greeting}, {me.name.split(' ')[0]}</h1>
          <p>Keep going — you're doing great!</p>
          {!me.placed && <LevelPrompt />}
          {me.placed && t && t.status === 'running' && <button className="home-test" onClick={() => go('test')}>{t ? `Continue your placement test · ${t.answers.length} answered` : 'Take the placement test to find your level'} <Ic n="arrowR" s={13} /></button>}
        </div>
        <div className="card home-continue">
          <div className="min-w-0 grow">
            {me.placed && <span className="lv-pill">{me.level} Level</span>}
            <h2 className="h2 mt-2">Continue learning</h2>
            <p className="muted small">{nextLesson ? (me.placed ? `${me.level} · ${nextLesson.title}` : nextLesson.title) : 'Choose your next lesson in Learn'}</p>
            <div className="home-progress"><Bar v={lessonsDone} max={lessons.length || 1} h={8} /><span className="num">{lessonsDone} / {lessons.length} lessons</span></div>
          </div>
          <Btn kind={me.placed ? 'p' : undefined} className="btn-lg btn-pill flex-none" onClick={() => go('learn')}>Continue <Ic n="arrowR" s={16} /></Btn>
        </div>
        <div className="home-pair">
          <button className="card home-mini" onClick={() => go('review')}>
            <Ic n="refresh" s={24} />
            <span className="min-w-0"><b>Review</b><span className="muted tiny">Revise your mistakes.{me.mistakes.length ? ` ${me.mistakes.length} waiting.` : ''}</span>
              <span className="home-link">Start review <Ic n="arrowR" s={13} /></span></span>
          </button>
          <button className="card home-mini home-library" onClick={() => go('library')}>
            <Ic n="book" s={24} />
            <span className="min-w-0"><b>Your Library</b><span className="muted tiny">{READER_BOOKS.length} books to read online and {BOOKS.length} textbook study plans, A1 to C2.</span>
              <span className="home-link">Open the library <Ic n="arrowR" s={13} /></span></span>
          </button>
        </div>
      </section>

      <div className="home-row">
        <ActivityPanel u={me} compact aside={
          <div className="home-stats">
            <span><Ic n="flame" s={16} /><span><span className="muted tiny">Streak</span><b className="num">{me.streak} day{me.streak === 1 ? '' : 's'}</b></span></span>
            <span><Ic n="star" s={16} /><span><span className="muted tiny">XP to spend</span><b className="num">{me.xp}</b><span className="muted tiny num">{me.xpAll} earned in total</span></span></span>
            <button className="home-freeze" onClick={() => d({ type: 'buyFreeze' })} disabled={me.xp < 100} title={st.text}>Freeze · 100 XP{me.freezes ? ` (${me.freezes})` : ''}</button>
          </div>
        } />
        <div className="home-next">
          <Ic n="book" s={22} />
          <h3 className="h3">{rec.title}</h3>
          <p className="small">{rec.text}</p>
          <button className="home-link" onClick={() => go(rec.to)}>{rec.cta} <Ic n="arrowR" s={13} /></button>
        </div>
      </div>

    </div>
  );
}

// ---------- Teacher data from the school database ----------
type SchoolMember = Member & { class_id: string };
type SchoolData = { sb: any; pid: string; classes: SchoolClass[]; members: SchoolMember[]; tasks: Assignment[]; subs: Submission[] };
type Homework = HomeworkState & { cls: string };
type SchoolPending = { id: string; student: string; title: string; kind: 'writing' | 'speaking'; cls: string; at: string };
type SchoolSummary = { work: Homework[]; students: number; classes: number; pending: SchoolPending[]; graded: number; avg: number };
// CLERK_ON is fixed when the page loads, so the same hook runs on every render; without Clerk there is no provider to ask.
export const useSessionIfClerk: () => { session: any } = CLERK_ON ? (useSession as any) : () => ({ session: null });
/** Reads the page again every few seconds and when the tab comes back, so homework set, handed in or graded on another computer
 *  appears without a reload. Quiet: a failed background read keeps what is on the screen; the next one tries again. */
function useAutoRefresh(read: () => Promise<unknown>, on: boolean, ms = 8000) {
  const f = useRef(read); f.current = read;
  useEffect(() => {
    if (!on) return;
    let busy = false;
    const tick = () => { if (busy || document.visibilityState !== 'visible') return; busy = true; f.current().catch(() => { /* keep the last good data */ }).finally(() => { busy = false; }); };
    const h = window.setInterval(tick, ms);
    document.addEventListener('visibilitychange', tick);
    return () => { window.clearInterval(h); document.removeEventListener('visibilitychange', tick); };
  }, [on, ms]);
}
/** For a signed-in teacher with the school database connected: the teacher's own (not archived) classes, their students,
 *  homework and handed-in work, read from Supabase under Row Level Security. Nothing is generated or kept in the browser. */
function useSchoolData(on: boolean): { data: SchoolData | null; err: string; reload: () => Promise<void> } {
  const { me } = useApp();
  const { session } = useSessionIfClerk();
  const [data, setData] = useState<SchoolData | null>(null);
  const [err, setErr] = useState('');
  const live = useRef(true);
  const load = useCallback(async () => {
    if (!on || !session) return;
    const c = await cloudClient(async () => await session.getToken()); if (!c) return;
    await ensureProfile(c, { id: me.id, clerkId: me.clerkId, name: me.name, level: me.level, placed: me.placed });
    const pid = await myProfileId(c, me.clerkId || '');
    const classes = (await listClasses(c)).filter(x => x.teacher_id === pid && !x.archived);
    const members = (await Promise.all(classes.map(async x => (await listMembers(c, x.id)).map(m => ({ ...m, class_id: x.id }))))).flat();
    const tasks = await listAssignments(c, classes.map(x => x.id));
    const subs = await listSubmissions(c, tasks.map(x => x.id));
    if (live.current) { setData({ sb: c, pid, classes, members, tasks, subs }); setErr(''); }
  }, [on, session && session.id, me.clerkId]);
  useEffect(() => { live.current = true; load().catch(e => live.current && setErr(friendly(e))); return () => { live.current = false; }; }, [load]);
  useAutoRefresh(load, on && !!data);
  return { data, err, reload: async () => { try { await load(); } catch (e) { setErr(friendly(e)); } } };
}
function summarise(d: SchoolData): SchoolSummary {
  const names: Record<string, string> = {}; d.members.forEach(m => { names[m.student_id] = m.name; });
  const task: Record<string, Assignment> = {}; d.tasks.forEach(t => { task[t.id] = t; });
  const cname: Record<string, string> = {}; d.classes.forEach(x => { cname[x.id] = x.name; });
  const graded = d.subs.filter(x => x.status === 'graded');
  const scored = graded.filter(x => typeof x.score === 'number');
  const pending = d.subs.filter(x => x.status === 'submitted' && task[x.assignment_id])
    .sort((a, b) => a.submitted_at < b.submitted_at ? -1 : 1)
    .map(x => ({ id: x.id, student: names[x.student_id] || 'Student', title: task[x.assignment_id].title, kind: task[x.assignment_id].kind, cls: cname[task[x.assignment_id].class_id] || '', at: x.submitted_at }));
  return { work: homeworkState(d.tasks, d.members, d.subs).map(w => ({ ...w, cls: cname[w.class_id] || '' })), students: new Set(d.members.map(m => m.student_id)).size, classes: d.classes.length, pending, graded: graded.length,
    avg: scored.length ? Math.round(scored.reduce((a, b) => a + (b.score as number), 0) / scored.length) : 0 };
}
function useSchoolSummary(on: boolean): { sum: SchoolSummary | null; err: string } {
  const { data, err } = useSchoolData(on);
  return { sum: data ? summarise(data) : null, err };
}
const schoolTeacher = (me: User) => me.role === 'Teacher' && CLOUD_ON && CLERK_ON;
const runFor = (reload: () => Promise<void>, setErr: (e: string) => void, setNote: (e: string) => void): Run => async (f, ok) => {
  setErr(''); setNote('');
  try { await f(); await reload(); if (ok) setNote(ok); } catch (e) { setErr(friendly(e)); }
};

/** Speaking review from the school database: recordings handed in for the teacher's classes, played through short-lived
 *  signed links from the private bucket (the database only lets the class teacher sign them). */
function SchoolSpeaking() {
  const { data, err, reload } = useSchoolData(true);
  const [e2, setE2] = useState(''); const [note, setNote] = useState('');
  const run = runFor(reload, setE2, setNote);
  const sub = 'Recordings your students handed in for Speaking homework. Listen, give a score and a comment; the student sees them in Classes.';
  if (err) return <Page eyebrow="Teacher" title="Speaking review" subtitle={sub}><div className="card" role="alert"><b>Could not load your classes.</b> <span className="muted">{err}</span></div></Page>;
  if (!data) return <Page eyebrow="Teacher" title="Speaking review" subtitle={sub}><div className="card muted">Loading your classes…</div></Page>;
  const task: Record<string, Assignment> = {}; data.tasks.forEach(t => { task[t.id] = t; });
  const name = (id: string) => (data.members.find(m => m.student_id === id) || { name: 'Student' }).name;
  const cls = (id: string) => (data.classes.find(c => c.id === id) || { name: '' }).name;
  const speak = data.subs.filter(x => task[x.assignment_id] && task[x.assignment_id].kind === 'speaking').sort((a, b) => a.submitted_at < b.submitted_at ? 1 : -1);
  const todo = speak.filter(x => x.status === 'submitted'), done = speak.filter(x => x.status === 'graded');
  const item = (x: Submission) => {
    const t = task[x.assignment_id];
    return (
      <div key={x.id} className="flex flex-col gap-1">
        <span className="muted tiny">{t.title} · {cls(t.class_id)}{x.duration_seconds ? ` · ${Math.round(x.duration_seconds)} s` : ''}</span>
        <ReviewItem sb={data.sb} sub={x} who={name(x.student_id)} late={!!t.due_at && x.submitted_at > t.due_at} run={run} />
      </div>
    );
  };
  return (
    <Page eyebrow="Teacher" title="Speaking review" subtitle={sub}>
      {e2 && <div className="card" role="alert" style={{ borderColor: 'var(--bad)' }}><b>Could not complete this.</b> <span className="muted">{e2}</span></div>}
      {note && <div className="card" role="status"><span className="pill graded">{note}</span></div>}
      <Section title={`To review (${todo.length})`}>
        {todo.length ? <div className="flex flex-col gap-3">{todo.map(item)}</div>
          : <div className="card"><Empty icon="check" title="Nothing to review" text={data.classes.length ? 'New recordings from your classes appear here.' : 'Create a class in Classes and set a Speaking homework.'} /></div>}
      </Section>
      <Section title={`Graded (${done.length})`}>
        {done.length ? <div className="flex flex-col gap-3">{done.map(item)}</div> : <div className="card"><Empty icon="mic" title="No graded recordings yet" text="Recordings you grade stay here." /></div>}
      </Section>
    </Page>
  );
}

/** Student database from the school database: only students who joined one of the teacher's classes. */
function SchoolStudentDb() {
  const { data, err } = useSchoolData(true);
  const [q, setQ] = useState('');
  const sub = 'Students in your classes, their level and homework results. Only students who joined your classes with the code appear here.';
  if (err) return <Page eyebrow="Teacher" title="Student database" subtitle={sub}><div className="card" role="alert"><b>Could not load your classes.</b> <span className="muted">{err}</span></div></Page>;
  if (!data) return <Page eyebrow="Teacher" title="Student database" subtitle={sub}><div className="card muted">Loading your classes…</div></Page>;
  const task: Record<string, Assignment> = {}; data.tasks.forEach(t => { task[t.id] = t; });
  const rows = data.members.map(m => {
    const tasks = data.tasks.filter(t => t.class_id === m.class_id);
    const mine = data.subs.filter(x => x.student_id === m.student_id && task[x.assignment_id] && task[x.assignment_id].class_id === m.class_id);
    const scored = mine.filter(x => typeof x.score === 'number');
    const last = mine.map(x => x.submitted_at).sort().pop() || '';
    return { m, cls: (data.classes.find(c => c.id === m.class_id) || { name: '' }).name, total: tasks.length, handed: mine.length,
      avg: scored.length ? Math.round(scored.reduce((a, b) => a + (b.score as number), 0) / scored.length) : null, last };
  });
  const shown = rows.filter(r => !q.trim() || (r.m.name + ' ' + r.cls).toLowerCase().includes(q.trim().toLowerCase()));
  const perClass = data.classes.map(c => {
    const ts = data.tasks.filter(t => t.class_id === c.id), ms = data.members.filter(m => m.class_id === c.id);
    const ss = data.subs.filter(x => task[x.assignment_id] && task[x.assignment_id].class_id === c.id);
    const sc = ss.filter(x => typeof x.score === 'number');
    return { c, students: ms.length, tasks: ts.length, rate: ts.length && ms.length ? Math.round(100 * ss.length / (ts.length * ms.length)) : null,
      avg: sc.length ? Math.round(sc.reduce((a, b) => a + (b.score as number), 0) / sc.length) : null };
  });
  function exportCsv() {
    const esc = (v: any) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const lines = [['Student', 'Class', 'Level', 'Handed in', 'Homework set', 'Average score', 'Last hand-in'].map(esc).join(',')]
      .concat(rows.map(r => [r.m.name, r.cls, r.m.level || '', r.handed, r.total, r.avg ?? '', r.last ? new Date(r.last).toLocaleDateString('en-GB') : ''].map(esc).join(',')));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = 'levelup-students.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  return (
    <Page eyebrow="Teacher" title="Student database" subtitle={sub} actions={rows.length ? <Btn icon="download" onClick={exportCsv}>Export CSV</Btn> : undefined}>
      {perClass.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{perClass.map(p => (
        <div key={p.c.id} className="card flex flex-col gap-1">
          <b>{p.c.name}{p.c.level ? ' · ' + p.c.level : ''}</b>
          <span className="muted small">{`Students: ${p.students} · homework: ${p.tasks}`}</span>
          <span className="small">Handed in: <b>{p.rate === null ? '—' : p.rate + '%'}</b> · Average score: <b>{p.avg === null ? '—' : p.avg + ' / 100'}</b></span>
        </div>))}</div>}
      <div className="card flex flex-col gap-3">
        <input className="inp" value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name or class" aria-label="Search students" />
        {!rows.length ? <Empty icon="users" title="No students yet" text={data.classes.length ? 'Share the class code from Classes; students appear here when they join.' : 'Create a class in Classes first.'} /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="tbl tbl-stack">
              <thead><tr><th>Student</th><th>Class</th><th>Level</th><th>Handed in</th><th>Average</th><th>Last hand-in</th></tr></thead>
              <tbody>{shown.map(r => (
                <tr key={r.m.student_id + r.m.class_id}><td data-label="Student"><b>{r.m.name}</b></td><td data-label="Class">{r.cls}</td><td data-label="Level">{r.m.level ? <LvChip l={r.m.level as Level} /> : <span className="muted">not tested</span>}</td>
                  <td data-label="Handed in" className="num">{r.handed} / {r.total}</td><td data-label="Average" className="num">{r.avg === null ? '—' : r.avg}</td><td data-label="Last hand-in" className="muted small">{r.last ? new Date(r.last).toLocaleDateString('en-GB') : '—'}</td></tr>))}
              </tbody>
            </table>
          </div>)}
        <p className="muted tiny">Levels come from each student's own placement test or progress. Scores are the ones you gave in Classes.</p>
      </div>
    </Page>
  );
}

// ---------- Teacher access that is not turned on yet ----------
/** Shown to an account that asked for teacher access at sign-up. The request is not delivered anywhere automatically
 *  (roles are set only in Clerk by the administrator), so the note says what the teacher has to do. */
function TeacherAccessNote() {
  const { me } = useApp();
  return (
    <div><b className="small">Teacher access is not turned on yet</b>
      <div className="muted small">Until then this is a student account and you cannot create classes. Ask the LEVEL UP administrator to turn it on{me.email ? <> for <b>{me.email}</b></> : null}, then reload this page.</div></div>
  );
}

// ---------- Staff home ----------
/** What a teacher asks first in the morning: who has not handed in, what waits for a grade, what is due tomorrow. */
function TeacherToday({ sum }: { sum: SchoolSummary }) {
  const { go } = useApp();
  const late = sum.work.filter(w => w.late && w.missing.length), soon = sum.work.filter(w => w.tomorrow);
  const names = (w: Homework) => w.missing.slice(0, 3).join(', ') + (w.missing.length > 3 ? ` +${w.missing.length - 3}` : '');
  const row = (icon: string, title: string, n: number, none: string, lines: { id: string; a: string; b: string }[]) => (
    <button className="row text-left today-row" onClick={() => go('classes')}>
      <span className="empty-ico" style={{ width: 30, height: 30, flexShrink: 0 }}><Ic n={icon} s={14} /></span>
      <span className="min-w-0 grow"><b className="small block">{title}</b>
        {n === 0 ? <span className="muted tiny block">{none}</span> : lines.slice(0, 3).map(l => <span key={l.id} className="tiny block"><span translate="no">{l.a}</span><span className="muted"> · </span><span className="muted" translate="no">{l.b}</span></span>)}
        {lines.length > 3 && <span className="muted tiny block">{`and ${lines.length - 3} more`}</span>}</span>
      <span className="h2 num" style={{ flexShrink: 0 }}>{n}</span>
    </button>
  );
  return (
    <div className="card flex flex-col gap-1" aria-label="Today">
      <h2 className="h2 mb-1">Today</h2>
      {row('warn', 'Not handed in on time', late.reduce((a, w) => a + w.missing.length, 0), 'Everyone handed in the homework that is due.', late.map(w => ({ id: w.id, a: `${w.title} (${w.cls})`, b: names(w) })))}
      {row('file', 'Waiting for your grade', sum.pending.length, 'Nothing to review', sum.pending.map(x => ({ id: x.id, a: x.student, b: `${x.title} (${x.cls})` })))}
      {row('clock', 'Due tomorrow', soon.length, 'No homework is due tomorrow.', soon.map(w => ({ id: w.id, a: `${w.title} (${w.cls})`, b: `${w.students - w.missing.length} / ${w.students}` })))}
    </div>
  );
}
function StaffHome() {
  const { me, s, go } = useApp();
  const school = schoolTeacher(me);
  const { sum, err: schoolErr } = useSchoolSummary(school);
  const students = (Object.values(s.users) as User[]).filter(u => u.role === 'Student');
  const pend = s.subs.filter((x: Sub) => x.teacher === me.id && x.status === 'pending');
  const graded = s.subs.filter((x: Sub) => x.teacher === me.id && x.status === 'graded');
  const open = s.reports.filter((r: Report) => r.status === 'open');
  const photos = students.filter(u => u.avatar && u.avatar.kind === 'image' && u.avatar.status === 'pending');
  const apps = pendingApps(s);
  const requests = useTeacherRequests(CLERK_ON && me.role === 'Admin');
  const waiting = CLERK_ON ? (requests.list ? requests.list.length : requests.err ? '—' : '…') : apps.length;
  const avg = graded.length ? Math.round(graded.reduce((a, b) => a + b.score, 0) / graded.length) : 0;
  const tile = (label: string, v: any, icon: string, sub?: string) => (
    <div className="card kpi"><span className="kpi-label"><Ic n={icon} s={14} />{label}</span><span className="kpi-value">{v}{sub && <small> {sub}</small>}</span></div>
  );
  const quick = (label: string, text: string, icon: string, tab: string, action: string) => (
    <button className="card flex flex-col gap-2 text-left" onClick={() => go(tab)} style={{ cursor: 'pointer' }}>
      <span className="empty-ico"><Ic n={icon} s={18} /></span>
      <b>{label}</b><span className="muted small">{text}</span>
      <span className="link">{action} →</span>
    </button>
  );
  return (
    <Page eyebrow="Staff overview" title={`${me.role} console`} subtitle={`Signed in as ${me.name}. Everything that needs your attention is one click away.`}>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {me.role === 'Teacher' && school && <>{tile('Awaiting review', sum ? sum.pending.length : '…', 'file', sum && sum.pending.length === 1 ? 'submission' : 'submissions')}{tile('Graded', sum ? sum.graded : '…', 'check')}{tile('Average grade', sum ? (sum.avg || '—') : '…', 'chart', sum && sum.avg ? '/ 100' : '')}{tile('Students', sum ? sum.students : '…', 'users', sum ? `in ${sum.classes} ${sum.classes === 1 ? 'class' : 'classes'}` : '')}</>}
        {me.role === 'Teacher' && !school && <>{tile('Awaiting review', pend.length, 'mic', 'submissions')}{tile('Graded by me', graded.length, 'check')}{tile('Average grade', avg || '—', 'chart', avg ? '/ 100' : '')}{tile('Students here', students.length, 'users')}</>}
        {me.role === 'Moderator' && <>{tile('Open reports', open.length, 'flag')}{tile('Photos pending', photos.length, 'image')}{tile('Hidden posts', s.posts.filter((p: Post) => p.hidden).length, 'eyeoff')}{tile('Students', students.length, 'users')}</>}
        {me.role === 'Admin' && <>{tile('Applications', waiting, 'file', 'pending')}{tile('Open reports', open.length, 'flag')}{tile('Users', Object.keys(s.users).length, 'users')}{tile('Tasks completed', students.reduce((a, b) => a + b.tasksAll, 0), 'bolt')}</>}
      </div>

      {school && sum && sum.classes > 0 && <TeacherToday sum={sum} />}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card flex flex-col gap-3">
          <div className="card-head"><h2 className="h2">{me.role === 'Teacher' ? (school ? 'Homework to review' : 'Speaking queue') : me.role === 'Moderator' ? 'Reports needing a decision' : 'Teacher applications'}</h2>
            <span className="pill pending">{me.role === 'Teacher' ? `${school ? (sum ? sum.pending.length : '…') : pend.length} waiting` : me.role === 'Moderator' ? `${open.length} open` : `${waiting} pending`}</span></div>
          {school && schoolErr && <div className="muted small" role="alert">Could not load your classes: {schoolErr}</div>}
          {school && !schoolErr && !sum && <div className="muted small">Loading your classes…</div>}
          {school && sum && (sum.pending.length ? (
            <div className="flex flex-col gap-2">
              {sum.pending.slice(0, 4).map(x => (
                <button key={x.id} className="row text-left" style={{ width: '100%', flexWrap: 'nowrap' }} onClick={() => go('classes')}>
                  <span className="empty-ico" style={{ width: 30, height: 30, flexShrink: 0 }}><Ic n={x.kind === 'speaking' ? 'mic' : 'file'} s={14} /></span>
                  <span className="min-w-0 grow"><b className="small truncate block">{x.student}</b><span className="muted tiny block truncate">{x.title} · {x.cls}</span></span>
                  <span className="muted tiny" style={{ flexShrink: 0 }}>{timeAgo(new Date(x.at).getTime())}</span>
                </button>
              ))}
            </div>
          ) : <Empty icon="check" title="Nothing to review" text={sum.classes ? 'Handed-in homework from your classes appears here.' : 'Create a class in Classes and share its code with your students.'} />)}
          {me.role === 'Teacher' && !school && (pend.length ? (
            <div className="flex flex-col gap-2">
              {pend.slice(0, 4).map((x: Sub) => (
                <button key={x.id} className="row text-left" style={{ width: '100%' }} onClick={() => go('speaking')}>
                  <Avatar u={s.users[x.student]} size={30} /><b className="small truncate">{dname(s.users[x.student])}</b><LvChip l={x.level} /><span className="muted tiny grow">{timeAgo(x.t)}</span>
                </button>
              ))}
            </div>
          ) : <Empty icon="check" title="Queue is clear" text="New Speaking submissions will appear here." />)}
          {(me.role === 'Moderator') && (open.length ? (
            <div className="flex flex-col gap-2">
              {open.slice(0, 4).map((r: Report) => (
                <button key={r.id} className="row text-left" style={{ width: '100%' }} onClick={() => go('moderation')}>
                  <span className="empty-ico" style={{ width: 30, height: 30 }}><Ic n="flag" s={14} /></span>
                  <span className="min-w-0 grow"><b className="small">{r.reason}</b><span className="muted tiny block truncate">{r.kind} · from {s.users[r.by] ? dname(s.users[r.by]) : 'unknown'}</span></span>
                  <span className="muted tiny">{timeAgo(r.t)}</span>
                </button>
              ))}
            </div>
          ) : <Empty icon="check" title="No open reports" text="The wall is calm right now." />)}
          {me.role === 'Admin' && CLERK_ON && (requests.err ? <p className="muted small" role="alert">{requests.err}</p>
            : !requests.list ? <p className="muted small">Loading requests…</p>
              : requests.list.length ? requests.list.slice(0, 4).map(x => (
                <button key={x.id} className="row text-left" style={{ width: '100%', flexWrap: 'nowrap' }} onClick={() => go('admin')}>
                  <span className="min-w-0 grow"><b className="small truncate block">{x.name}</b><span className="muted tiny block truncate">{x.email}</span></span><span className="muted tiny" style={{ flexShrink: 0 }}>{timeAgo(x.at)}</span>
                </button>
              )) : <Empty icon="check" title="No requests waiting" text="People who choose “Teacher” at sign-up appear here." />)}
          {me.role === 'Admin' && !CLERK_ON && (apps.length ? (
            <div className="flex flex-col gap-2">
              {apps.slice(0, 4).map((u: User) => (
                <button key={u.id} className="row text-left" style={{ width: '100%' }} onClick={() => go('admin')}>
                  <Avatar u={u} size={30} /><span className="min-w-0 grow"><b className="small truncate">{u.name}</b><span className="muted tiny block">{u.application!.subject} · {u.application!.years} yr</span></span>
                  <span className="muted tiny">{timeAgo(u.application!.t)}</span>
                </button>
              ))}
            </div>
          ) : <Empty icon="check" title="No applications waiting" text="New teacher applications appear here." />)}
          <div className="mt-auto pt-1">
            <Btn kind="p" onClick={() => go(me.role === 'Teacher' ? (school ? 'classes' : 'speaking') : me.role === 'Admin' ? 'admin' : 'moderation')}>Open {me.role === 'Teacher' ? (school ? 'classes' : 'review queue') : me.role === 'Admin' ? 'administration' : 'moderation'}</Btn>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {me.role === 'Teacher' && <>
            {quick('Student database', 'Levels, test breakdowns and Speaking grades.', 'db', 'database', 'Open database')}
            {quick('Material review', 'Check topics, stories and mock exams before students use them.', 'test', 'materials', 'Open the list')}
            {SOCIAL_ON && quick('Wall', 'Share a reminder with your students.', 'feed', 'feed', 'Open wall')}
          </>}
          {me.role === 'Moderator' && <>
            {quick('Profiles', 'Approve uploaded photos, reset nicknames.', 'image', 'moderation', 'Review profiles')}
            {quick('Content', 'Hide, restore or delete posts and comments.', 'feed', 'moderation', 'Review content')}
          </>}
          {me.role === 'Admin' && <>
            {quick('Student database', 'Search, inspect and export student records.', 'db', 'database', 'Open database')}
            {quick('Moderation', 'Reports, profiles, content and restrictions.', 'shield', 'moderation', 'Open moderation')}
          </>}
          {me.role !== 'Admin' ? quick('Profile', me.role === 'Teacher' ? 'Your public teacher profile and activity.' : 'Your public profile and activity.', 'user', 'profile', 'Open profile') : quick('Telemetry', 'Live request rate and p95 latency.', 'chart', 'admin', 'Open administration')}
        </div>
      </div>

      {me.role !== 'Teacher' && <div className="card">
        <div className="card-head"><h2 className="h2">Recent platform activity</h2><button className="link small" onClick={() => go(me.role === 'Admin' ? 'admin' : 'moderation')}>Audit log</button></div>
        {s.audit.length ? <div>{s.audit.slice(0, 6).map((a: any, i: number) => <div key={i} className="audit-row"><time>{timeAgo(a.t)}</time><span>{a.text}</span></div>)}</div>
          : <p className="muted small">No staff activity recorded yet. Actions on reports, profiles and roles are logged here.</p>}
      </div>}
    </Page>
  );
}

// ============================================================
// MOCK TEST
// ============================================================
// ---------- Tests: placement test (adaptive, A1–C2) and mock exams ----------
function CefrChip({ l, big = false }: { l: string; big?: boolean }) {
  return <span className={'lv' + (big ? ' big' : '')} data-l={l === 'C2' ? 'C1' : l}>{l}</span>;
}
const ACCENT_NAME: Record<string, string> = { 'en-GB': 'British', 'en-US': 'American', 'en-AU': 'Australian' };
function wordsIn(t: string) { return (t.match(/[A-Za-z’']+/g) || []).length; }
function fmtClock(sec: number) { const a = Math.abs(sec); return `${sec < 0 ? '−' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`; }
function useCountdown(minutes: number) {
  const [left, setLeft] = useState(minutes * 60);
  useEffect(() => { const t = setInterval(() => setLeft(x => x - 1), 1000); return () => clearInterval(t); }, []);
  return left;
}

// Listening audio is read aloud by the browser's speech engine from original LEVEL UP
// scripts, using British English voices when installed.
// Novelty and low-quality system voices that sound robotic; never used for listening tasks.
const NOVELTY_VOICE = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|ralph|fred|junior|kathy|grandma|grandpa|rocko|shelley|eddy|flo|reed|sandy)\b|compact|espeak/i;
// Higher score = more natural: neural/online voices (Edge "Natural", Chrome "Google", Apple Premium/Enhanced) first.
function voiceScore(v: SpeechSynthesisVoice) {
  const n = v.name;
  return (/natural|neural|online/i.test(n) ? 40 : 0) + (/premium/i.test(n) ? 35 : 0) + (/enhanced/i.test(n) ? 25 : 0) + (/^google/i.test(n) ? 20 : 0)
    + (/siri/i.test(n) ? 15 : 0) + (v.localService ? 0 : 5) + (/^(daniel|samantha|karen|moira|serena|arthur|martha|catherine|gordon|aaron|nicky)\b/i.test(n) ? 8 : 0);
}
function englishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang));
  const good = all.filter(v => !NOVELTY_VOICE.test(v.name));
  return (good.length ? good : all).slice().sort((a, b) => voiceScore(b) - voiceScore(a));
}
// Pre-rendered listening audio: every script line is voiced in advance with Kokoro-82M (open neural TTS,
// Apache-2.0) by scripts/listening-audio.mjs, so every learner hears the same natural voices. If the files for
// a script are missing (new content not rendered yet) the player falls back to the browser's speech engine.
const LISTEN_BASE = import.meta.env.BASE_URL + 'audio/listen/';
function ListenPlayer(props: { script: Line[]; maxPlays?: number; onUnavailable?: () => void }) {
  const { script, maxPlays = 2 } = props;
  const key = useMemo(() => scriptKey(script), [script]);
  const [mode, setMode] = useState<'check' | 'files' | 'tts'>('check');
  const [plays, setPlays] = useState(0);
  const [line, setLine] = useState(-1);
  const audio = useRef<HTMLAudioElement | null>(null);
  const gap = useRef<any>(null);
  useEffect(() => {
    const a = new Audio(); a.preload = 'auto'; audio.current = a;
    const ok = () => setMode(m => m === 'check' ? 'files' : m), bad = () => setMode(m => m === 'check' ? 'tts' : m);
    a.addEventListener('canplaythrough', ok, { once: true }); a.addEventListener('loadedmetadata', ok, { once: true }); a.addEventListener('error', bad, { once: true });
    a.src = `${LISTEN_BASE}${key}-0.m4a`; a.load();
    const t = setTimeout(bad, 8000);
    return () => { clearTimeout(t); clearTimeout(gap.current); a.pause(); a.removeAttribute('src'); a.load(); audio.current = null; };
  }, [key]);
  function playFrom(i: number) {
    const a = audio.current; if (!a) return;
    if (i >= script.length) { setLine(-1); return; }
    setLine(i);
    a.onended = () => { gap.current = setTimeout(() => playFrom(i + 1), script[i + 1] && script[i + 1].speaker !== script[i].speaker ? 350 : 200); };
    a.onerror = () => { setLine(-1); setMode('tts'); };
    a.src = `${LISTEN_BASE}${key}-${i}.m4a`;
    a.play().catch(() => setLine(-1));
  }
  if (mode === 'tts') return <TtsPlayer {...props} />;
  const playing = line >= 0;
  const speakers = Array.from(new Set(script.map(l => l.speaker)));
  const accents = Array.from(new Set(script.map(l => l.accent)));
  return (
    <div className="listen-box" data-ai-generated="true" data-ai-model="Kokoro-82M" aria-label="AI-generated audio">
      <span className="pill" title="Voiced by an AI speech model (Kokoro-82M)">AI voice</span>
      <Btn kind={plays === 0 ? 'p' : 'g'} icon="play" disabled={mode === 'check' || playing || plays >= maxPlays}
        onClick={() => { if (playing || plays >= maxPlays) return; setPlays(p => p + 1); playFrom(0); }}>
        {mode === 'check' ? 'Preparing audio…' : playing ? 'Playing…' : plays === 0 ? 'Play recording' : plays < maxPlays ? 'Play again' : 'No plays left'}
      </Btn>
      <span className="muted tiny">
        {playing ? `Speaking: ${script[line].speaker}` : `${maxPlays - plays} of ${maxPlays} plays left`} · {speakers.length} speaker{speakers.length === 1 ? '' : 's'} · {accents.map(a => ACCENT_NAME[a]).join(', ')} English · AI-generated British voices, not human recordings
      </span>
    </div>
  );
}
function TtsPlayer({ script, maxPlays = 2, onUnavailable }: { script: Line[]; maxPlays?: number; onUnavailable?: () => void }) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(englishVoices());
  const [checked, setChecked] = useState(false);
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [line, setLine] = useState(-1);
  useEffect(() => {
    if (!supported) { setChecked(true); return; }
    const h = () => setVoices(englishVoices());
    window.speechSynthesis.addEventListener('voiceschanged', h);
    const t = setTimeout(() => { h(); setChecked(true); }, 1500);
    return () => { window.speechSynthesis.removeEventListener('voiceschanged', h); clearTimeout(t); window.speechSynthesis.cancel(); };
  }, []);
  const speakers = Array.from(new Set(script.map(l => l.speaker)));
  const accents = Array.from(new Set(script.map(l => l.accent)));
  const has = (acc: string) => voices.some(v => v.lang.replace('_', '-').toLowerCase() === acc.toLowerCase());
  const missing = accents.filter(a => !has(a));
  const unavailable = !supported || (checked && voices.length === 0);
  function voiceFor(l: Line) {
    const exact = voices.filter(v => v.lang.replace('_', '-').toLowerCase() === l.accent.toLowerCase());
    const pool = exact.length ? exact : voices;
    return pool.length ? pool[speakers.indexOf(l.speaker) % pool.length] : null;
  }
  function play() {
    if (!supported || playing || plays >= maxPlays) return;
    const synth = window.speechSynthesis; synth.cancel();
    setPlaying(true); setPlays(p => p + 1);
    script.forEach((l, i) => {
      const u = new SpeechSynthesisUtterance(l.text);
      const v = voiceFor(l); if (v) u.voice = v;
      u.lang = l.accent; u.rate = 0.95;
      u.onstart = () => setLine(i);
      if (i === script.length - 1) { u.onend = () => { setPlaying(false); setLine(-1); }; u.onerror = () => { setPlaying(false); setLine(-1); }; }
      synth.speak(u);
    });
  }
  if (unavailable) {
    return (
      <div className="listen-box">
        <span className="small"><b>Audio is not available in this browser.</b> <span className="muted">Listening questions cannot be assessed here.</span></span>
        {onUnavailable && <Btn className="btn-sm" onClick={onUnavailable}>Skip listening questions</Btn>}
      </div>
    );
  }
  return (
    <div className="listen-box" data-ai-generated="true" data-ai-model="device-speech-synthesis" aria-label="Synthesised audio">
      <span className="pill" title="Read aloud by your device's speech synthesis">Synthetic voice</span>
      <Btn kind={plays === 0 ? 'p' : 'g'} icon="play" onClick={play} disabled={playing || plays >= maxPlays || !checked}>
        {!checked ? 'Preparing audio…' : playing ? 'Playing…' : plays === 0 ? 'Play recording' : plays < maxPlays ? 'Play again' : 'No plays left'}
      </Btn>
      <span className="muted tiny">
        {playing && line >= 0 ? `Speaking: ${script[line].speaker}` : `${maxPlays - plays} of ${maxPlays} plays left`} · {speakers.length} speaker{speakers.length === 1 ? '' : 's'} · {accents.map(a => ACCENT_NAME[a]).join(', ')} English · synthesised voices (the most natural voice installed on your device), not human recordings — real recordings are in Learn → Listening
      </span>
      {checked && missing.length > 0 && <span className="muted tiny">No {missing.map(a => ACCENT_NAME[a]).join(' / ')} voice is installed on this device, so another English voice is used.</span>}
    </div>
  );
}

// ---------- Authentic listening (real recordings: VOA public-domain MP3s, BBC/TED via YouTube's official player) ----------
let YT_API: Promise<any> | null = null;
function loadYouTubeApi(): Promise<any> {
  const w = window as any;
  if (w.YT && w.YT.Player) return Promise.resolve(w.YT);
  if (!YT_API) YT_API = new Promise((resolve, reject) => {
    const prev = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => { if (typeof prev === 'function') prev(); resolve(w.YT); };
    const sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; sc.async = true;
    sc.onerror = () => { YT_API = null; reject(new Error('The YouTube player could not be loaded')); };
    document.head.appendChild(sc);
  });
  return YT_API;
}
const YT_ERRORS: Record<number, string> = { 2: 'the video link is invalid', 5: 'this browser cannot play it', 100: 'the video was removed or made private', 101: 'the owner no longer allows it to be embedded', 150: 'the owner no longer allows it to be embedded' };
function YouTubePlayer({ id, title, onState }: { id: string; title: string; onState: (ok: boolean, why?: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let player: any = null, done = false;
    const fail = (why: string) => { if (!done) { done = true; onState(false, why); } };
    const timer = setTimeout(() => fail('the YouTube player did not load (it may be blocked on this network or by a browser extension)'), 15000);
    loadYouTubeApi().then(YT => {
      if (!box.current) return;
      const el = document.createElement('div'); box.current.appendChild(el);
      player = new YT.Player(el, {
        host: 'https://www.youtube-nocookie.com', videoId: id, width: '100%', height: '100%',
        playerVars: { rel: 0, playsinline: 1, modestbranding: 1, cc_load_policy: 0 },
        events: {
          onReady: () => { clearTimeout(timer); if (!done) { done = true; onState(true); } try { player.getIframe().title = title; } catch (e) { /* ignore */ } },
          onError: (e: any) => { clearTimeout(timer); done = false; fail(YT_ERRORS[e && e.data] || 'YouTube reported an error'); }
        }
      });
    }).catch(e => { clearTimeout(timer); fail(String(e && e.message || e)); });
    return () => { clearTimeout(timer); try { player && player.destroy(); } catch (e) { /* ignore */ } };
  }, [id]);
  return <div className="yt-frame" ref={box} />;
}
function AudioFilePlayer({ src, title, onState }: { src: string; title: string; onState: (ok: boolean, why?: string) => void }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [rate, setRate] = useState(1);
  useEffect(() => { if (ref.current) ref.current.playbackRate = rate; }, [rate]);
  return (
    <div className="flex flex-col gap-2">
      <audio ref={ref} controls preload="metadata" src={src} aria-label={title} style={{ width: '100%' }}
        onLoadedMetadata={() => onState(true)} onError={() => onState(false, 'the audio file could not be loaded from the publisher')} />
      <div className="row"><span className="muted tiny">Speed</span>{[0.75, 1].map(r => <button key={r} type="button" className={'chip' + (rate === r ? ' on' : '')} aria-pressed={rate === r} onClick={() => setRate(r)}>{r === 1 ? 'normal' : r + '×'}</button>)}</div>
    </div>
  );
}
function RealMedia({ item, onState }: { item: AuthenticListening; onState: (ok: boolean, why?: string) => void }) {
  return item.kind === 'audio' && item.src ? <AudioFilePlayer src={item.src} title={item.title} onState={onState} />
    : item.youtubeId ? <YouTubePlayer id={item.youtubeId} title={`${item.title} — ${item.publisher}`} onState={onState} /> : null;
}
function RealListeningTask({ item, onBack }: { item: AuthenticListening; onBack: () => void }) {
  const { me, d } = useApp();
  const qs = useMemo(() => item.questions.map(prepQ), [item.id]);
  const [media, setMedia] = useState<{ ok: boolean | null; why?: string }>({ ok: null });
  const [ans, setAns] = useState<Record<string, any>>({});
  const [done, setDone] = useState<null | { score: number; max: number }>(null);
  const prev = (me.topics || {})[item.id] || [];
  const started = !done && Object.keys(ans).length > 0;
  useNavGuard(started, 'Leave this listening task? Your answers will not be saved.');
  function submit() {
    const score = qs.filter(q => tqRight(q, ans[q.id])).length, max = qs.length;
    setDone({ score, max }); setNavGuard(null);
    qs.forEach(q => noteAnswer(q.id, choiceText(q, tqValueText(q, ans[q.id]))));
    d({ type: 'topicSave', id: item.id, label: 'Listening result saved', attempt: { t: Date.now(), score, max, wrong: qs.filter(q => !tqRight(q, ans[q.id])).map(q => q.id) } });
  }
  return (
    <div className="flex flex-col gap-4 min-w-0">
      <div className="card flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="min-w-0"><div className="row"><LvChip l={item.level as Level} /><b>{item.title}</b></div>
            <div className="muted tiny mt-1">{item.publisher} · {item.series} · about {item.minutes} min</div></div>
          <Btn className="btn-sm" onClick={() => { if (started && !window.confirm('Leave this listening task? Your answers will not be saved.')) return; setNavGuard(null); onBack(); }}>Back to recordings</Btn>
        </div>
        <p className="small">{item.before}</p>
        <p className="muted tiny">Speakers: {item.speakers}. Real recording — you can pause and replay as often as you like.</p>
        {media.ok === false
          ? <div className="rulebox" role="alert"><b>This recording cannot be played right now:</b> {media.why}. The questions are hidden because they cannot be answered without the audio. You can listen on the <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">publisher’s page</a> or choose another recording.</div>
          : <RealMedia item={item} onState={(ok, why) => setMedia({ ok, why })} />}
        <p className="muted tiny">Source: <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{item.publisher}</a> · {item.licence}</p>
      </div>
      {media.ok !== false && (
        <div className="card flex flex-col gap-3">
          {done && <div className="flex items-center gap-3 flex-wrap"><h3 className="h3">Score: {done.score} / {done.max} · {pct(done.score, done.max)}%</h3><a className="small" href={item.transcriptUrl} target="_blank" rel="noopener noreferrer">Read the transcript</a></div>}
          {qs.map((q, i) => <QView key={q.id} q={q} n={i + 1} value={ans[q.id]} onChange={v => setAns(x => ({ ...x, [q.id]: v }))} reveal={!!done} />)}
          {!done ? <div className="row"><Btn kind="p" onClick={submit} disabled={!media.ok}>Check answers</Btn><span className="muted tiny">{media.ok ? 'Unanswered questions count as wrong.' : 'Waiting for the recording to load…'}</span></div>
            : <div className="row"><Btn onClick={() => { setAns({}); setDone(null); }}>Try again</Btn><Btn onClick={onBack}>Back to recordings</Btn></div>}
          {prev.length > 0 && !done && <p className="muted tiny">Best so far: {Math.max(...prev.map(x => pct(x.score, x.max)))}%</p>}
        </div>
      )}
    </div>
  );
}
function RealListening() {
  const { me } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const item = AUTHENTIC.find(x => x.id === open);
  // This list sits inside the Learn page: opening or closing a recording keeps it in view (not the top of Learn).
  const box = useRef<HTMLDivElement>(null); const moved = useRef(false);
  useEffect(() => { if (moved.current && box.current) box.current.scrollIntoView({ block: 'start' }); moved.current = true; }, [open]);
  if (item) return <div ref={box} className="scroll-anchor"><RealListeningTask item={item} onBack={() => setOpen(null)} /></div>;
  const mine = me.placed ? me.level : null;
  return (
    <div ref={box} className="scroll-anchor"><Section title="Real recordings" sub="Human speakers from VOA Learning English, BBC Learning English and TED — one per level, with LEVEL UP questions.">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {AUTHENTIC.map(x => {
          const att = (me.topics || {})[x.id] || []; const best = att.length ? Math.max(...att.map(a => pct(a.score, a.max))) : null;
          return (
            <div key={x.id} className="card flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2"><LvChip l={x.level as Level} />{mine === x.level && <span className="pill">your level</span>}{best !== null && <span className="pill graded">best {best}%</span>}</div>
              <h3 className="h3">{x.title}</h3>
              <p className="muted small">{x.publisher} · about {x.minutes} min · {x.questions.length} questions</p>
              <p className="muted tiny">{x.speakers}</p>
              <div className="mt-auto pt-1"><Btn kind={mine === x.level ? 'p' : 'g'} onClick={() => setOpen(x.id)}>{best !== null ? 'Listen again' : 'Start listening'}</Btn></div>
            </div>
          );
        })}
      </div>
    </Section></div>
  );
}

function MockTest() {
  const { me, setCtx, param } = useApp();
  const t = me.test as TestState | null;
  const running = !!t && t.status === 'running';
  const [tab, setTab0] = useState<string>(param && param.mock ? 'mock' : 'placement');
  useEffect(() => { setTab0(param && param.mock ? 'mock' : 'placement'); }, [param]);
  const setTab = (v: string) => { if (v === tab || !passGuard()) return; setTab0(v); history.replaceState(null, '', v === 'mock' ? '#test/mock' : '#test'); };
  useEffect(() => {
    setCtx({ item: null, answered: false, inTest: running });
    return () => setCtx({ item: null, answered: false, inTest: false });
  }, [running]);
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <Tabs value={tab} onChange={setTab} label="Tests" items={[['placement', running ? 'Placement test (in progress)' : 'Placement test'], ['mock', 'Mock Tests']]} />
      {tab === 'mock' ? <MockHub /> : <PlacementPanel onMock={() => setTab('mock')} />}
    </div>
  );
}
function PlacementPanel({ onMock }: { onMock: () => void }) {
  const { me } = useApp();
  const t = me.test as TestState | null;
  if (!t) return <PlacementIntro />;
  if (t.status === 'done') return t.result && t.result.v === 2 ? <PlacementResultView onMock={onMock} /> : <LegacyResultView />;
  if (t.v !== 2) return <PlacementUpdated />;
  return t.stage === 'writing' ? <PlacementWriting /> : <PlacementRunner />;
}
function PlacementIntro() {
  const { d, me } = useApp();
  const hist = me.testHistory || [];
  return (
    <Page title="Placement test" subtitle="An adaptive test from A1 to C2: grammar, vocabulary, reading and listening, then a short writing task. Usually 18–35 questions (up to 40 for advanced learners; never fewer than 18), about 25–40 minutes.">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px] items-start">
        <div className="card flex flex-col gap-4">
          {!me.placed && <div className="rulebox"><b>Initial assessment.</b> This diagnostic test sets your starting level, and Learn then opens the lessons for that level. You can leave and continue later — your answers are saved. Full IELTS-style mock exams are separate and stay available in Learn.</div>}
          <h3 className="h3">How it works</h3>
          <ul className="list">
            <li>You start with A2 questions. When a level is clearly secure, the next level opens; when a level is too hard, the test checks the level below.</li>
            <li>Each level is confirmed with several questions from different skills, so a few lucky guesses or grammar alone cannot raise your result.</li>
            <li>Listening recordings play through your browser, up to two times each. Headphones help.</li>
            <li>Some questions ask you to type a word or phrase instead of choosing one.</li>
            <li>At the end you write a short text. It is assessed separately and does not change your overall level.</li>
          </ul>
          <div className="row">
            <Btn kind="p" onClick={() => d({ type: 'testStart' })}>Start the placement test</Btn>
            <span className="muted tiny">Current level: <b>{me.placed ? me.level : 'not assessed yet'}</b></span>
          </div>
        </div>
        <aside className="card flex flex-col gap-3">
          <h3 className="h3">What you get</h3>
          <div className="small"><b>Overall CEFR estimate</b><div className="muted tiny">A1–C2, with how confident the estimate is</div></div>
          <div className="small"><b>Skill profile</b><div className="muted tiny">Grammar, vocabulary, reading, listening and a writing estimate</div></div>
          <div className="small"><b>Next steps</b><div className="muted tiny">Lessons and practice for your weaker skills</div></div>
          <div className="rulebox"><b>Please note:</b> results are estimates, not an official certificate. Speaking is not scored automatically — practise it in Learn.</div>
          {hist.length > 0 && <div className="muted tiny">Previous attempts: {hist.slice(-3).reverse().map(h => `${h.cefr} (${fmtDate(h.t)})`).join(' · ')}</div>}
        </aside>
      </div>
    </Page>
  );
}
function PlacementUpdated() {
  const { d } = useApp();
  return (
    <Page title="Placement test">
      <div className="card flex flex-col gap-3">
        <h3 className="h3">The placement test has been updated</h3>
        <p className="muted small">Your unfinished attempt used the previous version of the test. The new test covers A1–C2 with listening and writing, so it starts again from the beginning. Earlier results stay in your history.</p>
        <div><Btn kind="p" onClick={() => d({ type: 'testStart' })}>Start the new test</Btn></div>
      </div>
    </Page>
  );
}
function PlacementRunner() {
  const { me, d, go } = useApp();
  const t = me.test as TestState;
  const answers = t.answers as PAns[];
  const audio = t.audio !== false;
  const qid = pickNextId(answers, audio);
  const item = qid ? BANK_BY_ID[qid] : null;
  const [sel, setSel] = useState<number | null>(null);
  const [txt, setTxt] = useState('');
  const started = useRef(Date.now());
  useEffect(() => { setSel(null); setTxt(''); setCheckErr(''); started.current = Date.now(); }, [qid]);
  const { session } = useSessionIfClerk();
  const [checking, setChecking] = useState(false);
  const [checkErr, setCheckErr] = useState('');
  const canSubmit = !!item && !checking && (item.type === 'gap' ? txt.trim().length > 0 : sel !== null);
  async function submit() {
    if (!item || !canSubmit) return;
    const value = item.type === 'gap' ? txt : sel, ms = Date.now() - started.current;
    if (hasKey(item)) {
      noteAnswer(item.id, choiceText(item, value));
      d({ type: 'placementAnswer', qid: item.id, value, ms });
      return;
    }
    setChecking(true); setCheckErr('');
    const ok = await gradeOnServer(async () => (session ? await session.getToken() : null), [{ id: item.id, text: choiceText(item, value) }]);
    setChecking(false);
    if (!ok) { setCheckErr('Your answer could not be checked. Check the internet connection and that you are signed in, then press Submit again.'); return; }
    d({ type: 'placementAnswer', qid: item.id, value, ms, correct: serverRight(item.id) });
  }
  function skipAudio() { if (!item) return; d({ type: 'testNoAudio' }); d({ type: 'placementAnswer', qid: item.id, skipped: true }); }
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!item || item.type === 'gap' || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const map: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      const k = e.key.toLowerCase();
      if (k in map && map[k] < (item.options || []).length) { e.preventDefault(); setSel(map[k]); }
      if (e.key === 'Enter' && sel !== null && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); submit(); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, sel]);
  const { st } = placementBounds(answers);
  const scored = answers.filter(a => !a.skipped).length;
  if (!item) {
    return <div className="card"><Empty icon="check" title="All questions answered" text="One last step: a short writing task." action={<Btn kind="p" onClick={() => d({ type: 'placementFinish', skipWriting: true })}>See your result</Btn>} /></div>;
  }
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px] items-start">
      <div className="flex flex-col gap-4 min-w-0">
        <div className="card flex items-center justify-between gap-3 flex-wrap">
          <div><b>Question {answers.length + 1}</b><span className="muted small"> · at most {maxItemsFor(answers)} questions</span></div>
          <div className="row"><span className="muted tiny">Saved automatically</span><Btn className="btn-sm" icon="download" onClick={() => { d({ type: 'testSave' }); go('home'); }}>Save & exit</Btn></div>
        </div>
        <div className="card flex flex-col gap-4">
          <div className="row"><span className="pill">{ASKILL_LABEL[item.skill]}</span><span className="muted tiny">{item.type === 'gap' ? 'Type your answer' : item.type === 'tfng' ? 'True, False or Not Given' : 'Choose one answer · keys A–D'}</span></div>
          {item.script && <ListenPlayer key={item.group} script={item.script} onUnavailable={skipAudio} />}
          {item.passage && <blockquote className="passage">{item.passage}</blockquote>}
          {item.type === 'tfng' && <p className="muted small">Does the statement agree with the text (True), contradict it (False), or is there no information about it (Not Given)?</p>}
          <h2 className="qtext">{item.q}</h2>
          {item.type === 'gap' ? (
            <input className="inp" value={txt} onChange={e => setTxt(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') submit(); }}
              placeholder="Type your answer" aria-label="Your answer" autoFocus maxLength={60} autoComplete="off" spellCheck={false} />
          ) : (
            <div className="opts" role="radiogroup" aria-label="Answer options">
              {(item.options || []).map((o, i) => (
                <button key={i} role="radio" aria-checked={sel === i} className={'opt ' + (sel === i ? 'sel' : '')} onClick={() => setSel(i)}>
                  <span className="k">{String.fromCharCode(65 + i)}</span>{o}
                </button>
              ))}
            </div>
          )}
          <div className="flex gap-2 flex-wrap items-center justify-between">
            <Btn kind="p" icon="check" onClick={submit} disabled={!canSubmit}>{checking ? 'Checking…' : 'Submit answer'}</Btn>
            <span className="muted tiny">{hasKey(item) ? 'Correct answers are shown in Review after the test.' : 'Your result is shown at the end of the test.'}</span>
          </div>
          {checkErr && <p className="small" role="alert">{checkErr}</p>}
        </div>
      </div>
      <aside className="card flex flex-col gap-3" aria-label="Test progress">
        <h3 className="h3">Progress</h3>
        <p className="muted small">{scored} answered{answers.length - scored ? ` · ${answers.length - scored} skipped` : ''}</p>
        <div className="flex flex-col gap-1">
          {CEFR.map((l, i) => (
            <div key={l} className="flex items-center gap-2 small">
              <CefrChip l={l} />
              <span className="muted">{st[i] === 'pass' ? 'confirmed' : st[i] === 'fail' ? 'checked' : item.level === l ? 'checking now' : '—'}</span>
            </div>
          ))}
        </div>
        <p className="muted tiny">The test ends when your level has been checked from both sides.</p>
      </aside>
    </div>
  );
}
function PlacementWriting() {
  const { me, d } = useApp();
  const t = me.test as TestState;
  const est = computePlacement(t.answers as PAns[], null);
  const task = writingTaskFor(est.cefr);
  // the draft is kept on this device until the test is finished, so leaving the page does not lose it
  const draftKey = 'levelup-placement-draft-' + me.id;
  const [text, setText] = useState(() => { try { return localStorage.getItem(draftKey) || ''; } catch (e) { return ''; } });
  useEffect(() => { try { text ? localStorage.setItem(draftKey, text) : localStorage.removeItem(draftKey); } catch (e) { /* ignore */ } }, [text]);
  const finish = (a: Action) => { try { localStorage.removeItem(draftKey); } catch (e) { /* ignore */ } d(a); };
  const words = wordsIn(text);
  return (
    <Page title="Last step: a short writing task" subtitle="This text gets an automatic writing estimate. It is reported separately and does not change your overall level.">
      <div className="card flex flex-col gap-3">
        <span className="pill" style={{ alignSelf: 'flex-start' }}>{task.title} · about {task.minutes} minutes</span>
        <p className="qtext" style={{ whiteSpace: 'pre-line' }}>{task.prompt}</p>
        <textarea className="inp" rows={10} value={text} onChange={e => setText(e.target.value)} aria-label="Your text" placeholder="Write your answer here" spellCheck={false} />
        <div className="flex justify-between flex-wrap gap-2 items-center">
          <span className="tiny muted num">{words} words · aim for {task.minWords}–{task.maxWords}</span>
          <div className="row">
            <Btn onClick={() => { if (!text.trim() || window.confirm('Skip the writing task? Your text will not be assessed.')) finish({ type: 'placementFinish', skipWriting: true }); }}>Skip writing</Btn>
            <Btn kind="p" disabled={words < 10} onClick={() => finish({ type: 'placementFinish', text })}>Submit and see result</Btn>
          </div>
        </div>
      </div>
    </Page>
  );
}
function VocabFeedback({ text, level, context = '' }: { text: string; level: Cefr; context?: string }) {
  const v = useMemo(() => vocabProfile(text, level, context), [text, level, context]);
  const used = LEVELS.filter(l => v.found[l].length);
  return (
    <div className="crit-row flex flex-col gap-1">
      <div className="flex justify-between gap-2 flex-wrap"><b className="small">Vocabulary by level</b>{v.estimate && <span className="pill">several words up to {v.estimate}</span>}</div>
      {used.length
        ? used.map(l => <div key={l} className="tiny" style={{ overflowWrap: 'anywhere' }}><LvChip l={l} /> <span className={LI(l) > LI(level) ? '' : 'muted'}>{v.found[l].join(', ')}</span>{LI(l) > LI(level) ? <b> · above your level: good that you are trying these words</b> : null}</div>)
        : <div className="muted tiny">No words from the LEVEL UP topic lists were found yet.</div>}
      {v.unclear.length > 0 && <div className="muted tiny" style={{ overflowWrap: 'anywhere' }}>Not counted, because the meaning is not clear from the sentence: {v.unclear.join(', ')}</div>}
      {v.suggest.length > 0 && <div className="tiny" style={{ overflowWrap: 'anywhere' }}>Words for your level you could use here: <b>{v.suggest.join(', ')}</b></div>}
      <div className="muted tiny">This shows the words in this text only, not your overall level. It counts words taught in LEVEL UP topics A1–C2 (British spelling; American spelling is also recognised). Everyday words such as "go" or "good" are not counted. Words with several meanings are counted only when the sentence shows which meaning you used. Treat it as a guide.</div>
    </div>
  );
}
function WritingFeedback({ w }: { w: WritingEval }) {
  return (
    <div className="flex flex-col gap-2">
      {w.criteria.map(c => (
        <div key={c.key} className="crit-row">
          <div className="flex justify-between gap-2"><b className="small">{c.label}</b><span className={'pill ' + (c.level === 'Strong' ? 'graded' : c.level === 'Limited' ? 'bad' : '')}>{c.level}</span></div>
          <div className="muted tiny">{c.note}</div>
        </div>
      ))}
      {w.errors && w.errors.length > 0 && <div className="flex flex-col gap-1"><b className="small">Possible mistakes ({w.errors.length})</b>
        <ul className="list small" lang="en">{w.errors.map((e, i) => <li key={i}><s>{e.found}</s>{e.fix && <> → <b>{e.fix}</b></>} <span className="muted">{e.why}</span></li>)}</ul></div>}
      {w.style && w.style.length > 0 && <div className="flex flex-col gap-1"><b className="small">Style advice (these are not mistakes)</b>
        <ul className="list small" lang="en">{w.style.map((e, i) => <li key={i}>“{e.found}” <span className="muted">{e.why}</span></li>)}</ul></div>}
      <ul className="list muted tiny mt-1">{w.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
    </div>
  );
}
function PlacementResultView({ onMock }: { onMock: () => void }) {
  const { me, s, d, go } = useApp();
  const t = me.test as TestState;
  const r = t.result as TestResult;
  const p = r.placement as PlacementResult;
  const [conf, setConf] = useState(false);
  const sp = speakingOf(s, me.id);
  const { st } = placementBounds(t.answers as PAns[]);
  const confLabel = p.confidence === 'high' ? 'High' : p.confidence === 'medium' ? 'Medium' : 'Low';
  return (
    <Page title="Your placement result" subtitle="An estimate based on the evidence from this attempt.">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px] items-start">
        <div className="flex flex-col gap-4 min-w-0">
          <div className="card flex flex-col gap-3">
            <span className="muted tiny">Estimated overall level · grammar, vocabulary, reading{p.skills.listening.n ? ' and listening' : ''}</span>
            <div className="flex items-center gap-4 flex-wrap">
              <CefrChip l={p.cefr} big />
              <div className="min-w-0"><h2 className="h1">{p.belowA1 ? 'Starting point: A1' : CEFR_TITLE[p.cefr]}</h2><p className="muted">{p.belowA1 ? 'A1 is not yet secure. The course starts with the A1 basics.' : CEFR_CAN_DO[p.cefr]}</p></div>
            </div>
            <p className="small"><b>Confidence: {confLabel}.</b> <span className="muted">{p.confidenceNote}</span></p>
            <p className="small"><b>Recommended starting level: {p.belowA1 ? 'A1' : p.cefr}.</b> <span className="muted">Start the Topic course in Learn at this level.</span></p>
            {p.nearNext && CI(p.cefr) < 5 && <p className="small muted">You answered some {CEFR[CI(p.cefr) + 1]} questions correctly, so you may be close to the next level.</p>}
            <p className="muted small">Your level in LEVEL UP: <b>{me.level}</b>{LI(r.level) < LI(me.level) ? ' — the new estimate is below your current course level, so the course level was not lowered.' : '.'}</p>
            <span className="muted tiny">Estimate, not an official certificate · {p.items} questions answered</span>
          </div>

          <div className="card flex flex-col gap-3">
            <h3 className="h3">Skills</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {(['reading', 'listening', 'grammar', 'vocab'] as ASkill[]).map(k => {
                const sk = p.skills[k];
                return (
                  <div key={k} className="crit-row">
                    <div className="flex justify-between items-center gap-2"><b className="small">{ASKILL_LABEL[k]}</b>{sk.level ? <CefrChip l={sk.level} /> : <span className="muted tiny">not enough evidence</span>}</div>
                    <div className="muted tiny">{sk.note}</div>
                  </div>
                );
              })}
              <div className="crit-row">
                <div className="flex justify-between items-center gap-2"><b className="small">Writing</b>{p.writing && p.writing.estimate ? <CefrChip l={p.writing.estimate} /> : <span className="muted tiny">not assessed</span>}</div>
                <div className="muted tiny">{p.writing ? `Automatic estimate, low confidence · ${p.writing.words} words` : 'The writing task was skipped.'}</div>
              </div>
              <div className="crit-row">
                <div className="flex justify-between items-center gap-2"><b className="small">Speaking</b><span className="muted tiny">{sp.status === 'graded' ? `teacher score ${sp.score}/100` : 'not assessed'}</span></div>
                <div className="muted tiny">Speaking is not scored automatically. Practise it in Learn with recording and self-check; a teacher review is optional.</div>
              </div>
            </div>
          </div>

          {p.writing && (
            <div className="card flex flex-col gap-3">
              <h3 className="h3">Writing: automatic feedback</h3>
              <WritingFeedback w={p.writing} />
            </div>
          )}

          <div className="card flex flex-col gap-2">
            <h3 className="h3">Evidence by level</h3>
            {CEFR.map((l, i) => {
              const [c, n] = p.byLevel[l];
              return (
                <div key={l} className="flex items-center gap-3 small">
                  <CefrChip l={l} />
                  <span className="num" style={{ minWidth: 52 }}>{n ? `${c} / ${n}` : '—'}</span>
                  <span className="muted">{st[i] === 'pass' ? 'confirmed' : st[i] === 'fail' ? 'not yet secure' : n ? 'mixed evidence' : (i < CI(p.cefr) ? 'assumed from higher levels' : 'not tested')}</span>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="flex flex-col gap-4">
          <div className="card flex flex-col gap-2">
            <h3 className="h3">Strengths</h3>
            {p.strengths.length ? <ul className="list small">{p.strengths.map(x => <li key={x}>{x}</li>)}</ul> : <p className="muted small">No single area stood out.</p>}
            <h3 className="h3 mt-2">Needs work</h3>
            {p.weaknesses.length ? <ul className="list small">{p.weaknesses.map(x => <li key={x}>{x}</li>)}</ul> : <p className="muted small">No clear weak area in this attempt.</p>}
          </div>
          <div className="card flex flex-col gap-3">
            <h3 className="h3">Recommended next steps</h3>
            <ul className="list small">{p.recommendations.map((x, i) => <li key={i}>{x}</li>)}</ul>
            <div className="row"><Btn kind="p" onClick={() => go('learn')}>Go to Learn</Btn><Btn onClick={onMock}>Try a mock exam</Btn></div>
          </div>
          <div className="card flex flex-col gap-3">
            <h3 className="h3">About this result</h3>
            <ul className="list muted tiny">{p.limitations.map((x, i) => <li key={i}>{x}</li>)}</ul>
            <div><Btn icon="refresh" onClick={() => setConf(true)}>Retake the test</Btn></div>
          </div>
        </aside>
      </div>
      {conf && (
        <Modal label="Retake the placement test" onClose={() => setConf(false)}>
          <div className="modal-head"><h2 className="h2">Retake the placement test?</h2><button className="icon-b" aria-label="Close" onClick={() => setConf(false)}><Ic n="x" /></button></div>
          <p className="muted">A new attempt replaces this detailed result. A short summary of every attempt stays in your history, and your course level is only raised, never lowered.</p>
          <div className="modal-actions"><Btn onClick={() => setConf(false)}>Keep this result</Btn><Btn kind="p" icon="refresh" onClick={() => { d({ type: 'testStart' }); setConf(false); }}>Start again</Btn></div>
        </Modal>
      )}
    </Page>
  );
}

// ---------- Mock exams ----------
function MockHub() {
  const { me } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const [lvMock, setLvMock] = useState<Level | null>(null);
  const exam = MOCK_EXAMS.find(e => e.id === open);
  if (lvMock) return <LevelMockHost level={lvMock} onExit={() => { setLvMock(null); window.scrollTo({ top: 0 }); }} />;
  if (exam) {
    const exit = () => { setOpen(null); window.scrollTo({ top: 0 }); };
    return exam.skill === 'writing' ? <MockWriting exam={exam} onExit={exit} /> : exam.skill === 'speaking' ? <MockSpeaking exam={exam} onExit={exit} /> : <MockQA exam={exam} onExit={exit} />;
  }
  const last = (id: string) => (me.mocks || []).filter(m => m.examId === id).slice(-1)[0];
  return (
    <Page title="Mock Tests" subtitle="Practice exams written by LEVEL UP. They are not official CEFR, Cambridge or IELTS exams, scores are estimates, and they never change your CEFR level.">
      <LevelMockCards onOpen={l => { setLvMock(l); window.scrollTo({ top: 0 }); }} />
      <Section title="Skill practice exams · IELTS-inspired" sub="Single-skill exams in an IELTS-like format for B1–C2 learners.">
      <div className="grid gap-4 md:grid-cols-2">
        {MOCK_EXAMS.map(e => {
          const l = last(e.id);
          return (
            <div key={e.id} className="card flex flex-col gap-2">
              <div className="flex justify-between gap-2 flex-wrap"><span className="muted tiny">{e.module === 'Both' ? 'Academic and General Training' : e.module} · {e.minutes} min</span><span className="muted tiny">target {e.target[0]}–{e.target[1]}</span></div>
              <h3 className="h3">{e.title}</h3>
              <p className="muted small">{e.summary}</p>
              {l && <p className="tiny">Last attempt {timeAgo(l.t)}: {l.score !== null ? `${l.score} / ${l.max}` : 'completed'}{l.estimate ? ` · estimate ${l.estimate}` : ''}</p>}
              <div className="mt-auto pt-2"><Btn onClick={() => setOpen(e.id)}>{l ? 'Try again' : 'Start'}</Btn></div>
            </div>
          );
        })}
      </div>
      </Section>
    </Page>
  );
}
function MockHeader({ exam, left, extra, onExit }: { exam: MockExam; left: number; extra?: any; onExit: () => void }) {
  return (
    <div className="card flex items-center justify-between gap-3 flex-wrap mock-head">
      <div className="min-w-0"><b>{exam.title}</b><div className="muted tiny">{exam.module === 'Both' ? 'Academic and General Training' : exam.module} · practice test · {exam.minutes} minutes</div></div>
      <div className="row">
        <span className={'mock-timer num' + (left < 0 ? ' over' : '')} aria-live="off">{left < 0 ? `Time is up ${fmtClock(left)}` : fmtClock(left)}</span>
        {extra}
        <Btn className="btn-sm" onClick={onExit}>Exit</Btn>
      </div>
    </div>
  );
}
function MockQA({ exam, onExit }: { exam: MockExam; onExit: () => void }) {
  const { d } = useApp();
  const { session } = useSessionIfClerk();
  const [checking, setChecking] = useState(false);
  const [checkErr, setCheckErr] = useState('');
  const key = (q: MQ) => `exam:${exam.id}:${q.id}`;
  const isRight = (q: MQ, v: number | string | null) => hasKey(q) ? isCorrect(q, v) : serverRight(key(q));
  const qs = questionsOf(exam);
  const [ans, setAns] = useState<Record<string, number | string>>({});
  const [done, setDone] = useState<null | { score: number; seconds: number }>(null);
  const [scripts, setScripts] = useState<Record<string, boolean>>({});
  const [confirmExit, setConfirmExit] = useState(false);
  const startedAt = useRef(Date.now());
  const left = useCountdown(exam.minutes);
  const answered = qs.filter(q => ans[q.id] !== undefined && ans[q.id] !== '').length;
  useNavGuard(!done && answered > 0, 'Leave this practice test? Your answers will not be saved.');
  const num: Record<string, number> = {}; qs.forEach((q, i) => num[q.id] = i + 1);
  async function submit() {
    if (checking) return;
    const local = qs.every(hasKey);
    if (!local) {
      setChecking(true); setCheckErr('');
      const ok = await gradeOnServer(async () => (session ? await session.getToken() : null), qs.map(q => ({ id: key(q), text: choiceText(q, ans[q.id] ?? null) })));
      setChecking(false);
      if (!ok) { setCheckErr('Your answers could not be checked. Check the internet connection and that you are signed in, then press Submit again. Your answers are still here.'); return; }
    }
    setNavGuard(null);
    const score = qs.filter(q => isRight(q, ans[q.id] ?? null)).length;
    const seconds = Math.round((Date.now() - startedAt.current) / 1000);
    setDone({ score, seconds });
    const est = bandFor(exam, score);
    if (local) qs.forEach(q => noteAnswer(key(q), choiceText(q, ans[q.id] ?? null)));
    d({ type: 'mockSave', attempt: { examId: exam.id, score, max: qs.length, estimate: est === 'below' ? `below ${exam.target[0]}` : est, seconds, detail: { transcript: Object.keys(scripts).length > 0 } } });
    window.scrollTo({ top: 0 });
  }
  const est = done ? bandFor(exam, done.score) : null;
  const optLabel = (q: MQ, i: number) => q.type === 'heading' || q.type === 'match' ? (q.options || [])[i] : `${String.fromCharCode(65 + i)}. ${(q.options || [])[i]}`;
  return (
    <div className="flex flex-col gap-4 min-w-0">
      <MockHeader exam={exam} left={done ? 0 : left} onExit={() => done ? onExit() : setConfirmExit(true)}
        extra={!done && <><span className="muted tiny num">{answered} / {qs.length} answered</span><Btn kind="p" className="btn-sm" onClick={submit} disabled={checking}>{checking ? 'Checking…' : 'Submit answers'}</Btn></>} />
      {checkErr && <p className="card small" role="alert">{checkErr}</p>}
      {done && (
        <div className="card flex flex-col gap-2">
          <h2 className="h2">Score: {done.score} / {qs.length}</h2>
          <p className="small">{est ? (est === 'below' ? `This score is below the ${exam.target[0]}–${exam.target[1]} range this practice test is designed for.` : `Estimated performance on this practice test: around ${est}.`) : ''} <span className="muted">Time used: {fmtClock(done.seconds)}{done.seconds > exam.minutes * 60 ? ' (over the time limit)' : ''}.</span></p>
          {Object.keys(scripts).length > 0 && <p className="muted small">You opened a transcript, so treat this listening score as practice only.</p>}
          <p className="muted tiny">Practice estimate from LEVEL UP's own questions. It is not an IELTS band score and the score bands have not been statistically calibrated.</p>
          <div className="row"><Btn onClick={onExit}>Back to mock exams</Btn></div>
        </div>
      )}
      {(exam.sections || []).map(sec => (
        <div key={sec.id} className="card flex flex-col gap-4">
          <div><h3 className="h3">{sec.title}</h3><p className="muted small">{sec.instructions}</p></div>
          {sec.script && <ListenPlayer key={sec.id} script={sec.script} />}
          {sec.script && (done || scripts[sec.id]) && <blockquote className="passage" style={{ whiteSpace: 'pre-line' }}>{sec.script.map(l => `${l.speaker}: ${l.text}`).join('\n')}</blockquote>}
          {sec.script && !done && !scripts[sec.id] && <button className="link small" style={{ alignSelf: 'flex-start' }} onClick={() => setScripts(x => ({ ...x, [sec.id]: true }))}>Show transcript (practice only)</button>}
          {sec.paragraphs && <div className="mock-text">{sec.paragraphs.map(p => <p key={p.label}><b className="para-label">{p.label}</b>{p.text}</p>)}</div>}
          {sec.passage && <div className="mock-text" style={{ whiteSpace: 'pre-line' }}>{sec.passage}</div>}
          <div className="flex flex-col gap-3">
            {sec.questions.map(q => {
              const v = ans[q.id], right = done ? isRight(q, v ?? null) : null;
              return (
                <div key={q.id} className={'mq' + (done ? (right ? ' ok' : ' bad') : '')}>
                  <p className="small"><b className="num">{num[q.id]}.</b> {q.q}</p>
                  {q.type === 'gap' ? (
                    <input className="inp mq-inp" value={(v as string) || ''} disabled={!!done} onChange={e => setAns(x => ({ ...x, [q.id]: e.target.value }))}
                      placeholder={q.words ? `max ${q.words} word${q.words === 1 ? '' : 's'}` : 'your answer'} aria-label={`Answer ${num[q.id]}`} autoComplete="off" spellCheck={false} />
                  ) : (
                    <div className={'mq-opts' + (q.type === 'heading' ? ' col' : '')} role="radiogroup" aria-label={`Question ${num[q.id]}`}>
                      {(q.options || []).map((_, i) => (
                        <button key={i} role="radio" aria-checked={v === i} disabled={!!done}
                          className={'opt mq-opt ' + (v === i ? 'sel ' : '') + (done && (hasKey(q) ? i === q.answer : v === i && right) ? 'right' : done && v === i ? 'wrong' : '')}
                          onClick={() => setAns(x => ({ ...x, [q.id]: i }))}>{optLabel(q, i)}</button>
                      ))}
                    </div>
                  )}
                  {done && (
                    <p className="tiny mq-fb"><b>{right ? 'Correct.' : !hasKey(q) ? 'Not correct.' : `Answer: ${typeof q.answer === 'number' ? optLabel(q, q.answer) : q.answer[0]}.`}</b> {q.explain} <span className="muted">· {q.sub}</span></p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {!done && <div className="row"><Btn kind="p" onClick={submit}>Submit answers</Btn><span className="muted tiny">Unanswered questions count as wrong.</span></div>}
      {confirmExit && (
        <Modal label="Leave the mock exam" onClose={() => setConfirmExit(false)}>
          <div className="modal-head"><h2 className="h2">Leave this practice test?</h2><button className="icon-b" aria-label="Close" onClick={() => setConfirmExit(false)}><Ic n="x" /></button></div>
          <p className="muted">Your answers in this attempt will not be saved.</p>
          <div className="modal-actions"><Btn onClick={() => setConfirmExit(false)}>Stay</Btn><Btn kind="d" onClick={() => { setNavGuard(null); onExit(); }}>Leave</Btn></div>
        </Modal>
      )}
    </div>
  );
}
function MockWriting({ exam, onExit }: { exam: MockExam; onExit: () => void }) {
  const { d } = useApp();
  const task = (exam.writing as WritingTask[])[0];
  const [text, setText] = useState('');
  const [res, setRes] = useState<WritingEval | null>(null);
  const left = useCountdown(task.minutes);
  const startedAt = useRef(Date.now());
  const words = wordsIn(text);
  function submit() {
    const r = analyseWriting(text, task); setRes(r);
    d({ type: 'mockSave', attempt: { examId: exam.id, score: null, max: null, estimate: r.estimate, seconds: Math.round((Date.now() - startedAt.current) / 1000), detail: { words: r.words } } });
    window.scrollTo({ top: 0 });
  }
  return (
    <div className="flex flex-col gap-4 min-w-0">
      <MockHeader exam={exam} left={res ? 0 : left} onExit={() => { if (res || !text.trim() || window.confirm('Leave this practice test? Your text will be lost.')) onExit(); }} />
      {res && (
        <div className="card flex flex-col gap-3">
          <h2 className="h2">Automatic feedback</h2>
          <p className="small">{res.estimate ? <>Estimated writing level for this text: <b>{res.estimate}</b> (low confidence).</> : 'There was not enough evidence to estimate a level.'} <span className="muted">Preliminary estimate: a teacher gives the final grade.</span></p>
          <WritingFeedback w={res} />
          <p className="muted tiny">This is not an IELTS band score and not a teacher's grade. For a reliable assessment of task response, accuracy and style, ask a teacher to review your text.</p>
          <div className="row"><Btn onClick={onExit}>Back to mock exams</Btn></div>
        </div>
      )}
      <div className="card flex flex-col gap-3">
        <h3 className="h3">{task.title}</h3>
        <p className="mock-text" style={{ whiteSpace: 'pre-line' }}>{task.prompt}</p>
        <textarea className="inp" rows={14} value={text} disabled={!!res} onChange={e => setText(e.target.value)} aria-label="Your answer" spellCheck={false} placeholder="Write your answer here" />
        <div className="flex justify-between flex-wrap gap-2 items-center">
          <span className={'tiny num ' + (words >= task.minWords ? '' : 'muted')}>{words} words · at least {task.minWords}</span>
          {!res && <Btn kind="p" disabled={words < 20} onClick={submit}>Submit for feedback</Btn>}
        </div>
      </div>
    </div>
  );
}
function SubAudio({ x }: { x: Sub }) {
  const [url, setUrl] = useState(''); const [missing, setMissing] = useState(false);
  useEffect(() => {
    let u = ''; if (!x.audio) { setMissing(true); return; }
    loadClip(x.audio).then(b => { if (b) { u = URL.createObjectURL(b); setUrl(u); } else setMissing(true); }).catch(() => setMissing(true));
    return () => { if (u) URL.revokeObjectURL(u); };
  }, [x.audio]);
  return (
    <div className="flex flex-col gap-1">
      {url ? <audio controls preload="none" src={url} style={{ width: '100%', maxWidth: 420 }} aria-label={'Voice answer ' + x.file} />
        : <div className="row"><span className="pill"><Ic n="play" s={12} /> {x.file}</span>
          <span className="muted tiny">{missing ? (x.audio ? 'The recording is stored only in the browser where it was recorded.' : 'Only the file name was saved (sent with an older version).') : 'Loading the recording…'}</span></div>}
    </div>
  );
}
function useRecorder() {
  const supported = typeof window !== 'undefined' && !!(navigator.mediaDevices && (window as any).MediaRecorder);
  const [on, setOn] = useState(false);
  const [err, setErr] = useState('');
  const [clips, setClips] = useState<{ label: string; url: string }[]>([]);
  const rec = useRef<any>(null), chunks = useRef<Blob[]>([]), label = useRef('');
  const stream = useRef<MediaStream | null>(null), busy = useRef(false), want = useRef(false), urls = useRef<string[]>([]);
  const release = () => { if (stream.current) { stream.current.getTracks().forEach(t => t.stop()); stream.current = null; } };
  async function start(l: string) {
    if (!supported || busy.current || (rec.current && rec.current.state === 'recording')) return;
    busy.current = true; want.current = true;
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = st;
      if (!want.current) { release(); return; } // stopped while permission was pending
      const r = new (window as any).MediaRecorder(st);
      chunks.current = []; label.current = l;
      r.ondataavailable = (e: any) => chunks.current.push(e.data);
      r.onstop = () => {
        const url = URL.createObjectURL(new Blob(chunks.current, { type: r.mimeType || 'audio/webm' }));
        urls.current.push(url);
        setClips(c => [...c, { label: label.current, url }]);
        release();
      };
      r.start(); rec.current = r; setOn(true); setErr('');
    } catch (e) { release(); setErr('The microphone is not available or permission was denied.'); }
    finally { busy.current = false; }
  }
  function stop() {
    want.current = false;
    if (rec.current && rec.current.state !== 'inactive') rec.current.stop(); else release();
    setOn(false);
  }
  function clear() { urls.current.forEach(u => URL.revokeObjectURL(u)); urls.current = []; setClips([]); }
  useEffect(() => () => { stop(); urls.current.forEach(u => URL.revokeObjectURL(u)); }, []);
  return { supported, on, err, clips, start, stop, clear };
}
function MockSpeaking({ exam, onExit }: { exam: MockExam; onExit: () => void }) {
  const { d, go } = useApp();
  const parts = exam.speaking || [];
  const [pi, setPi] = useState(0), [qi, setQi] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'prep' | 'speak'>('idle');
  const [left, setLeft] = useState(0);
  const [follow, setFollow] = useState(false);
  const [finished, setFinished] = useState(false);
  const [self, setSelf] = useState<Record<string, string>>({});
  const startedAt = useRef(Date.now());
  const r = useRecorder();
  const clock = useCountdown(exam.minutes);
  const part = parts[pi], prompt = part ? part.prompts[qi] : null;
  useEffect(() => {
    if (phase === 'idle') return;
    const t = setInterval(() => setLeft(x => x - 1), 1000);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => {
    if (phase === 'prep' && left <= 0) { setPhase('speak'); setLeft(part.speakSeconds); }
    else if (phase === 'speak' && left <= 0) { setPhase('idle'); r.stop(); }
  }, [left, phase]);
  function begin() {
    const tag = `Part ${pi + 1} · ${prompt ? prompt.q.slice(0, 40) : ''}`;
    if (part.prepSeconds) { setPhase('prep'); setLeft(part.prepSeconds); }
    else { setPhase('speak'); setLeft(part.speakSeconds); }
    void tag;
  }
  const [rec, setRec] = useState(false);
  useEffect(() => { if (phase === 'speak' && rec && !r.on) r.start(`Part ${pi + 1}, question ${qi + 1}`); }, [phase]);
  function next() {
    r.stop(); setPhase('idle'); setFollow(false);
    if (qi + 1 < part.prompts.length) setQi(qi + 1);
    else if (pi + 1 < parts.length) { setPi(pi + 1); setQi(0); }
    else {
      setFinished(true);
      d({ type: 'mockSave', attempt: { examId: exam.id, score: null, max: null, estimate: null, seconds: Math.round((Date.now() - startedAt.current) / 1000), detail: { parts: parts.length } } });
    }
  }
  if (finished) {
    return (
      <div className="flex flex-col gap-4 min-w-0">
        <MockHeader exam={exam} left={0} onExit={onExit} />
        <div className="card flex flex-col gap-3">
          <h2 className="h2">Interview complete</h2>
          <p className="muted small">LEVEL UP does not score speaking automatically. Use this checklist to reflect. If you have a teacher in Friends, you can also send them a Speaking task for a score — this is optional.</p>
          {SPEAKING_CRITERIA.map(c => (
            <div key={c} className="crit-row">
              <b className="small">{c}</b><span className="muted tiny">{SPEAKING_HINT[c]}</span>
              <div className="row mt-1">{['Confident', 'Partly', 'Not yet'].map(v => <button key={v} className={'chip' + (self[c] === v ? ' on' : '')} onClick={() => setSelf(x => ({ ...x, [c]: v }))}>{v}</button>)}</div>
            </div>
          ))}
          {r.clips.length > 0 && (
            <div className="flex flex-col gap-2"><b className="small">Your recordings (kept only in this browser tab)</b>
              {r.clips.map((c, i) => <div key={i} className="flex items-center gap-3 flex-wrap"><span className="muted tiny">{c.label}</span><audio controls src={c.url} /></div>)}
            </div>
          )}
          <div className="row"><Btn kind="p" onClick={() => go('learn')}>Practise Speaking in Learn</Btn><Btn onClick={onExit}>Back to mock exams</Btn></div>
        </div>
      </div>
    );
  }
  if (!part || !prompt) return null;
  return (
    <div className="flex flex-col gap-4 min-w-0">
      <MockHeader exam={exam} left={clock} onExit={() => { r.stop(); onExit(); }} />
      <div className="card flex flex-col gap-3">
        <div className="flex justify-between gap-2 flex-wrap"><h3 className="h3">{part.title}</h3><span className="muted tiny">Question {qi + 1} of {part.prompts.length} · part {pi + 1} of {parts.length}</span></div>
        <p className="muted small">{part.instructions}</p>
        {part.cueCard ? (
          <div className="cue-card"><b>{part.cueCard.topic}</b><p className="small mt-1">You should say:</p><ul className="list small">{part.cueCard.points.map(x => <li key={x}>{x}</li>)}</ul></div>
        ) : <h2 className="qtext">{prompt.q}</h2>}
        {follow && <div className="rulebox"><b>Follow-up:</b> {prompt.followUps.join(' ')}</div>}
        <div className="flex items-center gap-3 flex-wrap">
          {phase === 'idle' && <Btn kind="p" onClick={begin}>{part.prepSeconds ? 'Start preparation (1 minute)' : `Start answering (${part.speakSeconds} s)`}</Btn>}
          {phase !== 'idle' && <span className="mock-timer num">{phase === 'prep' ? 'Preparation' : 'Speaking'} · {fmtClock(Math.max(0, left))}</span>}
          {phase === 'speak' && <Btn onClick={() => { setLeft(0); }}>I have finished</Btn>}
          {phase === 'idle' && !follow && prompt.followUps.length > 0 && <Btn onClick={() => setFollow(true)}>Show follow-up question</Btn>}
          {phase === 'idle' && <Btn onClick={next}>{qi + 1 < part.prompts.length || pi + 1 < parts.length ? 'Next question' : 'Finish interview'}</Btn>}
        </div>
        {r.supported && (
          <label className="check small"><input type="checkbox" checked={rec} onChange={e => setRec(e.target.checked)} disabled={phase !== 'idle'} /> Record my answers for self-review (audio stays in this browser tab and is not uploaded){r.on ? ' · recording…' : ''}</label>
        )}
        {r.err && <p className="small" style={{ color: 'var(--bad)' }}>{r.err}</p>}
      </div>
    </div>
  );
}

// Result screen of the previous test version, kept so older results still display.
function LegacyResultView() {
  const { me, d, go } = useApp();
  const r = (me.test as TestState).result as TestResult;
  const [conf, setConf] = useState(false);
  if (!r) return <div className="card"><Empty icon="warn" title="No result stored" text="Take the placement test to generate a level estimate." action={<Btn kind="p" icon="refresh" onClick={() => d({ type: 'testReset' })}>Start the test</Btn>} /></div>;
  const correct = correctOf(r), asked = askedOf(r);
  return (
    <Page eyebrow="Placement result" title="Your level, mapped" subtitle="Here is the estimate, the evidence behind it, and exactly where your learning starts.">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px] items-start">
        <div className="flex flex-col gap-4 min-w-0">
          <div className="card feature flex flex-col gap-4">
            <span className="pill accent" style={{ alignSelf: 'flex-start' }}>provisional result</span>
            <div className="flex items-center gap-4 flex-wrap">
              <span className="lv big" data-l={r.level}>{r.level}</span>
              <div className="min-w-0">
                <h2 className="h1">{LEVEL_TITLE[r.level]}</h2>
                <p className="muted">{correct} of {asked} correct · estimate accuracy <b className="num">{r.confidence}%</b></p>
                <p className="muted small mt-1">Your level in the system: <b>{me.level}</b>{LI(r.level) < LI(me.level) ? ' (the new estimate is below your current level, so it was not lowered)' : ''}.</p>
              </div>
            </div>
            <div className="row"><Btn kind="p" icon="book" onClick={() => go('learn')}>Start learning at {r.level}</Btn><Btn icon="repeat" onClick={() => go('review')} disabled={!me.mistakes.length}>Review {me.mistakes.length} mistake{me.mistakes.length === 1 ? '' : 's'}</Btn></div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="card flex flex-col gap-3">
              <h3 className="h3">By skill</h3>
              {(Object.keys(r.bySkill) as Skill[]).map(k => {
                const [c, n] = r.bySkill[k];
                return <div key={k}><div className="flex justify-between small"><span>{SKILL_LABEL[k]}</span><span className="num">{c} / {n}</span></div><Bar v={c} max={Math.max(1, n)} /><span className="muted tiny">{n ? `${pct(c, n)}% correct` : 'not assessed'}</span></div>;
              })}
            </div>
            <div className="card flex flex-col gap-3">
              <h3 className="h3">By level</h3>
              {LEVELS.map(l => {
                const [c, n] = r.byLevel[l];
                return <div key={l} className="flex items-center gap-2"><LvChip l={l} /><div className="grow"><Bar v={c} max={Math.max(1, n)} tone={`var(--l${LI(l) + 1})`} /></div><span className="num tiny muted" style={{ minWidth: 54, textAlign: 'right' }}>{n ? `${c}/${n}` : 'not asked'}</span></div>;
              })}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="card"><h3 className="h3">Strengths</h3>
              {r.strengths.length ? <div className="row mt-2">{r.strengths.map(k => <span key={k} className="pill graded">{SKILL_LABEL[k]}</span>)}</div>
                : <p className="muted small mt-2">No clear strengths yet — your profile is even. A few lessons will reveal one.</p>}
            </div>
            <div className="card"><h3 className="h3">Areas to improve</h3>
              {r.weak.length ? <div className="row mt-2">{r.weak.map(k => <span key={k} className="pill pending">{SKILL_LABEL[k]}</span>)}</div>
                : <p className="muted small mt-2">No weak spots found in this sample. Keep the streak and try a harder level later.</p>}
            </div>
          </div>

          <div className="card flex flex-col gap-3">
            <h3 className="h3">Your starting pool</h3>
            <p className="muted"><b className="num">{r.pool}</b> tasks across {LESSONS.filter(l => l.level === r.level).length} lessons at level {r.level}, plus <b className="num">{me.mistakes.length}</b> mistake{me.mistakes.length === 1 ? '' : 's'} already queued in Smart review.</p>
            <div className="flex gap-2 flex-wrap">
              <Btn kind="p" icon="book" onClick={() => go('learn')}>Start learning</Btn>
              <Btn icon="repeat" onClick={() => go('review')} disabled={!me.mistakes.length}>Review mistakes</Btn>
              <Btn icon="refresh" onClick={() => setConf(true)}>Retake test</Btn>
            </div>
          </div>
        </div>

        <aside className="card preview">
          <h3 className="h3">Confidence</h3>
          <div className="flex items-baseline gap-1"><b className="num" style={{ font: '800 2rem/1 var(--font-display)' }}>{r.confidence}%</b><span className="muted small">estimate accuracy</span></div>
          <Bar v={r.confidence} max={100} h={9} tone="var(--l3)" />
          <div className="meter-ticks"><span>low</span><span>medium</span><span>high</span></div>
          <hr className="hr" />
          <h4 className="h4">How it is computed</h4>
          <p className="muted small">Questions are chosen adaptively around your last answer. A level counts when at least 60% of its questions are correct; B2 and C1 need at least two questions at that level.</p>
          <div className="rulebox"><b>Not final.</b> Teachers can adjust your level in the student database after a live review.</div>
        </aside>
      </div>

      {conf && (
        <Modal label="Retake the placement test" onClose={() => setConf(false)}>
          <div className="modal-head"><h2 className="h2">Retake the placement test?</h2><button className="icon-b" aria-label="Close" onClick={() => setConf(false)}><Ic n="x" /></button></div>
          <p className="muted">The current result and skill breakdown will be replaced by the new attempt. Your level is only raised by a better result — it is never lowered automatically.</p>
          <div className="modal-actions"><Btn onClick={() => setConf(false)}>Keep this result</Btn><Btn kind="p" icon="refresh" onClick={() => { d({ type: 'testReset' }); setConf(false); }}>Start a new attempt</Btn></div>
        </Modal>
      )}
    </Page>
  );
}

// ============================================================
// LEARN
// ============================================================
function LevelBrowser({ onBack }: { onBack: () => void }) {
  const { me, setCtx, go } = useApp();
  const [lvl, setLvl] = useState<Level | null>(null);
  const [run, setRun] = useState<{ title: string; queue: string[]; topic?: string } | null>(null);
  const [hint, setHint] = useState('');
  const cur = LI(me.level);
  useEffect(() => { if (!run) setCtx({ item: null, answered: false, inTest: false }); }, [run]);
  if (run) return <Runner title={run.title} queue={run.queue} topic={run.topic} mode="lesson" onExit={() => setRun(null)} />;
  if (lvl) {
    const lessons = LESSONS.filter(l => l.level === lvl), all = lessons.flatMap(l => l.items);
    const review = LI(lvl) < cur;
    return (
      <div className="flex flex-col gap-4 min-w-0">
        <div className="flex items-center gap-3 flex-wrap">
          <Btn icon="back" onClick={() => setLvl(null)}>All levels</Btn>
          <LvChip l={lvl} /><h1 className="h1">{LEVEL_TITLE[lvl]}</h1>
          <span className={'pill ' + (me.placed && lvl === me.level ? 'accent' : review ? 'graded' : '')}>{me.placed && lvl === me.level ? 'current level' : review ? 'review mode' : 'open'}</span>
        </div>
        {review
          ? <p className="muted">Review mode: you can solve these tasks again for practice, but they do not advance the bar to the next level and give fewer XP.</p>
          : <p className="muted">Every correct task at this level brings the next one closer: <b className="num" style={{ color: 'var(--ink)' }}>{me.progress} / {need(lvl) || '∞'}</b>.</p>}
        <div className="grid gap-3 md:grid-cols-3">
          {lessons.map(l => {
            const done = l.items.filter(i => me.done[i]).length;
            const isNext = l === lessons.find(x => x.items.some(i => !me.done[i]));
            const complete = done >= l.items.length;
            return (
              <div key={l.id} className="card flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2"><h3 className="h3">{l.title}</h3>{complete && <span className="pill graded">done</span>}</div>
                <p className="muted small">{lessonSub(l)}</p>
                <div><Bar v={done} max={l.items.length} /><span className="muted tiny num">{done} / {l.items.length} done</span></div>
                <div className="mt-auto pt-1"><Btn kind={isNext ? 'p' : 'g'} onClick={() => setRun({ title: l.title, queue: l.items, topic: l.topic })}>{complete ? 'Practise again' : done ? 'Continue lesson' : 'Start lesson'}</Btn></div>
              </div>
            );
          })}
        </div>
        <div className="card flex items-center justify-between gap-3 flex-wrap">
          <div><h3 className="h3">Quick practice</h3><p className="muted small">5 random tasks of level {lvl} — a perfect warm-up.</p></div>
          <Btn onClick={() => setRun({ title: `Quick practice ${lvl}`, queue: all.slice().sort(() => Math.random() - .5).slice(0, 5) })}>Start 5-question drill</Btn>
        </div>
      </div>
    );
  }
  return (
    <Page title="All levels" subtitle="Your level and everything below it are open. Higher levels unlock as you complete tasks." actions={<Btn icon="back" onClick={onBack}>Back to Learn</Btn>}>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {LEVELS.map((l, i) => {
          const locked = i > cur, n = need(l), isCur = i === cur && !!me.placed, done = i < cur;
          const left = Math.max(0, (need(me.level) || 0) - me.progress);
          const reason = !me.placed ? 'Take the Placement Test to find your level' : i === cur + 1 ? `Complete ${left} more task${left === 1 ? '' : 's'} at ${me.level} to unlock ${l}` : `Unlock ${LEVELS[i - 1]} first`;
          return (
            <button key={l} className={'lvl-card ' + (locked ? 'locked ' : '') + (isCur ? 'current' : '')} aria-disabled={locked}
              onClick={() => locked ? setHint(`${l} · ${reason}`) : setLvl(l)}>
              <div className="flex items-center gap-3">
                <LvChip l={l} /><b>{LEVEL_TITLE[l]}</b><span className="grow" />
                {locked ? <Ic n="lock" s={16} /> : done ? <span className="pill graded">completed</span> : me.placed ? <span className="pill accent">current</span> : <span className="pill">open</span>}
              </div>
              <div className="muted small">{n ? `${n} tasks to advance` : 'Final level of the programme'} · {LESSONS.filter(x => x.level === l).length} lessons · {LESSONS.filter(x => x.level === l).reduce((a, x) => a + x.items.length, 0)} tasks</div>
              {isCur && n && <div><Bar v={me.progress} max={n} tone={`var(--l${i + 1})`} /><span className="muted tiny num">{me.progress} / {n}</span></div>}
              {locked && <div className="muted small">{reason}</div>}
              {!locked && !isCur && <div className="muted small">Open for practice. Reviews give fewer XP.</div>}
            </button>
          );
        })}
      </div>
      {hint && <div className="card hintbox" role="status"><Ic n="lock" s={17} /><span className="small">{hint}</span><button className="link small ml-auto" onClick={() => setHint('')}>Dismiss</button></div>}
      <div className="card flex items-center justify-between gap-3 flex-wrap">
        <div><h3 className="h3">Not sure where to start?</h3><p className="muted small">The placement test picks your level and starting lesson pool automatically.</p></div>
        <Btn kind="p" icon="test" onClick={() => go('test')}>{me.placed ? 'View result or retake' : 'Take the placement test'}</Btn>
      </div>
    </Page>
  );
}

function lessonSub(l: Lesson) {
  if (l.sub) return l.sub;
  return `${RULES[l.topic] ? RULES[l.topic].title : 'Vocabulary'} · ${l.items.length} tasks`;
}
function LessonCard({ l, primary, onStart }: { l: Lesson; primary: boolean; onStart: () => void }) {
  const { me } = useApp();
  const done = l.items.filter(i => me.done[i]).length, complete = done >= l.items.length;
  return (
    <div className="card flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2"><h3 className="h3">{l.title}</h3>{complete && <span className="pill graded">done</span>}</div>
      <p className="muted small">{l.level} · {lessonSub(l)}</p>
      <div><Bar v={done} max={l.items.length} /><span className="muted tiny num">{done} / {l.items.length} done</span></div>
      <div className="mt-auto pt-1"><Btn kind={primary ? 'p' : 'g'} onClick={onStart}>{complete ? 'Practise again' : done ? 'Continue lesson' : 'Start lesson'}</Btn></div>
    </div>
  );
}

const SKILL_TABS: [string, string][] = [['reading', 'Reading'], ['writing', 'Writing'], ['listening', 'Listening'], ['speaking', 'Speaking']];
function LockedRow({ title, level, sub }: { title: string; level: Level; sub: string }) {
  return (
    <div className="lesson-row locked">
      <Ic n="lock" s={15} /><span className="grow min-w-0 truncate">{title}</span>
      <span className="muted tiny">{sub}</span><LvChip l={level} />
    </div>
  );
}
function Learn({ initialSkill }: { initialSkill?: string }) {
  const { me, s, setCtx, go } = useApp();
  const [skill, setSkill] = useState<string | null>(initialSkill || null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstScroll = useRef(!!initialSkill);
  useEffect(() => {
    if (!skill) return;
    const to = (behavior: ScrollBehavior) => panelRef.current && panelRef.current.scrollIntoView({ behavior, block: 'start' });
    if (!firstScroll.current) { to('smooth'); return; }
    // Opened straight from a link (e.g. Home → Open Speaking): the page above the panel is still settling, so scroll again once it has.
    firstScroll.current = false; to('auto'); const t = setTimeout(() => to('auto'), 450); return () => clearTimeout(t);
  }, [skill]);
  const [levels, setLevels] = useState(false);
  const [run, setRun] = useState<{ title: string; queue: string[]; topic?: string } | null>(null);
  useEffect(() => { if (!run) setCtx({ item: null, answered: false, inTest: false }); }, [run]);
  const { param } = useApp();
  const topic: { l: Level; id: string } | null = param && param.topic ? { l: param.l, id: param.topic } : null;
  const setTopic = (x: { l: Level; id: string } | null) => go('learn', x ? { topic: x.id, l: x.l } : null);
  if (run) return <Runner title={run.title} queue={run.queue} topic={run.topic} mode="lesson" onExit={() => setRun(null)} />;
  if (topic) return <TopicHost level={topic.l} id={topic.id} onBack={() => { setTopic(null); window.scrollTo({ top: 0 }); }} onOpen={id => setTopic({ l: topic.l, id })} />;
  if (levels) return <LevelBrowser onBack={() => setLevels(false)} />;
  const cur = LI(me.level), n = need(me.level), nxt = LEVELS[cur + 1];
  const isOpen = (l: Level) => LI(l) <= cur;
  const atLevel = LESSONS.filter(l => l.level === me.level);
  const next = atLevel.find(l => l.items.some(i => !me.done[i]));
  const start = (l: Lesson) => setRun({ title: l.title, queue: l.items, topic: l.topic });
  const t = me.test;
  // Writing = grammar lessons (sentence building, typed answers); Reading = vocabulary and words-in-context tasks.
  const grammar = LESSONS.filter(l => l.skill === 'grammar'), vocab = LESSONS.filter(l => l.skill === 'vocab');
  const texts = LESSONS.filter(l => l.skill === 'reading'), audio = LESSONS.filter(l => l.skill === 'listening');
  const readingByLevel = LEVELS.filter(isOpen).map(l => {
    const ids = LESSONS.filter(x => x.level === l && (x.skill === 'grammar' || x.skill === 'vocab') && !x.id.startsWith('N-')).flatMap(x => x.items).filter(id => ITEMS[id] && ['vocab', 'context', 'reading'].includes(ITEMS[id].skill));
    return { l, ids, done: ids.filter(id => me.done[id]).length };
  }).filter(x => x.ids.length);
  const subs = s.subs.filter((x: Sub) => x.student === me.id);
  const readDone = readingByLevel.reduce((x, r) => x + r.done, 0), readAll = readingByLevel.reduce((x, r) => x + r.ids.length, 0);
  const gramHere = grammar.filter(l => l.level === me.level), gramDone = gramHere.filter(l => l.items.every(i => me.done[i])).length;
  const spokenGraded = LEVELS.filter(isOpen).filter(l => subs.some((x: Sub) => x.level === l && x.status === 'graded')).length;
  const skillCards = [
    { id: 'reading', title: 'Reading', text: 'Read and understand real English.', glyph: 'reading', stat: `${readDone} of ${readAll} tasks done` },
    { id: 'writing', title: 'Writing', text: 'Express your ideas in English.', glyph: 'writing', stat: `${gramDone} of ${gramHere.length} lessons at ${me.level}` },
    { id: 'listening', title: 'Listening', text: 'Understand native speakers.', glyph: 'listening', stat: `${audio.filter(l => isOpen(l.level)).length} lessons open` },
    { id: 'speaking', title: 'Speaking', text: 'Speak with confidence.', glyph: 'speaking', stat: `${spokenGraded} of ${LEVELS.filter(isOpen).length} tasks graded` }
  ];
  const speakStatus = (l: Level) => {
    const mine = subs.filter((x: Sub) => x.level === l);
    const g = mine.find((x: Sub) => x.status === 'graded');
    return g ? `graded ${g.score}/100` : mine.length ? 'with a teacher' : 'not started';
  };
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <header className="learn-head">
        <div className="min-w-0">
          {me.placed && <span className="lv-pill">{me.level} Level</span>}
          <h1 className="h1 mt-2">Your learning journey</h1>
          <p className="muted">Build your skills. Reach your goals.</p>
          {!me.placed && <LevelPrompt />}
        </div>
        <div className="learn-meter">
          <span className="muted tiny num">{atLevel.filter(l => l.items.every(i => me.done[i])).length} / {atLevel.length} lessons</span>
          <Bar v={atLevel.filter(l => l.items.every(i => me.done[i])).length} max={atLevel.length || 1} h={6} />
        </div>
      </header>

      <div className="skill-grid">
        {skillCards.map(c => (
          <button key={c.id} className={'skill-card' + (skill === c.id ? ' on' : '')} onClick={() => setSkill(skill === c.id ? null : c.id)} aria-expanded={skill === c.id}>
            <SkillGlyph k={c.glyph} />
            <span className="skill-body">
              <b className="h2">{c.title}</b>
              <span className="muted small">{c.text}</span>
              <span className="skill-go" aria-hidden="true"><Ic n="arrowR" s={16} /></span>
            </span>
          </button>
        ))}
      </div>

      <div className="learn-actions">
        <button className="card learn-review" onClick={() => go('review')}>
          <Ic n="book" s={20} />
          <span className="grow min-w-0"><b className="small">Review</b><span className="muted tiny">Go back and practice difficult topics.</span></span>
          <Ic n="arrowR" s={16} />
        </button>
        <button className="card learn-review" onClick={() => go('test', { mock: true })}>
          <Ic n="test" s={20} />
          <span className="grow min-w-0"><b className="small">Mock Tests</b><span className="muted tiny">A practice exam for each level, A1 to C2.</span></span>
          <Ic n="arrowR" s={16} />
        </button>
        {next
          ? <Btn kind={me.placed ? 'p' : undefined} className="btn-lg btn-pill" onClick={() => start(next)}>Continue learning <Ic n="arrowR" s={16} /></Btn>
          : <Btn kind="p" className="btn-lg btn-pill" onClick={() => setLevels(true)}>Browse all levels <Ic n="arrowR" s={16} /></Btn>}
      </div>

      <TopicCourse onOpen={(l, id) => { setTopic({ l, id }); window.scrollTo({ top: 0 }); }} />

      <div ref={panelRef} className="scroll-anchor" />
      {skill && <h2 className="h2">{SKILL_TABS.find(x => x[0] === skill)![1]}</h2>}
      {skill === 'reading' && (
        <div className="flex flex-col gap-5">
          <p className="muted small">Read real texts — messages, notices, reviews and articles — and answer questions about the main idea, details and meaning. Then build your vocabulary.</p>
          <Section title="Reading texts" sub="Longer and harder texts at each level.">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{texts.filter(l => isOpen(l.level)).sort((a, b) => LI(b.level) - LI(a.level)).map(l => <LessonCard key={l.id} l={l} primary={l.level === me.level} onStart={() => start(l)} />)}</div>
            <div className="flex flex-col gap-2">{texts.filter(l => !isOpen(l.level)).map(l => <LockedRow key={l.id} title={l.title} level={l.level} sub={`opens at ${l.level}`} />)}</div>
          </Section>
          <Section title="Words in context">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {readingByLevel.map(x => (
                <div key={x.l} className="card flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2"><h3 className="h3">{LEVEL_TITLE[x.l]}</h3><LvChip l={x.l} /></div>
                  <div><Bar v={x.done} max={x.ids.length} /><span className="muted tiny num">{x.done} / {x.ids.length} done</span></div>
                  <div className="mt-auto pt-1"><Btn onClick={() => setRun({ title: `Reading · ${x.l} words in context`, queue: x.ids })}>{x.done >= x.ids.length ? 'Practise again' : x.done ? 'Continue' : 'Start'}</Btn></div>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Vocabulary lessons">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{vocab.filter(l => isOpen(l.level)).map(l => <LessonCard key={l.id} l={l} primary={false} onStart={() => start(l)} />)}</div>
            <div className="flex flex-col gap-2">{vocab.filter(l => !isOpen(l.level)).map(l => <LockedRow key={l.id} title={l.title} level={l.level} sub={`${l.items.length} tasks · opens at ${l.level}`} />)}</div>
          </Section>
        </div>
      )}

      {skill === 'writing' && (
        <div className="flex flex-col gap-5">
          <p className="muted small">Write real texts and get feedback on four criteria, then practise the grammar you need: every lesson starts with a short rule and mixes several task types.</p>
          <WritingPractice />
          <Section title={me.placed ? `Grammar lessons · ${me.level}` : 'Grammar lessons'}>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{grammar.filter(l => l.level === me.level).map(l => <LessonCard key={l.id} l={l} primary={l === next} onStart={() => start(l)} />)}</div>
          </Section>
          {grammar.some(l => LI(l.level) < cur) && (
            <Section title="Earlier levels" sub="Open for revision. Reviews give fewer XP.">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{grammar.filter(l => LI(l.level) < cur).map(l => <LessonCard key={l.id} l={l} primary={false} onStart={() => start(l)} />)}</div>
            </Section>
          )}
          {nxt && (
            <Section title={`Next level · ${nxt}`}>
              <div className="flex flex-col gap-2">{grammar.filter(l => l.level === nxt).map(l => <LockedRow key={l.id} title={l.title} level={l.level} sub={RULES[l.topic] ? RULES[l.topic].title : ''} />)}</div>
            </Section>
          )}
        </div>
      )}

      {skill === 'listening' && (
        <div className="flex flex-col gap-5">
          <p className="muted small">Real recordings by human speakers for each level, plus practice dialogues voiced by an AI speech model (Kokoro), marked “AI voice”. Transcripts appear after you answer.</p>
          <RealListening />
          <Section title="Listening lessons">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{audio.filter(l => isOpen(l.level)).sort((a, b) => LI(b.level) - LI(a.level)).map(l => <LessonCard key={l.id} l={l} primary={l.level === me.level} onStart={() => start(l)} />)}</div>
            <div className="flex flex-col gap-2">{audio.filter(l => !isOpen(l.level)).map(l => <LockedRow key={l.id} title={l.title} level={l.level} sub={`opens at ${l.level}`} />)}</div>
          </Section>
        </div>
      )}

      {skill === 'speaking' && (
        <div className="flex flex-col gap-5">
          <p className="muted small">Talk with a partner, take an IELTS-style test, play real-life situations and work on pronunciation. The studio gives learning estimates; an official score comes only from a teacher.</p>
          <React.Suspense fallback={<div className="card muted small">Loading the Speaking studio…</div>}><SpeakingHub /></React.Suspense>
          <h3 className="h3">Classic timed practice</h3>
          <SpeakingPractice />
          {SOCIAL_ON ? <>
            <Section title="Get a teacher's score (optional)" sub="Send one task per level to a teacher from your friends list.">
              <div className="flex flex-col gap-2">
                {LEVELS.map(l => isOpen(l)
                  ? <div key={l} className="lesson-row"><LvChip l={l} /><span className="grow min-w-0">{SPEAKING_PROMPTS[l]}</span><span className="muted tiny whitespace-nowrap">{speakStatus(l)}</span></div>
                  : <LockedRow key={l} title={SPEAKING_PROMPTS[l]} level={l} sub={`opens at ${l}`} />)}
              </div>
            </Section>
            <StudentSpeaking embedded />
          </> : (
            // Friends are turned off, so a student cannot pick a teacher here; a teacher's score comes through Classes.
            <div className="card flex flex-col gap-2">
              <h3 className="h3">Get a teacher's score (optional)</h3>
              <p className="muted small">Your teacher gives Speaking tasks in Classes. Record your answer there and the teacher listens and gives a score.</p>
              <div><Btn onClick={() => go('classes')}>Open Classes</Btn></div>
            </div>
          )}
        </div>
      )}

      <div className="flex justify-between items-center gap-3 flex-wrap muted small">
        <span>All lessons by level, A1 to C2</span>
        <Btn className="btn-sm" kind="ghost" onClick={() => setLevels(true)}>All levels</Btn>
      </div>
    </div>
  );
}


// ---------- Topic course (A1–C2): study → practise → Topic Test. Level Mock Tests. ----------
// Content lives in src/topics/<level>.ts and src/levelMocks/<level>.ts and is loaded per level on demand.
// Topic Tests and Mock Tests never change the student's CEFR level: only the Placement Test sets it.
const TOPIC_MODS = import.meta.glob<{ TOPICS: Topic[] }>('./topics/[abc][12].ts');
const LMOCK_MODS = import.meta.glob<{ MOCK: LevelMock }>('./levelMocks/[abc][12].ts');
const topicCache: Partial<Record<Level, Topic[]>> = {};
const lmockCache: Partial<Record<Level, LevelMock>> = {};
function useLevelContent(l: Level) {
  const k = l.toLowerCase();
  const tl = TOPIC_MODS[`./topics/${k}.ts`], ml = LMOCK_MODS[`./levelMocks/${k}.ts`];
  const [, setTick] = useState(0);
  const [err, setErr] = useState(false);
  useEffect(() => {
    let live = true; setErr(false);
    Promise.all([
      !topicCache[l] && tl ? tl().then(m => { topicCache[l] = prepTopics(m.TOPICS); }) : null,
      !lmockCache[l] && ml ? ml().then(m => { lmockCache[l] = prepMock(m.MOCK); }) : null
    ]).then(() => { if (live) setTick(x => x + 1); }, () => { if (live) setErr(true); });
    return () => { live = false; };
  }, [l]);
  return { topics: topicCache[l] || null, mock: lmockCache[l] || null, hasTopics: !!tl, hasMock: !!ml, err };
}
const TQ_SKILL_ORDER: Record<string, number> = { vocab: 0, grammar: 1, use: 2, reading: 3, listening: 4 };
function tqValueText(q: TQ, v: any): string | number | null {
  if (q.type === 'order') return Array.isArray(v) && v.length ? v.map((i: number) => (q.words as string[])[i]).join(' ') : null;
  return v === undefined ? null : v;
}
function tqRight(q: TQ, v: any) { return hasKey(q) ? isCorrect(q, tqValueText(q, v)) : serverRight(q.id); }
function tqAnswerText(q: TQ) {
  if (!hasKey(q)) return '';
  if (typeof q.answer === 'number') return (q.options || [])[q.answer];
  return q.answer[0];
}
function masteryOf(p: number) { return p >= 80 ? 'Mastered' : p >= 60 ? 'Nearly there' : 'Needs review'; }

function QView({ q, n, value, onChange, reveal }: { q: TQ; n?: number; value: any; onChange: (v: any) => void; reveal: boolean }) {
  const right = reveal ? tqRight(q, value) : null;
  const words = q.words || [];
  const picked: number[] = Array.isArray(value) ? value : [];
  return (
    <div className={'mq' + (reveal ? (right ? ' ok' : ' bad') : '')}>
      <p className="small">{n ? <b className="num">{n}. </b> : null}{q.type === 'error' ? <span className="muted">Find the mistake · </span> : null}{q.q}</p>
      {q.type === 'gap' && (
        <input className="inp mq-inp" value={(value as string) || ''} disabled={reveal} onChange={e => onChange(e.target.value)} placeholder="your answer" aria-label={`Answer ${n || ''}`} autoComplete="off" spellCheck={false} />
      )}
      {(q.type === 'mcq' || q.type === 'error') && (
        <div className="mq-opts" role="radiogroup" aria-label={`Question ${n || ''}`}>
          {(q.options || []).map((o, i) => (
            <button key={i} role="radio" aria-checked={value === i} disabled={reveal}
              className={'opt mq-opt ' + (value === i ? 'sel ' : '') + (reveal && (hasKey(q) ? i === q.answer : value === i && right) ? 'right' : reveal && value === i ? 'wrong' : '')}
              onClick={() => onChange(i)}>{q.type === 'error' ? o : `${String.fromCharCode(65 + i)}. ${o}`}</button>
          ))}
        </div>
      )}
      {q.type === 'order' && (
        <div className="flex flex-col gap-2">
          <div className="order-line" aria-label="Your sentence">
            {picked.length ? picked.map((i, k) => (
              <button key={k} className="opt mq-opt sel" disabled={reveal} onClick={() => onChange(picked.filter((_, x) => x !== k))} aria-label={`Remove ${words[i]}`}>{words[i]}</button>
            )) : <span className="muted tiny">Tap the words in the right order.</span>}
          </div>
          <div className="mq-opts">
            {words.map((w, i) => picked.includes(i) ? null : (
              <button key={i} className="opt mq-opt" disabled={reveal} onClick={() => onChange([...picked, i])}>{w}</button>
            ))}
          </div>
        </div>
      )}
      {reveal && (
        <p className="tiny mq-fb"><b>{right ? 'Correct.' : !hasKey(q) ? 'Not correct.' : q.type === 'error' ? `The mistake is “${tqAnswerText(q)}”.` : `Answer: ${endDot(tqAnswerText(q))}`}</b> {q.explain} <span className="muted">· {SKILL_NAME[q.skill]}</span></p>
      )}
    </div>
  );
}
function PracticeQ({ q, n }: { q: TQ; n: number }) {
  const [v, setV] = useState<any>(undefined);
  const [shown, setShown] = useState(false);
  const empty = v === undefined || v === '' || (Array.isArray(v) && !v.length);
  return (
    <div className="flex flex-col gap-1">
      <QView q={q} n={n} value={v} onChange={setV} reveal={shown} />
      <div className="row">{!shown ? <Btn className="btn-sm" disabled={empty} onClick={() => setShown(true)}>Check</Btn> : <Btn className="btn-sm" kind="ghost" onClick={() => { setV(undefined); setShown(false); }}>Try again</Btn>}</div>
    </div>
  );
}
function TaskBox({ task }: { task: NonNullable<Topic['task']> }) {
  const [text, setText] = useState('');
  const [ticks, setTicks] = useState<Record<number, boolean>>({});
  const rec = useRecorder();
  const words = wordsIn(text);
  return (
    <div className="card flex flex-col gap-3">
      <h3 className="h3">{task.kind === 'writing' ? 'Practical task · Writing' : 'Practical task · Speaking'}</h3>
      <p className="small" style={{ whiteSpace: 'pre-line' }}>{task.prompt}</p>
      {task.kind === 'writing' ? (
        <>
          <textarea className="inp" rows={6} value={text} onChange={e => setText(e.target.value)} aria-label="Your text" placeholder="Write here" />
          <span className={'tiny num ' + (task.minWords && words >= task.minWords ? '' : 'muted')}>{words} words{task.minWords ? ` · aim for at least ${task.minWords}` : ''}</span>
        </>
      ) : rec.supported ? (
        <div className="flex flex-col gap-2">
          <div className="row">{rec.on ? <Btn kind="d" onClick={() => rec.stop()}>Stop recording</Btn> : <Btn icon="mic" onClick={() => rec.start('Answer')}>Record your answer</Btn>}</div>
          {rec.err && <p className="tiny" role="alert">{rec.err}</p>}
          {rec.clips.map((c, i) => <audio key={i} controls src={c.url} className="w-full" />)}
        </div>
      ) : <p className="muted small">Recording is not supported in this browser. Say your answer aloud, then use the checklist.</p>}
      <div className="flex flex-col gap-1">
        <b className="small">Check your answer yourself</b>
        {task.checklist.map((c, i) => (
          <label key={i} className="small flex gap-2 items-start"><input type="checkbox" checked={!!ticks[i]} onChange={e => setTicks(x => ({ ...x, [i]: e.target.checked }))} /> <span>{c}</span></label>
        ))}
        <span className="muted tiny">This task is self-checked and does not count towards the Topic Test score.</span>
      </div>
    </div>
  );
}
// Topic Test length by level: short enough for one sitting, long enough to cover the topic's skills.
const TOPIC_TEST_LEN: Record<string, number> = { A1: 10, A2: 10, B1: 12, B2: 12, C1: 12, C2: 12 };
const stemWords = (q: TQ) => new Set(norm(q.q.replace(/_+/g, ' ')).split(' ').filter(w => w.length > 3));
function tqAnswer(q: TQ) { return norm(Array.isArray(q.answer) ? q.answer[0] : (q.options || [])[q.answer as number] || ''); }
// two items are "the same check" when they share the correct answer and the same kind of task, or have almost the same stem
function sameCheck(a: TQ, b: TQ) {
  if (a.type === b.type && a.skill === b.skill && tqAnswer(a) && tqAnswer(a) === tqAnswer(b)) return true;
  const A = stemWords(a), B = stemWords(b); if (A.size < 3 || B.size < 3) return false;
  let both = 0; A.forEach(w => { if (B.has(w)) both++; });
  return both / Math.min(A.size, B.size) >= 0.7;
}
function pickTopicQuestions(t: Topic, seed: string): TQ[] {
  const pool = t.test.questions, size = Math.min(TOPIC_TEST_LEN[t.level] || TOPIC_TEST_SIZE, pool.length);
  const sh = seededShuffle(pool, seed).items;
  const chosen: TQ[] = [];
  const take = (q: TQ) => { if (chosen.length < size && !chosen.includes(q) && !chosen.some(c => sameCheck(c, q))) chosen.push(q); };
  // listening and reading first (up to 3 each), then rotate through the other skills and question types
  sh.filter(q => q.skill === 'listening').slice(0, 3).forEach(take);
  sh.filter(q => q.skill === 'reading').slice(0, 3).forEach(take);
  for (const sk of ['grammar', 'vocab', 'use'] as TSkill[]) { const q = sh.find(x => x.skill === sk && !chosen.includes(x) && !chosen.some(c => sameCheck(c, x))); if (q) take(q); } // every skill in the pool appears
  const rest = sh.filter(q => !chosen.includes(q));
  const used = (q: TQ) => chosen.filter(c => c.skill === q.skill).length * 2 + chosen.filter(c => c.type === q.type).length;
  while (chosen.length < size) {
    const cand = rest.filter(q => !chosen.includes(q) && !chosen.some(c => sameCheck(c, q))).sort((a, b) => used(a) - used(b));
    if (!cand.length) break;
    take(cand[0]);
  }
  for (const q of sh) { if (chosen.length >= size) break; if (!chosen.includes(q)) chosen.push(q); } // pool too small for full variety
  return pool.filter(q => chosen.includes(q)).sort((a, b) => (TQ_SKILL_ORDER[a.skill] - TQ_SKILL_ORDER[b.skill]) || (a.difficulty - b.difficulty));
}
function TopicTest({ t, next, onExit, onNext }: { t: Topic; next: Topic | null; onExit: () => void; onNext: () => void }) {
  const { me, d } = useApp();
  const attempts = (me.topics || {})[t.id] || [];
  const { setCtx } = useApp();
  const qs0 = useMemo(() => pickTopicQuestions(t, `${me.id}:${t.id}:${Date.now()}`), [t.id]);
  const [noAudio, setNoAudio] = useState(false);
  const qs = noAudio ? qs0.filter(q => q.skill !== 'listening') : qs0;
  const [ans, setAns] = useState<Record<string, any>>({});
  const [done, setDone] = useState<null | { score: number; max: number }>(null);
  const started = !done && Object.keys(ans).length > 0;
  useNavGuard(started, 'Leave this Topic Test? Your answers will not be saved.');
  useEffect(() => { setCtx({ item: null, answered: false, inTest: !done }); return () => setCtx({ item: null, answered: false, inTest: false }); }, [!!done]);
  const exit = () => { if (started && !window.confirm('Leave this Topic Test? Your answers will not be saved.')) return; setNavGuard(null); onExit(); };
  const answered = qs.filter(q => { const v = ans[q.id]; return v !== undefined && v !== '' && !(Array.isArray(v) && !v.length); }).length;
  const hasR = qs.some(q => q.skill === 'reading'), hasL = qs.some(q => q.skill === 'listening');
  function submit() {
    const left = qs.length - answered;
    if (left > 0 && !window.confirm(`${left} of ${qs.length} questions are still unanswered and will count as wrong. Submit anyway?`)) return;
    const pts = (q: TQ) => q.points || 1;
    const max = qs.reduce((a, q) => a + pts(q), 0);
    const score = qs.reduce((a, q) => a + (tqRight(q, ans[q.id]) ? pts(q) : 0), 0);
    const wrong = qs.filter(q => !tqRight(q, ans[q.id])).map(q => q.id);
    setDone({ score, max });
    setNavGuard(null);
    qs.forEach(q => noteAnswer(q.id, choiceText(q, tqValueText(q, ans[q.id]))));
    d({ type: 'topicSave', id: t.id, attempt: { t: Date.now(), score, max, wrong } });
    window.scrollTo({ top: 0 });
  }
  const p = done ? pct(done.score, done.max) : 0;
  const bySkill: Record<string, [number, number]> = {};
  if (done) qs.forEach(q => { const b = bySkill[q.skill] || (bySkill[q.skill] = [0, 0]); b[1]++; if (tqRight(q, ans[q.id])) b[0]++; });
  return (
    <div className="flex flex-col gap-4 min-w-0">
      <div className="card flex items-center justify-between gap-3 flex-wrap mock-head">
        <div className="min-w-0"><b>Topic Test · {t.title}</b><div className="muted tiny">{t.level} · topic {t.n} · {qs.length} questions · checks what you studied in this topic</div></div>
        <div className="row">
          {!done && <span className="muted tiny num">{answered} / {qs.length} answered</span>}
          {!done && <Btn kind="p" className="btn-sm" onClick={submit}>Submit test</Btn>}
          <Btn className="btn-sm" onClick={exit}>{done ? 'Back to topic' : 'Exit'}</Btn>
        </div>
      </div>
      {done && (
        <div className="card flex flex-col gap-3">
          <div className="flex items-center gap-3 flex-wrap"><h2 className="h2">Score: {done.score} / {done.max} · {p}%</h2><span className="pill">{masteryOf(p)}</span></div>
          <div className="grid gap-2 sm:grid-cols-2">{Object.entries(bySkill).map(([k, [c, n]]) => <div key={k} className="crit-row small flex justify-between"><span>{SKILL_NAME[k as TSkill]}</span><b className="num">{c} / {n}</b></div>)}</div>
          <p className="small">{p >= 80 ? 'You have mastered this topic.' : p >= 60 ? 'Almost there. Review the mistakes below, then try again.' : 'Study the topic again — vocabulary, grammar and practice — then retake the test.'} <span className="muted">{qs.length - Object.values(bySkill).reduce((a, b) => a + b[0], 0)} mistakes to review.</span></p>
          <p className="muted tiny">Topic Tests check this topic only. They do not change your CEFR level.</p>
          <div className="row">
            {p >= 80 && next ? <Btn kind="p" onClick={onNext}>Next topic: {next.title} <Ic n="arrowR" s={16} /></Btn> : <Btn kind="p" onClick={onExit}>Review the topic</Btn>}
            <Btn onClick={onExit}>Back to topic</Btn>
          </div>
        </div>
      )}
      {hasR && t.test.reading && (
        <div className="card flex flex-col gap-2"><h3 className="h3">Reading · {t.test.reading.title}</h3><div className="mock-text" style={{ whiteSpace: 'pre-line' }}>{t.test.reading.text}</div></div>
      )}
      {(hasL || noAudio) && t.test.listening && (
        <div className="card flex flex-col gap-2">
          <h3 className="h3">Listening · {t.test.listening.title}</h3>
          <p className="muted tiny">Listen to the recording (you can play it twice), then answer the listening questions. The transcript appears after you submit.</p>
          {noAudio ? <p className="small">Audio is not available on this device, so the listening questions are not part of this test.</p> : <ListenPlayer key={t.id} script={t.test.listening.script} onUnavailable={() => setNoAudio(true)} />}
          {(done || noAudio) && <blockquote className="passage" style={{ whiteSpace: 'pre-line' }}>{t.test.listening.script.map(l => `${l.speaker}: ${l.text}`).join('\n')}</blockquote>}
        </div>
      )}
      <div className="card flex flex-col gap-3">
        {qs.map((q, i) => <QView key={q.id} q={q} n={i + 1} value={ans[q.id]} onChange={v => setAns(x => ({ ...x, [q.id]: v }))} reveal={!!done} />)}
      </div>
      {!done && <div className="row"><Btn kind="p" onClick={submit}>Submit test</Btn><span className="muted tiny">Unanswered questions count as wrong.</span></div>}
    </div>
  );
}
function TopicView({ t, next, onBack, onOpen }: { t: Topic; next: Topic | null; onBack: () => void; onOpen: (id: string) => void }) {
  const { me } = useApp();
  const [mode, setMode] = useState<'study' | 'test'>('study');
  useEffect(() => { setMode('study'); window.scrollTo({ top: 0 }); }, [t.id]);
  const att = (me.topics || {})[t.id] || [];
  const last = att[att.length - 1];
  const best = att.reduce((a: number, x: TopicAttempt) => Math.max(a, pct(x.score, x.max)), 0);
  if (mode === 'test') return <TopicTest key={t.id} t={t} next={next} onExit={() => { setMode('study'); window.scrollTo({ top: 0 }); }} onNext={() => next && onOpen(next.id)} />;
  const pool = [...t.practice, ...t.test.questions];
  const toReview = last ? last.wrong.map(id => pool.find(q => q.id === id)).filter(Boolean) as TQ[] : [];
  return (
    <div className="flex flex-col gap-4 min-w-0">
      <div><Btn className="btn-sm" kind="ghost" onClick={onBack}>← All topics</Btn></div>
      <header className="card flex flex-col gap-2">
        <div className="flex items-center gap-2 flex-wrap"><LvChip l={t.level} /><span className="muted tiny">Topic {t.n}</span>{att.length > 0 && <span className="pill">{masteryOf(best)} · best {best}%</span>}</div>
        <h1 className="h1">{t.title}</h1>
        <p className="muted">{t.objective}</p>
        <div className="row"><Btn kind="p" onClick={() => setMode('test')}>Start Topic Test <Ic n="arrowR" s={16} /></Btn>{att.length > 0 && <span className="muted tiny">{att.length} attempt{att.length === 1 ? '' : 's'} · last {pct(last.score, last.max)}% {timeAgo(last.t)}</span>}</div>
      </header>
      <div className="grid gap-4 lg:grid-cols-2 items-start">
        <div className="card flex flex-col gap-2">
          <h3 className="h3">Vocabulary</h3>
          <ul className="list small">{t.vocab.map(v => <li key={v.w} style={{ display: 'flex', gap: 8, justifyContent: 'space-between', alignItems: 'flex-start' }}><span style={{ flex: 1, minWidth: 0 }}><b>{v.w}</b> — <span className="muted">{v.m}</span></span>{me.role === 'Student' && <SaveWord w={v.w} m={v.m} src={t.id} />}</li>)}</ul>
          {me.role === 'Student' && <p className="muted tiny">{'Saved words go to My words in Smart review. They come back for a check after 1, 3, 7, 16 and 35 days.'}</p>}
        </div>
        <div className="card flex flex-col gap-2">
          <h3 className="h3">Grammar · {t.grammar.title}</h3>
          <p className="small">{t.grammar.text}</p>
          <ul className="list small">{t.grammar.ex.map(x => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
      <div className="card flex flex-col gap-2">
        <h3 className="h3">Examples</h3>
        <ul className="list small">{t.examples.map(x => <li key={x}>{x}</li>)}</ul>
      </div>
      <div className="card flex flex-col gap-3">
        <div><h3 className="h3">Practice</h3><p className="muted tiny">Exercises with instant feedback. They are not scored.</p></div>
        {t.practice.map((q, i) => <PracticeQ key={q.id} q={q} n={i + 1} />)}
      </div>
      {t.task && <TaskBox key={t.id} task={t.task} />}
      {toReview.length > 0 && (
        <div className="card flex flex-col gap-2">
          <h3 className="h3">Mistakes to review · last Topic Test</h3>
          <ul className="list small">{toReview.map(q => <li key={q.id}>{q.q} <span className="muted">— {q.type === 'error' ? `mistake: “${tqAnswerText(q)}”.` : `answer: ${endDot(tqAnswerText(q))}`} {q.explain}</span></li>)}</ul>
        </div>
      )}
      <div className="row"><Btn kind="p" onClick={() => { setMode('test'); window.scrollTo({ top: 0 }); }}>Start Topic Test <Ic n="arrowR" s={16} /></Btn>{next && <Btn kind="ghost" onClick={() => onOpen(next.id)}>Next topic: {next.title}</Btn>}</div>
    </div>
  );
}
function TopicHost({ level, id, onBack, onOpen }: { level: Level; id: string; onBack: () => void; onOpen: (id: string) => void }) {
  const { topics, err } = useLevelContent(level);
  if (err) return <Empty title="Could not load this topic" text="Check your connection and try again." action={<Btn onClick={onBack}>Back</Btn>} />;
  if (!topics) return <p className="muted small">Loading…</p>;
  const i = topics.findIndex(x => x.id === id);
  if (i < 0) return <Empty title="Topic not found" text="The link may be old or typed with a mistake. Choose the topic from the list in Learn." action={<Btn onClick={onBack}>Back</Btn>} />;
  return <TopicView t={topics[i]} next={topics[i + 1] || null} onBack={onBack} onOpen={onOpen} />;
}
function TopicCourse({ onOpen }: { onOpen: (l: Level, id: string) => void }) {
  const { me } = useApp();
  const [lv, setLv] = useState<Level>(me.placed ? me.level : 'A1');
  const { topics, hasTopics, err } = useLevelContent(lv);
  const done = (id: string) => { const a = (me.topics || {})[id] || []; return a.length ? a.reduce((m: number, x: TopicAttempt) => Math.max(m, pct(x.score, x.max)), 0) : null; };
  const mastered = (topics || []).filter(t => (done(t.id) || 0) >= 80).length;
  const phone = usePhone(), [all, setAll] = useState(false), FEW = 5;
  const firstOpen = Math.max(0, (topics || []).findIndex(t => (done(t.id) || 0) < 80)), from = Math.max(0, Math.min(firstOpen, (topics || []).length - FEW));
  const shown = phone && !all ? (topics || []).slice(from, from + FEW) : topics || [];
  return (
    <Section title="Topic course" sub="Study one topic at a time, practise, then take its Topic Test. Topic Tests check what you studied — they do not change your CEFR level.">
      <Tabs value={lv} onChange={v => setLv(v as Level)} label="Topic level" items={LEVELS.map(l => [l, me.placed && l === me.level ? `${l} · your level` : l] as [string, string])} />
      {!hasTopics ? <p className="muted small">Topics for {lv} are not available yet.</p>
        : err ? <p className="muted small">Could not load the topics. Check your connection.</p>
        : !topics ? <p className="muted small">Loading…</p>
        : (
          <div className="flex flex-col gap-2">
            <span className="muted tiny num">{LEVEL_TITLE[lv]} · {topics.length} topics · {mastered} mastered</span>
            {shown.map(t => {
              const b = done(t.id);
              return (
                <button key={t.id} className="lesson-row topic-row" onClick={() => onOpen(lv, t.id)}>
                  <span className="num muted" style={{ minWidth: 22 }}>{t.n}</span>
                  <span className="grow min-w-0 flex flex-col"><b className="small">{t.title}</b><span className="muted tiny">{t.objective}</span></span>
                  <span className="muted tiny whitespace-nowrap">{b === null ? 'not started' : `${masteryOf(b)} · ${b}%`}</span>
                  <Ic n="arrowR" s={16} />
                </button>
              );
            })}
            {phone && topics.length > FEW && <Btn onClick={() => setAll(x => !x)} aria-expanded={all}>{all ? 'Show fewer topics' : `Show all ${topics.length} topics`}</Btn>}
          </div>
        )}
    </Section>
  );
}

// ---------- Level Mock Tests (one exam format per CEFR level) ----------
function MockClock({ minutes }: { minutes: number }) { const left = useCountdown(minutes); return <span className={'mock-timer num' + (left < 0 ? ' over' : '')}>{left < 0 ? `Time is up ${fmtClock(left)}` : fmtClock(left)}</span>; }
function lmVerdict(p: number, l: Level) { return p >= 75 ? `performing at ${l}` : p >= 60 ? `borderline ${l}` : `not yet at ${l}`; }
function LevelMockCards({ onOpen }: { onOpen: (l: Level) => void }) {
  const { me } = useApp();
  const last = (l: Level) => (me.levelMocks || []).filter((m: LevelMockAttempt) => m.level === l).slice(-1)[0];
  return (
    <Section title="Mock Tests by level" sub="A full practice exam for each CEFR level: Use of English, Reading, Listening, Writing and Speaking. Choose the level you want to practise.">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {LEVELS.map(l => {
          const a = last(l);
          return (
            <div key={l} className={'card flex flex-col gap-2' + (me.placed && l === me.level ? ' card-hl' : '')}>
              <div className="flex items-center justify-between gap-2"><h3 className="h3">{l} Mock Test</h3><LvChip l={l} /></div>
              <p className="muted small">{LEVEL_TITLE[l]}{me.placed && l === me.level ? ' · your level' : ''}</p>
              {a && <p className="tiny">Last attempt {timeAgo(a.t)}: {a.score} / {a.max} · {a.verdict}</p>}
              <div className="mt-auto pt-1"><Btn kind={me.placed && l === me.level ? 'p' : undefined} onClick={() => onOpen(l)}>{a ? 'Start Mock Test again' : 'Start Mock Test'}</Btn></div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
function LevelMockHost({ level, onExit }: { level: Level; onExit: () => void }) {
  const { mock, topics, err } = useLevelContent(level);
  if (err) return <Empty title="Could not load this Mock Test" text="Check your connection and try again." action={<Btn onClick={onExit}>Back</Btn>} />;
  if (!mock) return <p className="muted small">Loading…</p>;
  return <LevelMockRun m={mock} topics={topics || []} onExit={onExit} />;
}
function LevelMockRun({ m, topics, onExit }: { m: LevelMock; topics: Topic[]; onExit: () => void }) {
  const { d, me } = useApp();
  const [stage, setStage] = useState<'intro' | 'auto' | 'writing' | 'speaking' | 'result'>('intro');
  const [ans, setAns] = useState<Record<string, any>>({});
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [evals, setEvals] = useState<Record<string, WritingEval>>({});
  const [self, setSelf] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState<LevelMockAttempt | null>(null);
  const startedAt = useRef(Date.now());
  const rec = useRecorder();
  const { setCtx } = useApp();
  const [noAudio, setNoAudio] = useState(false);
  const { session } = useSessionIfClerk();
  const [checking, setChecking] = useState(false);
  const [checkErr, setCheckErr] = useState('');
  const parts = noAudio ? m.parts.filter(p => p.skill !== 'listening') : m.parts;
  const qs = parts.flatMap(p => p.questions);
  const live = stage === 'auto' || stage === 'writing' || stage === 'speaking';
  useNavGuard(live, 'Leave this Mock Test? This attempt will not be saved.');
  useEffect(() => { setCtx({ item: null, answered: false, inTest: live }); return () => setCtx({ item: null, answered: false, inTest: false }); }, [live]);
  const num: Record<string, number> = {}; qs.forEach((q, i) => num[q.id] = i + 1);
  const answered = qs.filter(q => { const v = ans[q.id]; return v !== undefined && v !== '' && !(Array.isArray(v) && !v.length); }).length;
  const go = (s: typeof stage) => { setStage(s); window.scrollTo({ top: 0 }); };
  function wTask(w: LevelMock['writing'][number]): WritingTask { return { id: w.id, band: [m.level, m.level], title: w.title, prompt: w.prompt, minWords: w.minWords, maxWords: w.maxWords, keywords: w.keywords, genre: w.genre, minutes: w.minutes }; }
  async function finish() {
    if (checking) return;
    const local = qs.every(hasKey);
    if (!local) {
      setChecking(true); setCheckErr('');
      const ok = await gradeOnServer(async () => (session ? await session.getToken() : null), qs.map(q => ({ id: q.id, text: choiceText(q, tqValueText(q, ans[q.id])) })));
      setChecking(false);
      if (!ok) { setCheckErr('Your answers could not be checked. Check the internet connection and that you are signed in, then press Finish again. Your work is still here.'); return; }
    }
    const skills: Record<string, [number, number]> = {};
    parts.forEach(p => p.questions.forEach(q => { const b = skills[p.skill] || (skills[p.skill] = [0, 0]); b[1] += q.points || 1; if (tqRight(q, ans[q.id])) b[0] += q.points || 1; }));
    const score = Object.values(skills).reduce((a, b) => a + b[0], 0), max = Object.values(skills).reduce((a, b) => a + b[1], 0);
    const tp = pct(score, max), minSkill = Math.min(...Object.values(skills).map(([c, n]) => pct(c, n)));
    const verdict = tp >= 75 && minSkill >= 60 ? `performing at ${m.level}` : tp >= 60 ? `borderline ${m.level}` : `not yet at ${m.level}`;
    const writing = m.writing.map(w => ({ title: w.title, words: evals[w.id] ? evals[w.id].words : 0, est: evals[w.id] ? evals[w.id].estimate : null }));
    const at: LevelMockAttempt = { id: '', level: m.level, t: Date.now(), seconds: Math.round((Date.now() - startedAt.current) / 1000), score, max, skills, writing, spoken: new Set(rec.clips.map(c => c.label)).size, verdict };
    setSaved(at); setNavGuard(null);
    if (local) qs.forEach(q => noteAnswer(q.id, choiceText(q, tqValueText(q, ans[q.id]))));
    d({ type: 'levelMockSave', attempt: at });
    go('result');
  }
  const head = (
    <div className="card flex items-center justify-between gap-3 flex-wrap mock-head">
      <div className="min-w-0"><b>{m.title}</b><div className="muted tiny">{m.level} Mock Test · practice exam by LEVEL UP, not an official exam</div></div>
      <div className="row">
        {stage === 'auto' && <MockClock minutes={m.minutes} />}
        {stage === 'auto' && <span className="muted tiny num">{answered} / {qs.length} answered</span>}
        <Btn className="btn-sm" onClick={() => { if (stage === 'result' || stage === 'intro' || window.confirm('Leave this Mock Test? This attempt will not be saved.')) { setNavGuard(null); onExit(); } }}>Exit</Btn>
      </div>
    </div>
  );
  if (stage === 'intro') return (
    <div className="flex flex-col gap-4 min-w-0">
      {head}
      <div className="card flex flex-col gap-3">
        <h2 className="h2">{m.title}</h2>
        <p className="small">{m.format}</p>
        <ol className="list small">
          <li>Use of English, Reading and Listening — automatically marked ({qs.length} questions, about {m.minutes} minutes).</li>
          <li>Writing — {m.writing.map(w => `${w.title} (${w.minWords}–${w.maxWords} words)`).join('; ')}. Automatic feedback with low confidence.</li>
          <li>Speaking — {m.speaking.length} parts. You record yourself and check your answer; speaking is not scored automatically.</li>
        </ol>
        <p className="muted tiny">The result shows how you performed on this {m.level} practice exam. It does not change your CEFR level and is not a CEFR certificate or an IELTS/Cambridge result.</p>
        <div className="row"><Btn kind="p" onClick={() => { startedAt.current = Date.now(); go('auto'); }}>Begin the exam <Ic n="arrowR" s={16} /></Btn></div>
      </div>
    </div>
  );
  if (stage === 'auto') return (
    <div className="flex flex-col gap-4 min-w-0">
      {head}
      {noAudio && <p className="card small">Audio is not available on this device, so the Listening parts are left out of this attempt and Listening is reported as not assessed.</p>}
      {parts.map(p => (
        <div key={p.id} className="card flex flex-col gap-4">
          <div><h3 className="h3">{p.title}</h3><p className="muted small">{p.instructions}</p></div>
          {p.script && <ListenPlayer key={p.id} script={p.script} onUnavailable={() => setNoAudio(true)} />}
          {p.passage && <div className="mock-text" style={{ whiteSpace: 'pre-line' }}>{p.passage}</div>}
          <div className="flex flex-col gap-3">{p.questions.map(q => <QView key={q.id} q={q} n={num[q.id]} value={ans[q.id]} onChange={v => setAns(x => ({ ...x, [q.id]: v }))} reveal={false} />)}</div>
        </div>
      ))}
      <div className="row"><Btn kind="p" onClick={() => {
        // An empty attempt is never submitted; a partial one only after an explicit confirmation.
        if (answered === 0) { window.alert(`You have not answered any of the ${qs.length} questions yet. Answer the questions before submitting, or use Exit to leave without saving.`); return; }
        const left = qs.length - answered;
        if (left > 0 && !window.confirm(`${left} of ${qs.length} questions are still unanswered and will count as wrong. You cannot change answers after this step. Submit anyway?`)) return;
        go('writing');
      }}>Submit and go to Writing <Ic n="arrowR" s={16} /></Btn><span className="muted tiny num">{answered} / {qs.length} answered · unanswered questions count as wrong. You cannot change answers after this step.</span></div>
    </div>
  );
  if (stage === 'writing') return (
    <div className="flex flex-col gap-4 min-w-0">
      {head}
      {m.writing.map(w => {
        const tx = texts[w.id] || '', words = wordsIn(tx), r = evals[w.id];
        return (
          <div key={w.id} className="card flex flex-col gap-3">
            <h3 className="h3">{/^writing/i.test(w.title) ? w.title : `Writing · ${w.title}`}</h3>
            <p className="mock-text" style={{ whiteSpace: 'pre-line' }}>{w.prompt}</p>
            <p className="muted tiny">{w.minWords}–{w.maxWords} words · about {w.minutes} minutes · assessed on: {w.criteria.join('; ')}</p>
            <textarea className="inp" rows={10} value={tx} disabled={!!r} onChange={e => setTexts(x => ({ ...x, [w.id]: e.target.value }))} aria-label={`Answer: ${w.title}`} placeholder="Write your answer here" />
            <div className="flex justify-between flex-wrap gap-2 items-center">
              <span className={'tiny num ' + (words >= w.minWords ? '' : 'muted')}>{words} words</span>
              {!r && <Btn disabled={words < 15} onClick={() => setEvals(x => ({ ...x, [w.id]: analyseWriting(tx, wTask(w)) }))}>Get feedback</Btn>}
            </div>
            {r && <><p className="small">{r.estimate ? <>Automatic estimate for this text: <b>{r.estimate}</b> (low confidence).</> : 'Not enough evidence to estimate a level.'} <span className="muted">Preliminary estimate: a teacher gives the final grade.</span></p><WritingFeedback w={r} /></>}
          </div>
        );
      })}
      <div className="row"><Btn kind="p" onClick={() => go('speaking')}>Go to Speaking <Ic n="arrowR" s={16} /></Btn><span className="muted tiny">Tasks without feedback are reported as not submitted.</span></div>
    </div>
  );
  if (stage === 'speaking') return (
    <div className="flex flex-col gap-4 min-w-0">
      {head}
      {m.speaking.map(sp => (
        <div key={sp.id} className="card flex flex-col gap-3">
          <h3 className="h3">{/^speaking/i.test(sp.title) ? sp.title : `Speaking · ${sp.title}`}</h3>
          <p className="muted small">{sp.instructions} <span className="num">Prepare {sp.prepSeconds}s · speak about {sp.speakSeconds}s.</span></p>
          <ul className="list small">{sp.prompts.map(x => <li key={x}>{x}</li>)}</ul>
          {rec.supported ? (
            <div className="row">{rec.on ? <Btn kind="d" onClick={() => rec.stop()}>Stop recording</Btn> : <Btn icon="mic" onClick={() => rec.start(sp.title)}>Record {sp.title}</Btn>}</div>
          ) : <p className="muted small">Recording is not supported in this browser. Answer aloud and use the self-check below.</p>}
          {rec.clips.filter(c => c.label === sp.title).map((c, i) => <audio key={i} controls src={c.url} className="w-full" />)}
        </div>
      ))}
      {rec.err && <p className="tiny" role="alert">{rec.err}</p>}
      <div className="card flex flex-col gap-2">
        <h3 className="h3">Self-check</h3>
        <p className="muted tiny">Listen to your recordings and rate yourself. This is self-assessment: it is shown in your result but is not a score.</p>
        {['Fluency: I kept going without long pauses', 'Vocabulary: I used words that fit the topic and the level', 'Grammar: my sentences were mostly correct', 'Pronunciation: a listener could understand me easily (any clear accent is fine)', 'Coherence: I organised my ideas and gave reasons or examples'].map(c => (
          <div key={c} className="flex items-center justify-between gap-2 flex-wrap small">
            <span>{c}</span>
            <span className="row">{['Not yet', 'Partly', 'Yes'].map((lab, i) => <button key={lab} className={'opt mq-opt' + (self[c] === i ? ' sel' : '')} onClick={() => setSelf(x => ({ ...x, [c]: i }))}>{lab}</button>)}</span>
          </div>
        ))}
        <p className="muted tiny">For a real speaking score, send a recording to a teacher in Learn → Speaking.</p>
      </div>
      <div className="row"><Btn kind="p" onClick={finish} disabled={checking}>{checking ? 'Checking…' : 'Finish and see results'}</Btn></div>
      {checkErr && <p className="small" role="alert">{checkErr}</p>}
    </div>
  );
  // result
  const at = saved as LevelMockAttempt;
  const sk = Object.entries(at.skills);
  const strong = sk.filter(([, [c, n]]) => pct(c, n) >= 75).map(([k]) => SKILL_NAME[k as TSkill]);
  const weak = sk.filter(([, [c, n]]) => pct(c, n) < 60).map(([k]) => k);
  const weakTopics = !weak.length ? [] : topics.filter(t => !((me.topics || {})[t.id] || []).some((x: TopicAttempt) => pct(x.score, x.max) >= 80))
    .filter(t => weak.some(k => k === 'use' || (k === 'reading' && t.test.reading) || (k === 'listening' && t.test.listening))).slice(0, 4);
  const selfYes = Object.values(self).filter(v => v === 2).length;
  return (
    <div className="flex flex-col gap-4 min-w-0">
      {head}
      <div className="card flex flex-col gap-3">
        <span className="muted tiny">{m.level} Mock Test · completed {fmtTime(at.t)} · {fmtClock(at.seconds)}</span>
        <h2 className="h1">Score: {at.score} / {at.max} · {pct(at.score, at.max)}%</h2>
        <p className="small"><b>Estimated performance: {at.verdict}.</b> <span className="muted">Rule: 75%+ overall with no skill under 60% = performing at the level; 60–74% = borderline; under 60% = not yet at the level.</span></p>
        <p className="muted tiny">This is a LEVEL UP practice exam. It does not change your CEFR level ({me.placed ? me.level : 'not assessed yet'}) and is not a CEFR certificate or an official IELTS/Cambridge result.</p>
      </div>
      <div className="card flex flex-col gap-3">
        <h3 className="h3">Skills</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {sk.map(([k, [c, n]]) => (
            <div key={k} className="crit-row"><div className="flex justify-between gap-2"><b className="small">{SKILL_NAME[k as TSkill]}</b><span className="num small">{c} / {n} · {pct(c, n)}%</span></div><div className="muted tiny">{lmVerdict(pct(c, n), m.level)}</div></div>
          ))}
          {m.writing.map((w, i) => (
            <div key={w.id} className="crit-row"><div className="flex justify-between gap-2"><b className="small">{/^writing/i.test(w.title) ? w.title : `Writing · ${w.title}`}</b>{at.writing[i].est ? <CefrChip l={at.writing[i].est as string} /> : <span className="muted tiny">not submitted</span>}</div><div className="muted tiny">{at.writing[i].est ? `Automatic estimate, low confidence · ${at.writing[i].words} words. A teacher's review is more reliable.` : 'No text was submitted for feedback.'}</div></div>
          ))}
          {!at.skills.listening && m.parts.some(p => p.skill === 'listening') && <div className="crit-row"><div className="flex justify-between gap-2"><b className="small">Listening</b><span className="muted tiny">not assessed</span></div><div className="muted tiny">Audio was not available on this device.</div></div>}
          <div className="crit-row"><div className="flex justify-between gap-2"><b className="small">Speaking</b><span className="muted tiny">not scored automatically</span></div><div className="muted tiny">{at.spoken} recording{at.spoken === 1 ? '' : 's'} made · self-check: {selfYes} of 5 criteria rated “Yes”. Pronunciation and fluency need a human listener.</div></div>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2 items-start">
        <div className="card flex flex-col gap-2">
          <h3 className="h3">Strengths</h3>
          {strong.length ? <ul className="list small">{strong.map(x => <li key={x}>{x}</li>)}</ul> : <p className="muted small">No skill reached 75% in this attempt.</p>}
          <h3 className="h3 mt-2">Weak areas</h3>
          {weak.length ? <ul className="list small">{weak.map(x => <li key={x}>{SKILL_NAME[x as TSkill]}</li>)}</ul> : <p className="muted small">No skill under 60%.</p>}
        </div>
        <div className="card flex flex-col gap-2">
          <h3 className="h3">Suggested review topics · {m.level}</h3>
          {weakTopics.length ? <ul className="list small">{weakTopics.map(t => <li key={t.id}>{t.n}. {t.title}</li>)}</ul> : <p className="muted small">{weak.length ? `You have already mastered the ${m.level} topics that match your weak areas.` : 'No skill was under 60%, so no review is needed. Try the next level or keep practising new topics.'}</p>}
          <p className="muted tiny">Open them in Learn → Topic course.</p>
        </div>
      </div>
      <div className="card flex flex-col gap-3">
        <h3 className="h3">Your answers</h3>
        {parts.map(p => (
          <div key={p.id} className="flex flex-col gap-3">
            <b className="small">{p.title}</b>
            {p.script && <blockquote className="passage" style={{ whiteSpace: 'pre-line' }}>{p.script.map(l => `${l.speaker}: ${l.text}`).join('\n')}</blockquote>}
            {p.questions.map(q => <QView key={q.id} q={q} n={num[q.id]} value={ans[q.id]} onChange={() => {}} reveal />)}
          </div>
        ))}
      </div>
      <div className="row"><Btn onClick={onExit}>Back to Mock Tests</Btn></div>
    </div>
  );
}

// ---------- Learn: writing practice with automatic four-criteria feedback ----------
function WritingPractice() {
  const { me, d } = useApp();
  const open = WRITING_TASKS.filter(t => LI(t.level) <= LI(me.level)).sort((a, b) => LI(b.level) - LI(a.level));
  const [task, setTask] = useState<typeof WRITING_TASKS[number] | null>(null);
  const [text, setText] = useState('');
  const [res, setRes] = useState<WritingEval | null>(null);
  const done = (id: string) => (me.writings || []).find(w => w.id === id);
  if (task) {
    const words = wordsIn(text);
    return (
      <div className="card flex flex-col gap-3">
        <div className="flex items-center gap-2 flex-wrap"><Btn icon="back" className="btn-sm" onClick={() => { setTask(null); setText(''); setRes(null); }}>All writing tasks</Btn><LvChip l={task.level} /><b>{task.title}</b><span className="muted tiny">about {task.minutes} min</span></div>
        <p className="qtext" style={{ fontSize: '1.05rem' }}>{task.prompt}</p>
        <div className="rulebox"><b>Tips</b><ul className="theory-ex">{task.tips.map(x => <li key={x}>{x}</li>)}</ul></div>
        <textarea className="inp mock-text-area" rows={10} value={text} disabled={!!res} onChange={e => setText(e.target.value)} placeholder="Write your answer here" aria-label="Your text" />
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="muted tiny num">{words} words · aim for {task.minWords}–{task.maxWords}{words < Math.ceil(task.minWords * 0.6) ? ` · at least ${Math.ceil(task.minWords * 0.6)} to check` : words > task.maxWords * 3 ? ' · too long to check — shorten your text' : ''}</span>
          {!res
            ? <Btn kind="p" disabled={words < Math.ceil(task.minWords * 0.6) || words > task.maxWords * 3} onClick={() => { const r = analyseWriting(text, task); setRes(r); d({ type: 'writingDone', id: task.id, words, est: r.estimate, h: norm(text).slice(0, 400) }); }}>Check my writing</Btn>
            : <Btn onClick={() => setRes(null)}>Edit and check again</Btn>}
        </div>
        {res && (
          <div className="flex flex-col gap-2">
            <p className="small">Estimated level for this text: <b>{res.estimate || (CI(task.band[0]) >= CI('B1') ? 'not enough evidence' : 'below A1')}</b> <span className="muted">(automatic, low confidence; a teacher gives the final grade)</span></p>
            <WritingFeedback w={res} />
            <VocabFeedback text={text} level={me.level} context={task.title + ' ' + task.prompt + ' ' + task.keywords.join(' ')} />
            <p className="muted tiny">The automatic check counts features such as length, linking words, word variety and sentence structure. It cannot judge meaning or accuracy like a teacher.</p>
          </div>
        )}
      </div>
    );
  }
  return (
    <Section title="Writing tasks" sub="Messages, emails, opinions, reports and essays — matched to your level.">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {open.map(t => {
          const w = done(t.id);
          return (
            <div key={t.id} className="card flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2"><h3 className="h3">{t.title}</h3><LvChip l={t.level} /></div>
              <p className="muted small">{t.minWords}–{t.maxWords} words · {t.minutes} min</p>
              {w && <span className="muted tiny">Last attempt: {w.words} words{w.est ? ` · estimate ${w.est}` : ''}</span>}
              <div className="mt-auto pt-1"><Btn kind={!w && t.level === me.level ? 'p' : 'g'} onClick={() => setTask(t)}>{w ? 'Write again' : 'Start writing'}</Btn></div>
            </div>
          );
        })}
      </div>
      {WRITING_TASKS.some(t => LI(t.level) > LI(me.level)) && <div className="flex flex-col gap-2">{WRITING_TASKS.filter(t => LI(t.level) === LI(me.level) + 1).map(t => <LockedRow key={t.id} title={t.title} level={t.level} sub={`opens at ${t.level}`} />)}</div>}
    </Section>
  );
}

// ---------- Learn: speaking practice (no automatic score) ----------
function SpeakingPractice() {
  const { me, d } = useApp();
  const open = SPEAKING_DEFS.filter(t => LI(t.level) <= LI(me.level)).sort((a, b) => LI(b.level) - LI(a.level));
  const [cur, setCur] = useState<typeof SPEAKING_DEFS[number] | null>(null);
  const [phase, setPhase] = useState<'ready' | 'prep' | 'talk' | 'done'>('ready');
  const [left, setLeft] = useState(0);
  const [model, setModel] = useState(false);
  const [self, setSelf] = useState<Record<string, string>>({});
  const recOn = useRef(false);
  const rec = useRecorder();
  useEffect(() => {
    if (phase !== 'prep' && phase !== 'talk') return;
    const h = setInterval(() => setLeft(x => Math.max(0, x - 1)), 1000);
    return () => clearInterval(h);
  }, [phase]);
  useEffect(() => {
    if (left > 0) return;
    if (phase === 'prep') { setPhase('talk'); setLeft(cur ? cur.speakSeconds : 60); if (recOn.current) rec.start(cur ? cur.title : 'answer'); }
    else if (phase === 'talk') { rec.stop(); setPhase('done'); }
  }, [left, phase]);
  function reset() { rec.stop(); rec.clear(); setPhase('ready'); setModel(false); setSelf({}); }
  if (cur) {
    return (
      <div className="card flex flex-col gap-3">
        <div className="flex items-center gap-2 flex-wrap"><Btn icon="back" className="btn-sm" onClick={() => { reset(); setCur(null); }}>All speaking tasks</Btn><LvChip l={cur.level} /><b>{cur.title}</b></div>
        <p className="qtext" style={{ fontSize: '1.05rem' }}>{cur.prompt}</p>
        <div className="rulebox"><b>Tips</b><ul className="theory-ex">{cur.tips.map(x => <li key={x}>{x}</li>)}</ul></div>
        {rec.supported && phase === 'ready' && <label className="check small"><input type="checkbox" defaultChecked={recOn.current} onChange={e => { recOn.current = e.target.checked; }} />Record my answer for self-review (stays in this browser tab, not uploaded)</label>}
        {rec.err && <p className="small" style={{ color: 'var(--bad)' }}>{rec.err}</p>}
        <div className="flex items-center gap-2 flex-wrap">
          {phase === 'ready' && <Btn kind="p" icon="play" onClick={() => { setLeft(cur.prepSeconds); setPhase('prep'); }}>Start: {cur.prepSeconds} s to prepare</Btn>}
          {phase === 'prep' && <><span className="pill timer"><Ic n="clock" s={13} /> Prepare · {fmtClock(left)}</span><Btn onClick={() => { setLeft(cur.speakSeconds); setPhase('talk'); if (recOn.current) rec.start(cur.title); }}>Start speaking now</Btn></>}
          {phase === 'talk' && <><span className="pill timer bad"><Ic n="clock" s={13} /> Speaking · {fmtClock(left)}</span>{rec.on && <span className="pill pending">recording</span>}<Btn kind="p" onClick={() => { rec.stop(); setPhase('done'); }}>I have finished</Btn></>}
        </div>
        {phase === 'done' && (
          <div className="flex flex-col gap-3">
            {rec.clips.map((c, k) => <audio key={k} controls src={c.url} className="w-full" />)}
            <div className="rulebox"><b>Follow-up questions</b> — answer them aloud too:<ul className="theory-ex">{cur.followUps.map(x => <li key={x}>{x}</li>)}</ul></div>
            <div className="flex flex-col gap-2">
              <b className="small">Check yourself</b>
              {SPEAKING_CRITERIA.map(c => (
                <div key={c} className="crit-row"><b className="small">{c}</b><span className="muted tiny">{SPEAKING_HINT[c]}</span>
                  <div className="row mt-1">{['Confident', 'Partly', 'Not yet'].map(v => <button key={v} className={'chip' + (self[c] === v ? ' on' : '')} onClick={() => setSelf(x => ({ ...x, [c]: v }))}>{v}</button>)}</div>
                </div>
              ))}
            </div>
            {!model ? <div><Btn onClick={() => setModel(true)}>Show a model answer</Btn></div>
              : <blockquote className="passage">{cur.model}</blockquote>}
            <div className="flex gap-2 flex-wrap">
              <Btn kind="p" onClick={() => { d({ type: 'speakDone', id: `sp-${cur.level}-${cur.title}` }); reset(); setCur(null); }}>Save practice</Btn>
              <Btn onClick={reset}>Try again</Btn>
            </div>
          </div>
        )}
      </div>
    );
  }
  return (
    <Section title="Speaking practice" sub="Timed answers with tips, follow-up questions, self-check and a model answer.">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {open.map(t => {
          const n = (me.spoken || {})[`sp-${t.level}-${t.title}`] || 0;
          return (
            <div key={t.title} className="card flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2"><h3 className="h3">{t.title}</h3><LvChip l={t.level} /></div>
              <p className="muted small">{t.prepSeconds} s to prepare · {t.speakSeconds} s to speak{n ? ` · practised ${n}×` : ''}</p>
              <div className="mt-auto pt-1"><Btn kind={!n && t.level === me.level ? 'p' : 'g'} onClick={() => setCur(t)}>{n ? 'Practise again' : 'Start'}</Btn></div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Runner({ title, queue: initialQueue, mode, onExit, timer, topic }: { title: string; queue: string[]; mode: 'lesson' | 'review'; onExit: () => void; timer?: number; topic?: string }) {
  const { d, setCtx, me } = useApp();
  const theory = topic && RULES[topic] ? RULES[topic] : null;
  const [intro, setIntro] = useState(!!theory);
  // adaptive order: 3 correct in a row skips one easier task, 2 wrong in a row brings both back at the end with the rule
  const [queue, setQueue] = useState<string[]>(initialQueue);
  const [jumped, setJumped] = useState(0);
  const [support, setSupport] = useState<null | 'up' | 'down'>(null);
  const retried = useRef<Set<string>>(new Set());
  const [built, setBuilt] = useState<number[]>([]);
  const [noAudio, setNoAudio] = useState(false);
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [ok, setOk] = useState(false);
  const [log, setLog] = useState<boolean[]>([]);
  const [byPos, setByPos] = useState<Record<number, boolean>>({});
  const [left, setLeft] = useState(timer || 0);
  const [over, setOver] = useState(false);
  const fin = i >= queue.length || over;
  // each task starts at its beginning: on a phone the page stayed scrolled down and hid the start of the text
  useEffect(() => { window.scrollTo({ top: 0 }); }, [i, intro, fin]);
  const it = queue.length ? ITEMS[queue[Math.min(i, queue.length - 1)]] : undefined;
  useEffect(() => { setCtx({ item: fin || !it ? null : it, answered: checked, inTest: false }); }, [i, checked, fin]);
  useEffect(() => () => setCtx({ item: null, answered: false, inTest: false }), []);
  useEffect(() => {
    if (!timer || fin) return;
    const h = setInterval(() => setLeft(x => { if (x <= 1) { setOver(true); return 0; } return x - 1; }), 1000);
    return () => clearInterval(h);
  }, [fin]);
  const doneCount = log.filter(Boolean).length;
  function check() {
    if (!it || checked) return;
    const said = it.kind === 'order' ? built.map(k => (it.words || [])[k]).join(' ') : typed;
    const good = it.kind === 'mcq' ? sel === it.answer : (it.answer as string[]).some(a => norm(a) === norm(said));
    setOk(good); setChecked(true); setLog(l => [...l, good]); setByPos(m => ({ ...m, [i]: good }));
    noteAnswer(it.id, it.kind === 'mcq' ? choiceText(it, sel) : said);
    d({ type: 'task', itemId: it.id, correct: good, mode });
  }
  function next() {
    let step = 1, sup: null | 'up' | 'down' = null;
    if (mode === 'lesson') {
      const n = log.length, last3 = n >= 3 && log.slice(-3).every(Boolean) && (n === 3 || !log[n - 4]);
      const last2wrong = n >= 2 && !log[n - 1] && !log[n - 2];
      if (last3 && queue.length - (i + 1) > 3) { step = 2; sup = 'up'; setJumped(j => j + 1); }
      else if (last2wrong) {
        const back = [queue[i - 1], queue[i]].filter(id => id && !retried.current.has(id));
        back.forEach(id => retried.current.add(id));
        if (back.length) setQueue(q => [...q, ...back]);
        sup = 'down';
      }
    }
    setSupport(sup); setI(x => x + step); setSel(null); setTyped(''); setBuilt([]); setChecked(false);
  }
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (fin || !it || intro) return;
      const tg = e.target as HTMLElement | null;
      if (tg && (tg instanceof HTMLTextAreaElement || tg.isContentEditable || (tg instanceof HTMLInputElement && tg.id !== 'fill-input') || tg.closest('.ai-panel, [role=dialog]'))) return;
      const k = e.key.toLowerCase();
      if (!checked) {
        const map: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
        if (it.kind === 'mcq' && k in map && map[k] < (it.options || []).length) { e.preventDefault(); setSel(map[k]); }
        if (e.key === 'Enter' && (it.kind === 'mcq' ? sel !== null : it.kind === 'order' ? built.length === (it.words || []).length : typed.trim().length > 0)) { e.preventDefault(); check(); }
      } else if (e.key === 'Enter') { e.preventDefault(); next(); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [it, sel, typed, built, checked, fin, intro]);
  if (fin || !it) {
    const c = doneCount;
    return (
      <div className="card flex flex-col gap-3 max-w-xl">
        <div className="kicker">{over && i < queue.length ? 'Time is up' : 'Session complete'}</div>
        <h2 className="h1">{over && i < queue.length ? 'The 3 minutes are up' : c >= Math.ceil(log.length * 0.7) && log.length ? 'Nicely done' : c ? 'Good effort — keep practising' : 'Keep going — review the rules and try again'}</h2>
        <div className="row"><span className="pill graded">{c} correct</span><span className="pill">{log.length} answered</span>{jumped > 0 && <span className="pill">{jumped} easier {jumped === 1 ? 'task' : 'tasks'} skipped after a streak</span>}{queue.length - log.length - jumped > 0 && <span className="pill">{queue.length - log.length - jumped} not answered</span>}</div>
        <p className="muted">{mode === 'review'
          ? 'Each correct review answer moves a mistake one step forward. After three steps it is mastered and leaves the bank.'
          : `Progress to the next level: ${me.progress}${need(me.level) ? ' / ' + need(me.level) : ''}.`}</p>
        <div><Btn kind="p" onClick={onExit}>Back to {mode === 'review' ? 'review' : 'lessons'}</Btn></div>
      </div>
    );
  }
  if (intro && theory) {
    return (
      <div className="flex flex-col gap-4 max-w-2xl min-w-0">
        <div className="run-head"><Btn icon="back" onClick={onExit}>Exit</Btn><b className="truncate">{title}</b></div>
        <div className="card flex flex-col gap-3">
          <div className="kicker">Before you start</div>
          <h2 className="h2">{theory.title}</h2>
          <p>{theory.text}</p>
          <div className="rulebox"><b>Examples</b><ul className="theory-ex">{theory.ex.map(x => <li key={x}>{x}</li>)}</ul></div>
          <p className="muted small">{queue.length} tasks · from easier to harder. Wrong answers go to Smart review.</p>
          <div><Btn kind="p" onClick={() => setIntro(false)}>Start the tasks <Ic n="arrowR" s={16} /></Btn></div>
        </div>
      </div>
    );
  }
  const rule = ruleText(it.topic);
  const total = queue.length;
  const words = it.words || [];
  return (
    <div className="flex flex-col gap-4 max-w-2xl min-w-0">
      <div className="run-head">
        <Btn icon="back" onClick={onExit}>Exit</Btn>
        <b className="truncate">{title}</b>
        <span className="grow" />
        {timer ? <span className={'pill timer ' + (left < 30 ? 'bad' : '')}><Ic n="clock" s={13} /><span className="num">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span></span> : null}
        <span className="muted num small">{i + 1} / {total}</span>
      </div>
      <div className="run-dots" aria-hidden="true">
        {queue.map((_, k) => <span key={k} className={'run-dot ' + (k in byPos ? (byPos[k] ? 'ok' : 'bad') : k === i ? 'now' : k < i ? 'skip' : '')} />)}
      </div>
      {support === 'up' && <div className="notice good small" role="status"><Ic n="flame" s={14} /> Three correct in a row — skipping an easier task.</div>}
      {support === 'down' && (() => { const th = (it.topic && RULES[it.topic]) || theory; return <div className="rulebox small" role="status"><b>Two mistakes in a row.</b> Those tasks will come back at the end.{th ? <> Rule reminder — <b>{th.title}:</b> {th.text}</> : ' Read the explanation carefully before the next answer.'}</div>; })()}
      <div className="card flex flex-col gap-4">
        <div className="row"><span className="pill">{SKILL_LABEL[it.skill]}</span><LvChip l={it.level} />{it.tag && <span className="muted tiny">{it.tag}</span>}{mode === 'review' && <span className="pill pending">spaced review</span>}</div>
        {it.script && (noAudio || checked
          ? <blockquote className="passage" style={{ whiteSpace: 'pre-line' }}>{it.script.map(l => `${l.speaker}: ${l.text}`).join('\n')}</blockquote>
          : <ListenPlayer key={it.id} script={it.script} maxPlays={3} onUnavailable={() => setNoAudio(true)} />)}
        {it.script && !checked && !noAudio && <button className="link small text-left" onClick={() => setNoAudio(true)}>Show the transcript instead</button>}
        {it.passage && <blockquote className="passage">{it.passage}</blockquote>}
        <h2 className="qtext">{it.q}</h2>
        {it.kind === 'order' ? (
          <div className="flex flex-col gap-2">
            <div className="order-line" aria-label="Your sentence">{built.length ? built.map((k, j) => <button key={j} className="chip on" disabled={checked} onClick={() => setBuilt(b => b.filter((_, x) => x !== j))}>{words[k]}</button>) : <span className="muted small">Tap the words below to build the sentence.</span>}</div>
            <div className="order-bank">{words.map((w, k) => built.includes(k) ? null : <button key={k} className="chip" disabled={checked} onClick={() => setBuilt(b => [...b, k])}>{w}</button>)}</div>
          </div>
        ) : it.kind === 'mcq' ? (
          <div className="opts" role="radiogroup" aria-label="Answer options">
            {(it.options as string[]).map((o, k) => {
              const state = checked ? (k === it.answer ? 'right' : k === sel ? 'wrong' : '') : sel === k ? 'sel' : '';
              return <button key={k} role="radio" aria-checked={sel === k} className={'opt ' + state} disabled={checked} onClick={() => setSel(k)}><span className="k">{String.fromCharCode(65 + k)}</span>{o}</button>;
            })}
          </div>
        ) : (
          <label className="fld">Your answer
            <input id="fill-input" className="inp" placeholder="Type your answer" value={typed} disabled={checked} autoComplete="off"
              onChange={e => setTyped(e.target.value)} />
          </label>
        )}
        {!checked ? (
          <div className="row">
            <Btn kind="p" icon="check" disabled={it.kind === 'mcq' ? sel === null : it.kind === 'order' ? built.length < words.length : !typed.trim()} onClick={check}>Check answer</Btn>
            <span className="muted tiny">{it.kind === 'mcq' ? 'Keys A–D · Enter to check' : it.kind === 'order' ? 'Tap a word in your sentence to remove it' : 'Enter to check'}</span>
          </div>
        ) : (
          <div className={'fb ' + (ok ? 'ok' : 'bad')} role="status" aria-live="polite">
            <b>{ok ? 'Correct' : 'Not quite'}</b>
            {!ok && it.kind !== 'mcq' && <div>Correct answer: <b>{(() => { const x = (it.answer as string[])[0]; return it.kind === 'order' || /^[a-z]+day$/.test(x) ? x.charAt(0).toUpperCase() + x.slice(1).replace(/\bi\b/g, 'I') : x; })()}</b></div>}
            <div>{it.explain}</div>
            {rule && it.topic && RULES[it.topic] && <div className="rulebox"><b>{RULES[it.topic].title}:</b> {rule.slice(RULES[it.topic].title.length + 2)}</div>}
            {mode === 'review' && <div className="muted tiny">{ok ? 'Review step advanced.' : 'The card returns to the start of the box.'} Three correct reviews retire a mistake.</div>}
            {mode === 'lesson' && it.level !== me.level && <div className="muted tiny">Practice from a previous level: the next-level bar does not change.</div>}
            {!ok && <div className="muted tiny">Added to Smart review so you meet it again.</div>}
            <div className="mt-2"><Btn kind="p" onClick={next}>{i + 1 < total ? 'Next task' : 'Finish session'}</Btn></div>
          </div>
        )}
      </div>
    </div>
  );
}

/** "Save word" toggle next to a topic's vocabulary. */
function SaveWord({ w, m, src }: { w: string; m: string; src: string }) {
  const { me, d } = useApp();
  const saved = hasWord(me.words, w);
  return <Btn type="button" className="btn-sm" style={{ flexShrink: 0 }} aria-pressed={saved} aria-label={(saved ? 'Remove from My words: ' : 'Save to My words: ') + w}
    onClick={() => d(saved ? { type: 'wordRemove', w } : { type: 'wordSave', w, m, src })}>{saved ? '✓ Saved' : '+ Save'}</Btn>;
}
/** "My words": self-check flashcards. The student decides "I knew it" / "Not yet"; nothing here is a score. */
function MyWords() {
  const { me, d, go } = useApp();
  const words = cleanWords(me.words);
  const [run, setRun] = useState<WordCard[] | null>(null);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [list, setList] = useState(false);
  const now = Date.now();
  const due = dueWords(words, now, words.length);
  const nx = nextDue(words, now);
  if (run && i < run.length) {
    const c = run[i];
    const answer = (known: boolean) => { d({ type: 'wordCheck', w: c.w, known }); setOpen(false); setI(i + 1); };
    return (
      <div className="card flex flex-col gap-3" aria-live="polite">
        <div className="row" style={{ justifyContent: 'space-between' }}><b>{`My words: ${i + 1} of ${run.length}`}</b><Btn className="btn-sm" kind="ghost" onClick={() => setRun(null)}>Stop</Btn></div>
        <p className="h2" translate="no" lang="en">{c.w}</p>
        {open
          ? <><p className="small" translate="no" lang="en">{c.m || 'No meaning saved.'}</p>
            <p className="muted tiny">Be honest: this is your own check, not a score.</p>
            <div className="row flex-wrap"><Btn kind="p" onClick={() => answer(true)}>I knew it</Btn><Btn onClick={() => answer(false)}>Not yet</Btn></div></>
          : <><p className="muted small">Say the meaning to yourself, or use the word in a sentence. Then check.</p>
            <div><Btn kind="p" onClick={() => setOpen(true)}>Show the meaning</Btn></div></>}
      </div>
    );
  }
  if (run) return (
    <div className="card flex flex-col gap-2" role="status">
      <b>{`Words checked: ${run.length}`}</b>
      <p className="muted small">Words you knew come back later; the others come back today.</p>
      <div><Btn onClick={() => { setRun(null); setI(0); }}>Close</Btn></div>
    </div>
  );
  return (
    <Section title={`My words (${words.length})`}>
      {words.length === 0
        ? <Empty icon="book" title="No saved words yet" text="Open a topic in Learn and press + Save next to new words. They come back here after 1, 3, 7, 16 and 35 days." action={<Btn onClick={() => go('learn')}>Go to topics</Btn>} />
        : <div className="card flex flex-col gap-2">
          <p className="small">{due.length ? `Words to check now: ${due.length}` : nx ? `Nothing to check now. Next check: ${new Date(nx).toLocaleDateString('en-GB')}` : 'Nothing to check now.'}</p>
          <p className="muted tiny">{`Gaps: ${GAPS_DAYS.slice(1).join(', ')} days. "Not yet" brings a word back today.`}</p>
          <div className="row flex-wrap">
            <Btn kind="p" disabled={!due.length} onClick={() => { setRun(dueWords(words, Date.now())); setI(0); setOpen(false); }}>{due.length ? `Check words: ${Math.min(due.length, 10)}` : 'Check words'}</Btn>
            <Btn kind="ghost" aria-expanded={list} onClick={() => setList(!list)}>{list ? 'Hide the list' : 'Show the list'}</Btn>
          </div>
          {list && <ul className="list small">{words.map(c => <li key={c.w} className="row" style={{ justifyContent: 'space-between' }}>
            <span translate="no" lang="en"><b>{c.w}</b> <span className="muted">— {c.m}</span></span>
            <span className="row"><span className="muted tiny">{`Box ${c.box + 1}`}</span><Btn type="button" className="btn-sm" aria-label={'Remove ' + c.w} onClick={() => d({ type: 'wordRemove', w: c.w })}>Remove</Btn></span></li>)}</ul>}
        </div>}
    </Section>
  );
}
function Review() {
  const { me, go } = useApp();
  const [queue, setQueue] = useState<string[] | null>(null);
  if (queue) return <Runner title="Smart review · 3 minutes" queue={queue} mode="review" timer={180} onExit={() => setQueue(null)} />;
  const boxes = [0, 1, 2].map(b => me.mistakes.filter((m: Mistake) => m.box === b).length);
  return (
    <Page title="Smart review" subtitle="Mistakes from tests and lessons collect here. Three correct answers retire a card." actions={me.role === 'Student' && <Btn icon="back" onClick={() => go('learn')}>Back to Learn</Btn>}>
      <div className="card flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="h3">Today's trainer</h3>
          <p className="muted small">Up to 5 cards in 3 minutes. Mastered so far: <b className="num" style={{ color: 'var(--ink)' }}>{me.mastered}</b>.</p>
          <p className="muted small mt-1">{['New', 'Improving', 'Almost mastered'].map((l, b) => `${l} ${boxes[b]}`).join(' · ')}</p>
        </div>
        <Btn kind="p" disabled={!me.mistakes.length} onClick={() => setQueue(me.mistakes.slice(0, 5).map((m: Mistake) => m.id))}>Start the trainer</Btn>
      </div>
      {me.role === 'Student' && <MyWords />}
      <Section title={`Mistakes (${me.mistakes.length})`}>
        {me.mistakes.length === 0
          ? <Empty icon="check" title="The bank is empty" text="No mistakes yet. New ones appear after tests and lessons and will be waiting here." action={<Btn onClick={() => go('learn')}>Go to lessons</Btn>} />
          : <div className="flex flex-col gap-2">
            {me.mistakes.map((m: Mistake) => {
              const item = ITEMS[m.id];
              if (!item) return null;
              return (
                <div key={m.id} className="card row">
                  <LvChip l={item.level} />
                  <span className="grow min-w-0 small">{item.q}</span>
                  <span className="muted tiny hide-xs">{SKILL_LABEL[item.skill]}</span>
                  <span className="steps" title={`Review box ${m.box + 1} of 3`} aria-label={`Review box ${m.box + 1} of 3`}>{[0, 1, 2].map(k => <i key={k} className={m.box > k ? 'on' : ''} />)}</span>
                </div>
              );
            })}
          </div>}
      </Section>
    </Page>
  );
}
// ============================================================
// 06 · SPEAKING, LEADERBOARD, PEOPLE, MESSENGER, WALL, PROFILE
// ============================================================
function SubCard({ x }: { x: Sub }) {
  const { s } = useApp();
  const teacher = s.users[x.teacher];
  return (
    <div className="card flex flex-col gap-2">
      <div className="flex items-center gap-2 flex-wrap">
        <LvChip l={x.level} />
        <span className={'pill ' + x.status}>{x.status === 'graded' ? `score ${x.score} / 100` : 'awaiting teacher'}</span>
        <span className="muted tiny">{timeAgo(x.t)}</span>
        <span className="grow" />
        {teacher && <span className="row" style={{ gap: 6 }}><Avatar u={teacher} size={22} /><span className="muted tiny">{teacher.name}</span></span>}
      </div>
      <p className="muted small">{x.prompt}</p>
      <p className="small">{x.text}</p>
      {x.file && <SubAudio x={x} />}
      {x.status === 'graded' && (
        <div className="fb ok"><b className="small">Teacher's feedback</b><div className="small">{x.comment}</div></div>
      )}
    </div>
  );
}

function StudentSpeaking({ embedded = false }: { embedded?: boolean } = {}) {
  const { me, s, d, go, param } = useApp();
  const teachers = me.friends.map((id: string) => s.users[id]).filter((u: User) => u && u.role === 'Teacher') as User[];
  const [lvl, setLvl] = useState<Level>(me.level);
  const [teacher, setTeacher] = useState<string>((param && param.teacher) || (teachers[0] ? teachers[0].id : ''));
  const [text, setText] = useState('');
  const [file, setFile] = useState('');
  const [blob, setBlob] = useState<File | null>(null);
  const [fileErr, setFileErr] = useState('');
  const mine = s.subs.filter((x: Sub) => x.student === me.id);
  const sp = speakingOf(s, me.id);
  const prompt = SPEAKING_PROMPTS[lvl];
  const ready = !!teacher && text.trim().length >= 20;
  function pickFile(f?: File) {
    if (!f) { setFile(''); setBlob(null); setFileErr(''); return; }
    if (!/^audio\//.test(f.type) && !/\.(mp3|m4a|wav|ogg|webm)$/i.test(f.name)) { setFileErr('Please choose an audio file (MP3, M4A, WAV, OGG).'); return; }
    if (f.size > 15 * 1024 * 1024) { setFileErr('The recording must be smaller than 15 MB.'); return; }
    setFileErr(''); setFile(f.name); setBlob(f);
  }
  async function submit() {
    if (!ready) return;
    // keep the recording itself (not only its name) in this browser, so the teacher can listen on this device
    let audio: string | undefined;
    if (blob) {
      audio = 'clip-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      try { await saveClip(audio, blob); } catch (e) { setFileErr('The recording could not be saved in this browser. Your text was not sent; try again or send it without the recording.'); return; }
    }
    d({ type: 'speakSubmit', teacher, prompt, text: text.trim(), file, audio, level: lvl });
    setText(''); setFile(''); setBlob(null); setFileErr('');
  }
  return (
    <PageOr embedded={embedded} eyebrow="Speaking studio" title="Speak with a live teacher" subtitle="A teacher reads or listens to your answer and gives a real score. Preset tasks follow your level and the teacher you pick.">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_330px] items-start">
        <div className="flex flex-col gap-4 min-w-0">
          <div className="card flex flex-col gap-3">
            <div className="card-head"><h2 className="h2">New submission</h2><span className={'pill ' + sp.status}>{sp.status === 'graded' ? `${sp.graded} graded` : sp.status === 'pending' ? `${sp.pending} in review` : 'not submitted'}</span></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="fld">Task level
                <select id="sp-level" className="inp" value={lvl} onChange={e => setLvl(e.target.value as Level)}>
                  {LEVELS.filter(l => LI(l) <= LI(me.level)).map(l => <option key={l} value={l}>{l} · {LEVEL_TITLE[l]}</option>)}
                </select>
              </label>
              <label className="fld">Teacher
                <select id="sp-teacher" className="inp" value={teacher} onChange={e => setTeacher(e.target.value)} disabled={!teachers.length}>
                  {!teachers.length && <option value="">No teachers among your friends</option>}
                  {teachers.map((t: User) => <option key={t.id} value={t.id}>{dname(t)}</option>)}
                </select>
              </label>
            </div>
            {!teachers.length && (
              <div className="hintbox"><Ic n="warn" s={17} /><div><b className="small">Add a teacher first</b><div className="muted small">Only teachers on your friends list can receive Speaking tasks. Until a teacher joins, use Speaking practice above — it does not need one.</div><div className="mt-2"><Btn className="btn-sm" icon="users" onClick={() => go('people')}>Find a teacher</Btn></div></div></div>
            )}
            <blockquote className="passage">{prompt}</blockquote>
            <label className="fld">Your answer or transcript
              <textarea id="sp-text" className="inp" rows={5} value={text} onChange={e => setText(e.target.value)}
                placeholder="Write your answer, or a transcript of your voice reply (at least 20 characters)" aria-describedby="sp-count" />
              <span id="sp-count" className="fld-hint">{text.trim().length} characters · 20 minimum</span>
            </label>
            <label className="fld">Voice answer (optional)
              <input id="sp-file" type="file" accept="audio/*" className="inp" onChange={e => { pickFile(e.target.files && e.target.files[0]); }} />
            </label>
            {file && <div className="row"><span className="pill graded"><Ic n="check" s={12} /> {file}</span><button className="link small" onClick={() => { setFile(''); setBlob(null); }}>Remove</button></div>}
            {fileErr && <p className="small" style={{ color: 'var(--bad)' }} role="alert">{fileErr}</p>}
            <div className="row">
              <Btn kind="p" icon="send" disabled={!ready} onClick={submit}>Submit for review</Btn>
              {!ready && <span className="muted tiny">{!teacher ? 'Pick a teacher to continue.' : 'Write at least 20 characters.'}</span>}
            </div>
          </div>

          <Section title={`My submissions (${mine.length})`}>
            {mine.length ? mine.map((x: Sub) => <SubCard key={x.id} x={x} />)
              : <Empty icon="mic" title="Nothing submitted yet" text="Your Speaking scale stays at 0 until a teacher grades your first task." />}
          </Section>
        </div>
        <aside className="flex flex-col gap-4">
          <div className="card"><h3 className="h3 mb-2">Your scale</h3><SpeakingMeter id={me.id} /></div>
          <div className="card">
            <h3 className="h3">How grading works</h3>
            <ul className="list mt-2 small">
              <li>Only a live teacher can give a score.</li>
              <li>Every graded task updates your scale immediately.</li>
              <li>The teacher's comment arrives in your inbox.</li>
              <li>Submissions stay visible here with their result.</li>
            </ul>
          </div>
        </aside>
      </div>
    </PageOr>
  );
}

function GradeCard({ x }: { x: Sub }) {
  const { s, d } = useApp();
  const st = s.users[x.student];
  const [score, setScore] = useState(70);
  const [comment, setComment] = useState('');
  const commentOk = comment.trim().length >= 5;
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center gap-2 flex-wrap">
        <Avatar u={st} size={34} /><b className="small">{dname(st)}</b><LvChip l={x.level} /><span className="muted tiny">{timeAgo(x.t)}</span>
        <span className="grow" /><span className={'pill ' + (commentOk ? 'graded' : 'pending')}>{commentOk ? 'ready to grade' : 'comment required'}</span>
      </div>
      <p className="muted small">{x.prompt}</p>
      <blockquote className="passage">{x.text}</blockquote>
      {x.file && <SubAudio x={x} />}
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <label className="fld">Score: <b className="num" style={{ color: 'var(--ink)', fontSize: '1rem' }}>{score}</b> / 100
          <input id={'g-' + x.id} type="range" min={0} max={100} step={1} value={score} onChange={e => setScore(+e.target.value)} aria-label={`Score for ${dname(st)}`} />
          <div className="row" style={{ gap: 6 }}>
            {[50, 65, 80, 95].map(v => <button key={v} className="chip" style={{ minHeight: 26 }} onClick={() => setScore(v)} aria-label={`Set score ${v}`}>{v}</button>)}
          </div>
        </label>
        <Btn kind="p" icon="check" disabled={!commentOk} onClick={() => d({ type: 'speakGrade', id: x.id, score, comment: comment.trim() })}>Submit grade</Btn>
      </div>
      <label className="fld">Feedback for the student
        <textarea id={'gc-' + x.id} className="inp" rows={2} value={comment} onChange={e => setComment(e.target.value)}
          placeholder="What went well and what to work on (minimum 5 characters)" aria-describedby={'gcc-' + x.id} />
        <span id={'gcc-' + x.id} className="fld-hint">{comment.trim().length} / 5 characters minimum</span>
      </label>
    </div>
  );
}

function TeacherQueue() {
  const { me, s } = useApp();
  const mine = s.subs.filter((x: Sub) => x.teacher === me.id);
  const pend = mine.filter((x: Sub) => x.status === 'pending');
  const done = mine.filter((x: Sub) => x.status === 'graded').sort((a, b) => b.t - a.t);
  const avg = done.length ? Math.round(done.reduce((a, b) => a + b.score, 0) / done.length) : 0;
  return (
    <Page eyebrow="Live review" title="Speaking review" subtitle="Grade with a score and a short comment. Submitting updates the student's scale, XP, badges and sends them your feedback.">
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        <div className="card kpi"><span className="kpi-label"><Ic n="clock" s={14} /> Awaiting</span><span className="kpi-value">{pend.length}</span></div>
        <div className="card kpi"><span className="kpi-label"><Ic n="check" s={14} /> Graded</span><span className="kpi-value">{done.length}</span></div>
        <div className="card kpi"><span className="kpi-label"><Ic n="chart" s={14} /> Average</span><span className="kpi-value">{avg || '—'}{avg ? <small>/ 100</small> : ''}</span></div>
        <div className="card kpi"><span className="kpi-label"><Ic n="users" s={14} /> Students</span><span className="kpi-value">{new Set(mine.map((x: Sub) => x.student)).size}</span></div>
      </div>
      <Section title={`Awaiting review (${pend.length})`}>
        {pend.length ? pend.map((x: Sub) => <GradeCard key={x.id} x={x} />)
          : <Empty icon="check" title="Queue is clear" text="New submissions from your students will land here." />}
      </Section>
      <Section title={`Graded history (${done.length})`}>
        {done.length ? (
          <div className="flex flex-col gap-2">
            {done.map((x: Sub) => {
              const st = s.users[x.student];
              return (
                <div key={x.id} className="card flex flex-col gap-2">
                  <div className="row"><Avatar u={st} size={28} /><b className="small">{dname(st)}</b><LvChip l={x.level} /><span className="pill graded">{x.score} / 100</span><span className="muted tiny grow">{timeAgo(x.t)}</span></div>
                  <p className="muted small">{x.comment}</p>
                </div>
              );
            })}
          </div>
        ) : <p className="muted small">No graded submissions yet.</p>}
      </Section>
    </Page>
  );
}

function Speaking() {
  const { me } = useApp();
  return me.role === 'Teacher' ? <TeacherQueue /> : <StudentSpeaking />;
}

// ============================================================
// LEADERBOARD
// ============================================================
function Leaders() { return CLASS_BOARD ? <ClassLeaders /> : <LocalLeaders />; }
/** Leaderboard of the student's (or teacher's) classes, from the database. */
function ClassLeaders() {
  const { me, go } = useApp();
  const { session } = useSessionIfClerk();
  const [period, setPeriod] = useState<'week' | 'all'>('week');
  const [metric, setMetric] = useState<'xp' | 'tasks' | 'streak'>('xp');
  const [rows, setRows] = useState<LeaderRow[] | null | 'off' | 'err'>(null);
  useEffect(() => {
    let live = true; if (!session) return;
    (async () => { const c = await cloudClient(async () => await session.getToken()); if (!c) { if (live) setRows('err'); return; }
      const r = await classLeaderboard(c); if (live) setRows(r === null ? 'off' : r); })().catch(() => { if (live) setRows('err'); });
    return () => { live = false; };
  }, [session && session.id]);
  const unit = metric === 'xp' ? 'XP' : metric === 'tasks' ? 'tasks' : 'days';
  const val = (r: LeaderRow) => metric === 'xp' ? (period === 'week' ? r.xp_week : r.xp_all) : metric === 'tasks' ? (period === 'week' ? r.tasks_week : r.tasks_all) : r.streak;
  const list = Array.isArray(rows) ? rows : [];
  const classes = Array.from(new Map(list.map(r => [r.class_id, r.class_name])).entries());
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <header className="page-head">
        <span className="page-ico"><Ic n="trophy" s={30} /></span>
        <div className="min-w-0 grow">
          <h1 className="h1">Leaderboard</h1>
          <p className="muted">See how you rank in your class. Classmates see only your first name, the first letter of your surname and your points.</p>
        </div>
        <div className="row">
          <div className="segctl seg-pill" role="group" aria-label="Period">
            {([['week', 'This week'], ['all', 'All time']] as const).map(([k, l]) => <button key={k} className={period === k ? 'on' : ''} disabled={metric === 'streak' && k === 'week'} onClick={() => setPeriod(k)}>{l}</button>)}
          </div>
          <div className="segctl seg-pill" role="group" aria-label="Metric">
            {([['xp', 'XP'], ['tasks', 'Tasks'], ['streak', 'Streak']] as const).map(([k, l]) => <button key={k} className={metric === k ? 'on' : ''} onClick={() => { setMetric(k); if (k === 'streak') setPeriod('all'); }}>{l}</button>)}
          </div>
        </div>
      </header>
      {rows === null && <div className="card"><div className="skeleton" style={{ height: 120 }} /></div>}
      {rows === 'off' && <Empty icon="trophy" title="The class leaderboard is almost ready" text="It switches on as soon as the school database is updated." />}
      {rows === 'err' && <Empty icon="trophy" title="The leaderboard could not load" text="Check your internet connection and open this page again." />}
      {Array.isArray(rows) && !classes.length && <Empty icon="trophy" title="Join a class to see your leaderboard" text="Your teacher gives you a code. After you join, you can see how you rank among your classmates." action={me.role === 'Student' ? <Btn kind="p" onClick={() => go('classes')}>Join a class</Btn> : undefined} />}
      {classes.map(([id, name]) => {
        const rs = list.filter(r => r.class_id === id).sort((a, b) => val(b) - val(a));
        const mine = rs.findIndex(r => r.is_me);
        return (
          <div key={id} className="flex flex-col gap-3">
            <h2 className="h2">{name}</h2>
            <div className="card lb-table">
              <div className="lb-row lb-headrow"><span>#</span><span>Student</span><span className="num">{unit}</span></div>
              {rs.map((r, i) => (
                <div key={i} className={'lb-row' + (r.is_me ? ' me' : '')}>
                  <span className="num">{i < 3 && val(r) > 0 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>
                  <span className="truncate">{r.first_name}{r.is_me ? <span> (you)</span> : null}</span>
                  <span className="num">{val(r).toLocaleString('en-US')} {unit}</span>
                </div>
              ))}
            </div>
            {mine >= 0 && <p className="muted small"><span>{`Your place: ${mine + 1} of ${rs.length}`}</span>{mine > 0 ? <span>{` · To move up: ${Math.max(1, val(rs[mine - 1]) - val(rs[mine]) + 1)} ${unit}`}</span> : val(rs[0]) > 0 && rs.length > 1 ? <span> · top of the class!</span> : null}</p>}
          </div>
        );
      })}
    </div>
  );
}
/** Friends between classmates, stored in the database (migration 6). Names only: there are no messages. */
function ClassFriends() {
  const { me, go } = useApp();
  const { session } = useSessionIfClerk();
  const [data, setData] = useState<{ roster: Mate[]; friends: Mate[] } | null | 'off' | 'err'>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const client = async () => session ? await cloudClient(async () => await session.getToken()) : null;
  const load = async () => { try { const c = await client(); if (!c) { setData('err'); return; } const r = await friendsData(c); setData(r === null ? 'off' : r); } catch (e) { setData('err'); } };
  useEffect(() => { load(); }, [session && session.id]);
  const act = async (kind: 'add' | 'accept' | 'decline' | 'remove', m: Mate) => {
    if (kind === 'remove' && m.state === 'friends' && !window.confirm(`Remove ${m.first_name} from your friends?`)) return;
    setBusy(m.profile_id); setErr('');
    try { const c = await client(); if (!c) throw new Error('offline'); await friendAction(c, kind, m.profile_id); await load(); }
    catch (e: any) { setErr(friendly(e)); }
    setBusy(null);
  };
  const lists = data && typeof data === 'object' ? data : null;
  const byId = new Map<string, Mate>(); if (lists) { lists.roster.forEach(m => byId.set(m.profile_id, m)); lists.friends.forEach(m => byId.set(m.profile_id, { ...byId.get(m.profile_id), ...m })); }
  const all = Array.from(byId.values()).sort((a, b) => a.first_name.localeCompare(b.first_name));
  const incoming = all.filter(m => m.state === 'received'), friends = all.filter(m => m.state === 'friends');
  const others = all.filter(m => m.state === 'none' || m.state === 'sent').filter(m => !q.trim() || m.first_name.toLowerCase().includes(q.trim().toLowerCase()));
  const row = (m: Mate) => (
    <div key={m.profile_id} className="card row items-center gap-3">
      <span className="podium-ava" aria-hidden="true">{(m.first_name.charAt(0) || '?').toUpperCase()}</span>
      <span className="grow min-w-0"><b className="small truncate block">{m.first_name}</b>{m.class_name && <span className="muted tiny">{m.class_name}</span>}</span>
      {m.state === 'none' && <Btn kind="p" icon="plus" disabled={busy === m.profile_id} onClick={() => act('add', m)}>Add friend</Btn>}
      {m.state === 'sent' && <><span className="pill pending">Request sent</span><Btn disabled={busy === m.profile_id} onClick={() => act('remove', m)}>Cancel</Btn></>}
      {m.state === 'received' && <><Btn kind="p" disabled={busy === m.profile_id} onClick={() => act('accept', m)}>Accept</Btn><Btn disabled={busy === m.profile_id} onClick={() => act('decline', m)}>Decline</Btn></>}
      {m.state === 'friends' && <><span className="pill graded">Friends</span><Btn disabled={busy === m.profile_id} onClick={() => act('remove', m)}>Remove</Btn></>}
    </div>
  );
  return (
    <Page title="Friends" subtitle="Add classmates as friends and compare progress on the leaderboard. Classmates see only your first name and the first letter of your surname. There are no private messages.">
      {err && <div className="rulebox small" role="alert">{err}</div>}
      {data === null && <div className="card"><div className="skeleton" style={{ height: 90 }} /></div>}
      {data === 'off' && <Empty icon="users" title="Friends are almost ready" text="They switch on as soon as the school database is updated." />}
      {data === 'err' && <Empty icon="users" title="Friends could not load" text="Check your internet connection and open this page again." action={<Btn onClick={() => { setData(null); load(); }}>Try again</Btn>} />}
      {lists && !all.length && <Empty icon="users" title="Join a class to find your classmates" text="Friends are classmates: after you join your class with the teacher's code, they appear here." action={me.role === 'Student' ? <Btn kind="p" onClick={() => go('classes')}>Join a class</Btn> : undefined} />}
      {incoming.length > 0 && <Section title={`Friend requests (${incoming.length})`}><div className="flex flex-col gap-2">{incoming.map(row)}</div></Section>}
      {lists && all.length > 0 && <Section title={`My friends (${friends.length})`}>{friends.length ? <div className="flex flex-col gap-2">{friends.map(row)}</div> : <p className="muted small">No friends yet. Add a classmate below.</p>}</Section>}
      {lists && all.length > 0 && (
        <Section title="Classmates" right={<label className="fld"><span className="sr-only">Search classmates</span><input className="inp" type="search" placeholder="Search by first name" value={q} onChange={e => setQ(e.target.value)} /></label>}>
          {others.length ? <div className="flex flex-col gap-2">{others.map(row)}</div> : <p className="muted small">{q ? 'Nobody with that name in your classes.' : !lists.roster.length ? 'No classmates in your classes yet.' : incoming.length ? 'Answer the friend requests above.' : 'All your classmates are already your friends.'}</p>}
        </Section>
      )}
    </Page>
  );
}
function LocalLeaders() {
  const { s, me, go } = useApp();
  const [period, setPeriod] = useState<'week' | 'all'>('week');
  const [metric, setMetric] = useState<'xp' | 'tasks' | 'streak'>('xp');
  const [data, setData] = useState<any>(null);
  const [busy, setBusy] = useState(true);
  useEffect(() => {
    let alive = true; setBusy(true);
    api.leaderboard(s, period, metric).then(r => { if (alive) { setData(r); setBusy(false); } });
    return () => { alive = false; };
  }, [period, metric, s.users]);
  const unit = metric === 'xp' ? 'XP' : metric === 'tasks' ? 'tasks' : 'days';
  const myIndex = data ? data.rows.findIndex((r: any) => r.u.id === me.id) : -1;
  const above = data && myIndex > 0 ? data.rows[myIndex - 1] : null;
  const rows: any[] = data ? data.rows : [];
  const podium = [rows[1], rows[0], rows[2]].map((r, k) => r ? { r, place: [2, 1, 3][k] } : null).filter(Boolean) as { r: any; place: number }[];
  const rest = rows.slice(3);
  const ini = (u: User) => dn(u).replace(/[^A-Za-zА-Яа-яЁё ]/g, ' ').trim().split(/\s+/).map(x => x.charAt(0)).slice(0, 2).join('').toUpperCase() || '?';
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <header className="page-head">
        <span className="page-ico"><Ic n="trophy" s={30} /></span>
        <div className="min-w-0 grow">
          <h1 className="h1">Leaderboard</h1>
          <p className="muted">See how you rank among other learners.</p>
        </div>
        <div className="row">
          <div className="segctl seg-pill" role="group" aria-label="Period">
            {([['week', 'This week'], ['all', 'All time']] as const).map(([k, l]) => (
              <button key={k} className={period === k ? 'on' : ''} disabled={metric === 'streak' && k === 'week'} onClick={() => setPeriod(k)}>{l}</button>
            ))}
          </div>
          <div className="segctl seg-pill" role="group" aria-label="Metric">
            {([['xp', 'XP'], ['tasks', 'Tasks'], ['streak', 'Streak']] as const).map(([k, l]) => (
              <button key={k} className={metric === k ? 'on' : ''} onClick={() => setMetric(k)}>{l}</button>
            ))}
          </div>
        </div>
      </header>

      {busy && <div className="podium">{[0, 1, 2].map(i => <div key={i} className="card podium-card"><div className="skeleton" style={{ width: 52, height: 52, borderRadius: '50%' }} /><div className="skeleton" style={{ width: 90, height: 14 }} /></div>)}</div>}
      {!busy && podium.length > 0 && (
        <div className={'podium' + (podium.length < 3 ? ' podium-few' : '')}>
          {podium.map(({ r, place }) => (
            <button key={r.u.id} className={'card podium-card' + (place === 1 ? ' first' : '') + (r.u.id === me.id ? ' me' : '')} onClick={() => go('profile', { id: r.u.id })}>
              <span className={'medal m' + place} aria-label={`Rank ${place}`}>{place}</span>
              <span className="podium-ava">{ini(r.u)}</span>
              <b className="podium-name truncate">{dn(r.u)}</b>
              <span className="podium-v num">{r.v.toLocaleString('en-US')} {unit}</span>
            </button>
          ))}
        </div>
      )}

      {!busy && rest.length > 0 && (
        <div className="card lb-table">
          <div className="lb-row lb-headrow"><span>#</span><span>Student</span><span className="num">{unit}</span></div>
          {rest.map((r: any, i: number) => (
            <button key={r.u.id} className={'lb-row' + (r.u.id === me.id ? ' me' : '')} onClick={() => go('profile', { id: r.u.id })}>
              <span className="num">{i + 4}</span>
              <span className="truncate">{dn(r.u)}{r.u.id === me.id ? <span> (you)</span> : null}</span>
              <span className="num">{r.v.toLocaleString('en-US')} {unit}</span>
            </button>
          ))}
        </div>
      )}
      {me.role === 'Student' && data && myIndex >= 0 && (
        <p className="muted small"><span>{`Your place: ${myIndex + 1} of ${rows.length}`}</span>{above ? <span>{` · To move up: ${Math.max(1, above.v - rows[myIndex].v + 1)} ${unit}`}</span> : null}</p>
      )}
      {!busy && data && !rows.length && <Empty icon="trophy" title="Nobody on the board yet" text="Complete a task to appear here." />}
    </div>
  );
}

// ============================================================
// FRIENDS (students): friends, requests and messages in one place
// ============================================================
function Friends({ initial = 'friends' }: { initial?: string }) {
  const { me, s, d, go } = useApp();
  const [t, setT] = useState(initial);
  const [q, setQ] = useState('');
  const [menu, setMenu] = useState('');
  const [shared, setShared] = useState('');
  const reqs: FriendReq[] = s.freqs || [];
  const incoming = reqs.filter(r => r.to === me.id && s.users[r.from]), outgoing = reqs.filter(r => r.from === me.id && s.users[r.to]);
  const unread = s.msgs.filter((m: Msg) => m.to === me.id && m.status === 'sent').length;
  const query = q.trim().toLowerCase();
  const people = (query
    ? (Object.values(s.users) as User[]).filter(u => u.id !== me.id && dn(u).toLowerCase().includes(query))
    : me.friends.map((id: string) => s.users[id]).filter(Boolean)) as User[];
  useEffect(() => { if (!menu) return; const close = () => setMenu(''); document.addEventListener('click', close); return () => document.removeEventListener('click', close); }, [menu]);
  async function invite() {
    const url = location.origin + location.pathname;
    try {
      if ((navigator as any).share) { await (navigator as any).share({ title: 'LEVEL UP', text: 'Learn English with me on LEVEL UP', url }); setShared('Thanks for sharing!'); return; }
      await navigator.clipboard.writeText(url); setShared('Link copied: ' + url);
    } catch (e) { setShared('Copy this link: ' + url); }
  }
  const status = (u: User) => `${u.online ? 'Online' : 'Offline'}${u.role === 'Student' ? ` · ${u.placed ? u.level : 'not assessed'}` : ` · ${roleText(u)}`}`;
  const row = (u: User, actions: any, sub?: string) => (
    <div key={u.id} className="fr-row">
      <Avatar u={u} size={42} />
      <div className="grow min-w-0">
        <button className="fr-name truncate" onClick={() => go('profile', { id: u.id })}>{dn(u)}</button>
        <div className={'tiny ' + (u.online ? 'fr-on' : 'muted')}>{sub || status(u)}</div>
      </div>
      <div className="row" style={{ flexWrap: 'nowrap' }}>{actions}</div>
    </div>
  );
  const friendActions = (u: User) => {
    const fr = me.friends.includes(u.id);
    const sent = reqs.some(r => r.from === me.id && r.to === u.id), got = reqs.some(r => r.from === u.id && r.to === me.id);
    return <>
      {!fr && <Btn className="btn-sm btn-pill" onClick={() => sent ? d({ type: 'freqCancel', to: u.id }) : got ? d({ type: 'freqAccept', from: u.id }) : d({ type: 'friend', id: u.id, on: true })}>{sent ? 'Requested' : got ? 'Accept' : 'Add friend'}</Btn>}
      <Btn className="btn-sm btn-pill" onClick={() => go('chat', { peer: u.id })}>Message</Btn>
      {fr && <span className="fr-menu-wrap">
        <button className="icon-b fr-more" aria-label={`More for ${dn(u)}`} aria-expanded={menu === u.id} onClick={e => { e.stopPropagation(); setMenu(menu === u.id ? '' : u.id); }}><Ic n="more" s={18} /></button>
        {menu === u.id && <span className="fr-menu" role="menu">
          <button role="menuitem" onClick={() => go('profile', { id: u.id })}>View profile</button>
          <button role="menuitem" onClick={() => { d({ type: 'friend', id: u.id, on: false }); setMenu(''); }}>Remove friend</button>
        </span>}
      </span>}
    </>;
  };
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <header className="page-head">
        <span className="page-ico"><Ic n="users" s={30} /></span>
        <div className="min-w-0 grow">
          <h1 className="h1">Your friends</h1>
          <p className="muted">Connect, chat and learn together.</p>
        </div>
        <label className="fr-search"><Ic n="search" s={16} /><input value={q} onChange={e => { setQ(e.target.value); setT('friends'); }} placeholder="Search friends or students…" aria-label="Search friends or students" /></label>
      </header>

      <div className="tabs-line" role="tablist" aria-label="Friends sections">
        {([['friends', 'Friends'], ['requests', incoming.length ? `Requests (${incoming.length})` : 'Requests'], ['messages', unread ? `Messages (${unread})` : 'Messages']] as [string, string][]).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={t === k} className={t === k ? 'on' : ''} onClick={() => setT(k)}>{l}</button>
        ))}
      </div>

      {t === 'friends' && (
        <div className="card fr-list">
          {query && <p className="muted tiny fr-hint">{people.length} result{people.length === 1 ? '' : 's'} for “{q.trim()}”</p>}
          {people.length ? people.map(u => row(u, friendActions(u)))
            : <Empty icon="users" title={query ? 'Nobody found' : 'No friends yet'} text={query ? 'Try another name.' : 'Search for classmates above and press Add friend.'} />}
        </div>
      )}

      {t === 'requests' && (
        <div className="flex flex-col gap-5">
          <Section title="Incoming" sub="Students who want to add you.">
            <div className="card fr-list">{incoming.length ? incoming.map(r => row(s.users[r.from], <>
              <Btn className="btn-sm btn-pill" kind="p" onClick={() => d({ type: 'freqAccept', from: r.from })}>Accept</Btn>
              <Btn className="btn-sm btn-pill" onClick={() => d({ type: 'freqDecline', from: r.from })}>Decline</Btn>
            </>, `${status(s.users[r.from])} · ${timeAgo(r.t)}`)) : <Empty icon="users" title="No incoming requests" />}</div>
          </Section>
          <Section title="Sent" sub="Waiting for the other student to accept. Teachers are added straight away.">
            <div className="card fr-list">{outgoing.length ? outgoing.map(r => row(s.users[r.to],
              <Btn className="btn-sm btn-pill" onClick={() => d({ type: 'freqCancel', to: r.to })}>Cancel</Btn>, `Sent ${timeAgo(r.t)}`)) : <Empty icon="users" title="No sent requests" />}</div>
          </Section>
        </div>
      )}

      {t === 'messages' && <Chat embedded />}

      <div className="fr-invite">
        <Ic n="users" s={26} />
        <div className="grow min-w-0"><b>Invite your friends to LEVEL UP</b><div className="muted small">{shared || 'Learn together, achieve more!'}</div></div>
        <Btn kind="p" className="btn-pill" onClick={invite}>Invite <Ic n="arrowR" s={15} /></Btn>
      </div>
    </div>
  );
}

// ============================================================
// PEOPLE
// ============================================================
function People({ embedded = false }: { embedded?: boolean } = {}) {
  const { me, s, d, go } = useApp();
  const [q, setQ] = useState('');
  const [f, setF] = useState(embedded ? 'friends' : 'all');
  const list = (Object.values(s.users) as User[]).filter(u =>
    u.id !== me.id && dn(u).toLowerCase().includes(q.toLowerCase()) &&
    (f === 'all' || (f === 'friends' && me.friends.includes(u.id)) || u.role === f));
  const filters: [string, string][] = [['all', 'Everyone'], ['friends', `Friends (${me.friends.length})`], ['Student', 'Students'], ['Teacher', 'Teachers']];
  return (
    <PageOr embedded={embedded} eyebrow="Community" title="People & friends" subtitle="Add teachers to send Speaking tasks, or classmates to practise with. Search by display name.">
      <div className="flex gap-3 flex-wrap items-center">
        <div className="grow" style={{ minWidth: 220 }}>
          <label className="sr" htmlFor="people-q">Search people</label>
          <input id="people-q" className="inp" placeholder="Search by name…" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="segctl" role="group" aria-label="Filter people">
          {filters.map(([k, l]) => <button key={k} className={f === k ? 'on' : ''} aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>)}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {list.map(u => {
          const fr = me.friends.includes(u.id), sp = speakingOf(s, u.id);
          const sent = (s.freqs || []).some((r: FriendReq) => r.from === me.id && r.to === u.id);
          const got = (s.freqs || []).some((r: FriendReq) => r.from === u.id && r.to === me.id);
          return (
            <div key={u.id} className="card flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <Avatar u={u} size={44} />
                <div className="min-w-0 grow">
                  <button className="link text-left font-semibold truncate" style={{ maxWidth: '100%', display: 'block' }} onClick={() => go('profile', { id: u.id })}>{dn(u)}</button>
                  <div className="row mt-1"><RoleTag r={u.role} />{u.role === 'Student' && <UserLv u={u} />}<span className="muted tiny">{u.online ? 'online' : 'offline'}</span></div>
                </div>
              </div>
              {u.bio && <p className="muted small" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{u.bio}</p>}
              {u.role === 'Student' && <div className="muted tiny">Speaking <b className="num" style={{ color: 'var(--ink)' }}>{sp.score}</b> / 100 · streak <b className="num" style={{ color: 'var(--ink)' }}>{u.streak}</b> d</div>}
              <div className="row mt-auto">
                <Btn className="btn-sm" icon={fr ? 'check' : sent ? 'clock' : 'plus'}
                  onClick={() => sent ? d({ type: 'freqCancel', to: u.id }) : got ? d({ type: 'freqAccept', from: u.id }) : d({ type: 'friend', id: u.id, on: !fr })}
                  title={sent ? 'Cancel request' : undefined}>{fr ? 'Friends' : sent ? 'Requested' : got ? 'Accept request' : 'Add friend'}</Btn>
                <Btn className="btn-sm" icon="chat" onClick={() => go('chat', { peer: u.id })}>Message</Btn>
                {me.role === 'Student' && u.role === 'Teacher' && <Btn className="btn-sm" kind="p" icon="mic" onClick={() => go('speaking', { teacher: u.id })}>Speak</Btn>}
              </div>
            </div>
          );
        })}
      </div>
      {!list.length && <Empty icon="users" title="Nobody matches" text="Try another name or switch the filter." />}
    </PageOr>
  );
}

// ============================================================
// MESSENGER
// ============================================================
const AUTO: Record<string, string[]> = {
  Teacher: ['Got it — I will take a look and get back to you with feedback.', 'Good. Let us go through this at the next lesson.', 'Thanks! Remind me which topic you are working on right now.'],
  other: ['Cool! Let us study together, then watch a Ghibli film in English.', 'Agreed — I have had a similar experience.', 'Thanks, keep me posted! Great things take training, like in any good sports anime.']
};
function Chat({ embedded = false }: { embedded?: boolean } = {}) {
  const { me, s, d, go, param } = useApp();
  const [peer, setPeer] = useState<string>((param && param.peer) || '');
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<any>(null);
  const peers = Array.from(new Set([
    ...me.friends,
    ...s.msgs.filter((m: Msg) => m.from === me.id || m.to === me.id).map((m: Msg) => m.from === me.id ? m.to : m.from)
  ])).map((id: any) => s.users[id]).filter(Boolean) as User[];
  const thread = s.msgs.filter((m: Msg) => (m.from === me.id && m.to === peer) || (m.from === peer && m.to === me.id));
  const unread = thread.filter((m: Msg) => m.to === me.id && m.status === 'sent').length;
  const pu = peer ? s.users[peer] : null;
  useEffect(() => { if (peer && unread) d({ type: 'markRead', peer }); }, [peer, thread.length]);
  useEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, [thread.length, peer, typing]);
  useEffect(() => () => clearTimeout(timer.current), []);
  function send() {
    if (!text.trim() || !pu) return;
    const to = pu.id, role = pu.role;
    d({ type: 'send', to, text: text.trim() }); setText('');
    void role;
  }
  return (
    <PageOr embedded={embedded} eyebrow="Messages" title="Messenger" subtitle="Private conversations with your friends and teachers. Voice tasks can be sent straight from a chat.">
      {restricted(me) && <div className="card hintbox"><Ic n="warn" s={17} /><span className="small">Temporary restriction until {fmtTime(me.restrictedUntil)} — sending messages is unavailable.</span></div>}
      <div className="chat">
        <div className={'chat-list ' + (peer ? 'hide-m' : '')} role="list" aria-label="Conversations">
          {peers.map(u => {
            const last = s.msgs.filter((m: Msg) => (m.from === u.id && m.to === me.id) || (m.to === u.id && m.from === me.id)).slice(-1)[0];
            const un = s.msgs.filter((m: Msg) => m.from === u.id && m.to === me.id && m.status === 'sent').length;
            return (
              <button key={u.id} className={'chat-p ' + (peer === u.id ? 'on' : '')} role="listitem" onClick={() => setPeer(u.id)}>
                <Avatar u={u} size={36} />
                <span className="min-w-0 grow" style={{ display: 'block' }}>
                  <b className="block truncate small">{dn(u)}</b>
                  <span className="muted tiny block truncate">{last ? last.text : roleText(u)}</span>
                </span>
                {un > 0 && <em aria-label={`${un} unread`}>{un}</em>}
              </button>
            );
          })}
          {!peers.length && <div className="p-3"><Empty icon="users" title="No conversations" text="Add classmates in the Friends tab to start a chat." /></div>}
        </div>
        <div className={'chat-main ' + (!peer ? 'hide-m' : '')}>
          {pu ? (
            <>
              <div className="chat-head">
                <button className="icon-b back-m" onClick={() => setPeer('')} aria-label="Back to conversations"><Ic n="back" /></button>
                <Avatar u={pu} size={32} /><b className="small">{dn(pu)}</b><RoleTag r={pu.role} /><span className="grow" />
                {me.role === 'Student' && pu.role === 'Teacher' && <Btn className="btn-sm" icon="mic" onClick={() => go('speaking', { teacher: pu.id })}>Send Speaking</Btn>}
                {me.role === 'Teacher' && pu.role === 'Student' && <Btn className="btn-sm" icon="mic" onClick={() => go('speaking')}>Review Speaking</Btn>}
              </div>
              <div className="chat-msgs" ref={ref} aria-live="polite" aria-label={`Conversation with ${dn(pu)}`}>
                {thread.map((m: Msg) => (
                  <div key={m.id} className={'bubble ' + (m.from === me.id ? 'mine' : '')}>
                    {m.text}
                    <span>{timeAgo(m.t)}{m.from === me.id && ' · ' + (m.status === 'read' ? 'read' : 'delivered')}</span>
                  </div>
                ))}
                {typing && <div className="bubble"><span className="typing" aria-label={`${dn(pu)} is typing`}><i /><i /><i /></span></div>}
                {!thread.length && <p className="muted small">Start the conversation — say hello.</p>}
              </div>
              <form className="chat-form" onSubmit={e => { e.preventDefault(); send(); }}>
                <label className="sr" htmlFor="chat-input">Message</label>
                <input id="chat-input" className="inp" value={text} onChange={e => setText(e.target.value)} placeholder={`Message ${dn(pu)}…`} disabled={restricted(me)} />
                <Btn kind="p" icon="send" type="submit" disabled={restricted(me) || !text.trim()} aria-label="Send message" />
              </form>
            </>
          ) : (
            <div className="p-4"><Empty icon="chat" title="Pick a conversation" text="Choose a contact on the left to open the thread." /></div>
          )}
        </div>
      </div>
      <p className="muted tiny">Read receipts show when the other side has opened the thread.</p>
    </PageOr>
  );
}

// ============================================================
// WALL
// ============================================================
const REACT = ['👍', '🔥', '🎉'];
const REASONS = ['Insults', 'Spam', 'Inappropriate content'];
function PostCard({ p }: { p: Post }) {
  const { me, s, d, go } = useApp();
  const [txt, setTxt] = useState('');
  const [rep, setRep] = useState<{ kind: 'post' | 'comment'; id: string } | null>(null);
  const [why, setWhy] = useState(REASONS[0]);
  const au = s.users[p.by], mod = me.role === 'Moderator' || me.role === 'Admin';
  if (!au) return null;
  if (p.hidden && !mod && p.by !== me.id) return null;
  const comments = p.comments.filter(c => mod || !c.hidden || c.by === me.id);
  return (
    <article className={'card post ' + (p.hidden ? 'dim' : '')}>
      <div className="flex items-start gap-3">
        <Avatar u={au} size={38} />
        <div className="grow min-w-0">
          <button className="link font-semibold text-left" onClick={() => go('profile', { id: au.id })}>{dn(au)}</button>
          <div className="muted tiny">{roleText(au)}{au.role === 'Student' ? ` · ${au.level}` : ''} · {timeAgo(p.t)}</div>
        </div>
        {p.kind === 'achievement' && <span className="pill graded"><Ic n="award" s={12} /> achievement</span>}
        {p.hidden && <span className="pill bad">hidden</span>}
      </div>
      <p className="post-t">{p.hidden && !mod ? 'This post was hidden by a moderator. Only you can see it.' : p.text}</p>
      <div className="flex gap-2 flex-wrap items-center">
        {REACT.map(e => {
          const n = (p.react[e] || []).length, on = (p.react[e] || []).includes(me.id);
          return <button key={e} className={'chip ' + (on ? 'on' : '')} onClick={() => d({ type: 'react', postId: p.id, emoji: e })} aria-pressed={on} aria-label={`${e} reaction, ${n}`}>{e} <span className="num">{n}</span></button>;
        })}
        <span className="grow" />
        {p.by !== me.id && !mod && <button className="link small" onClick={() => { setWhy(REASONS[0]); setRep({ kind: 'post', id: p.id }); }}>Report</button>}
        {mod && <>
          <Btn className="btn-sm" icon={p.hidden ? 'eye' : 'eyeoff'} onClick={() => d({ type: 'hidePost', id: p.id, hidden: !p.hidden })}>{p.hidden ? 'Restore' : 'Hide'}</Btn>
          <Btn className="btn-sm" kind="d" icon="trash" onClick={() => d({ type: 'delPost', id: p.id })}>Delete</Btn>
        </>}
      </div>
      {rep && rep.kind === 'post' && (
        <Modal label="Report a post" onClose={() => setRep(null)}>
          <div className="modal-head"><h2 className="h2">Report this post</h2><button className="icon-b" aria-label="Close" onClick={() => setRep(null)}><Ic n="x" /></button></div>
          <p className="muted small">Moderators will review the post. Repeated false reports are ignored.</p>
          <label className="fld mt-3">Reason
            <select id={'why-' + p.id} className="inp" value={why} onChange={e => setWhy(e.target.value)}>{REASONS.map(r => <option key={r}>{r}</option>)}</select>
          </label>
          <div className="modal-actions"><Btn onClick={() => setRep(null)}>Cancel</Btn><Btn kind="p" icon="flag" onClick={() => { d({ type: 'report', kind: 'post', targetId: p.id, postId: p.id, reason: why }); setRep(null); }}>Send report</Btn></div>
        </Modal>
      )}
      <div className="cmt-nest">
        {comments.map(c => {
          const cu = s.users[c.by];
          if (!cu) return null;
          return (
            <div key={c.id} className={'cmt ' + (c.hidden ? 'dim' : '')}>
              <Avatar u={cu} size={24} />
              <div className="min-w-0 grow">
                <b className="tiny">{dn(cu)}</b> <span className="muted tiny">{timeAgo(c.t)}{c.hidden ? ' · hidden' : ''}</span>
                <div className="small">{c.hidden && !mod ? 'This comment was hidden by a moderator.' : c.text}</div>
              </div>
              {c.by !== me.id && !mod && <button className="link tiny" onClick={() => { setWhy(REASONS[0]); setRep({ kind: 'comment', id: c.id }); }}>Report</button>}
              {mod && <>
                <button className="icon-b" aria-label={c.hidden ? 'Restore comment' : 'Hide comment'} onClick={() => d({ type: 'hideComment', postId: p.id, id: c.id, hidden: !c.hidden })}><Ic n={c.hidden ? 'eye' : 'eyeoff'} s={15} /></button>
                <button className="icon-b danger" aria-label="Delete comment" onClick={() => d({ type: 'delComment', postId: p.id, id: c.id })}><Ic n="trash" s={15} /></button>
              </>}
            </div>
          );
        })}
        {rep && rep.kind === 'comment' && (
          <Modal label="Report a comment" onClose={() => setRep(null)}>
            <div className="modal-head"><h2 className="h2">Report this comment</h2><button className="icon-b" aria-label="Close" onClick={() => setRep(null)}><Ic n="x" /></button></div>
            <label className="fld">Reason
              <select id={'why-' + p.id + '-c'} className="inp" value={why} onChange={e => setWhy(e.target.value)}>{REASONS.map(r => <option key={r}>{r}</option>)}</select>
            </label>
            <div className="modal-actions"><Btn onClick={() => setRep(null)}>Cancel</Btn><Btn kind="p" icon="flag" onClick={() => { d({ type: 'report', kind: 'comment', targetId: rep.id, postId: p.id, reason: why }); setRep(null); }}>Send report</Btn></div>
          </Modal>
        )}
        <form className="flex gap-2" onSubmit={e => { e.preventDefault(); if (txt.trim()) { d({ type: 'comment', postId: p.id, text: txt.trim() }); setTxt(''); } }}>
          <label className="sr" htmlFor={'cm-' + p.id}>Comment</label>
          <input id={'cm-' + p.id} className="inp" placeholder="Write a comment…" value={txt} onChange={e => setTxt(e.target.value)} disabled={restricted(me)} />
          <Btn type="submit" disabled={!txt.trim() || restricted(me)}>Send</Btn>
        </form>
      </div>
    </article>
  );
}
function Feed() {
  const { me, s, d, go } = useApp();
  const [text, setText] = useState('');
  const [confirmShare, setConfirmShare] = useState(false);
  const lock = restricted(me);
  const LIMIT = 600;
  function shareLevel() {
    d({ type: 'post', text: `${me.placed ? `My CEFR level is ${me.level}` : 'Just started with LEVEL UP'} · ${me.streak}-day streak · ${me.xpAll} XP. Small steps, every day.` });
    setConfirmShare(false);
  }
  return (
    <Page eyebrow="Community wall" title="The wall" subtitle="Share wins, swap tips and celebrate level-ups. Be kind — moderators keep the space clean.">
      {lock && <div className="card hintbox"><Ic n="warn" s={17} /><span className="small">Temporary restriction until {fmtTime(me.restrictedUntil)} — posting and commenting are unavailable.</span></div>}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_290px] items-start">
        <div className="flex flex-col gap-4 min-w-0">
          <form className="card flex flex-col gap-2" onSubmit={e => { e.preventDefault(); if (text.trim()) { d({ type: 'post', text: text.trim() }); setText(''); } }}>
            <label className="sr" htmlFor="feed-text">Write a post</label>
            <textarea id="feed-text" className="inp" rows={3} value={text} onChange={e => setText(e.target.value.slice(0, LIMIT))} disabled={lock} placeholder="Share a win, a tip or a question…" />
            <div className="flex gap-2 flex-wrap items-center">
              <Btn kind="p" icon="send" type="submit" disabled={lock || !text.trim()}>Post</Btn>
              {me.role === 'Student' && <Btn type="button" icon="award" disabled={lock} onClick={() => setConfirmShare(true)}>Share my level</Btn>}
              <span className="grow" />
              <span className="muted tiny num" style={text.length > LIMIT - 60 ? { color: 'var(--warn)' } : undefined}>{text.length} / {LIMIT}</span>
            </div>
          </form>
          {s.posts.length ? s.posts.map((p: Post) => <PostCard key={p.id} p={p} />)
            : <Empty icon="feed" title="The wall is empty" text="Be the first to share a win with the community." />}
        </div>
        <aside className="flex flex-col gap-4">
          <div className="card">
            <h3 className="h3">Wall guide</h3>
            <ul className="list mt-2 small">
              <li>Celebrate levels, streaks and badges.</li>
              <li>Ask for study advice or share a resource.</li>
              <li>Report anything that breaks the rules.</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="h3">Your stats</h3>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <div><div className="muted tiny">Level</div><b>{me.placed ? me.level : 'Not assessed'}</b></div>
              <div><div className="muted tiny">Streak</div><b className="num">{me.streak} d</b></div>
              <div><div className="muted tiny">Badges</div><b className="num">{me.badges.length}</b></div>
            </div>
            <div className="mt-3"><Btn className="btn-sm w-full" icon="user" onClick={() => go('profile')}>Open my profile</Btn></div>
          </div>
        </aside>
      </div>
      {confirmShare && (
        <Modal label="Share your level" onClose={() => setConfirmShare(false)}>
          <div className="modal-head"><h2 className="h2">Share your progress?</h2><button className="icon-b" aria-label="Close" onClick={() => setConfirmShare(false)}><Ic n="x" /></button></div>
          <p className="muted">This posts your level, streak and total XP on the wall for everyone to see.</p>
          <div className="fb ok mt-3"><b>{me.placed ? me.level : 'Level not assessed'} · {me.streak}-day streak</b><div>{me.xpAll} XP earned · {me.badges.length} badges</div></div>
          <div className="modal-actions"><Btn onClick={() => setConfirmShare(false)}>Cancel</Btn><Btn kind="p" icon="award" onClick={shareLevel}>Share it</Btn></div>
        </Modal>
      )}
    </Page>
  );
}

// ============================================================
// PROFILE
// ============================================================
/** Work graded by the signed-in teacher in their own classes, from the school database. */
function TeacherGraded() {
  const { sum, err } = useSchoolSummary(true);
  return <div className="card"><h3 className="h3">Homework graded</h3><p className="kpi-value mt-1">{sum ? sum.graded : err ? '—' : '…'}</p><p className="muted small">{err || 'Writing and Speaking work you have graded in your classes.'}</p></div>;
}
function Profile() {
  const { me, s, d, go, param } = useApp();
  const u: User = (param && param.id && s.users[param.id]) || me;
  const own = u.id === me.id, fr = me.friends.includes(u.id);
  const sentReq = (s.freqs || []).some((r: FriendReq) => r.from === me.id && r.to === u.id);
  const gotReq = (s.freqs || []).some((r: FriendReq) => r.from === u.id && r.to === me.id);
  const friendClick = () => {
    if (fr) { if (window.confirm(`Remove ${dn(u)} from your friends?`)) d({ type: 'friend', id: u.id, on: false }); return; }
    if (sentReq) { d({ type: 'freqCancel', to: u.id }); return; }
    if (gotReq) { d({ type: 'freqAccept', from: u.id }); return; }
    d({ type: 'friend', id: u.id, on: true });
  };
  const [report, setReport] = useState(false);
  const [why, setWhy] = useState('The nickname or avatar breaks the rules');
  return (
    <Page eyebrow="Identity" title={own ? u.name || dn(u) : dn(u)} subtitle={u.bio || (!own ? 'This person has not added a bio yet.' : u.role === 'Student' ? 'Add a short bio from the editor below — it helps teachers and friends know you.' : 'Your account and sign-in settings.')}
      actions={!own && SOCIAL_ON ? <><Btn icon={fr || sentReq ? 'check' : 'plus'} onClick={friendClick} title={fr ? 'Remove from friends' : undefined}>{fr ? 'Friends' : sentReq ? 'Request sent · cancel' : gotReq ? 'Accept request' : 'Add friend'}</Btn><Btn icon="chat" onClick={() => go('chat', { peer: u.id })}>Message</Btn>{u.role === 'Student' && <Btn icon="flag" onClick={() => setReport(true)}>Report</Btn>}</> : null}>
      <div className="card feature flex gap-4 items-center flex-wrap">
        <Avatar u={u} size={76} ring />
        <div className="grow min-w-0">
          <div className="row"><h2 className="h2">{own ? u.name || dn(u) : dn(u)}</h2><RoleTag r={u.role} />{u.role === 'Student' && <UserLv u={u} />}{u.verified && <span className="pill graded">verified</span>}</div>
          <div className="row mt-1">{own && u.name && dname(u) !== u.name && <span className="muted tiny" translate="no">@{dname(u)}</span>}<span className="muted tiny">{u.online ? 'online now' : 'offline'}</span>{u.role === 'Student' && <span className="muted tiny">· <span>{u.placed ? LEVEL_TITLE[u.level] : 'Level not assessed yet'}</span></span>}</div>
          {VIEWER_ROLE !== 'Student' && u.role === 'Student' && <p className="small mt-2">Real name: <b>{u.name}</b> {u.verified ? <span className="pill graded">verified</span> : <span className="pill pending">not verified</span>}</p>}
        </div>
        {me.role === 'Student' && u.role === 'Teacher' && !own && <Btn kind="p" icon="mic" onClick={() => go('speaking', { teacher: u.id })}>Send Speaking</Btn>}
      </div>

      {(u.warnings > 0 || restricted(u)) && <div className="card hintbox"><Ic n="warn" s={17} /><div><b className="small">Account status</b><div className="muted small">Warnings: {u.warnings}{restricted(u) ? ` · restricted until ${fmtTime(u.restrictedUntil)}` : ''}</div></div></div>}

      {u.role === 'Student' && <>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          <div className="card kpi"><span className="kpi-label">XP earned in total</span><span className="kpi-value">{u.xpAll}</span></div>
          <div className="card kpi"><span className="kpi-label">Tasks</span><span className="kpi-value">{u.tasksAll}</span></div>
          <div className="card kpi"><span className="kpi-label">Streak / best</span><span className="kpi-value">{u.streak}<small>/ {u.bestStreak}</small></span></div>
          <div className="card kpi"><span className="kpi-label">Level ups</span><span className="kpi-value">{u.levelUps}</span></div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card"><h3 className="h3 mb-2">Speaking scale</h3><SpeakingMeter id={u.id} /></div>
          <div className="card flex flex-col gap-2">
            <h3 className="h3">Level progress</h3>
            {u.placed ? <div className="row"><span className="lv big" data-l={u.level}>{u.level}</span><div><b>{LEVEL_TITLE[u.level]}</b><div className="muted small">Placement confirmed</div></div></div>
              : <p className="muted small">English level not assessed yet.</p>}
            {u.placed && need(u.level) && <div><div className="flex justify-between small mb-1"><span className="muted">To {LEVELS[LI(u.level) + 1]}</span><span className="num">{u.progress} / {need(u.level)}</span></div><Bar v={u.progress} max={need(u.level) || 1} h={8} /></div>}
            <p className="muted tiny">{SOCIAL_ON ? `Weekly rank: #${weekRank(s, u.id)} · ` : ''}Tasks this week: {u.tasksWeek}</p>
          </div>
        </div>
        <BadgeSection u={u} />
        <ActivityPanel u={u} />
      </>}

      {u.role === 'Teacher' && (
        own && schoolTeacher(me) ? <TeacherGraded />
          : <div className="card"><h3 className="h3">Speaking graded</h3><p className="kpi-value mt-1">{s.subs.filter((x: Sub) => x.teacher === u.id && x.status === 'graded').length}</p><p className="muted small">Submissions this teacher has reviewed.</p></div>
      )}

      {own && u.role === 'Student' && <ProfileEditor />}
      {own && CLERK_ON && me.clerkId && <NameEditor />}
      {own && CLERK_ON && me.clerkId && <AccountLogin />}
      {own && canTeacherAccess(u) && !CLERK_ON && <TeacherApplyCard />}
      {SOCIAL_ON && own && u.role === 'Student' && (
        <div className="card flex items-center justify-between gap-3 flex-wrap">
          <div><h3 className="h3">Auto-publish achievements</h3><p className="muted small">New badges and level-ups appear on the wall automatically.</p></div>
          <button className={'switch ' + (u.autoShare ? 'on' : '')} role="switch" aria-checked={u.autoShare} aria-label="Auto-publish achievements" onClick={() => d({ type: 'autoShare' })}><i /></button>
        </div>
      )}

      {report && (
        <Modal label="Report a profile" onClose={() => setReport(false)}>
          <div className="modal-head"><h2 className="h2">Report this profile</h2><button className="icon-b" aria-label="Close" onClick={() => setReport(false)}><Ic n="x" /></button></div>
          <label className="fld">Reason
            <select className="inp" value={why} onChange={e => setWhy(e.target.value)}>
              <option>The nickname or avatar breaks the rules</option><option>Impersonating a teacher or staff member</option><option>Spam or advertising</option>
            </select>
          </label>
          <div className="modal-actions"><Btn onClick={() => setReport(false)}>Cancel</Btn><Btn kind="p" icon="flag" onClick={() => { d({ type: 'reportProfile', id: u.id, reason: why }); setReport(false); }}>Send report</Btn></div>
        </Modal>
      )}
    </Page>
  );
}

// Username and sign-in methods. Uniqueness is checked by Clerk's server (case-insensitive); passwords, linked Apple/Google
// accounts and email verification are handled only inside Clerk's own account window — LEVEL UP never sees a password.
function clerkErr(e: any): { code: string; msg: string } {
  const x = e && e.errors && e.errors[0];
  return { code: (x && x.code) || '', msg: (x && (x.longMessage || x.message)) || (e && e.message) || 'Something went wrong' };
}
function useUsernameEnabled(): boolean | null {
  const clerk: any = useClerk();
  const env = clerk.__internal_environment || clerk.environment || clerk.__unstable__environment;
  const a = env && env.userSettings && env.userSettings.attributes;
  return a && a.username ? !!a.username.enabled : null;
}
function AccountLogin() {
  const { me, d } = useApp();
  const { user } = useUser();
  const clerk = useClerk();
  const enabled = useUsernameEnabled();
  const [name, setName] = useState(me.username || '');
  const [state, setState] = useState<{ kind: 'idle' | 'busy' | 'ok' | 'bad'; msg: string }>({ kind: 'idle', msg: '' });
  const cur = (user && user.username) || me.username || '';
  const touched = useRef(false);
  useEffect(() => { if (!touched.current) setName(cur); }, [cur]);
  const typed = name.trim().toLowerCase(), same = typed === cur;
  const err = typed && !same ? checkUsername(typed) : null;
  const methods = user ? [
    ...(user.emailAddresses || []).map(e => 'Email · ' + e.emailAddress),
    ...(user.externalAccounts || []).map((x: any) => (String(x.provider || '').replace(/^oauth_/, '').replace(/^./, (c: string) => c.toUpperCase())) + (x.emailAddress ? ' · ' + x.emailAddress : '')),
    ...(user.passwordEnabled ? ['Password'] : []), ...(user.username ? ['Username · ' + user.username] : [])
  ] : [];
  async function save() {
    if (!user || err || !typed || same) return;
    setState({ kind: 'busy', msg: 'Checking availability…' });
    try {
      await user.update({ username: typed });
      d({ type: 'setUsername', username: typed });
      setState({ kind: 'ok', msg: `"${typed}" is yours.` });
    } catch (e) {
      const { code, msg } = clerkErr(e);
      setState({ kind: 'bad', msg: code === 'form_identifier_exists' ? `"${typed}" is already taken. Try another one.` : /username/i.test(msg) && /not (enabled|allowed)|unknown/i.test(msg + code) ? 'Usernames are not switched on in the sign-in service yet.' : msg });
    }
  }
  return (
    <div className="card flex flex-col gap-4" id="account-login">
      <div>
        <h3 className="h3">{enabled === false ? 'Sign-in' : 'Username and sign-in'}</h3>
        {enabled !== false && <p className="muted small mt-1">Your username is your public name on your LEVEL UP profile. It is unique: no two accounts can have the same username, whatever the letter case.</p>}
      </div>
      {/* usernames are switched off in the sign-in service: do not offer a form that cannot be saved */}
      {enabled !== false && <>
      <label className="fld">Username
        <input id="username-input" className="inp" value={name} maxLength={USERNAME_MAX} placeholder="e.g. english_master" autoComplete="username" spellCheck={false}
          aria-invalid={!!err} aria-describedby="username-help" onChange={e => { touched.current = true; setName(e.target.value.replace(/\s/g, '')); setState({ kind: 'idle', msg: '' }); }} />
        <span className="fld-hint" id="username-help">{USERNAME_MIN}–{USERNAME_MAX} characters: English letters, digits and "_". Starts with a letter. Availability is checked when you save.</span>
      </label>
      {err && <p className="small" style={{ color: 'var(--bad)' }} role="alert">{err}</p>}
      {state.msg && <p className="small" role="status" style={{ color: state.kind === 'bad' ? 'var(--bad)' : state.kind === 'ok' ? 'var(--good)' : undefined }}>{state.msg}</p>}
      <div className="flex gap-2 flex-wrap">
        <Btn kind="p" icon="check" disabled={!typed || same || !!err || state.kind === 'busy'} onClick={save}>{cur ? 'Change username' : 'Save username'}</Btn>
      </div>
      <hr className="hr" /></>}
      <div>
        <h4 className="h4">Sign-in methods</h4>
        <ul className="small mt-2 flex flex-col gap-1">{methods.length ? methods.map(m => <li key={m}>• {m}</li>) : <li className="muted">Loading…</li>}</ul>
        <p className="muted small mt-2">Add a password, or connect Apple or Google to this same account. Each new method is verified first, so no duplicate account is created and your progress, results, friends and role stay on this account.</p>
        <Btn className="mt-3" icon="shield" onClick={() => clerk.openUserProfile()}>Manage sign-in methods</Btn>
      </div>
    </div>
  );
}

/** First and last name, stored in the sign-in account; the profile and the class lists follow it. */
function NameEditor() {
  const { user } = useUser();
  const [f, setF] = useState({ first: '', last: '' }), [msg, setMsg] = useState(''), [bad, setBad] = useState(false), [busy, setBusy] = useState(false);
  const cur = { first: (user && user.firstName) || '', last: (user && user.lastName) || '' };
  useEffect(() => { setF(cur); }, [cur.first, cur.last]); // eslint-disable-line react-hooks/exhaustive-deps
  const same = f.first.trim() === cur.first && f.last.trim() === cur.last, err = same ? null : namePartError(f.first, f.last);
  async function save() {
    if (!user || err || same) return; setBusy(true); setMsg('');
    try { await user.update({ firstName: capName(f.first.trim()), lastName: capName(f.last.trim()) }); setBad(false); setMsg('Name saved.'); }
    catch (e) { setBad(true); setMsg(clerkErr(e).msg || 'The name could not be saved. Try again.'); }
    setBusy(false);
  }
  return <div className="card flex flex-col gap-3" id="name-editor">
    <div><h3 className="h3">Your name</h3><p className="muted small mt-1">Use your real name, so your teacher can find your work. Classmates see only the first name and the first letter of the surname.</p></div>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="fld">First name<input className="inp" value={f.first} maxLength={30} autoComplete="given-name" onChange={e => { setF({ ...f, first: e.target.value }); setMsg(''); }} /></label>
      <label className="fld">Last name<input className="inp" value={f.last} maxLength={30} autoComplete="family-name" onChange={e => { setF({ ...f, last: e.target.value }); setMsg(''); }} /></label>
    </div>
    {err && <p className="small" style={{ color: 'var(--bad)' }} role="alert">{err}</p>}
    {msg && <p className="small" role="status" style={{ color: bad ? 'var(--bad)' : 'var(--good)' }}>{msg}</p>}
    <div><Btn kind="p" icon="check" disabled={same || !!err || busy} onClick={save}>Save name</Btn></div>
  </div>;
}

function ProfileEditor() {
  const { me, s, d } = useApp();
  const [nick, setNick] = useState(me.nick || '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const wait = nickWait(me), same = nick.trim() === (me.nick || '');
  const err = nick.trim() && !same ? checkNick(nick, s, me) : null;
  async function upload(f?: File) {
    if (!f) return;
    setBusy(true); setMsg('');
    try { const data = await shrink(f, 160, 160, true, .85); d({ type: 'setAvatar', avatar: { kind: 'image', data, status: 'pending' } }); }
    catch (e: any) { setMsg(e && e.message ? e.message : 'Could not read the image'); }
    setBusy(false);
  }
  const av = me.avatar;
  return (
    <div className="card flex flex-col gap-5">
      {!CLERK_ON && <>
      <div>
        <h3 className="h3">Name and nickname</h3>
        <p className="muted small mt-1">Your real name was set at registration and cannot be changed. Teachers and moderators see it next to your nickname; everyone else sees the nickname. Nicknames can change once every 7 days.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="fld">Real name (locked)
          <span className="inp flex items-center gap-2" style={{ background: 'var(--surface2)', minHeight: 42 }}><Ic n="lock" s={14} /><span>{me.name}</span></span>
        </label>
        <label className="fld">Display nickname
          <input id="nick-input" className="inp" value={nick} maxLength={20} placeholder="3–20 characters" aria-invalid={!!(err && nick.trim())}
            onChange={e => { setNick(e.target.value); setMsg(''); }} />
          <span className="fld-hint">Letters, digits, "_", ".", "-" and one space. Must contain two letters.</span>
        </label>
      </div>
      {err && <p className="small" style={{ color: 'var(--bad)' }} role="alert">{err}</p>}
      {wait > 0 && <p className="muted small">You can change your nickname again in {Math.ceil(wait / 86400000)} day{Math.ceil(wait / 86400000) === 1 ? '' : 's'}.</p>}
      <div className="flex gap-2 flex-wrap">
        <Btn kind="p" icon="check" disabled={!nick.trim() || same || !!err || wait > 0} onClick={() => d({ type: 'setNick', nick: nick.trim() })}>Save nickname</Btn>
        {me.nick && <Btn onClick={() => { d({ type: 'clearNick' }); setNick(''); }} disabled={wait > 0}>Remove nickname</Btn>}
      </div>
      <hr className="hr" />
      </>}
      <div>
        <h3 className="h3">Avatar</h3>
        <p className="muted small mt-1">Preset avatars apply immediately. An uploaded photo is hidden from others until a moderator approves it.</p>
      </div>
      <div className="flex items-center gap-4 flex-wrap">
        <Avatar u={me} size={72} ring />
        <div className="flex flex-col gap-1">
          {av && av.kind === 'image' && <span className={'pill ' + (av.status === 'ok' ? 'graded' : 'pending')}>{av.status === 'ok' ? 'approved by a moderator' : 'awaiting moderator review'}</span>}
          {av && av.kind === 'preset' && <span className="pill graded">preset avatar</span>}
          {!av && <span className="pill">default initials</span>}
        </div>
      </div>
      <div className="avs" role="group" aria-label="Preset avatars">
        {PRESET_AV.map((p, i) => (
          <button key={i} className={'avb ' + (av && av.kind === 'preset' && av.id === i ? 'on' : '')} aria-label={'Avatar ' + (i + 1)} aria-pressed={!!(av && av.kind === 'preset' && av.id === i)}
            onClick={() => d({ type: 'setAvatar', avatar: { kind: 'preset', id: i } })}>
            <span className="ava" style={{ width: 44, height: 44, background: p[0], color: p[1] }}><Ic n={p[2]} s={22} /></span>
          </button>
        ))}
      </div>
      <div className="flex gap-2 flex-wrap items-center">
        <label className="btn btn-g" style={{ cursor: 'pointer' }}><Ic n="plus" s={16} />{busy ? 'Uploading…' : 'Upload your own photo'}
          <input id="ava-file" type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={e => { upload(e.target.files ? e.target.files[0] : undefined); e.target.value = ''; }} />
        </label>
        {av && <Btn onClick={() => d({ type: 'clearAvatar' })}>Remove avatar</Btn>}
      </div>
      {msg && <p className="small" style={{ color: 'var(--bad)' }} role="alert">{msg}</p>}
    </div>
  );
}

function TeacherApplyCard() {
  const { me, d } = useApp();
  const app = me.application;
  const [f, setF] = useState({ subject: TEACHER_SUBJECTS[0], years: 0, text: '', cert: '' });
  const wait = app && app.status === 'rejected' && app.reviewedAt ? Math.max(0, app.reviewedAt + 7 * 86400000 - Date.now()) : 0;
  const err = f.text ? checkApplication(f) : null;
  return (
    <div className="card flex flex-col gap-3">
      <div className="card-head"><h3 className="h3">Teacher access</h3>{app && <span className={'pill ' + (app.status === 'pending' ? 'pending' : app.status === 'approved' ? 'graded' : 'bad')}>{app.status}</span>}</div>
      {app && app.status === 'pending' && <>
        <p className="muted small">Sent {timeAgo(app.t)} · {app.subject}, {app.years} year{app.years === 1 ? '' : 's'}. An administrator will approve or reject it and you will get a message in your inbox.</p>
      </>}
      {app && app.status === 'rejected' && <>
        <p className="small">Reason: <b>{app.note}</b></p>
        {wait > 0 && <p className="muted small">You can apply again in {Math.ceil(wait / 86400000)} day{Math.ceil(wait / 86400000) === 1 ? '' : 's'}.</p>}
      </>}
      {(!app || (app.status === 'rejected' && wait === 0)) && (
        <form className="flex flex-col gap-3" onSubmit={e => { e.preventDefault(); if (!err && f.text) d({ type: 'applyTeacher', ...f, years: Math.floor(+f.years) }); }}>
          <p className="muted small">Teachers are approved by administrators. Tell us about your qualifications and we will review the application.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="fld">Specialization
              <select id="pa-subject" className="inp" value={f.subject} onChange={e => setF({ ...f, subject: e.target.value })}>{TEACHER_SUBJECTS.map(x => <option key={x}>{x}</option>)}</select>
            </label>
            <label className="fld">Years of experience
              <input id="pa-years" className="inp" type="number" min={0} max={60} value={f.years} onChange={e => setF({ ...f, years: +e.target.value })} />
            </label>
          </div>
          <label className="fld">Qualifications and experience
            <textarea id="pa-text" className="inp" rows={4} maxLength={1500} value={f.text} onChange={e => setF({ ...f, text: e.target.value })} placeholder="Degrees, certificates (CELTA, DELTA, IELTS…), where you taught and student results" />
            <span className="fld-hint">{f.text.trim().length} / 40 characters minimum</span>
          </label>
          <label className="fld">Certificate file (optional)
            <input type="file" accept=".pdf,image/png,image/jpeg" className="inp" onChange={e => setF({ ...f, cert: e.target.files && e.target.files[0] ? e.target.files[0].name : '' })} />
          </label>
          {f.cert && <span className="pill">attached: {f.cert}</span>}
          {err && <p className="small" style={{ color: 'var(--bad)' }} role="alert">{err}</p>}
          <div><Btn kind="p" type="submit" disabled={!f.text || !!err}>Send application</Btn></div>
        </form>
      )}
    </div>
  );
}
// ============================================================
// 07 · MODERATION, ADMINISTRATION, SHARED STUDENT DATABASE
// ============================================================
function Moderation() {
  const { s, d } = useApp();
  const [tab, setTab] = useState('reports');
  const people = (Object.values(s.users) as User[]).filter(u => u.role === 'Student' || u.role === 'Teacher');
  const open = s.reports.filter((r: Report) => r.status === 'open');
  const pendAv = people.filter(u => u.avatar && u.avatar.kind === 'image' && u.avatar.status === 'pending');
  const nicknames = people.filter(u => u.nick);
  return (
    <Page eyebrow="Trust & safety" title="Moderation" subtitle="Reports, profile checks, content actions and account restrictions. Every action is written to the audit log.">
      <Tabs value={tab} onChange={setTab} label="Moderation sections" items={[
        ['reports', `Reports${open.length ? ` (${open.length})` : ''}`],
        ['profiles', `Profiles${pendAv.length ? ` (${pendAv.length})` : ''}`],
        ['content', 'Content'],
        ['users', 'Users'],
        ['audit', 'Log']
      ]} />

      {tab === 'reports' && (
        <div className="flex flex-col gap-3">
          {open.length === 0 && s.reports.length > 0 && <div className="card hintbox"><Ic n="check" s={17} /><span className="small">All reports have been handled. They stay below with their decisions.</span></div>}
          {s.reports.length ? s.reports.map((r: Report) => {
            if (r.kind === 'profile') {
              const tu = s.users[r.targetId];
              return (
                <div key={r.id} className="card flex flex-col gap-2">
                  <div className="flex gap-2 items-center flex-wrap">
                    <span className={'pill ' + (r.status === 'open' ? 'pending' : 'graded')}>{r.status === 'open' ? 'open' : r.status}</span>
                    <b>Profile report</b>
                    <span className="muted small">{r.reason} · from {s.users[r.by] ? dn(s.users[r.by]) : 'deleted user'} · {timeAgo(r.t)}</span>
                  </div>
                  {tu ? (
                    <div className="row">
                      <Avatar u={tu} size={44} />
                      <div className="grow min-w-0"><b>{tu.nick || 'no nickname'}</b><div className="muted small">Real name: {tu.name} · warnings {tu.warnings}</div></div>
                    </div>
                  ) : <p className="muted">Profile deleted.</p>}
                  {r.status === 'open' && tu && (
                    <div className="flex gap-2 flex-wrap">
                      {tu.nick && <Btn className="btn-sm" icon="trash" onClick={() => { d({ type: 'modNick', id: tu.id }); d({ type: 'reportResolve', id: r.id, status: 'resolved' }); }}>Reset nickname</Btn>}
                      {tu.avatar && <Btn className="btn-sm" icon="trash" onClick={() => { d({ type: 'modAvatarReset', id: tu.id }); d({ type: 'reportResolve', id: r.id, status: 'resolved' }); }}>Remove avatar</Btn>}
                      <Btn className="btn-sm" icon="warn" onClick={() => d({ type: 'warn', id: tu.id })}>Warn</Btn>
                      <Btn className="btn-sm" onClick={() => d({ type: 'reportResolve', id: r.id, status: 'dismissed' })}>Dismiss</Btn>
                    </div>
                  )}
                </div>
              );
            }
            const post = s.posts.find((p: Post) => p.id === r.postId), cm = post && post.comments.find((c: Cmt) => c.id === r.targetId);
            const author = r.kind === 'post' ? post && s.users[post.by] : cm && s.users[cm.by];
            const body = r.kind === 'post' ? post && post.text : cm && cm.text;
            const done = (st: string) => d({ type: 'reportResolve', id: r.id, status: st });
            return (
              <div key={r.id} className="card flex flex-col gap-2">
                <div className="flex gap-2 items-center flex-wrap">
                  <span className={'pill ' + (r.status === 'open' ? 'pending' : 'graded')}>{r.status === 'open' ? 'open' : r.status}</span>
                  <b>{r.kind === 'post' ? 'Post report' : 'Comment report'}</b>
                  <span className="muted small">{r.reason} · from {s.users[r.by] ? dn(s.users[r.by]) : 'deleted user'} · {timeAgo(r.t)}</span>
                </div>
                <blockquote className="passage">{body || 'Content deleted'}</blockquote>
                {author && <p className="muted small">Author: {dn(author)} · warnings {author.warnings}</p>}
                {r.status === 'open' && (
                  <div className="flex gap-2 flex-wrap">
                    {post && <Btn className="btn-sm" icon="eyeoff" onClick={() => { d(r.kind === 'post' ? { type: 'hidePost', id: post.id, hidden: true } : { type: 'hideComment', postId: post.id, id: r.targetId, hidden: true }); done('resolved'); }}>Hide</Btn>}
                    {post && <Btn className="btn-sm" kind="d" icon="trash" onClick={() => { d(r.kind === 'post' ? { type: 'delPost', id: post.id } : { type: 'delComment', postId: post.id, id: r.targetId }); done('resolved'); }}>Delete</Btn>}
                    {author && <Btn className="btn-sm" icon="warn" onClick={() => d({ type: 'warn', id: author.id })}>Warn author</Btn>}
                    {author && <Btn className="btn-sm" icon="clock" onClick={() => d({ type: 'restrict', id: author.id, hours: 24 })}>Restrict 24 h</Btn>}
                    <Btn className="btn-sm" onClick={() => done('dismissed')}>Dismiss</Btn>
                  </div>
                )}
              </div>
            );
          }) : <Empty icon="shield" title="No reports" text="The community wall is calm. New reports will appear here." />}
        </div>
      )}

      {tab === 'profiles' && (
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-head"><h3 className="h3">Photos awaiting approval</h3><span className="pill pending">{pendAv.length} pending</span></div>
            <p className="muted small mb-3">Uploaded photos stay visible only to the owner and staff until approved. Preset avatars and nicknames pass an automatic filter.</p>
            <div className="flex flex-col gap-2">
              {pendAv.length ? pendAv.map(u => (
                <div key={u.id} className="row">
                  <Avatar u={u} size={64} />
                  <div className="grow min-w-0"><b className="small">{dn(u)}</b><div className="muted tiny">uploaded by the user · awaiting a decision</div></div>
                  <Btn className="btn-sm" kind="p" icon="check" onClick={() => d({ type: 'modAvatar', id: u.id, ok: true })}>Approve</Btn>
                  <Btn className="btn-sm" kind="d" icon="x" onClick={() => d({ type: 'modAvatar', id: u.id, ok: false })}>Reject</Btn>
                </div>
              )) : <p className="muted small">No photos waiting for review.</p>}
            </div>
          </div>
          <div className="card">
            <div className="card-head"><h3 className="h3">Nicknames</h3><span className="pill">{nicknames.length}</span></div>
            <div className="flex flex-col gap-2">
              {nicknames.length ? nicknames.map(u => (
                <div key={u.id} className="row">
                  <Avatar u={u} size={28} />
                  <div className="grow min-w-0"><b className="small">{u.nick}</b><div className="muted tiny">real name: {u.name}</div></div>
                  <Btn className="btn-sm" icon="trash" onClick={() => d({ type: 'modNick', id: u.id })}>Reset nickname</Btn>
                  {u.avatar && <Btn className="btn-sm" icon="trash" onClick={() => d({ type: 'modAvatarReset', id: u.id })}>Remove avatar</Btn>}
                </div>
              )) : <p className="muted small">No custom nicknames yet.</p>}
            </div>
          </div>
        </div>
      )}

      {tab === 'content' && (
        <div className="flex flex-col gap-3">
          <p className="muted small">Every post on the wall with moderator controls. Hidden posts stay visible here with a dimmed state.</p>
          {s.posts.length ? s.posts.map((p: Post) => <PostCard key={p.id} p={p} />) : <Empty icon="feed" title="No content" text="Nothing has been posted yet." />}
        </div>
      )}

      {tab === 'users' && (
        <div className="flex flex-col gap-2">
          <p className="muted small">Warnings are visible to the user. A restriction blocks posting, commenting and messaging for the chosen period.</p>
          {people.map(u => (
            <div key={u.id} className="card row">
              <Avatar u={u} size={32} />
              <div className="grow min-w-0">
                <div className="row" style={{ gap: 6 }}><b className="small">{dn(u)}</b><RoleTag r={u.role} />{restricted(u) && <span className="pill bad">restricted</span>}</div>
                <div className="muted tiny">Warnings {u.warnings}{restricted(u) ? ` · until ${fmtTime(u.restrictedUntil)}` : ''}</div>
              </div>
              <Btn className="btn-sm" onClick={() => d({ type: 'warn', id: u.id })}>Warn</Btn>
              {restricted(u)
                ? <Btn className="btn-sm" onClick={() => d({ type: 'unrestrict', id: u.id })}>Lift restriction</Btn>
                : <Btn className="btn-sm" onClick={() => d({ type: 'restrict', id: u.id, hours: 24 })}>Restrict 24 h</Btn>}
            </div>
          ))}
        </div>
      )}

      {tab === 'audit' && (
        <div className="card">
          <div className="card-head"><h3 className="h3">Audit log</h3><span className="pill">last {Math.min(40, s.audit.length)} actions</span></div>
          {s.audit.length ? s.audit.map((a: any, i: number) => <div key={i} className="audit-row"><time>{fmtTime(a.t)}</time><span>{a.text}</span></div>)
            : <p className="muted small">No actions recorded yet. Hide, delete, warn, restrict and role changes land here.</p>}
        </div>
      )}
    </Page>
  );
}


function Admin() {
  const { s, d, me } = useApp();
  const requests = useTeacherRequests(CLERK_ON && me.role === 'Admin');
  const users = Object.values(s.users) as User[], students = users.filter(u => u.role === 'Student');
  // Real checks from this browser (no invented numbers): each service is asked once when the page opens.
  const [svc, setSvc] = useState<Record<string, 'ok' | 'off' | 'down' | '…'>>({ db: '…', auth: '…', ai: '…' });
  useEffect(() => {
    let live = true; const set = (k: string, v: 'ok' | 'off' | 'down') => { if (live) setSvc(x => ({ ...x, [k]: v })); };
    set('auth', CLERK_ON ? 'ok' : 'off');
    if (!CLOUD_ON) set('db', 'off');
    else fetch(SUPABASE_URL + '/rest/v1/lessons?select=id&limit=1', { headers: { apikey: SUPABASE_KEY } }).then(r => set('db', r.ok ? 'ok' : 'down'), () => set('db', 'down'));
    fetch('/api/assistant', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })
      .then(r => set('ai', r.status === 401 || r.status === 403 || r.status === 400 ? 'ok' : r.status === 503 || r.status === 404 ? 'off' : 'down'), () => set('ai', 'down'));
    return () => { live = false; };
  }, []);
  const tile = (label: string, v: any, icon: string, sub?: string) => (
    <div className="card kpi"><span className="kpi-label"><Ic n={icon} s={14} />{label}</span><span className="kpi-value">{v}{sub && <small> {sub}</small>}</span></div>
  );
  return (
    <Page eyebrow="Platform" title="Administration" subtitle="Population health, service status, teacher applications and permissions — all in one console.">
      {CLOUD_ON && CLERK_ON && <AdminNumbers />}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {!CLOUD_ON && tile('Users', users.length, 'users', CLERK_ON ? 'in this browser' : undefined)}
        {!CLOUD_ON && tile('Tasks completed', students.reduce((a, b) => a + b.tasksAll, 0), 'bolt', CLERK_ON ? 'in this browser' : undefined)}
        {tile('Open reports', s.reports.filter((r: Report) => r.status === 'open').length, 'flag')}
        {tile('Teacher applications', CLERK_ON ? (requests.list ? requests.list.length : requests.err ? '—' : '…') : pendingApps(s).length, 'file', 'pending')}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {!(CLOUD_ON && CLERK_ON) && <div className="card flex flex-col gap-2">
          <div className="card-head"><h3 className="h3">CEFR distribution</h3><span className="pill">{students.length} students{CLERK_ON ? ' in this browser' : ''}</span></div>
          {LEVELS.map((l, i) => {
            const n = students.filter(u => u.level === l).length;
            return (
              <div key={l} className="flex items-center gap-2">
                <LvChip l={l} />
                <div className="grow"><Bar v={n} max={Math.max(1, students.length)} tone={`var(--l${i + 1})`} h={10} /></div>
                <span className="num small" style={{ minWidth: 28, textAlign: 'right' }}>{n}</span>
              </div>
            );
          })}
        </div>}
        <div className="card flex flex-col gap-3">
          <div className="card-head"><h3 className="h3">Service status</h3><span className="pill">checked now</span></div>
          {([['db', 'Database (classes, homework, grades)'], ['auth', 'Sign-in (Clerk)'], ['ai', 'Teacher assistant (AI)']] as const).map(([k, label]) => (
            <div key={k} className="flex justify-between small"><span className="muted">{label}</span>
              <span className={'pill ' + (svc[k] === 'ok' ? 'graded' : svc[k] === 'down' ? 'bad' : 'pending')}>{svc[k] === 'ok' ? 'Working' : svc[k] === 'off' ? 'Not configured' : svc[k] === 'down' ? 'Not responding' : 'Checking…'}</span></div>
          ))}
          <span className="muted tiny">Checked from this browser when the page opened. Traffic and error monitoring are not connected yet.</span>
        </div>
      </div>

      {CLERK_ON ? <TeacherRequests q={requests} /> : <ApplicationsPanel />}
      {CLERK_ON && <AdminPanels />}

      <Section title={CLERK_ON ? 'Accounts used in this browser' : 'Users and roles'} sub={CLERK_ON ? 'This is not the full list of users. All accounts and their roles are in the Clerk dashboard.' : 'Role changes and name verification are recorded in the audit log.'}>
        <div className="card flush">
          <div className="scroll-x" tabIndex={0} role="region" aria-label="Table">
            <table className="tbl tbl-stack">
              <thead><tr><th>Real name</th><th>Nickname</th><th>Name check</th><th>Role</th><th>Level</th><th>Status</th></tr></thead>
              <tbody>
                {users.map(u => {
                  const locked = Object.values(DEMO).indexOf(u.id) >= 0 || u.id === me.id;
                  return (
                    <tr key={u.id}>
                      <td data-label="Real name"><b className="tbl-stack-name">{u.name}</b></td>
                      <td data-label="Nickname" className="muted">{u.nick || '—'}</td>
                      <td data-label="Name check">
                        {u.role === 'Admin' ? <span className="pill graded">verified</span>
                          : <button className={'pill ' + (u.verified ? 'graded' : 'pending')} aria-pressed={!!u.verified} title="Confirm that the name is real" onClick={() => d({ type: 'verify', id: u.id, verified: !u.verified })}>{u.verified ? 'verified' : 'not verified'}</button>}
                      </td>
                      <td data-label="Role">
                        <label className="sr" htmlFor={'role-' + u.id}>Role of {u.name}</label>
                        <select id={'role-' + u.id} className="inp" value={u.role} disabled={locked || CLERK_ON} title={CLERK_ON ? 'Roles are changed in the Clerk dashboard' : locked ? (u.id === me.id ? 'You cannot change your own role' : 'This role is fixed') : undefined}
                          onChange={e => d({ type: 'setRole', id: u.id, role: e.target.value })} style={{ minWidth: 132 }}>
                          {(['Student', 'Teacher', 'Moderator', 'Director', 'Admin'] as Role[]).map(r => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
                        </select>
                      </td>
                      <td data-label="Level">{u.role === 'Student' ? <UserLv u={u} /> : '—'}</td>
                      <td data-label="Status">{restricted(u) ? <span className="pill bad">restricted</span> : <span className="pill graded">active</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <p className="muted tiny">Teacher, Moderator and Admin roles are assigned only in the Clerk dashboard (Users → user → Metadata → Public: {"{"}"role": "Teacher"{"}"}), so nobody can give themselves a role from the browser.</p>
      </Section>
    </Page>
  );
}

// ---------- Teacher applications ----------
interface TeacherRequest { id: string; name: string; email: string; at: number }
const REQUEST_ERRORS: Record<string, string> = {
  not_configured: 'This list is not connected yet: CLERK_SECRET_KEY is missing on the server. Until then turn on teacher access in the Clerk dashboard (Users → the teacher → Metadata → Public → {"role": "Teacher"}).',
  admins_only: 'Only administrators can see and decide teacher requests.', sign_in: 'Please sign in again.',
  not_open: 'This request was already decided. The list has been updated.'
};
/** Teacher requests of all accounts, from /api/teacher-requests (administrators only; the server checks the role). */
function useTeacherRequests(on: boolean) {
  const { session } = useSessionIfClerk();
  const [list, setList] = useState<TeacherRequest[] | null>(null);
  const [complete, setComplete] = useState(true);
  const [err, setErr] = useState('');
  const call = useCallback(async (body: object) => {
    const token = session ? await session.getToken() : null;
    const r = await fetch('/api/teacher-requests', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({})); // a static server without functions answers with a page, not JSON
    if (!r.ok || !j || (!j.ok && !Array.isArray(j.requests))) throw new Error(REQUEST_ERRORS[j && j.error] || 'Could not reach the teacher requests. Please try again.');
    return j;
  }, [session && session.id]);
  const load = useCallback(async () => { try { const j = await call({ action: 'list' }); setList(j.requests); setComplete(j.complete !== false); setErr(''); } catch (e: any) { setErr(e.message); } }, [call]);
  useEffect(() => { if (on && session) load(); }, [on, load]);
  const decide = async (id: string, action: 'approve' | 'decline') => { let msg = ''; try { await call({ action, userId: id }); } catch (e: any) { msg = e.message; } await load(); if (msg) setErr(msg); return !msg; };
  return { list, complete, err, load, decide };
}
function TeacherRequests({ q }: { q: ReturnType<typeof useTeacherRequests> }) {
  const [busy, setBusy] = useState('');
  const [note, setNote] = useState('');
  const act = async (x: TeacherRequest, action: 'approve' | 'decline') => {
    if (busy || !window.confirm(action === 'approve' ? `Give teacher access to ${x.name} (${x.email})? Teachers can create classes and see the work of students who join them.` : `Decline the request of ${x.name} (${x.email})? The account stays a student account.`)) return;
    setBusy(x.id); setNote('');
    if (await q.decide(x.id, action)) setNote(action === 'approve' ? `${x.name} is a teacher now. Ask them to reload LEVEL UP.` : `The request of ${x.name} was declined.`);
    setBusy('');
  };
  return (
    <Section title={`Teacher requests${q.list ? ` (${q.list.length})` : ''}`} sub="People who chose “Teacher” at sign-up. Approve only teachers you know: check the name and the e-mail with the school.">
      {q.err && <div className="card hintbox" role="alert"><Ic n="info" s={17} /><div className="small">{q.err} <button type="button" className="linkbtn" onClick={q.load}>Try again</button></div></div>}
      {note && <div className="card small" role="status">{note}</div>}
      {!q.err && !q.list && <p className="muted small">Loading requests…</p>}
      {q.list && q.list.map(x => (
        <div key={x.id} className="card flex items-center gap-3 flex-wrap">
          <div className="grow min-w-0"><b>{x.name}</b><div className="muted tiny" style={{ overflowWrap: 'anywhere' }}>{x.email} · registered {fmtDate(x.at)}</div></div>
          <Btn kind="p" icon="check" disabled={!!busy} onClick={() => act(x, 'approve')}>Approve as teacher</Btn>
          <Btn icon="x" disabled={!!busy} onClick={() => act(x, 'decline')}>Decline</Btn>
        </div>
      ))}
      {q.list && !q.list.length && <Empty icon="file" title="No requests waiting" text="People who choose “Teacher” at sign-up appear here." />}
      {q.list && !q.complete && <p className="muted tiny">Only the newest 5,000 accounts were checked.</p>}
    </Section>
  );
}
function ApplicationsPanel() {
  const { s, d, me } = useApp();
  const [reject, setReject] = useState<string>('');
  const [note, setNote] = useState('');
  const pend = pendingApps(s);
  const done = (Object.values(s.users) as User[]).filter(u => u.application && u.application.status !== 'pending')
    .sort((a, b) => (b.application!.reviewedAt || 0) - (a.application!.reviewedAt || 0)).slice(0, 6);
  const isAdmin = me.role === 'Admin';
  return (
    <Section title={`Teacher applications (${pend.length})`} sub="Rejections require a short reason; applicants receive it in their inbox.">
      {pend.length ? pend.map((u: User) => {
        const a = u.application as Application;
        return (
          <div key={u.id} className="card flex flex-col gap-2">
            <div className="flex items-center gap-3 flex-wrap">
              <Avatar u={u} size={38} />
              <div className="grow min-w-0"><b>{u.name}</b><div className="muted tiny">{u.email} · email confirmed · {timeAgo(a.t)}</div></div>
              <span className="pill pending">pending</span>
            </div>
            <div className="small"><b>{a.subject}</b> · {a.years} year{a.years === 1 ? '' : 's'} of experience{a.cert ? ` · file: ${a.cert}` : ' · no file attached'}</div>
            <blockquote className="passage">{a.text}</blockquote>
            {isAdmin && (reject === u.id ? (
              <div className="flex flex-col gap-2">
                <label className="fld">Reason for rejection (sent to the applicant)
                  <textarea id={'rj-' + u.id} className="inp" rows={2} value={note} onChange={e => setNote(e.target.value)} placeholder="Minimum 5 characters" />
                </label>
                <div className="flex gap-2 flex-wrap">
                  <Btn kind="d" icon="x" disabled={note.trim().length < 5} onClick={() => { d({ type: 'appReview', id: u.id, approve: false, note }); setReject(''); setNote(''); }}>Reject application</Btn>
                  <Btn onClick={() => { setReject(''); setNote(''); }}>Cancel</Btn>
                </div>
              </div>
            ) : (
              <div className="flex gap-2 flex-wrap">
                <Btn kind="p" icon="check" onClick={() => d({ type: 'appReview', id: u.id, approve: true, note: '' })}>Approve as teacher</Btn>
                <Btn icon="x" onClick={() => { setReject(u.id); setNote(''); }}>Reject</Btn>
              </div>
            ))}
            {!isAdmin && <p className="muted tiny">Only administrators can decide.</p>}
          </div>
        );
      }) : <Empty icon="file" title="No applications waiting" text="New teacher applications will appear here with the applicant's qualifications." />}
      {done.length > 0 && (
        <div className="card">
          <h3 className="h3 mb-2">Recently reviewed</h3>
          {done.map((u: User) => {
            const a = u.application as Application;
            return (
              <div key={u.id} className="row small" style={{ paddingBlock: 4 }}>
                <b>{u.name}</b>
                <span className={'pill ' + (a.status === 'approved' ? 'graded' : 'bad')}>{a.status}</span>
                <span className="muted tiny">{a.reviewedAt ? timeAgo(a.reviewedAt) : ''}{a.note ? ` · ${a.note}` : ''}</span>
              </div>
            );
          })}
        </div>
      )}
    </Section>
  );
}

// ============================================================
// SHARED STUDENT DATABASE (capability db with local fallback)
// ============================================================
function useDbSync(s: State, skipRef: any) {
  const [db, setDb] = useState<any>(null);
  const [docs, setDocs] = useState<{ students: any; grades: any }>({ students: null, grades: null });
  const [sync, setSync] = useState<string>('off');
  const [canWrite, setCan] = useState(true);
  const prev = useRef<any>(null), pending = useRef<Record<string, any>>({}), timer = useRef<any>(null), busy = useRef(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const c = (window as any).claude;
        if (!c || !c.use) return;
        const x = await c.use('db');
        if (!alive || !x) return;
        setDb(x); setSync('connecting');
        const u = await c.use('user');
        if (u && alive && (await u.can('data.write')) === false) setCan(false);
      } catch (e) { if (alive) setSync('error'); }
    })();
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!db) return;
    const offs: any[] = [];
    const slow = setTimeout(() => setSync(v => v === 'connecting' ? 'slow' : v), 10000);
    ['students', 'grades'].forEach(name => {
      offs.push(db.collection(name).onSnapshot((snap: any) => {
        clearTimeout(slow);
        const m: any = {};
        snap.docs.forEach((x: any) => { m[x.id] = x.data(); });
        setDocs(p => ({ ...p, [name]: m }));
        setSync(v => (v === 'connecting' || v === 'slow') ? 'idle' : v);
      }, () => setSync('error')));
    });
    return () => { clearTimeout(slow); offs.forEach(f => f()); };
  }, [db]);

  useEffect(() => {
    const p = prev.current;
    prev.current = { users: s.users, subs: s.subs };
    if (!p) return;
    if (skipRef.current) { skipRef.current = false; return; }
    if (!db || !canWrite) return;
    const jobs: Record<string, any> = {};
    (Object.values(s.users) as User[]).forEach(u => { if (u.role === 'Student' && p.users[u.id] !== u) jobs['students/' + u.id] = studentDoc(s, u); });
    s.subs.forEach((x: Sub) => {
      if (p.subs.indexOf(x) < 0) {
        jobs['grades/' + x.id] = gradeDoc(s, x);
        const st = s.users[x.student];
        if (st) jobs['students/' + st.id] = studentDoc(s, st);
      }
    });
    if (!Object.keys(jobs).length) return;
    Object.assign(pending.current, jobs);
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      if (busy.current) return;
      busy.current = true; setSync('saving');
      try {
        while (Object.keys(pending.current).length) {
          const batch = pending.current; pending.current = {};
          for (const path of Object.keys(batch)) await db.doc(path).set(batch[path]);
        }
        setSync('idle');
      } catch (e) { setSync('error'); } finally { busy.current = false; }
    }, 700);
  }, [s.users, s.subs, db, canWrite]);

  return { db, docs, sync, canWrite };
}

function csvCell(v: any) { const t = String(v == null ? '' : v); return /[",\n;]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }
const SYNC_TXT: Record<string, string> = {
  off: 'Local browser data',
  connecting: 'Connecting to the shared database…',
  slow: 'The database is slow — data may be stale',
  idle: 'Connected to the shared database',
  saving: 'Saving to the shared database…',
  error: 'Database error — showing the last received data'
};
const SYNC_TONE: Record<string, string> = { off: '', connecting: 'pending', slow: 'pending', idle: 'graded', saving: 'pending', error: 'bad' };

function StudentDb() {
  const { s, dbx, go } = useApp();
  const [q, setQ] = useState('');
  const [lv, setLv] = useState('all');
  const [sort, setSort] = useState('xpAll');
  const [pick, setPick] = useState('');
  const [msg, setMsg] = useState('');
  const live = dbx.docs.students !== null;
  const localStudents = (Object.values(s.users) as User[]).filter(u => u.role === 'Student').map(u => studentDoc(s, u));
  const all: any[] = live ? Object.values(dbx.docs.students) : localStudents;
  const grades: any[] = dbx.docs.grades !== null ? Object.values(dbx.docs.grades) : s.subs.map((x: Sub) => gradeDoc(s, x));
  const rows = all.filter(r => r.name.toLowerCase().includes(q.toLowerCase()) && (lv === 'all' || r.level === lv))
    .sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name)
      : sort === 'level' ? LI(b.level) - LI(a.level) || b.progress - a.progress
        : sort === 'speaking' ? b.speaking.score - a.speaking.score
          : sort === 'badges' ? b.badges.length - a.badges.length
            : (b[sort] || 0) - (a[sort] || 0));
  const sel = rows.find(r => r.id === pick) || all.find(r => r.id === pick);
  const loading = dbx.sync === 'connecting';
  async function exportCsv() {
    const head = ['Name', 'CEFR level', 'Done in level', 'Threshold', 'Total XP', 'Tasks', 'Streak', 'Speaking average', 'Speaking graded', 'Badges'];
    const lines = [head].concat(rows.map(r => [r.name, r.level, r.progress, r.need, r.xpAll, r.tasksAll, r.streak, r.speaking.score, r.speaking.graded, r.badges.map((b: any) => b.name).join(' | ')]));
    const csv = lines.map(l => l.map(csvCell).join(';')).join('\n');
    try {
      const c = (window as any).claude;
      if (c && c.use) {
        const dl = await c.use('downloads');
        if (dl) { await dl.save({ filename: 'students.csv', data: '\ufeff' + csv }); setMsg(`Exported ${rows.length} student${rows.length === 1 ? '' : 's'}.`); return; }
      }
    } catch (e: any) {
      if (e && e.code === 'declined') { setMsg('Export cancelled.'); return; }
    }
    try {
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'students.csv';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setMsg(`Downloaded students.csv with ${rows.length} student${rows.length === 1 ? '' : 's'}.`);
    } catch (e) { setMsg('Could not export the file in this browser.'); }
  }
  const dt = (t: number) => t ? fmtDate(t) : '—';
  return (
    <Page eyebrow="Records" title="Student database" subtitle={CLOUD_ON ? 'All students on the platform: levels, test results, Writing and Speaking.' : 'Students whose data is saved in this browser. Students on other devices appear here once the shared database is connected.'}>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="row">
          <span className={'pill ' + (SYNC_TONE[dbx.sync] || '')} role="status">{SYNC_TXT[dbx.sync] || SYNC_TXT.off}</span>
          {!dbx.canWrite && <span className="pill pending">read-only</span>}
        </div>
        <span className="muted tiny">{live ? `${all.length} students · ${grades.length} grades` : `local snapshot · ${all.length} students`}</span>
      </div>

      <div className="flex gap-3 flex-wrap items-end">
        <label className="fld grow" style={{ minWidth: 180 }}>Search
          <input id="db-q" className="inp" placeholder="Student name" value={q} onChange={e => setQ(e.target.value)} />
        </label>
        <label className="fld">Level
          <select id="db-lv" className="inp" value={lv} onChange={e => setLv(e.target.value)}>
            <option value="all">All levels</option>{LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
        <label className="fld">Sort by
          <select id="db-sort" className="inp" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="xpAll">XP</option><option value="level">Level</option><option value="speaking">Speaking</option>
            <option value="badges">Badges</option><option value="tasksAll">Tasks</option><option value="streak">Streak</option><option value="name">Name</option>
          </select>
        </label>
        <Btn icon="download" onClick={exportCsv} disabled={!rows.length}>Export CSV</Btn>
      </div>
      {msg && <p className="muted small" role="status">{msg}</p>}

      <div className="db-layout">
        <div className="card flush">
          {loading ? (
            <div className="p-3 flex flex-col gap-2">
              {Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton" style={{ height: 42 }} />)}
            </div>
          ) : (
            <div className="scroll-x" tabIndex={0} role="region" aria-label="Table">
              <table className="tbl">
                <thead><tr><th>Student</th><th>Level</th><th>Progress</th><th>XP</th><th>Tasks</th><th>Streak</th><th>Speaking</th><th>Badges</th></tr></thead>
                <tbody>
                  {rows.map(r => (
                    <tr key={r.id} className={'cursor-pointer ' + (pick === r.id ? 'sel-row' : '')} onClick={() => setPick(r.id)} aria-selected={pick === r.id}>
                      <td><button className="link text-left" onClick={e => { e.stopPropagation(); setPick(r.id); }}>{r.name}</button></td>
                      <td><LvChip l={r.level} /></td>
                      <td className="num">{r.need ? `${r.progress} / ${r.need}` : r.progress}</td>
                      <td className="num">{r.xpAll}</td><td className="num">{r.tasksAll}</td><td className="num">{r.streak}</td>
                      <td className="num">{r.speaking.graded ? `${r.speaking.score} / 100` : r.speaking.pending ? 'in review' : '0'}</td>
                      <td className="num">{r.badges.length}</td>
                    </tr>
                  ))}
                  {!rows.length && <tr><td colSpan={8} className="muted">No students match this filter.</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="db-detail flex flex-col gap-4 min-w-0">
          {sel ? (
            <>
              <div className="card flex flex-col gap-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 className="h2">{sel.name}</h2>{sel.nick && <span className="muted small">“{sel.nick}”</span>}
                  <UserLv u={sel} />{sel.verified ? <span className="pill graded">verified</span> : <span className="pill pending">unverified</span>}
                </div>
                <div className="grid grid-cols-2 gap-3 small">
                  <div><div className="muted tiny">Total XP / this week</div><b className="num">{sel.xpAll} / {sel.xpWeek}</b></div>
                  <div><div className="muted tiny">Tasks / this week</div><b className="num">{sel.tasksAll} / {sel.tasksWeek}</b></div>
                  <div><div className="muted tiny">Streak / best</div><b className="num">{sel.streak} / {sel.bestStreak}</b></div>
                  <div><div className="muted tiny">Mistakes / mastered</div><b className="num">{sel.mistakes} / {sel.mastered}</b></div>
                </div>
                {sel.need > 0 && <div><div className="flex justify-between small mb-1"><span className="muted">To the next level</span><span className="num">{sel.progress} / {sel.need}</span></div><Bar v={sel.progress} max={sel.need} /></div>}
                {sel.test ? (
                  <div className="small">
                    <b>Placement test:</b> {sel.test.level} · accuracy {sel.test.confidence}%
                    <div className="muted tiny mt-1">{(['vocab', 'grammar', 'reading', 'listening', 'context'] as Skill[]).filter(k => Array.isArray(sel.test[k])).map(k => `${SKILL_LABEL[k] || k} ${sel.test[k][0]}/${sel.test[k][1]}`).join(' · ')}</div>
                  </div>
                ) : <p className="muted small">No placement test on record.</p>}
                <div><Btn className="btn-sm" icon="user" onClick={() => go('profile', { id: sel.id })}>Open profile</Btn></div>
              </div>
              <div className="card flex flex-col gap-2">
                <h3 className="h3">Speaking grades</h3>
                {grades.filter(g => g.student === sel.id).sort((a, b) => b.t - a.t).map(g => (
                  <div key={g.id} className="fb" style={{ background: g.status === 'graded' ? 'var(--good-soft)' : 'var(--warn-soft)' }}>
                    <div className="row"><LvChip l={g.level} /><b className="num">{g.status === 'graded' ? `${g.score} / 100` : 'awaiting review'}</b><span className="muted tiny">{g.teacherName} · {dt(g.t)}</span></div>
                    {g.status === 'graded' && <div className="small">{g.comment}</div>}
                  </div>
                ))}
                {!grades.some(g => g.student === sel.id) && <p className="muted small">No Speaking grades yet.</p>}
              </div>
              <div className="card flex flex-col gap-2">
                <h3 className="h3">Achievements</h3>
                {sel.badges.map((b: any) => <div key={b.id} className="row"><span className="badge-i" style={{ background: 'var(--warn)', color: '#fff', width: 26, height: 26 }}><Ic n="award" s={13} /></span><b className="small">{b.name}</b><span className="muted tiny grow text-right">{dt(b.t)}</span></div>)}
                {(sel.levels || []).map((l: any, i: number) => <div key={i} className="row"><LvChip l={l.level} /><span className="small">New CEFR level</span><span className="muted tiny grow text-right">{dt(l.t)}</span></div>)}
                {!sel.badges.length && !(sel.levels || []).length && <p className="muted small">No achievements yet.</p>}
              </div>
            </>
          ) : (
            <Empty icon="db" title="Select a student" text="Pick a row to inspect the placement breakdown, Speaking grades and achievements." />
          )}
        </div>
      </div>
    </Page>
  );
}
// ============================================================
// 08 · PREFERENCES, SETTINGS, AUTH, APPLICATION ROOT
// ============================================================
const PREF_KEY = 'levelup-prefs-v1';
const DEF_PREFS = {
  v: 2, theme: 'dark', text: 100, density: 'normal', radius: 'normal', font: 'inter', motion: true,
  navPos: 'left', navIcons: false,
  navOrder: [] as string[], navHidden: [] as string[]
};
type Prefs = typeof DEF_PREFS;
// Appearance is decided centrally: one theme, one type size, one density, one radius, menu on the left
// (it becomes a bottom bar on phones through the stylesheet). Only motion and staff tab order stay personal.
const FIXED_PREFS = { theme: 'light', text: 100, font: 'inter', density: 'normal', radius: 'normal', navPos: 'left', navIcons: false };
const FONTS: Record<string, string> = {
  inter: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
  system: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  mono: "ui-monospace, Menlo, Consolas, monospace"
};
const HOST_THEME = document.documentElement.getAttribute('data-theme');

function loadPrefs(): Prefs {
  try {
    const r = localStorage.getItem(PREF_KEY);
    if (r) {
      const saved = JSON.parse(r);
      // v2: the old default ("light") was saved for every visitor; start everyone once on the Navy theme.
      if (saved.v !== 2) saved.theme = 'dark';
      return { ...DEF_PREFS, ...saved, ...FIXED_PREFS, v: 2 };
    }
  } catch (e) { /* storage may be blocked */ }
  return DEF_PREFS;
}
function savePrefs(p: Prefs) { try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); return true; } catch (e) { return false; } }
function applyPrefs(p: Prefs) {
  const h = document.documentElement, st = h.style;
  if (p.theme === 'system') { if (HOST_THEME) h.setAttribute('data-theme', HOST_THEME); else h.removeAttribute('data-theme'); }
  else h.setAttribute('data-theme', p.theme);
  st.setProperty('--ts', String(p.text / 100));

  ['--accent', '--accent-ink', '--accent-t', '--accent-soft', '--accent-tc', '--panel-accent-t', '--panel-accent-soft', '--wall'].forEach(k => st.removeProperty(k));
  h.classList.remove('has-wall');
  h.classList.toggle('nav-bottom', p.navPos === 'bottom');

  const r = p.radius === 'sharp' ? [6, 4] : p.radius === 'round' ? [16, 12] : [12, 8];
  st.setProperty('--rc', r[0] + 'px');
  st.setProperty('--rb', r[1] + 'px');
  st.setProperty('--pad', (p.density === 'compact' ? 12 : p.density === 'roomy' ? 24 : 18) + 'px');
  st.setProperty('--font-body', FONTS[p.font] || FONTS.inter);
  h.setAttribute('data-motion', p.motion ? 'on' : 'off');
}
function usePrefs() {
  const [prefs, setP] = useState<Prefs>(loadPrefs);
  const [saved, setSaved] = useState(true);
  const ref = useRef(prefs);
  useEffect(() => { ref.current = prefs; applyPrefs(prefs); setSaved(savePrefs(prefs)); }, [prefs]);
  useEffect(() => {
    if (!window.matchMedia) return;
    const m = window.matchMedia('(prefers-color-scheme: dark)'), h = () => applyPrefs(ref.current);
    m.addEventListener('change', h);
    return () => m.removeEventListener('change', h);
  }, []);
  const setPrefs = useCallback((patch: Partial<Prefs>) => setP(p => ({ ...p, ...patch, ...FIXED_PREFS })), []);
  const resetPrefs = useCallback(() => setP({ ...DEF_PREFS, navOrder: [], navHidden: [] }), []);
  return { prefs, setPrefs, resetPrefs, prefsSaved: saved };
}
function orderNav(items: { id: string; label: string; icon: string }[], p: Prefs, keepHidden = false) {
  const idx = (id: string) => { const i = p.navOrder.indexOf(id); return i < 0 ? 1000 + items.findIndex(x => x.id === id) : i; };
  return items.slice().sort((a, b) => idx(a.id) - idx(b.id))
    .filter(x => keepHidden || x.id === 'home' || x.id === 'settings' || p.navHidden.indexOf(x.id) < 0);
}

// ---------- image helpers ----------
function loadImg(file: File): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('This file could not be read as an image')); im.src = fr.result as string; };
    fr.onerror = () => rej(new Error('The file could not be read'));
    fr.readAsDataURL(file);
  });
}
async function shrink(file: File, maxW: number, maxH: number, square: boolean, q: number) {
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) throw new Error('Only PNG, JPG and WebP files are supported');
  if (file.size > 8 * 1024 * 1024) throw new Error('The file is larger than 8 MB');
  const im = await loadImg(file), c = document.createElement('canvas'), g = c.getContext('2d') as CanvasRenderingContext2D;
  if (square) {
    const side = Math.min(im.width, im.height); c.width = maxW; c.height = maxW;
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, maxW, maxW);
    g.drawImage(im, (im.width - side) / 2, (im.height - side) / 2, side, side, 0, 0, maxW, maxW);
  } else {
    const k = Math.min(1, maxW / im.width, maxH / im.height);
    c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
  }
  return c.toDataURL('image/jpeg', q);
}

// ============================================================
// SETTINGS
// ============================================================
function Seg({ value, options, onChange, label }: { value: any; options: [any, string][]; onChange: (v: any) => void; label: string }) {
  return (
    <div className="segctl" role="group" aria-label={label}>
      {options.map(([k, l]) => <button key={String(k)} className={value === k ? 'on' : ''} aria-pressed={value === k} onClick={() => onChange(k)}>{l}</button>)}
    </div>
  );
}

// ============================================================
// AUTH
// ============================================================
async function mailPost(path: string, body: any): Promise<{ ok: boolean; error?: string }> {
  try {
    const r = await fetch(MAIL_API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    return r.ok && j.ok ? { ok: true } : { ok: false, error: j.error || 'Mail service error' };
  } catch (e) { return { ok: false, error: 'Cannot reach the mail service. Check your connection and try again' }; }
}
function DemoMailbox({ email, title }: { email: string; title?: string }) {
  const { s } = useApp();
  if (MAIL_API) return null;
  const list = s.mail.filter((m: Mail) => m.to === normEmail(email)).slice(0, 3);
  return (
    <div className="card mailbox" aria-label="Demo mailbox">
      <h3 className="h3 flex items-center gap-2"><Ic n="mail" s={16} />{title || 'Demo mailbox'}</h3>
      <p className="muted tiny">This prototype has no mail server, so no real email is sent. The message that would arrive appears here. In production the same code goes out through an email service.</p>
      {list.length ? list.map((m: Mail) => (
        <div key={m.id} className="mail"><b className="small">{m.subject}</b><div className="muted tiny">To: {m.to} · {timeAgo(m.t)}</div><div className="mail-b">{m.body}</div></div>
      )) : <div className="muted small">No messages for {email || 'this address'} yet.</div>}
    </div>
  );
}
function PwHints({ pw }: { pw: string }) {
  const rules: [string, boolean][] = [['8+ characters', pw.length >= 8], ['a letter', /\p{L}/u.test(pw)], ['a digit', /\d/.test(pw)]];
  return <div className="flex gap-2 flex-wrap">{rules.map(([l, ok]) => <span key={l} className={'pill ' + (ok ? 'graded' : '')}>{ok ? '✓' : '○'} {l}</span>)}</div>;
}
/** Interface language. Lessons, tests and books stay in English. */
function LangSelect() {
  const [l, setL] = useState<Lang>(savedLang());
  useEffect(() => { const f = () => setL(currentLang()); window.addEventListener('levelup-lang', f); return () => window.removeEventListener('levelup-lang', f); }, []);
  return <select className="inp lang-select" translate="no" value={l} onChange={e => void setLang(e.target.value as Lang)} aria-label="Interface language · Язык · Тіл">{LANGS.map(([k, t]) => <option key={k} value={k} lang={k}>{t}</option>)}</select>;
}
function AuthScreen() {
  return (
    <div className="auth">
      <aside className="auth-art">
        <div className="brand"><BrandMark size={34} /><span>LEVEL UP</span></div>
        <h1 className="h1">Learn English by level.<br />Prove it with real practice.</h1>
        <p>An adaptive CEFR studio: a placement test that finds your level, lessons from A1 to C2, IELTS-style mock exams and a library of free classics.</p>
        <ul className="feature-list">
          {['Adaptive placement across A1–C2', 'Real reading, writing, listening and speaking tasks', 'Spaced review with three mastery boxes', 'Speaking practice with recording and self-check'].map(t => <li key={t}>{t}</li>)}
        </ul>
        <div className="ladder-demo">
          <span className="muted small">Your path</span>
          <div className="ladder mt-3" aria-hidden="true">
            {LEVELS.map((l, i) => (
              <React.Fragment key={l}>
                {i > 0 && <div className="seg"><i style={{ width: i <= 2 ? 100 : i === 3 ? 45 : 0 + '%' }} /></div>}
                <div className={'node ' + (i < 2 ? 'done' : i === 2 ? 'active' : '')} data-l={l}>{l}</div>
              </React.Fragment>
            ))}
          </div>
          <div className="muted tiny mt-3">Your level updates as you complete tasks, and the placement test sets the starting point.</div>
        </div>
      </aside>

      <div className="auth-in">
        <div className="auth-lang"><LangSelect /></div>
        <div className="brand auth-brand lg:hidden"><BrandMark /><span>LEVEL UP</span></div>
        <p className="auth-sub lg:hidden">Learn. Improve. Communicate. English by CEFR levels, A1 to C2.</p>
        {CLERK_ON ? <AuthFlow />
          : <div className="card auth-card"><h1 className="h2">Sign-in is unavailable</h1><p className="muted small mt-1">The sign-in service is not configured for this copy of the site.</p></div>}
      </div>
    </div>
  );
}

// ---------- Account type → Clerk (Apple, Google, email; username + password when switched on in Clerk) ----------
// The chosen account type travels with the sign-up as Clerk unsafeMetadata.role and, as a fallback for flows that
// leave the form (e.g. a provider window), in sessionStorage for a few minutes. An existing account always keeps its role.
const PENDING_ROLE = 'levelup-signup-role';
function setPendingRole(r: 'Student' | 'Teacher' | null) { try { r ? sessionStorage.setItem(PENDING_ROLE, JSON.stringify({ r, t: Date.now() })) : sessionStorage.removeItem(PENDING_ROLE); } catch (e) { /* ignore */ } }
function pendingRole(): 'Student' | 'Teacher' | null { try { const o = JSON.parse(sessionStorage.getItem(PENDING_ROLE) || 'null'); return o && Date.now() - o.t < 30 * 60e3 && (o.r === 'Teacher' || o.r === 'Student') ? o.r : null; } catch (e) { return null; } }
const HIDE_CLERK_FOOTER = { elements: { footerAction: { display: 'none' } } } as const;
const GOOGLE_ONE_TAP = String(((import.meta as any).env || {}).VITE_GOOGLE_ONE_TAP || '') === 'on';
/** The sign-in service sometimes checks that a person, not a program, is signing up. If that step hangs, the person must not be left waiting. */
function useSlowCheck(): boolean {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    let since = 0;
    const h = window.setInterval(() => { if (!/protect-check/.test(location.hash)) { since = 0; setSlow(false); return; } if (!since) since = Date.now(); setSlow(Date.now() - since > 15000); }, 1000);
    return () => window.clearInterval(h);
  }, []);
  return slow;
}
// oauthFlow="popup" keeps LEVEL UP open behind the provider window; oidcPrompt asks Google to show its account list every
// time (on a shared school computer the last account must not be used silently).
function AuthFlow() {
  const [mode, setMode] = useState<'start' | 'pick' | 'signup' | 'signin' | 'finish'>(() => (isCallback(location.hash) ? 'finish' : 'start'));
  const [role, setRole] = useState<'Student' | 'Teacher'>('Student'), [problem, setProblem] = useState('');
  const step = useRef(''); // a step of Clerk's form to open instead of its first one
  const oauth = useProviderSignIn(mode === 'signup' ? 'signup' : 'signin', role), slowCheck = useSlowCheck();
  useEffect(() => { // each form starts at its first step; the answer of Google or Apple is read before the address is cleaned
    if (mode !== 'finish' && (location.hash || location.search)) history.replaceState(null, '', location.pathname + (step.current ? '#' + step.current : '')); step.current = '';
  }, [mode, role]);
  if (mode === 'finish') return <FinishSignIn role={pendingRole()} onFail={m => { setProblem(m); setMode('signin'); }} onMore={(path, form) => { step.current = path; setRole(pendingRole() || 'Student'); setMode(form); }} />;
  const choose = (r: 'Student' | 'Teacher') => { setProblem(''); setRole(r); setPendingRole(r); setMode('signup'); };
  const toSignIn = () => { setProblem(''); setPendingRole(null); setMode('signin'); };
  if (mode === 'start') return (
    <div className="card auth-card">
      <h1 className="h2">Welcome to LEVEL UP</h1>
      <p className="muted small mt-1">Sign in if you already have an account, or create a new one.</p>
      <div className="auth-start mt-4">
        <Btn kind="p" className="btn-lg" onClick={toSignIn}>Sign in</Btn>
        <Btn className="btn-lg" onClick={() => setMode('pick')}>Create account</Btn>
      </div>
    </div>
  );
  if (mode === 'pick') return (
    <div className="card auth-card role-pick">
      <h1 className="h2">Create your account</h1>
      <p className="muted small mt-1">First, choose your account type.</p>
      <div className="role-grid mt-4">
        {([['Student', 'book', 'I want to learn English', 'Placement test, lessons A1–C2, topic and mock tests.'], ['Teacher', 'award', 'I teach English', 'Starts as a student account until the administrator turns on teacher access.']] as const).map(([r, ic, t, sub]) => (
          <button key={r} type="button" className="role-opt" onClick={() => choose(r)} aria-label={`${r} account`}>
            <Ic n={ic} s={22} /><b>{r}</b><span className="small">{t}</span><span className="tiny muted">{sub}</span>
          </button>
        ))}
      </div>
      <p className="small mt-4 text-center">Already have an account? <button type="button" className="linkbtn" onClick={toSignIn}>Sign in</button></p>
    </div>
  );
  return (
    <div className="flex flex-col gap-3">
      {/* Google's own account chooser over this page (FedCM / One Tap). Needs custom Google credentials in Clerk, so it stays off until VITE_GOOGLE_ONE_TAP=on. */}
      {GOOGLE_ONE_TAP && <GoogleOneTap cancelOnTapOutside={false} itpSupport fedCmSupport />}
      {mode === 'signup'
        ? <div className="auth-chip"><span>Account type: <b>{role === 'Teacher' ? 'Teacher (request)' : role}</b></span><button type="button" className="linkbtn" onClick={() => setMode('pick')}>Change</button></div>
        : <div className="auth-chip"><span>Sign in with Apple, Google, email or username</span><button type="button" className="linkbtn" onClick={() => { setProblem(''); setMode('start'); }}>Back</button></div>}
      {problem && !oauth.wait && <p className="auth-problem small" role="alert">{problem}</p>}
      <WaitCard {...oauth} />
      {/* Clerk's own form: email with a code works exactly as before. Only a press on Google or Apple is taken over (src/oauth.tsx). */}
      <div className="clerk-box" hidden={!!oauth.wait} onClickCapture={e => { const p = providerOf(e.target); if (p) { e.preventDefault(); e.stopPropagation(); setProblem(''); void oauth.start(p); } }}>
        {mode === 'signup'
          ? <SignUp key={role} routing="hash" oauthFlow="popup" oidcPrompt="select_account" unsafeMetadata={{ role }} appearance={HIDE_CLERK_FOOTER} />
          : <SignIn routing="hash" oauthFlow="popup" oidcPrompt="select_account" appearance={HIDE_CLERK_FOOTER} />}
      </div>
      {slowCheck && <p className="small auth-problem" role="status">The security check is taking longer than usual. Reload the page, or continue with Google or Apple.</p>}
      {mode === 'signup' && <ConsentDraft />}
      <p className="small text-center">{mode === 'signup'
        ? <>Already have an account? <button type="button" className="linkbtn" onClick={toSignIn}>Sign in</button></>
        : <>New to LEVEL UP? <button type="button" className="linkbtn" onClick={() => setMode('pick')}>Create an account</button></>}</p>
    </div>
  );
}

function ClerkBridge({ meId, meClerk, d }: { meId: string; meClerk: string; d: (a: Action) => void }) {
  const { isLoaded, isSignedIn, user } = useUser();
  const clerk = useClerk();
  const prevMe = useRef<string | null>(null);
  const prevName = useRef<string | null>(null);
  useEffect(() => {
    if (!isLoaded) return;
    const was = prevMe.current; prevMe.current = meId;
    const OUT = 'levelup-signing-out';
    if (!isSignedIn || !user) { try { localStorage.removeItem(OUT); } catch (e) { /* ignore */ } if (meId) d({ type: 'signout' }); return; } // no Clerk session → no LEVEL UP session
    if (was && !meId) { try { localStorage.setItem(OUT, '1'); } catch (e) { /* ignore */ } clerk.signOut(); return; } // "Sign out" pressed inside LEVEL UP
    let leaving = false; try { leaving = localStorage.getItem(OUT) === '1'; } catch (e) { /* ignore */ }
    if (leaving && !meId) { clerk.signOut(); return; } // finish a sign-out that was interrupted (offline or reload)
    const meta = (user.unsafeMetadata || {}) as Record<string, unknown>;
    let role = meta.role === 'Teacher' || meta.role === 'Student' ? String(meta.role) : '';
    if (!role) {
      // a brand-new account that left the form (provider window): take the type chosen a moment ago and store it on the account
      const p = pendingRole(), fresh = user.createdAt && Date.now() - +new Date(user.createdAt) < 30 * 60e3;
      if (p && fresh) { role = p; user.update({ unsafeMetadata: { ...meta, role: p } }).catch(() => { /* kept locally */ }); }
    }
    if (role) setPendingRole(null);
    const seen = [user.username, user.firstName, user.lastName].join('|');
    if (meClerk !== user.id || prevName.current !== seen) {
      prevName.current = seen;
      const ext = (user.externalAccounts || [])[0] as any;
      const pub = (user.publicMetadata || {}) as Record<string, unknown>;
      d({ type: 'clerkLogin', clerkId: user.id, role, serverRole: String(pub.role || ''), username: user.username || '', email: user.primaryEmailAddress?.emailAddress || '', first: user.firstName || '', last: user.lastName || '', provider: ext ? String(ext.provider || '').replace(/^oauth_/, '') : 'email' });
    }
  }, [isLoaded, isSignedIn, user && user.id, user && user.username, user && user.firstName, user && user.lastName, meId, meClerk]);
  return null;
}


// Shared school computers: end the session after IDLE_MS without input, and at once when the browser is reopened after
// a longer break (a student who closed the window without signing out). Sign-out then clears the device (CloudSync).
function IdleGuard({ d }: { d: (a: Action) => void }) {
  useEffect(() => {
    const read = () => { try { return Number(localStorage.getItem(ACTIVE_KEY) || 0) || null; } catch (e) { return null; } };
    const out = () => { try { localStorage.removeItem(ACTIVE_KEY); } catch (e) { /* ignore */ } d({ type: 'signout' }); };
    if (idleExpired(read())) { out(); return; }
    let lastWrite = 0;
    const mark = () => { const now = Date.now(); if (now - lastWrite < 15000) return; lastWrite = now; try { localStorage.setItem(ACTIVE_KEY, String(now)); } catch (e) { /* ignore */ } };
    mark();
    const evs = ['pointerdown', 'keydown', 'scroll', 'touchstart', 'wheel'];
    evs.forEach(e => window.addEventListener(e, mark, { passive: true, capture: true }));
    const t = window.setInterval(() => { if (idleExpired(read())) out(); }, 60000);
    return () => { evs.forEach(e => window.removeEventListener(e, mark, { capture: true } as any)); window.clearInterval(t); };
  }, []);
  return null;
}

// ---------- Supabase sync (only when VITE_SUPABASE_URL and the publishable key are configured) ----------
function cloudCopy(u: User) { const { online, ...rest } = u as any; void online; return rest; }
function CloudSync({ me, d, onChecked }: { me: User; d: (a: Action) => void; onChecked?: (id: string) => void }) {
  const { session } = useSession();
  const [pid, setPid] = useState<string | null>(null);
  const pushed = useRef('');
  const key = 'levelup-cloud-' + me.clerkId;
  const token = useCallback(async () => (session ? await session.getToken() : null), [session && session.id]);
  const last = useRef<{ id: string; key: string; pid: string | null; copy: any; token: () => Promise<string | null> }>({ id: me.id, key, pid: null, copy: cloudCopy(me), token });
  last.current = { id: me.id, key, pid, copy: cloudCopy(me), token };
  useEffect(() => () => {
    // Signing out (or switching account): save the latest copy to the database, then remove ALL LEVEL UP data of every
    // account from this browser (shared school computers). Privacy wins: the device is cleared even when the last save
    // fails; at most the last few seconds of progress are lost, everything earlier is already in the database.
    const l = last.current;
    (async () => {
      try {
        const json = JSON.stringify(l.copy);
        if (l.pid) { const sb = await cloudClient(l.token); if (sb) { await flushAnswers(sb); if (json !== pushed.current) await pushState(sb, l.pid as string, l.copy); } }
      } catch (e: any) { console.warn('LEVEL UP: the last changes could not be saved before sign-out:', e && e.message ? e.message : e); }
      d({ type: 'wipeLocal' });
      await wipeDevice();
    })();
  }, [me.id]);
  useEffect(() => {
    if (!session || !me.clerkId) return;
    let live = true; setPid(null);
    (async () => {
      const sb = await cloudClient(token); if (!sb || !live) return;
      const id = await ensureProfile(sb, cloudCopy(me) as any);
      const remote = await pullState(sb, id);
      const last = Number(localStorage.getItem(key) || 0);
      if (!live) return;
      if (remote && remote.updatedAt > last) { pushed.current = JSON.stringify(remote.data); d({ type: 'cloudLoad', data: remote.data }); localStorage.setItem(key, String(remote.updatedAt)); }
      if (onChecked) onChecked(me.id); // the saved account has been read: prompts that depend on it may now be shown
      // a device copy that was cleared at sign-out must never overwrite the saved account
      if ((me as any).purged && !remote) { console.warn('LEVEL UP: the saved copy of this account was not found; nothing was overwritten.'); return; }
      setPid(id);
    })().catch(e => { console.warn('LEVEL UP cloud sync is unavailable:', e && e.message ? e.message : e); if (live && onChecked) onChecked(me.id); });
    return () => { live = false; };
  }, [me.id, me.clerkId, session && session.id]);
  // Save 2.5 s after the last change, but at least every 15 s while a student keeps answering (fast test answers kept
  // resetting the timer), and at once when the tab is hidden or closed, so another device gets the latest progress.
  const firstWait = useRef(0);
  const save = useRef<() => void>(() => {});
  save.current = () => {
    const l = last.current; if (!l.pid) return;
    const json = JSON.stringify(l.copy); if (json === pushed.current) return;
    firstWait.current = 0;
    (async () => {
      try { const sb = await cloudClient(l.token); if (!sb) return; await flushAnswers(sb); const t = await pushState(sb, l.pid as string, l.copy); pushed.current = json; localStorage.setItem(l.key, String(t)); }
      catch (e: any) { console.warn('LEVEL UP cloud save failed, will retry on the next change:', e && e.message ? e.message : e); }
    })();
  };
  useEffect(() => {
    if (!pid) return;
    if (JSON.stringify(cloudCopy(me)) === pushed.current) return;
    if (!firstWait.current) firstWait.current = Date.now();
    const wait = Math.max(0, Math.min(2500, firstWait.current + 15000 - Date.now()));
    const h = setTimeout(() => save.current(), wait);
    return () => clearTimeout(h);
  }, [me, pid]);
  useEffect(() => {
    const hide = () => { if (document.visibilityState === 'hidden') save.current(); };
    document.addEventListener('visibilitychange', hide); window.addEventListener('pagehide', hide);
    return () => { document.removeEventListener('visibilitychange', hide); window.removeEventListener('pagehide', hide); };
  }, []);
  return null;
}

// ============================================================
// CLASSES · school classes, codes, homework, submissions and feedback (needs the shared database)
// ============================================================
function Classes() {
  const { me } = useApp();
  const staff = me.role === 'Teacher' || me.role === 'Admin';
  if (!CLOUD_ON || !CLERK_ON) {
    return (
      <Page eyebrow="School" title="Classes" subtitle={staff ? 'Create a class, share its code with students, set homework with deadlines and give feedback.' : 'Join your teacher\'s class with a code, see your homework and get feedback.'}>
        <div className="card"><Empty icon="users" title="Classes need the shared database"
          text="Classes, homework and feedback work across devices only when the school database (Supabase) is connected. Nothing is saved here until then, so this page shows no classes. The administrator connects it in the hosting settings." /></div>
      </Page>
    );
  }
  return <ClassesLive staff={staff} />;
}
// Deadlines are written and shown in Kazakhstan time (UTC+5 in the whole country since 1 March 2024), whatever the device is set to.
const fmtDue = (iso: string | null) => iso ? kzDeadline(iso) + (new Date(iso).getTimezoneOffset() === -300 ? '' : ' (Kazakhstan time)') : 'No deadline';
function DuePill({ due }: { due: string | null }) {
  const st = dueState(due);
  return <span className={'pill ' + (st === 'late' ? 'bad' : st === 'soon' ? 'pending' : '')}>{!due ? 'No deadline' : <>{st === 'late' ? 'Deadline passed · ' : st === 'soon' ? 'Due soon · ' : 'Due '}{fmtDue(due)}</>}</span>;
}
function ClassesLive({ staff }: { staff: boolean }) {
  const { me } = useApp();
  const { session } = useSession();
  const token = useCallback(async () => (session ? await session.getToken() : null), [session && session.id]);
  const [sb, setSb] = useState<any>(null);
  const [pid, setPid] = useState('');
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [tasks, setTasks] = useState<Assignment[]>([]);
  const [subs, setSubs] = useState<Submission[]>([]);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState('');
  const [note, setNote] = useState('');
  const [sel, setSel] = useState('');
  const [policies, setPolicies] = useState<Record<string, AiPolicy> | null>(null);
  const [canSay, setCanSay] = useState(false); // the database can keep the student's statement about AI (migration 13)
  const turn = useRef(0); // only the newest read may change the page: a slow background read must not bring old data back
  async function load(client?: any, quiet = false) {
    const c = client || sb; if (!c) return;
    const n = ++turn.current;
    const list = await listClasses(c), ids = list.map(x => x.id);
    const t = await listAssignments(c, ids);
    // the optional AI columns are not asked for again in the background when the database does not have them
    const pol = quiet && !policies ? null : await aiPolicies(c, ids).catch(() => null);
    const all = await listSubmissions(c, t.map(x => x.id)), said = quiet && !canSay ? null : await aiStatements(c, t.map(x => x.id)).catch(() => null);
    if (n !== turn.current) return;
    setClasses(list); setTasks(t); setPolicies(pol);
    setCanSay(!!said); setSubs(said ? all.map(x => ({ ...x, ai: said[x.id] })) : all);
    if (staff && !sel && list.length) setSel(list[0].id);
  }
  useEffect(() => {
    if (!session) return;
    let live = true;
    (async () => {
      setBusy(true); setErr('');
      const c = await cloudClient(token); if (!c || !live) return;
      await ensureProfile(c, { id: me.id, clerkId: me.clerkId, name: me.name, level: me.level, placed: me.placed });
      try { await syncRole(c); } catch (e) { /* claim not configured: the role set by the administrator stays */ }
      const id = await myProfileId(c, me.clerkId || ''); if (!live) return;
      setSb(c); setPid(id); await load(c);
    })().catch(e => live && setErr(friendly(e))).finally(() => live && setBusy(false));
    return () => { live = false; };
  }, [session && session.id]);
  // one action at a time: a double click must not create two classes or hand the same work in twice
  const working = useRef(false);
  useAutoRefresh(async () => { if (!working.current) await load(undefined, true); }, !!sb);
  const run = async (f: () => Promise<any>, ok?: string) => {
    if (working.current) return;
    working.current = true; turn.current++; setErr(''); setNote('');
    try { await f(); await load(); if (ok) setNote(ok); } catch (e) { setErr(friendly(e)); } finally { working.current = false; }
  };
  if (busy) return <Page eyebrow="School" title="Classes"><div className="card muted">Loading your classes…</div></Page>;
  return (
    <Page eyebrow="School" title="Classes" subtitle={staff ? 'Create a class, share its code, set homework with deadlines and review the work of your students.' : 'Join your teacher\'s class with a code, do your homework and read the feedback.'}>
      {err && <div className="card" role="alert" style={{ borderColor: 'var(--bad)' }}><b>Could not complete this.</b> <span className="muted">{err}</span></div>}
      {note && <div className="card" role="status"><span className="pill graded">{note}</span></div>}
      {staff
        ? <TeacherClasses sb={sb} pid={pid} classes={classes} tasks={tasks} subs={subs} sel={sel} setSel={setSel} run={run} policies={policies} />
        : <StudentClasses canSay={canSay} sb={sb} pid={pid} classes={classes} tasks={tasks} subs={subs} run={run} policies={policies} />}
    </Page>
  );
}
type Run = (f: () => Promise<any>, ok?: string) => Promise<void>;
function TeacherClasses({ sb, pid, classes, tasks, subs, sel, setSel, run, policies }: { sb: any; pid: string; classes: SchoolClass[]; tasks: Assignment[]; subs: Submission[]; sel: string; setSel: (id: string) => void; run: Run; policies: Record<string, AiPolicy> | null }) {
  const [name, setName] = useState('');
  const [lvl, setLvl] = useState('');
  const [members, setMembers] = useState<Member[]>([]);
  const mine = classes.filter(c => c.teacher_id === pid);
  // the chosen class, or the teacher's first class when none is chosen yet (for example after a reload)
  const cls = mine.find(c => c.id === sel) || mine[0] || null;
  useEffect(() => { if (cls) listMembers(sb, cls.id).then(setMembers).catch(() => setMembers([])); else setMembers([]); }, [cls && cls.id, classes]); // `classes` is read again after every action, so a removed student disappears at once
  return (
    <>
      <div className="card flex flex-col gap-3">
        <h2 className="h2">Create a class</h2>
        <div className="row flex-wrap">
          <input className="inp" style={{ maxWidth: 280 }} value={name} onChange={e => setName(e.target.value)} placeholder="Class name, e.g. 7A English" aria-label="Class name" maxLength={80} />
          <select className="inp" style={{ maxWidth: 140 }} value={lvl} onChange={e => setLvl(e.target.value)} aria-label="Class level">
            <option value="">Mixed level</option>{(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as Level[]).map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <Btn kind="p" icon="plus" disabled={!name.trim()} onClick={() => run(async () => { const c = await createClass(sb, pid, name, lvl || null); setName(''); setSel(c.id); }, 'Class created. Share its code with your students.')}>Create class</Btn>
        </div>
      </div>
      {!mine.length ? <div className="card"><Empty icon="users" title="No classes yet" text="Create your first class above. Students join it with the 8-character code." /></div> : (
        <div className="flex flex-col gap-3">
          <div className="row flex-wrap" role="group" aria-label="Your classes">
            {mine.map(c => <Btn key={c.id} kind={cls && c.id === cls.id ? 'p' : 'g'} className="btn-sm" onClick={() => setSel(c.id)} aria-pressed={!!cls && c.id === cls.id}>{c.name}{c.archived ? ' (archived)' : ''}</Btn>)}
          </div>
          {cls && <>
            <div className="card flex flex-col gap-2">
              <div className="row flex-wrap justify-between">
                <h2 className="h2">{cls.name} {cls.level && <span className="pill">{cls.level}</span>}</h2>
                <Btn className="btn-sm" onClick={() => run(() => setArchived(sb, cls.id, !cls.archived), cls.archived ? 'Class reopened.' : 'Class archived: new students can no longer join.')}>{cls.archived ? 'Reopen class' : 'Archive class'}</Btn>
              </div>
              <div className="row flex-wrap">
                <span className="muted">Invitation code:</span>
                <b className="num" style={{ fontSize: 22, letterSpacing: 2 }} aria-label={'Class code ' + cls.code.split('').join(' ')}>{cls.code}</b>
                <Btn className="btn-sm" onClick={() => { try { navigator.clipboard.writeText(cls.code); } catch (e) { /* ignore */ } }}>Copy</Btn>
              </div>
              <p className="muted tiny">Students open Classes → Join a class and type this code. Archive the class to stop new students joining.</p>
              <h3 className="h3 mt-2">Students ({members.length})</h3>
              {!members.length ? <p className="muted">No students have joined yet.</p> : (
                <ul className="flex flex-col gap-1">{members.map(m => (
                  <li key={m.student_id} className="row justify-between"><span>{m.name} <span className="pill">{m.level || 'not tested'}</span></span>
                    <Btn className="btn-sm" onClick={() => { if (window.confirm(`Remove ${m.name} from ${cls.name}?`)) run(() => leaveClass(sb, cls.id, m.student_id), 'Student removed.'); }}>Remove</Btn></li>))}
                </ul>)}
            </div>
            <ClassAnalytics sb={sb} classId={cls.id} />
            <NewHomework sb={sb} pid={pid} classId={cls.id} run={run} aiReady={!!policies} />
            <div className="flex flex-col gap-3">
              <h2 className="h2">Homework</h2>
              {!tasks.filter(t => t.class_id === cls.id).length && <div className="card"><Empty icon="file" title="No homework yet" text="Set a Writing or Speaking task above." /></div>}
              {tasks.filter(t => t.class_id === cls.id).map(t => <TeacherTask key={t.id} sb={sb} task={t} subs={subs.filter(x => x.assignment_id === t.id)} members={members} run={run} ai={policies ? policies[t.id] : undefined} />)}
            </div>
          </>}
        </div>
      )}
    </>
  );
}
function NewHomework({ sb, pid, classId, run, aiReady }: { sb: any; pid: string; classId: string; run: Run; aiReady: boolean }) {
  const [kind, setKind] = useState<'writing' | 'speaking'>('writing');
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [minW, setMinW] = useState('');
  const [due, setDue] = useState('');
  const [ai, setAi] = useState<AiPolicy>('none');
  return (
    <div className="card flex flex-col gap-3">
      <h2 className="h2">Set homework</h2>
      <div className="row flex-wrap">
        <select className="inp" style={{ maxWidth: 160 }} value={kind} onChange={e => setKind(e.target.value as any)} aria-label="Homework type"><option value="writing">Writing</option><option value="speaking">Speaking</option></select>
        <input className="inp" style={{ maxWidth: 360 }} value={title} onChange={e => setTitle(e.target.value)} placeholder="Title, e.g. Describe your weekend" aria-label="Homework title" maxLength={120} />
      </div>
      <textarea className="inp" rows={3} value={text} onChange={e => setText(e.target.value)} placeholder="Instructions for students" aria-label="Instructions" maxLength={4000} />
      <div className="row flex-wrap">
        <label className="row tiny muted">Deadline (Kazakhstan time) <input className="inp" type="datetime-local" value={due} onChange={e => setDue(e.target.value)} aria-label="Deadline" /></label>
        {kind === 'writing' && <label className="row tiny muted">Minimum words <input className="inp" style={{ maxWidth: 100 }} type="number" min={0} max={2000} value={minW} onChange={e => setMinW(e.target.value)} aria-label="Minimum words" /></label>}
        {aiReady && <label className="row tiny muted">AI tools <select className="inp" value={ai} onChange={e => setAi(e.target.value as AiPolicy)} aria-label="AI rule for this homework">{Object.entries(AI_POLICY).map(([k, x]) => <option key={k} value={k}>{x.label}</option>)}</select></label>}
        <Btn kind="p" icon="send" disabled={!title.trim()} onClick={() => run(async () => {
          const id = await createAssignment(sb, { class_id: classId, created_by: pid, kind, title, instructions: text, min_words: kind === 'writing' && minW ? Math.max(0, Math.min(2000, Number(minW))) : null, due_at: kzInputToIso(due) });
          if (aiReady && ai !== 'none') await setAiPolicy(sb, id, ai);
          setTitle(''); setText(''); setMinW(''); setDue('');
        }, 'Homework set. Students in this class can see it now.')}>Set homework</Btn>
      </div>
    </div>
  );
}
function TeacherTask({ sb, task, subs, members, run, ai }: { ai?: AiPolicy;  sb: any; task: Assignment; subs: Submission[]; members: Member[]; run: Run }) {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [due, setDue] = useState('');
  const name = (id: string) => (members.find(m => m.student_id === id) || { name: 'Former member' }).name;
  const waiting = subs.filter(x => x.status === 'submitted').length;
  return (
    <div className="card flex flex-col gap-2">
      <div className="row flex-wrap justify-between">
        <div className="min-w-0"><b>{task.title}</b> <span className="pill">{task.kind === 'writing' ? 'Writing' : 'Speaking'}</span> <DuePill due={task.due_at} /></div>
        <div className="row flex-wrap">
          <span className="muted tiny">{subs.length} of {members.length} handed in{waiting ? ` · ${waiting} to review` : ''}</span>
          <Btn className="btn-sm" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Hide work' : 'Review work'}</Btn>
          {ai && <select className="inp" style={{ maxWidth: 140 }} value={ai} aria-label={'AI rule of ' + task.title} onChange={e => { const v = e.target.value as AiPolicy; run(() => setAiPolicy(sb, task.id, v), 'AI rule changed. Students see it in the homework.'); }}>{Object.entries(AI_POLICY).map(([k, x]) => <option key={k} value={k}>{x.label}</option>)}</select>}
          <Btn className="btn-sm" icon="clock" aria-label={'Change the deadline of ' + task.title} aria-expanded={edit} onClick={() => { setDue(isoToKzInput(task.due_at)); setEdit(!edit); }}>Deadline</Btn>
          <Btn className="btn-sm" icon="trash" aria-label={'Delete homework ' + task.title} onClick={() => { if (window.confirm(`Delete "${task.title}" and all work handed in for it? This cannot be undone.`)) run(() => deleteAssignment(sb, task.id), 'Homework deleted.'); }} />
        </div>
      </div>
      {edit && (
        <div className="row flex-wrap" style={{ alignItems: 'flex-end' }}>
          <label className="row flex-wrap tiny muted">New deadline (Kazakhstan time) <input className="inp" type="datetime-local" value={due} onChange={e => setDue(e.target.value)} aria-label="New deadline" /></label>
          <Btn kind="p" className="btn-sm" disabled={!due || due === isoToKzInput(task.due_at)} onClick={() => run(async () => { await setDeadline(sb, task.id, kzInputToIso(due)); setEdit(false); }, 'Deadline changed. Students see the new date.')}>Save deadline</Btn>
          {task.due_at && <Btn className="btn-sm" onClick={() => run(async () => { await setDeadline(sb, task.id, null); setEdit(false); }, 'Deadline removed. Students can hand in at any time.')}>No deadline</Btn>}
          <Btn className="btn-sm" onClick={() => setEdit(false)}>Cancel</Btn>
        </div>
      )}
      {task.instructions && <p className="muted small" style={{ whiteSpace: 'pre-line' }}>{task.instructions}</p>}
      {open && (!subs.length ? <p className="muted">Nothing handed in yet.</p> : subs.map(x => <ReviewItem key={x.id} sb={sb} sub={x} who={name(x.student_id)} late={!!task.due_at && Date.parse(x.submitted_at) > Date.parse(task.due_at)} run={run} />))}
    </div>
  );
}
function Recording({ sb, path }: { sb: any; path: string }) {
  const [url, setUrl] = useState(''); const [err, setErr] = useState('');
  useEffect(() => { recordingUrl(sb, path).then(setUrl).catch(e => setErr(friendly(e))); }, [path]);
  return err ? <span className="muted tiny">Recording unavailable: {err}</span> : url ? <audio controls preload="none" src={url} style={{ width: '100%', maxWidth: 420 }} aria-label="Student recording" /> : <span className="muted tiny">Loading recording…</span>;
}
function ReviewItem({ sb, sub, who, late, run }: { sb: any; sub: Submission; who: string; late: boolean; run: Run }) {
  const [score, setScore] = useState(sub.score === null ? '' : String(sub.score));
  const [fb, setFb] = useState(sub.feedback || '');
  return (
    <div className="card flex flex-col gap-2" style={{ background: 'var(--surface-2, transparent)' }}>
      <div className="row flex-wrap justify-between"><b>{who}</b>
        <span className="row">{late && <span className="pill bad">late</span>}<span className={'pill ' + (sub.status === 'graded' ? 'graded' : 'pending')}>{sub.status === 'graded' ? `graded ${sub.score ?? ''}` : 'to review'}</span>
          <span className="muted tiny">{new Date(sub.submitted_at).toLocaleString('en-GB')}</span></span></div>
      {sub.body && <p className="small" style={{ whiteSpace: 'pre-line' }}>{sub.body}</p>}
      {sub.body && <span className="muted tiny">{sub.words ?? wordCount(sub.body)} words</span>}
      {sub.recording_path && <Recording sb={sb} path={sub.recording_path} />}
      {sub.ai && sub.ai.used !== null && <p className="small muted">{sub.ai.used ? <><b>Student: AI was used</b>{sub.ai.tool && <> · <span translate="no">{sub.ai.tool}</span></>}</> : <b>Student: no AI was used</b>}</p>}
      <div className="row flex-wrap">
        <input className="inp" style={{ maxWidth: 132 }} type="number" min={0} max={100} value={score} onChange={e => setScore(e.target.value)} placeholder="Score /100" aria-label={'Score for ' + who} />
        <input className="inp grow" value={fb} onChange={e => setFb(e.target.value)} placeholder="Feedback for the student" aria-label={'Feedback for ' + who} maxLength={4000} />
        <Btn kind="p" className="btn-sm" disabled={!score && !fb.trim()} onClick={() => run(() => gradeSubmission(sb, sub.id, score === '' ? null : Number(score), fb), 'Feedback saved. The student can see it now.')}>Save feedback</Btn>
      </div>
    </div>
  );
}
function StudentClasses({ sb, pid, classes, tasks, subs, run, policies, canSay }: { canSay: boolean; policies: Record<string, AiPolicy> | null;  sb: any; pid: string; classes: SchoolClass[]; tasks: Assignment[]; subs: Submission[]; run: Run }) {
  const [code, setCode] = useState('');
  const { me } = useApp();
  const asked = !!(me.application && me.application.status === 'pending');
  const todo = tasks.filter(t => !subs.some(x => x.assignment_id === t.id));
  return (
    <>
      {asked && <div className="card hintbox"><Ic n="clock" s={17} /><TeacherAccessNote /></div>}
      <div className="card flex flex-col gap-3">
        <h2 className="h2">Join a class</h2>
        <div className="row flex-wrap">
          <input className="inp num" style={{ maxWidth: 220, letterSpacing: 2, textTransform: 'uppercase' }} value={code} onChange={e => setCode(e.target.value)} placeholder="8-character code" aria-label="Class code" maxLength={12} autoComplete="off" />
          <Btn kind="p" disabled={!isCodeShape(normCode(code))} onClick={() => run(async () => { const r = await joinClass(sb, code); setCode(''); return r; }, 'You joined the class.')}>Join</Btn>
        </div>
        <p className="muted tiny">Your teacher gives you the code. Joining lets the teacher see your homework and your name, level and handed-in work for this class.</p>
        {!asked && !classes.length && <p className="muted tiny">Are you a teacher? Creating classes needs teacher access: ask the LEVEL UP administrator to turn it on for your account.</p>}
      </div>
      {!classes.length ? <div className="card"><Empty icon="users" title="You are not in a class yet" text="Ask your teacher for the class code." /></div> : <>
        <div className="row flex-wrap">{classes.map(c => (
          <span key={c.id} className="pill">{c.name}{c.level ? ' · ' + c.level : ''}
            <button className="link tiny" style={{ marginLeft: 4, padding: '6px 8px', minHeight: 32 }} aria-label={`Leave ${c.name}`} onClick={() => { if (window.confirm(`Leave ${c.name}? Your teacher will no longer see your new work.`)) run(() => leaveClass(sb, c.id, pid), 'You left the class.'); }}>leave</button></span>))}
        </div>
        <h2 className="h2">Homework {todo.length > 0 && <span className="pill pending">{todo.length} to do</span>}</h2>
        {!tasks.length && <div className="card"><Empty icon="file" title="No homework yet" text="Homework from your teacher appears here." /></div>}
        {tasks.map(t => <StudentTask key={t.id} sb={sb} pid={pid} task={t} cls={classes.find(c => c.id === t.class_id)} sub={subs.find(x => x.assignment_id === t.id) || null} run={run} ai={policies ? policies[t.id] : undefined} canSay={canSay} />)}
      </>}
    </>
  );
}
function StudentTask({ sb, pid, task, cls, sub, run, ai, canSay }: { canSay: boolean; ai?: AiPolicy;  sb: any; pid: string; task: Assignment; cls?: SchoolClass; sub: Submission | null; run: Run }) {
  const { me } = useApp();
  const [open, setOpen] = useState(false);
  const draftKey = `levelup-hw-${me.id}-${task.id}`;
  const [text, setText] = useState(() => { try { return localStorage.getItem(draftKey) || sub?.body || ''; } catch (e) { return sub?.body || ''; } });
  useEffect(() => { try { if (text && text !== (sub?.body || '')) localStorage.setItem(draftKey, text); else localStorage.removeItem(draftKey); } catch (e) { /* ignore */ } }, [text]);
  const [audio, setAudio] = useState<{ blob: Blob; url: string; secs: number } | null>(null);
  const graded = sub && sub.status === 'graded';
  const words = wordCount(text);
  const short = task.kind === 'writing' && !!task.min_words && words < task.min_words;
  // homework that allows AI: the student says whether it was used before handing in
  const ask = canSay && !!ai && ai !== 'none';
  const [used, setUsed] = useState<boolean | null>(sub?.ai?.used ?? null), [tool, setTool] = useState(sub?.ai?.tool || '');
  const unsaid = ask && (used === null || (used && !tool.trim()));
  const say = async () => { if (ask) await sayAi(sb, task.id, pid, { used, tool }); };
  return (
    <div className="card flex flex-col gap-2">
      <div className="row flex-wrap justify-between">
        <div className="min-w-0"><b>{task.title}</b> <span className="pill">{task.kind === 'writing' ? 'Writing' : 'Speaking'}</span> {cls && <span className="muted tiny">{cls.name}</span>}</div>
        <div className="row"><DuePill due={task.due_at} />
          <span className={'pill ' + (graded ? 'graded' : sub ? 'accent' : 'pending')}>{graded ? `graded${sub!.score !== null ? ' · ' + sub!.score + '/100' : ''}` : sub ? 'handed in' : 'to do'}</span>
          <Btn className="btn-sm" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : graded ? 'See feedback' : sub ? 'View or change' : 'Start'}</Btn></div>
      </div>
      {open && <>
        {task.instructions && <p className="small" style={{ whiteSpace: 'pre-line' }}>{task.instructions}</p>}
        {ai && <p className="small"><span className="pill">{AI_POLICY[ai].label}</span> {AI_POLICY[ai].text} {!graded && (ai === 'limited' || ai === 'allowed') && <button className="link" onClick={() => openTutor({ id: task.id, title: task.title, policy: ai })}>Ask the tutor about this homework</button>}</p>}
        {graded && <div className="card" style={{ borderColor: 'var(--good)' }}><b>Teacher feedback</b>{sub!.score !== null && <span className="pill graded" style={{ marginLeft: 8 }}>{sub!.score}/100</span>}<p className="small mt-1" style={{ whiteSpace: 'pre-line' }}>{sub!.feedback || 'No comment.'}</p></div>}
        {task.kind === 'writing' ? <>
          <textarea className="inp" rows={8} value={text} disabled={!!graded} onChange={e => setText(e.target.value)} aria-label={'Your answer: ' + task.title} placeholder="Write your answer here" maxLength={12000} />
          <span className="tiny muted num">{words} words{task.min_words ? ` · at least ${task.min_words}` : ''}</span>
          {ask && !graded && <AiStatement used={used} tool={tool} onUsed={setUsed} onTool={setTool} />}
          {!graded && <Btn kind="p" icon="send" disabled={!text.trim() || unsaid} onClick={() => { if (short && !window.confirm(`Your text has ${words} words; the task asks for at least ${task.min_words}. Hand it in anyway?`)) return; run(async () => { await submitWriting(sb, task.id, pid, text, sub); await say(); try { localStorage.removeItem(draftKey); } catch (e) { /* ignore */ } }, sub ? 'Your new version was handed in.' : 'Handed in. Your teacher will see it.'); }}>{sub ? 'Hand in new version' : 'Hand in'}</Btn>}
        </> : <>
          {sub && sub.recording_path && <div><span className="muted tiny">Your handed-in recording:</span><Recording sb={sb} path={sub.recording_path} /></div>}
          {!graded && <HomeworkRecorder value={audio} onChange={setAudio} />}
          {ask && !graded && <AiStatement used={used} tool={tool} onUsed={setUsed} onTool={setTool} />}
          {!graded && <Btn kind="p" icon="send" disabled={!audio || unsaid} onClick={() => audio && run(async () => { await submitSpeaking(sb, task.id, pid, me.clerkId || '', audio.blob, audio.secs, sub); await say(); setAudio(null); }, 'Recording handed in. Your teacher can listen to it.')}>{sub ? 'Hand in new recording' : 'Hand in recording'}</Btn>}
        </>}
      </>}
    </div>
  );
}
function HomeworkRecorder({ value, onChange }: { value: { blob: Blob; url: string; secs: number } | null; onChange: (v: { blob: Blob; url: string; secs: number } | null) => void }) {
  const supported = typeof window !== 'undefined' && !!(navigator.mediaDevices && (window as any).MediaRecorder);
  const [on, setOn] = useState(false); const [err, setErr] = useState('');
  const rec = useRef<any>(null), chunks = useRef<Blob[]>([]), t0 = useRef(0), stream = useRef<MediaStream | null>(null);
  const release = () => { if (stream.current) { stream.current.getTracks().forEach(t => t.stop()); stream.current = null; } };
  const set = (blob: Blob, secs: number) => { if (value) URL.revokeObjectURL(value.url); onChange({ blob, url: URL.createObjectURL(blob), secs }); };
  async function start() {
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }); stream.current = st;
      const r = new (window as any).MediaRecorder(st); chunks.current = [];
      r.ondataavailable = (e: any) => e.data && e.data.size && chunks.current.push(e.data);
      r.onstop = () => { set(new Blob(chunks.current, { type: r.mimeType || 'audio/webm' }), (Date.now() - t0.current) / 1000); release(); };
      t0.current = Date.now(); r.start(); rec.current = r; setOn(true); setErr('');
    } catch (e) { release(); setErr('The microphone is not available or permission was denied. You can choose an audio file instead.'); }
  }
  function stop() { if (rec.current && rec.current.state !== 'inactive') rec.current.stop(); setOn(false); }
  useEffect(() => () => { if (rec.current && rec.current.state !== 'inactive') rec.current.stop(); release(); }, []);
  return (
    <div className="flex flex-col gap-2">
      <div className="row flex-wrap">
        {supported && (on ? <Btn kind="p" icon="mic" onClick={stop}>Stop recording</Btn> : <Btn icon="mic" onClick={start}>{value ? 'Record again' : 'Record answer'}</Btn>)}
        <label className="btn btn-g btn-sm" style={{ cursor: 'pointer' }}>Choose audio file
          <input type="file" accept="audio/*" style={{ display: 'none' }} onChange={e => { const f = e.target.files && e.target.files[0]; if (!f) return; if (!audioType(f.type)) { setErr('This file type is not supported. Use MP3, M4A, OGG or WebM.'); return; } setErr(''); set(f, 0); }} />
        </label>
        {on && <span className="pill bad" role="status">recording…</span>}
      </div>
      {err && <span className="tiny" style={{ color: 'var(--bad)' }}>{err}</span>}
      {value && <audio controls src={value.url} style={{ width: '100%', maxWidth: 420 }} aria-label="Your recording before handing in" />}
    </div>
  );
}

// ============================================================
// LIBRARY · Books by English Level, with a weekly plan for paper textbooks
// ============================================================
const BOOK_LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const BOOK_LEVEL_TITLE: Record<Level, string> = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper-Intermediate', C1: 'Advanced', C2: 'Proficiency' };
function BookCover({ b, big = false }: { b: Book; big?: boolean }) {
  return (
    <div className={'book-cover' + (big ? ' big' : '')} data-l={b.level} aria-hidden="true">
      <span className="book-cover-band"><span className="book-cover-mark">Study Plan</span></span>
      <span className="book-cover-top">{b.kind}</span>
      <b className="book-cover-title">{b.title}</b>
      <span className="book-cover-foot"><span>{b.author ? b.author.split(',')[0] : b.publisher || ''}</span><span className="book-cover-lvl">{b.band}</span></span>
    </div>
  );
}
function weekLabel(w: number) {
  if (w < 0) return 'The plan starts in September 2026';
  if (w > 31) return 'The 2026–27 plan has finished';
  const st = PLAN_STAGES.find(x => Math.floor(w / 4) >= x.from && Math.floor(w / 4) <= x.to);
  return `${PLAN_MONTHS[Math.floor(w / 4)]} · week ${(w % 4) + 1}${st ? ` · ${st.name}` : ''}`;
}
// ---------- Online reader (public-domain books) ----------
function Emph({ t }: { t: string }) {
  const parts = t.split(/(_[^_\n]+_)/g);
  return <>{parts.map((x, i) => /^_[^_]+_$/.test(x) ? <em key={i}>{x.slice(1, -1)}</em> : <React.Fragment key={i}>{x}</React.Fragment>)}</>;
}
const READER_SIZES = [15, 17, 19, 22];
function Reader({ b, onBack }: { b: ReaderBook; onBack: () => void }) {
  const { me, d } = useApp();
  const [paras, setParas] = useState<Para[] | null>(null);
  const [err, setErr] = useState('');
  const [size, setSize] = useState<number>(() => { const v = Number(localStorage.getItem('levelup-reader-size')); return READER_SIZES.includes(v) ? v : 17; });
  const saved = (me.reading || {})[b.id];
  const [anchor, setAnchor] = useState<number>(saved ? saved.para : 0); // first paragraph of the current page
  // after a refresh on a new device the saved place arrives a moment later; use it unless the reader already turned a page
  const turned = useRef(false);
  useEffect(() => { if (saved && !turned.current) setAnchor(saved.para); }, [saved && saved.para]);
  const marks = (me.bookmarks || {})[b.id] || [];
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true; setErr('');
    fetch(b.file).then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); const ct = r.headers.get('content-type') || ''; if (/text\/html/.test(ct)) throw new Error('not a text file'); return r.text(); })
      .then(t => { if (live) setParas(splitParas(t)); }).catch(e => { if (live) setErr(String(e.message || e)); });
    return () => { live = false; };
  }, [b.file, attempt]);
  const chapters = useMemo(() => paras ? chaptersOf(b.id, paras) : [], [b.id, paras]);
  const starts = useMemo(() => paras ? paginate(paras, size, chapters) : [0], [paras, size, chapters]);
  let page = 0; for (let k = 0; k < starts.length; k++) if (starts[k] <= anchor) page = k;
  const total = starts.length;
  const goPage = (n: number, at?: number) => {
    const p = Math.max(0, Math.min(total - 1, n)); const a = at === undefined ? starts[p] : at;
    turned.current = true; setAnchor(a); window.scrollTo({ top: 0 });
    d({ type: 'readProgress', id: b.id, para: a, pct: total > 1 ? p / (total - 1) : 1 });
  };
  useEffect(() => { localStorage.setItem('levelup-reader-size', String(size)); }, [size]);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tg = e.target as HTMLElement | null;
      if (tg && (tg instanceof HTMLInputElement || tg instanceof HTMLTextAreaElement || tg.isContentEditable || tg.closest('.ai-panel, [role=dialog]'))) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goPage(page + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPage(page - 1); }
    }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  });
  const shown = paras ? paras.slice(starts[page], page + 1 < total ? starts[page + 1] : paras.length) : [];
  // a bookmark is a paragraph, so it belongs to this page at every text size
  const pageEnd = page + 1 < total ? starts[page + 1] : Infinity, here = marks.filter(m => m >= starts[page] && m < pageEnd), marked = here.length > 0;
  let chapter = -1; chapters.forEach((c, i) => { if (c.para <= Math.max(anchor, starts[page])) chapter = i; });
  const pageOf = (para: number) => { let p = 0; starts.forEach((s0, k) => { if (s0 <= para) p = k; }); return p; };
  return (
    <div className="reader flex flex-col gap-4 min-w-0">
      <div className="reader-bar">
        <Btn icon="back" onClick={onBack}>Library</Btn>
        <div className="min-w-0 grow"><b className="truncate block">{b.title}</b><span className="muted tiny">{b.author} · {b.level}</span></div>
        <div className="row" role="group" aria-label="Text size">
          <Btn className="btn-sm" onClick={() => setSize(READER_SIZES[Math.max(0, READER_SIZES.indexOf(size) - 1)])} disabled={size === READER_SIZES[0]} aria-label="Smaller text">A−</Btn>
          <Btn className="btn-sm" onClick={() => setSize(READER_SIZES[Math.min(READER_SIZES.length - 1, READER_SIZES.indexOf(size) + 1)])} disabled={size === READER_SIZES[READER_SIZES.length - 1]} aria-label="Larger text">A+</Btn>
          <Btn className="btn-sm" kind={marked ? 'p' : undefined} onClick={() => { if (!paras) return; if (marked) here.forEach(m => d({ type: 'bookmark', id: b.id, para: m })); else d({ type: 'bookmark', id: b.id, para: Math.max(anchor, starts[page]) }); }} disabled={!paras} aria-pressed={marked}>{marked ? 'Bookmarked' : 'Bookmark'}</Btn>
        </div>
      </div>
      {err ? <div className="card"><Empty icon="warn" title="This book could not be opened" text={`The file did not load (${err}). Check your connection and try again.`} action={<div className="row"><Btn kind="p" onClick={() => setAttempt(n => n + 1)}>Try again</Btn><Btn onClick={onBack}>Back to Library</Btn></div>} /></div>
        : !paras ? <div className="card muted">Opening the book…</div>
        : <>
          {chapters.length > 1 && (
            <label className="reader-toc"><span className="muted tiny">Chapter</span>
              <select className="inp" value={chapter} onChange={e => { const c = chapters[Number(e.target.value)]; if (c) goPage(pageOf(c.para), c.para); }} aria-label="Go to chapter">
                {chapter < 0 && <option value={-1}>—</option>}
                {chapters.map((c, i) => <option key={c.para} value={i} lang="en">{c.title}</option>)}
              </select></label>
          )}
          <article className="reader-page card" style={{ fontSize: size + 'px' }} lang="en"
            onTouchStart={e => { touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }}
            onTouchEnd={e => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y; touch.current = null; if (String(window.getSelection() || '')) return; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) goPage(page + (dx < 0 ? 1 : -1)); }}>
            {shown.map((p, k) => isScrap(p) ? null : p.head ? <h2 key={starts[page] + k} className="reader-head">{p.text}</h2> : <p key={starts[page] + k} className={p.pre ? 'pre' : ''}><Emph t={p.text} /></p>)}
          </article>
          <div className="reader-nav">
            <Btn onClick={() => goPage(page - 1)} disabled={page === 0} icon="back">Previous</Btn>
            <label className="reader-range"><span className="muted tiny num">Page {page + 1} of {total} · {Math.round(total > 1 ? page / (total - 1) * 100 : 100)}%</span>
              <input type="range" min={1} max={total} value={page + 1} onChange={e => goPage(Number(e.target.value) - 1)} aria-label="Go to page" /></label>
            <Btn kind="p" onClick={() => goPage(page + 1)} disabled={page >= total - 1}>Next <Ic n="arrowR" s={16} /></Btn>
          </div>
          {page === total - 1 && STORY_QUIZ[b.id] && <div className="card flex flex-col gap-4"><h2 className="h2">Did you understand the story?</h2><p className="muted small">Five questions for practice. They do not give points or a grade. You can go back and read again.</p>{STORY_QUIZ[b.id].map((q, i) => <PracticeQ key={q.id} q={prepQ(q)} n={i + 1} />)}</div>}
          {marks.length > 0 && <div className="card flex flex-col gap-2"><b className="small">Bookmarks</b><div className="row">{marks.slice().sort((x, y) => x - y).map(m => <button key={m} className="chip" onClick={() => goPage(pageOf(m))}>Page {pageOf(m) + 1}</button>)}</div></div>}
          {b.note && <p className="small">{b.note}</p>}
          <p className="muted tiny">{b.license} {b.source && <>Source: <a className="link" href={b.source} target="_blank" rel="noopener noreferrer">Project Gutenberg</a>. </>}Keys ← → or swipe to turn pages.</p>
        </>}
    </div>
  );
}
function ReaderCard({ b, onOpen }: { b: ReaderBook; onOpen: () => void }) {
  const { me } = useApp();
  const r = (me.reading || {})[b.id];
  return (
    <button className="book-card" onClick={onOpen} aria-label={`Read ${b.title}`}>
      <span className="book-cover book-cover-img" aria-hidden="true"><img src={b.cover} alt="" loading="lazy" /><span className="book-cover-lvl sr-only">{b.level}</span>{r && <span className="book-cover-read">{Math.round(r.pct * 100)}%</span>}</span>
      <b className="small book-card-title">{b.title}</b>
      <span className="muted tiny">{b.category} · {b.words < 1000 ? `${b.words} words` : `${Math.round(b.words / 1000)}k words`}</span>
      <Bar v={r ? Math.round(r.pct * 100) : 0} max={100} />
      <span className="muted tiny num">{r ? `${Math.round(r.pct * 100)}% read` : 'Not started'}</span>
    </button>
  );
}
function Library() {
  // The open book is part of the address (#library/read/…), so a refresh or Back does not lose it.
  const { me, go, param } = useApp();
  const open: string | null = (param && param.plan) || null, reading: string | null = (param && param.read) || null;
  const plans = !!(param && param.plans); // two shelves: books with their text, and weekly plans for paper textbooks
  const setOpen = (id: string | null) => go('library', id ? { plan: id } : { plans: true }), setReading = (id: string | null) => go('library', id ? { read: id } : null);
  const [q, setQ] = useState('');
  const mine = me.placed ? me.level : 'all';
  const [lv, setLv] = useState<string>(mine);
  const w = planWeek(new Date());
  useEffect(() => { window.scrollTo({ top: 0 }); }, [open, reading]);
  const book = open ? BOOKS.find(b => b.id === open) : null;
  const rbook = reading ? READER_BOOKS.find(b => b.id === reading) : null;
  if (rbook) return <Reader key={rbook.id} b={rbook} onBack={() => setReading(null)} />;
  if (book) return <BookPage b={book} week={w} onBack={() => setOpen(null)} onRead={() => setReading(null)} onOpen={id => setReading(id)} />;
  const lost = !!(open || reading); // an old or mistyped address
  const match = (t: string, a?: string) => !q.trim() || (t + ' ' + (a || '')).toLowerCase().includes(q.trim().toLowerCase());
  const shown = BOOK_LEVELS.filter(l => lv === 'all' || l === lv);
  const online = READER_BOOKS.filter(b => (lv === 'all' || b.level === lv) && match(b.title, b.author));
  const paper = BOOKS.filter(b => (lv === 'all' || b.level === lv) && match(b.title, b.author || b.publisher));
  const shelf: { level: string }[] = plans ? BOOKS : READER_BOOKS;
  const recent = READER_BOOKS.filter(b => (me.reading || {})[b.id]).sort((x, y) => (me.reading || {})[y.id].t - (me.reading || {})[x.id].t).slice(0, 3);
  return (
    <Page title="Books by English Level" eyebrow="Library" subtitle="Read free books online, and follow a weekly plan for your paper textbooks in 2026–27. Everything is sorted by level." actions={<Btn icon="back" onClick={() => go('home')}>Home</Btn>}>
      {lost && <p className="rulebox small" role="status">There is no such book in the Library. Choose one below.</p>}
      <Tabs label="Library sections" value={plans ? 'plans' : 'read'} onChange={v => go('library', v === 'plans' ? { plans: true } : null)} items={[['read', 'Read online'], ['plans', 'Paper textbook plans']]} />
      {!plans && recent.length > 0 && !q && (
        <Section title="Continue reading">
          <div className="flex flex-col gap-2">{recent.map(b => { const r = (me.reading || {})[b.id]; return (
            <button key={b.id} className="card row text-left" onClick={() => setReading(b.id)}><img className="book-thumb" src={b.cover} alt="" /><span className="grow min-w-0"><b className="small truncate block">{b.title}</b><span className="muted tiny">{b.author} · {Math.round(r.pct * 100)}% read · {fmtDate(r.t)}</span></span><Ic n="arrowR" s={16} /></button>); })}</div>
        </Section>
      )}
      <div className="flex items-center gap-2 flex-wrap">
        {plans && <span className="pill accent"><Ic n="clock" s={13} /> {weekLabel(w)}</span>}
        <span className="grow" />
        <div className="row" role="group" aria-label="Filter by level">
          {[['all', 'All'], ...BOOK_LEVELS.map(l => [l, l])].map(([k, t]) => (
            <button key={k} className={'chip' + (lv === k ? ' on' : '')} onClick={() => setLv(k)}>{t}<span className="num">{k === 'all' ? shelf.length : shelf.filter(b => b.level === k).length}</span></button>
          ))}
        </div>
      </div>
      <label className="fld"><span className="sr-only">Search books</span><input className="inp" type="search" placeholder="Search by title or author" value={q} onChange={e => setQ(e.target.value)} /></label>
      {!plans && <>
        <Section title="Read online · free books" sub="Tap a cover and the book opens right here, page by page. Your place and bookmarks are saved.">
          {online.length ? <div className="book-grid">{online.map(b => <ReaderCard key={b.id} b={b} onOpen={() => setReading(b.id)} />)}</div>
            : <p className="muted small">No online books match{lv !== 'all' ? ` at ${lv}. Choose All to search every level` : ''}.</p>}
        </Section>
        {lv !== 'all' && !q.trim() && <div className="row"><Btn className="btn-sm" onClick={() => setLv('all')}>Show the books of every level</Btn></div>}
        {q.trim() && paper.length > 0 && <div className="row"><Btn className="btn-sm" onClick={() => go('library', { plans: true })}>Show matching textbook plans</Btn></div>}
        <p className="muted tiny">Online books are public-domain classics from Project Gutenberg and short stories written for LEVEL UP.</p>
      </>}
      {plans && <>
        <Section title="Paper textbooks · study plans" sub="These are paid school textbooks. Their pages are protected by copyright, so LEVEL UP cannot show them: open one to see the weekly plan and track your progress in your own copy.">{null}</Section>
        {!paper.length && <p className="muted small">{q.trim() ? 'No textbook plans match.' : 'There are no textbook plans at this level.'}</p>}
        {shown.map(l => paper.some(b => b.level === l) && (
          <Section key={l} title={`${l} · ${BOOK_LEVEL_TITLE[l]}`}>
            <div className="book-grid">
              {paper.filter(b => b.level === l).map(b => {
                const done = (me.books || {})[b.id] || 0;
                return (
                  <button key={b.id} className="book-card" onClick={() => setOpen(b.id)} aria-label={`Study plan for ${b.title} (no online file)`}>
                    <BookCover b={b} />
                    <b className="small book-card-title">{b.title}</b>
                    <span className="muted tiny">{b.kind} · Study Plan · {b.units} {b.unitLabel}</span>
                    <span className="tiny"><b>Plan only, no book text</b></span>
                    <Bar v={done} max={b.units} />
                    <span className="muted tiny num">{done} / {b.units}</span>
                  </button>
                );
              })}
            </div>
          </Section>
        ))}
        <p className="muted tiny">The textbooks are commercial titles, so LEVEL UP does not host their files: it shows the study plan only. Work through your own copy and mark your progress here.</p>
      </>}
    </Page>
  );
}
function BookPage({ b, week, onBack, onRead, onOpen }: { b: Book; week: number; onBack: () => void; onRead: () => void; onOpen: (id: string) => void }) {
  const { me, d } = useApp();
  const done = (me.books || {})[b.id] || 0;
  const goal = targetAt(b, week);
  const set = (n: number) => d({ type: 'bookProgress', id: b.id, n });
  const status = !goal ? (b.plan.findIndex(Boolean) > week ? `Starts in ${PLAN_MONTHS[Math.floor(b.plan.findIndex(Boolean) / 4)]}` : 'No goal this week')
    : done >= goal ? 'On track' : `${goal - done} ${b.unitLabel} behind`;
  return (
    <div className="flex flex-col gap-5 min-w-0">
      <div><Btn icon="back" onClick={onBack}>Library</Btn></div>
      <div className="rulebox flex items-center gap-3 flex-wrap" role="note">
        <span className="grow min-w-0 small"><b>This is a paper textbook{b.publisher ? ` (${b.publisher})` : ''}.</b> Its pages are protected by copyright, so they cannot be shown here. Work in your own or the school library's copy and mark your progress on this page.</span>
        <Btn kind="p" onClick={onRead}>Read a free book online</Btn>
      </div>
      <div className="book-hero">
        <BookCover b={b} big />
        <div className="flex flex-col gap-3 min-w-0">
          <div className="row"><span className="pill">{b.band}</span><span className="pill">{b.kind}</span><span className="muted tiny">{b.grade} plan</span></div>
          <h1 className="h1">{b.title}</h1>
          {(b.author || b.publisher) && <p className="muted">{[b.author, b.publisher].filter(Boolean).join(' · ')}</p>}
          <p>{b.about}</p>
          <div className="card flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <b>This week</b><span className={'pill ' + (goal && done >= goal ? 'graded' : goal ? 'pending' : '')}>{status}</span>
            </div>
            <p className="small">{goal ? <>Goal: reach <b>{b.unitLabel === 'pages' ? 'page' : b.unitLabel.replace(/s$/, '')} {goal}</b> by the end of the week · {weekLabel(week)}</> : weekLabel(week)}</p>
            <div><Bar v={done} max={b.units} h={8} /><span className="muted tiny num">{done} of {b.units} {b.unitLabel} done</span></div>
            <div className="flex items-center gap-2 flex-wrap">
              <Btn className="btn-sm" onClick={() => set(done - 1)} disabled={done <= 0} aria-label="One less">−1</Btn>
              <input className="inp num book-num" type="number" min={0} max={b.units} value={done} onChange={e => set(+e.target.value)} aria-label={`${b.unitLabel} done`} />
              <Btn className="btn-sm" onClick={() => set(done + 1)} disabled={done >= b.units} aria-label="One more">+1</Btn>
              {goal > done && <Btn kind="p" className="btn-sm" onClick={() => set(goal)}>Mark this week's goal done</Btn>}
            </div>
          </div>
        </div>
      </div>
      <Section title="Plan for the year" sub="The number in each week is where you should be by the end of that week.">
        <div className="plan-grid">
          {PLAN_MONTHS.map((m, mi) => (
            <div key={m} className="plan-month">
              <b className="small">{m}</b>
              <div className="plan-weeks">
                {[0, 1, 2, 3].map(k => {
                  const i = mi * 4 + k, v = b.plan[i];
                  const end = v ? parseInt(v.split('-').pop() || '0', 10) : 0;
                  return <span key={k} className={'plan-cell' + (i === week ? ' now' : '') + (v && done >= end ? ' ok' : '') + (!v ? ' empty' : '')} title={`${m}, week ${k + 1}`}>{v || '·'}</span>;
                })}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Read at this level now" sub="These books have their full text here, free of charge.">
        <div className="book-grid">{READER_BOOKS.filter(x => x.level === b.level).map(x => <ReaderCard key={x.id} b={x} onOpen={() => onOpen(x.id)} />)}</div>
      </Section>
    </div>
  );
}

// ============================================================
// APP ROOT
// ============================================================
function App() {
  const [s, d0] = useReducer(reducer, undefined, loadState);
  const skip = useRef(false);
  const d = useCallback((a: Action) => { if (a.type === 'reset') skip.current = true; d0(a); }, []);
  const dbx = useDbSync(s, skip);
  const [nav, setNav] = useState<{ tab: string; param: any }>(() => {
    const h = typeof location !== 'undefined' ? location.hash.replace(/^#\/?/, '') : '';
    return parseHash(h) || { tab: 'home', param: null };
  });
  useEffect(() => {
    // browser Back/Forward move between LEVEL UP pages; unknown hashes (Clerk, skip link) are ignored
    let cur = location.hash;
    const onPop = () => {
      if (NAV_GUARD && !passGuard()) { history.pushState(null, '', cur); return; }
      cur = location.hash;
      const h = location.hash.replace(/^#\/?/, ''); const r = parseHash(h); if (r) setNav(r); else if (!h) setNav({ tab: 'home', param: null });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const [ctx, setCtx] = useState<AiCtx>({ item: null, answered: false, inTest: false });
  const pf = usePrefs();
  const me: User | undefined = s.users[s.meId];
  useEffect(() => { saveState(s); }, [s]);
  // after registration (and on each new visit until it is done): offer the placement test — now or later
  const askedTest = useRef<string | null>(null);
  const [askTest, setAskTest] = useState(false);
  // Signed-in accounts keep their progress in the cloud: wait until it has been read before asking,
  // otherwise a fresh browser asks a student who has already been placed.
  const [cloudChecked, setCloudChecked] = useState<string | null>(null);
  useEffect(() => {
    if (!me) return;
    if (s.onboard === me.id) d({ type: 'onboardDone' });
    if (CLERK_ON && CLOUD_ON && me.clerkId && cloudChecked !== me.id) return;
    // Ask once per browser session (not on every reload), and never on top of a test page.
    const askKey = 'levelup-asked-test-' + me.id;
    let asked = false; try { asked = sessionStorage.getItem(askKey) === '1'; sessionStorage.setItem(askKey, '1'); } catch { /* private mode */ }
    const onTest = /^#(test|learn\/)/.test(location.hash);
    if (me.role === 'Student' && !me.placed && askedTest.current !== me.id && !asked && !onTest) { askedTest.current = me.id; setAskTest(true); }
  }, [s.onboard, me && me.id, cloudChecked]);
  useEffect(() => { if (askTest && me && me.placed && !(me.test && me.test.status === 'running')) setAskTest(false); }, [askTest, me && me.placed]);
  const go = useCallback((tab: string, param: any = null) => { if (!passGuard()) return; setNav({ tab, param }); const h = hashFor(tab, param); if (location.hash !== h) history.pushState(null, '', h); window.scrollTo({ top: 0, behavior: 'auto' }); }, []);
  // A page this role may not open (or an unknown page) shows Home: also put #home in the address bar,
  // so Back/Forward and shared links never point at a forbidden page.
  const navAllowed = !!me && routesFor(me.role).includes(nav.tab);
  useEffect(() => {
    if (!me || navAllowed) return;
    setNav({ tab: 'home', param: null });
    if (location.hash !== '#home') history.replaceState(null, '', '#home');
  }, [me && me.role, nav.tab, navAllowed]);
  const bridge = CLERK_ON ? <ClerkBridge meId={s.meId} meClerk={(me && me.clerkId) || ''} d={d} /> : null;
  if (!me) {
    return (
      <AppCtx.Provider value={{ s, d, me: null, tab: 'auth', param: null, go, ctx, setCtx, dbx, ...pf }}>
        {bridge}
        <AuthScreen />
        <Toasts />
      </AppCtx.Provider>
    );
  }
  VIEWER_ROLE = me.role;
  const allowed = routesFor(me.role).includes(nav.tab) && canOpen(me.role, nav.tab);
  const tab = allowed ? nav.tab : 'home';
  const val = { s, d, me, tab, param: nav.param, go, ctx, setCtx, dbx, ...pf };
  const studentView = me.role !== 'Student' ? null
    : (tab === 'friends' || tab === 'people') && CLASS_BOARD && !SOCIAL_ON ? <ClassFriends />
    : tab === 'friends' || tab === 'people' ? <Friends initial="friends" />
      : tab === 'chat' ? <Friends initial="messages" />
        : tab === 'speaking' ? <Learn initialSkill="speaking" /> : null;
  const view = studentView || (tab === 'school' || (tab === 'home' && me.role === 'Director') ? <SchoolReport /> : tab === 'materials' ? <Materials /> : tab === 'home' ? <Dashboard /> : tab === 'library' ? <Library /> : tab === 'test' ? <MockTest /> : tab === 'learn' ? <Learn /> : tab === 'review' ? <Review />
    : tab === 'speaking' ? (schoolTeacher(me) ? <SchoolSpeaking /> : <Speaking />) : tab === 'leaders' ? <Leaders /> : tab === 'people' ? <People /> : tab === 'chat' ? <Chat />
      : tab === 'feed' ? <Feed /> : tab === 'profile' ? <Profile /> : tab === 'moderation' ? <Moderation /> : tab === 'admin' ? <Admin />
        : tab === 'database' ? (schoolTeacher(me) ? <SchoolStudentDb /> : <StudentDb />) : tab === 'help' ? <Help /> : tab === 'classes' ? <Classes /> : <Dashboard />);
  return (
    <AppCtx.Provider value={val}>
      {bridge}
      {CLERK_ON && CLOUD_ON && me.clerkId ? <CloudSync me={me} d={d} onChecked={setCloudChecked} /> : null}
      {CLERK_ON && CLOUD_ON && me.clerkId ? <IdleGuard d={d} /> : null}
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <div className="shell" data-nav={pf.prefs.navPos} data-icons={pf.prefs.navIcons ? 1 : 0}>
        <Nav />
        <main className="main" id="main-content" tabIndex={-1} key={tab + (nav.param && tab !== 'library' ? JSON.stringify(nav.param) : '')}><ErrorScreen inPage>{view}</ErrorScreen></main>
      </div>
      {(me.role === 'Teacher' || me.role === 'Admin') && <Assistant />}
      {me.role === 'Student' && <StudentTutor />}
      {askTest && me && me.role === 'Student' && (
        <Modal label="Placement test" onClose={() => setAskTest(false)}>
          <div className="modal-head"><h2 className="h2">{me.test && me.test.status === 'running' ? 'Continue your placement test?' : 'Find your level first?'}</h2><button className="icon-b" aria-label="Close" onClick={() => setAskTest(false)}><Ic n="x" /></button></div>
          <p className="muted">{me.test && me.test.status === 'running'
            ? 'Your answers are saved. Pick up where you stopped, or come back to it later.'
            : 'An adaptive test — grammar, vocabulary, reading, listening and a little writing — sets your starting level from A1 to C2, and Learn opens the right lessons. About 25–40 minutes; you can save and finish it later.'}</p>
          <div className="modal-actions">
            <Btn onClick={() => setAskTest(false)}>Later</Btn>
            <Btn kind="p" onClick={() => { if (!(me.test && me.test.status === 'running')) d({ type: 'testStart' }); setAskTest(false); go('test'); }}>{me.test && me.test.status === 'running' ? 'Continue now' : 'Start the test now'}</Btn>
          </div>
        </Modal>
      )}
      <Toasts />
    </AppCtx.Provider>
  );
}
export default App;
