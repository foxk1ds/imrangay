// LEVEL UP · fixed-seed shuffle shared by the question banks.
// Options are written with the key first for readability, then shuffled with a fixed
// per-item seed so the correct letter varies without changing between sessions.
export function seededShuffle<T>(arr: T[], key: string): { items: T[]; order: number[] } {
  let h = 2166136261; for (const ch of key) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const order = arr.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return { items: order.map(i => arr[i]), order };
}
