// LEVEL UP · interface in English, Russian and Kazakh.
// The app is written in English. With another language on, this module replaces the words of the INTERFACE on the page:
// a text is changed only when the dictionary has exactly this text (or this pattern), everything else stays English.
// Learning content is never translated: anything inside SKIP is left alone, and so is every text that is not in the dictionary.
// React keeps working because only the value of existing text nodes and a few attributes change, never the page structure.
export type Lang = 'en' | 'ru' | 'kk';
export const LANGS: [Lang, string][] = [['en', 'EN'], ['ru', 'РУС'], ['kk', 'ҚАЗ']];
export const LANG_KEY = 'levelup-lang';
type Dict = { exact: Map<string, string>; patterns: [RegExp, string][] };

/** English learning content and people's own texts. */
export const SKIP = 'body [lang="en"],[translate="no"],script,style,code,textarea,.mq p,.mq-opts,.opt,.order-line,.reader-page,.passage,.script-line,.q-text,.book-card-title,.topic-body,.msg,.ai-msgs,.brand,.num-only';
const ATTRS = ['placeholder', 'aria-label', 'title', 'data-label']; // data-label: the names of the columns of a table on a phone
const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

/** Lines "English | Russian | Kazakh". {} stands for a number, a name or another word that stays as it is. */
export function parse(source: string, lang: 'ru' | 'kk'): Dict {
  const exact = new Map<string, string>(), patterns: [RegExp, string][] = [];
  for (const line of source.split('\n')) {
    const p = line.split(' | '); if (p.length !== 3) continue;
    const en = norm(p[0]), to = p[lang === 'ru' ? 1 : 2].trim();
    if (en.includes('{}')) patterns.push([new RegExp('^' + en.split('{}').map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$', 's'), to]); else exact.set(en, to);
  }
  patterns.sort((a, b) => b[0].source.replace(/\(\.\+\?\)/g, '').length - a[0].source.replace(/\(\.\+\?\)/g, '').length); // the most exact pattern wins: "{} of {} missions" before "{} of {}"
  return { exact, patterns };
}
export function translate(d: Dict | null, text: string): string | null {
  if (!d) return null; const key = norm(text); if (!key || !/[A-Za-z]{2}/.test(key)) return null;
  let out = d.exact.get(key);
  if (out === undefined) for (const [re, to] of d.patterns) { const m = re.exec(key); if (m) { let i = 0; out = to.replace(/\{\}/g, () => { const part = m[++i] ?? ''; return d.exact.get(part) || part.split(', ').map(x => d.exact.get(x) || x).join(', '); }); break; } }
  if (out === undefined) return null;
  return (/^\s/.test(text) && !/^[,.:;)]/.test(out) ? ' ' : '') + out + (/\s$/.test(text) ? ' ' : '');
}

let dict: Dict | null = null, lang: Lang = 'en', watcher: MutationObserver | null = null;
const texts = new Map<Text, { en: string; out: string }>(), attrs = new Map<Element, Record<string, { en: string; out: string }>>();
const skipped = (el: Element | null) => !el || !!el.closest(SKIP);
function doText(n: Text) {
  const v = n.nodeValue || '', was = texts.get(n); if (was && was.out === v) return;
  if (was) texts.delete(n); // React wrote a new English text into the node
  const el = n.parentElement; if (skipped(el) || (el!.tagName === 'OPTION' && !el!.hasAttribute('value'))) return;
  const out = translate(dict, v); if (out === null || out === v) return;
  texts.set(n, { en: v, out }); n.nodeValue = out;
}
function doAttrs(el: Element) {
  if (el.closest(SKIP) && el.tagName !== 'TEXTAREA') return;
  for (const a of ATTRS) { const v = el.getAttribute(a); if (!v) continue; const rec = attrs.get(el) || {}; if (rec[a] && rec[a].out === v) continue;
    const out = translate(dict, v); if (out === null) continue; rec[a] = { en: v, out }; attrs.set(el, rec); el.setAttribute(a, out); }
}
function walk(root: Node) {
  if (root.nodeType === 3) { doText(root as Text); return; } if (root.nodeType !== 1) return;
  const el = root as Element; doAttrs(el); el.querySelectorAll(ATTRS.map(a => `[${a}]`).join()).forEach(doAttrs);
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), all: Text[] = []; while (w.nextNode()) all.push(w.currentNode as Text); all.forEach(doText);
}
function restore() {
  texts.forEach((t, n) => { if (n.nodeValue === t.out) n.nodeValue = t.en; }); texts.clear();
  attrs.forEach((r, el) => { for (const a of Object.keys(r)) if (el.getAttribute(a) === r[a].out) el.setAttribute(a, r[a].en); }); attrs.clear();
}
export const currentLang = (): Lang => lang;
// Many browsers have no Kazakh month names ("M12 23"), so the Kazakh dates are put together here. It reads the UTC parts of the date.
const KK_M = ['қаң', 'ақп', 'нау', 'сәу', 'мам', 'мау', 'шіл', 'там', 'қыр', 'қаз', 'қар', 'жел'], KK_D = ['жс', 'дс', 'сс', 'ср', 'бс', 'жм', 'сб'];
export const kkDate = (t: Date, week: boolean, year: boolean, time: boolean) => `${week ? KK_D[t.getUTCDay()] + ', ' : ''}${t.getUTCDate()} ${KK_M[t.getUTCMonth()]}${year ? ' ' + t.getUTCFullYear() : ''}${time ? ', ' + t.toISOString().slice(11, 16) : ''}`;
/** The device's own time as UTC parts, for kkDate. */
export const localParts = (t: number) => new Date(t - new Date(t).getTimezoneOffset() * 60e3);
export function savedLang(): Lang { try { const l = localStorage.getItem(LANG_KEY); if (l === 'ru' || l === 'kk') return l; } catch (e) { /* storage blocked */ } return 'en'; }
export async function setLang(l: Lang): Promise<void> {
  try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* storage blocked */ }
  if (watcher) { watcher.disconnect(); watcher = null; } restore(); lang = l; dict = null; document.documentElement.lang = l;
  window.dispatchEvent(new Event('levelup-lang')); if (l === 'en') return;
  const { TEXTS } = await import('./texts'); if (lang !== l) return; dict = parse(TEXTS, l);
  watcher = new MutationObserver(list => {
    for (const m of list) { if (m.type === 'characterData') doText(m.target as Text); else if (m.type === 'attributes') doAttrs(m.target as Element); else m.addedNodes.forEach(walk); }
    if (texts.size > 6000) texts.forEach((_, n) => { if (!n.isConnected) texts.delete(n); }); if (attrs.size > 3000) attrs.forEach((_, el) => { if (!el.isConnected) attrs.delete(el); });
  });
  watcher.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); walk(document.body);
}
/** One text in the chosen language, for places the watcher cannot see (another window). */
export const tr = (text: string): string => translate(dict, text) ?? text;
/** Browser dialogs (confirm, prompt) are not part of the page: their texts go through the same dictionary. */
export function startLang() {
  for (const k of ['confirm', 'prompt', 'alert'] as const) { const real = (window as any)[k].bind(window); (window as any)[k] = (m?: string, ...r: unknown[]) => real(typeof m === 'string' ? translate(dict, m) ?? m : m, ...r); }
  if (savedLang() !== 'en') void setLang(savedLang());
}
