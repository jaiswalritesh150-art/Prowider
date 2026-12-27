// Per-process limiter; use a shared store if you run more than one instance.
const hits = new Map<string, { n: number; reset: number }>();
export function allowed(key: string, max: number, ms = 60_000) {
  const now = Date.now(), h = hits.get(key);
  if (!h || h.reset < now) { hits.set(key, { n: 1, reset: now + ms }); return true; }
  return ++h.n <= max;
}
