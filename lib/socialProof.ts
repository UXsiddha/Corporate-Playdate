/** Deterministic mock "X love this" count so the number stays stable across
 *  renders and re-shuffles for the same seed (category id, persona id, ...). */
export function loveCount(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return 60 + (hash % 121);
}
