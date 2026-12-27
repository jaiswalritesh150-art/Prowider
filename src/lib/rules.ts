export const RULES: Record<number, { must: number[]; pool: number[] }> = {
  1: { must: [1], pool: [2, 3, 4] },
  2: { must: [5], pool: [6, 7, 8] },
  3: { must: [1, 4], pool: [2, 3, 5, 6, 7, 8] },
};
/** Returns exactly 3 provider ids, or null. `eligible` = active with quota left. */
export function pick(serviceId: number, eligible: Set<number>, lastId: number) {
  const { must, pool } = RULES[serviceId];
  if (!must.every((id) => eligible.has(id))) return null;
  const rotated = [...pool.filter((id) => id > lastId), ...pool.filter((id) => id <= lastId)];
  const chosen = rotated.filter((id) => eligible.has(id)).slice(0, 3 - must.length);
  if (must.length + chosen.length !== 3) return null;
  return { ids: [...must, ...chosen], lastId: chosen[chosen.length - 1] };
}
