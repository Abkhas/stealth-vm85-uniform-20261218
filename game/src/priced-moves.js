// Priced decisions, shown on the NEXT MOVE rail with their loss:
// bank safe, or spend on papers / tailoring, or carry the strongbox
// whose bulge doubles every inspection — caught carrying, lose all.
export const MOVES = [
  { key: '1', name: 'BANK $240', note: 'seen 0% · safe', price: 0, gain: 240 },
  { key: '2', name: 'FORGED PAPERS -$30', note: 'inspection halved 20s', price: 30 },
  { key: '3', name: 'TAILOR THE FIT -$45', note: 'VOSS rate halved', price: 45 },
  { key: '4', name: 'CARRY STRONGBOX $610', note: 'caught = lose all', price: 0, gain: 610 },
];
export function blindDashEV() {
  // Walking undisguised through VOSS: seen 84% of the time.
  return Math.round(0.16 * 610 - 0.84 * 610); // -$415
}
export function applyMove(state, idx, log) {
  const m = MOVES[idx];
  if (!m) return false;
  if (idx === 0) { state.banked = 240; state.done = 'BANKED $240 — seen 0%'; }
  if (idx === 1 && state.cash >= 30) {
    state.cash -= 30; state.player.forgedPapers = 20;
    log('FORGED PAPERS -$30 · inspection halved 20s');
  }
  if (idx === 2 && state.cash >= 45) {
    state.cash -= 45; state.player.tailored = true;
    log('TAILORED -$45 · perfect fit, VOSS rate halved');
  }
  if (idx === 3) { state.player.strongbox = true;
    log('STRONGBOX $610 · bulge doubles inspection'); }
  return true;
}
