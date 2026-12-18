// Almanac: 24 uniform ranks, 18 inspection drills, 20 cover kinds and
// a named guard bestiary — what each drill costs you in suspicion.
import { RANKS, DRILLS, COVER_KINDS, GUARD_NAMES, CAPTAIN } from './campaign-data.js';
export function almanacPage() {
  return {
    ranks: RANKS, drills: DRILLS, cover: COVER_KINDS,
    bestiary: GUARD_NAMES.map((n, i) => ({
      name: n, drill: DRILLS[i % DRILLS.length],
      tell: 'salutes a sergeant, studies a face inside 96px' })),
    captain: { name: CAPTAIN, drill: 'knows every face in the regiment',
      tell: 'inspects at any range; tailoring halves his rate' },
  };
}
export function drillCost(drill) {
  const i = DRILLS.indexOf(drill);
  return i < 0 ? 0 : 4 + (i % 5) * 3; // suspicion points if you fail it
}
