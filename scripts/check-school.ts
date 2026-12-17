// Pure helpers of the school client (codes, word counts, audio types, recording paths, deadlines, error messages).
import { normCode, isCodeShape, wordCount, audioType, recordingPath, dueState, friendly, kzDeadline, kzInputToIso, isoToKzInput, homeworkState } from '../src/school';
let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { if (c) pass++; else { fail++; console.log('  ✗ ' + m); } };
ok(normCode(' k7mp-2qxa ') === 'K7MP2QXA', 'codes are normalised (case, spaces, dashes)');
ok(isCodeShape('K7MP2QXA') && !isCodeShape('K7MP2QX') && !isCodeShape('K7MP2QXO') && !isCodeShape('K7MP2QX1'), 'code shape matches the database rule (no O, I, 0, 1)');
ok(wordCount('On Saturday I went to the market.') === 7 && wordCount('  ') === 0 && wordCount("It's a well-known café") === 3 + 1, 'word count');
ok(audioType('audio/webm;codecs=opus') === 'audio/webm' && audioType('audio/x-m4a') === 'audio/mp4' && audioType('audio/mpeg') === 'audio/mpeg', 'audio types accepted by the bucket');
ok(audioType('image/png') === null && audioType('') === null, 'other file types refused');
const id = '3f2b1c4d-1111-4222-8333-944455556666';
const path = recordingPath('user_2abc', id, 'audio/webm');
ok(path.startsWith('user_2abc/' + id + '/answer-') && path.endsWith('.webm'), 'recording path starts with the owner\'s folder (required by storage policy)');
ok(recordingPath('user_2abc', id, 'audio/mp4').endsWith('.m4a'), 'm4a extension');
let threw = false; try { recordingPath('../evil', id, 'audio/webm'); } catch { threw = true; }
ok(threw, 'path traversal in the account id is refused');
threw = false; try { recordingPath('user_2abc', 'x/../y', 'audio/webm'); } catch { threw = true; }
ok(threw, 'invalid homework id is refused');
const now = Date.parse('2026-12-09T10:00:00Z');
ok(dueState(null, now) === 'none' && dueState('2026-12-08T10:00:00Z', now) === 'late' && dueState('2026-12-10T09:00:00Z', now) === 'soon' && dueState('2026-12-20T10:00:00Z', now) === 'open', 'deadline states');
ok(/No class with this code/.test(friendly({ message: 'class code not found' })), 'friendly: wrong code');
ok(/permission/.test(friendly({ message: 'new row violates row-level security policy' })), 'friendly: RLS refusal');
ok(/already been graded/.test(friendly({ message: 'this work has already been graded' })), 'friendly: graded');
ok(/not answering/.test(friendly({ message: '<!DOCTYPE html><html><body>502 Bad Gateway</body></html>' })), 'friendly: server HTML page');
ok(/not answering/.test(friendly({ message: 'Service Unavailable' })), 'friendly: 503 text');
ok(/not answering/.test(friendly({ message: 'x'.repeat(300) })), 'friendly: long technical text');
ok(friendly({ message: 'Class is full' }) === 'Class is full', 'friendly: short readable message kept');
ok(kzDeadline('2026-12-23T18:59:00+00:00') === 'Wed 23 Dec, 23:59' || kzDeadline('2026-12-23T18:59:00+00:00') === 'Wed, 23 Dec, 23:59', 'deadline is shown in Kazakhstan time: ' + kzDeadline('2026-12-23T18:59:00+00:00'));
ok(kzInputToIso('2026-12-23T23:59') === '2026-12-23T18:59:00.000Z' && kzInputToIso('') === null, 'deadline typed as Kazakhstan time');
ok(isoToKzInput('2026-12-23T18:59:00+00:00') === '2026-12-23T23:59' && isoToKzInput(null) === '', 'deadline goes back into the form in Kazakhstan time');
const T = (id: string, due_at: string | null, class_id = 'c1') => ({ id, class_id, kind: 'writing' as const, title: id, instructions: '', min_words: null, due_at, created_at: '' });
const M = (student_id: string, joined_at = '2026-12-01T00:00:00Z', class_id = 'c1') => ({ student_id, class_id, joined_at, name: student_id.toUpperCase(), level: null });
const hw = homeworkState([T('old', '2026-12-08T10:00:00Z'), T('none', null), T('next', '2026-12-10T18:59:00Z'), T('today', '2026-12-09T18:59:00Z'), T('after', '2026-12-10T19:00:00Z')],
  [M('ann'), M('bek'), M('new', '2026-12-09T08:00:00Z'), M('other', undefined, 'c2')], [{ assignment_id: 'old', student_id: 'ann' }], now);
const H = (id: string) => hw.find(x => x.id === id)!;
ok(H('old').late && H('old').missing.join() === 'BEK' && H('old').students === 2, 'late homework names only those who were in the class and did not hand in');
ok(!H('none'), 'homework without a deadline is never late');
ok(H('next').tomorrow && !H('next').late && H('next').missing.length === 3, 'homework due tomorrow 23:59 in Kazakhstan');
ok(!H('today').tomorrow && !H('today').late && !H('after').tomorrow, 'today and the day after tomorrow are not tomorrow');
console.log(`school: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
