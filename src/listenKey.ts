// Stable id for a listening script: pre-rendered audio lives at /audio/listen/<key>-<line>.m4a.
export function scriptKey(lines: { speaker: string; accent: string; text: string }[]): string {
  const s = JSON.stringify(lines.map(l => [l.speaker, l.accent, l.text]));
  let h = 0x811c9dc5, h2 = 0x9e3779b9;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = Math.imul(h ^ c, 0x01000193); h2 = Math.imul(h2 ^ c, 0x5bd1e995); }
  return (h >>> 0).toString(36) + (h2 >>> 0).toString(36);
}
