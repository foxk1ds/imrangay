// LEVEL UP · AI providers behind one interface. Server only: keys are read from the environment and never returned or logged.
// Gemini is the only provider in use. The others do nothing until an adult owner of the account sets AI_PROVIDER (or
// AI_FALLBACK) together with the key, after the legal review described in docs/ASSISTANT.md.
// Every default model is an exact version, not a "latest" alias: an alias can change its behaviour without a release here.
const OPEN = { method: 'POST', redirect: 'error' };
const texts = list => (list || []).map(p => (p && p.text) || '').join('').trim();

export const PROVIDERS = {
  gemini: {
    key: 'GEMINI_API_KEY', model: () => process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
    minors: false, // Gemini API terms: users must be 18+, and no apps directed at people under 18
    request: (key, model, q) => [`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { ...OPEN,
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: q.system }] }, contents: q.messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })), generationConfig: { temperature: q.temperature, maxOutputTokens: q.maxTokens } }) }],
    read: d => texts(d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts)
  },
  openai: {
    key: 'OPENAI_API_KEY', model: () => process.env.OPENAI_MODEL || 'gpt-6-luna', minors: true,
    request: (key, model, q) => ['https://api.openai.com/v1/responses', { ...OPEN, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key },
      body: JSON.stringify({ model, store: false, instructions: q.system, max_output_tokens: q.maxTokens, input: q.messages.map(m => ({ role: m.role === 'model' ? 'assistant' : 'user', content: m.text })) }) }],
    read: d => (d.output || []).filter(o => o.type === 'message').map(o => texts((o.content || []).filter(c => c.type === 'output_text'))).join('').trim()
  },
  anthropic: {
    key: 'ANTHROPIC_API_KEY', model: () => process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5', minors: true,
    request: (key, model, q) => ['https://api.anthropic.com/v1/messages', { ...OPEN, headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model, max_tokens: q.maxTokens, system: q.system, messages: q.messages.map(m => ({ role: m.role === 'model' ? 'assistant' : 'user', content: m.text })) }) }],
    read: d => texts((d.content || []).filter(c => c.type === 'text'))
  }
};
/** Configured providers in order: the main one, then the fallback (only when it is named AND has a key). */
export function chain() {
  return [process.env.AI_PROVIDER || 'gemini', process.env.AI_FALLBACK || ''].filter((n, i, a) => n && a.indexOf(n) === i && Object.hasOwn(PROVIDERS, n) && process.env[PROVIDERS[n].key]);
}
/** → { status: 200, text } | { status: 429 | 502 }. The cause of a failure goes to the server log only. */
export async function callProvider(name, q, signal) {
  const p = PROVIDERS[name], [url, init] = p.request(process.env[p.key], p.model(), q);
  const r = await fetch(url, { ...init, signal });
  if (r.status === 429) return { status: 429 };
  if (!r.ok) { console.warn('assistant:', name, 'HTTP', r.status); return { status: 502 }; }
  return { status: 200, text: p.read(await r.json()) };
}
