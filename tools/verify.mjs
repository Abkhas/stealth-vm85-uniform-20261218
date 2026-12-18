// Bot proof: for all 512 grounds, a disguised walker keeping parade
// distance (>=110px from patrols, breaking VOSS's cone behind cover)
// crosses unseen; close inspection and plain clothes are priced in.
import { makeGround, CRATES, GROUNDS } from '../game/src/campaign-data.js';
import { stepSuspicion, inspectionRate, worstSuspicion } from '../game/src/disguise-meter.js';
import { armPatrols, stepPatrol } from '../game/src/guard-patrol.js';
import { blindDashEV, MOVES } from '../game/src/priced-moves.js';
import { almanacPage, drillCost } from '../game/src/almanac-codex.js';
let checks = 0, worstPeak = 0, salutes = 0;
const assert = (c, m) => { checks++; if (!c) { console.error('FAIL', m); process.exit(1); } };
function attempt(ground, wait, northX) {
  const g = makeGround(ground); armPatrols(g.guards, g.captain);
  const player = { x: 90, y: 480, disguised: true, sneaking: false,
    strongbox: false, forgedPapers: 0, tailored: false };
  let peak = 0, sal = 0;
  // Wait for the patrol phase, walk the south lane, then north to EXIT.
  for (let t = 0; t < wait + 26; t += 0.1) {
    const u = t - wait;
    if (u < 0) { player.x = 90; player.y = 480; }
    else if (u < 15) { player.x = 90 + (northX - 90) * (u / 15); player.y = 480; }
    else { player.x = northX; player.y = 480 - (480 - 160) * ((u - 15) / 11); }
    for (const guard of [...g.guards, g.captain]) {
      stepPatrol(guard, t, 0.1, player);
      stepSuspicion(guard, player, CRATES, 0.1);
      if (guard.saluting) sal++;
    }
    peak = Math.max(peak, worstSuspicion(g.guards, g.captain));
    if (peak >= 100) break;
  }
  return { peak, sal };
}
for (let ground = 1; ground <= GROUNDS; ground++) {
  let best = { peak: 999, sal: 0 };
  for (const wait of [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20])
    for (const northX of [700, 740, 762]) {
      const r = attempt(ground, wait, northX);
      if (r.peak < best.peak) best = r;
    }
  salutes += best.sal;
  worstPeak = Math.max(worstPeak, best.peak);
  assert(best.peak < 100, `ground ${ground} peak ${best.peak}`);
}
const plain = { disguised: false, sneaking: false, strongbox: false, forgedPapers: 0, tailored: false };
const dressed = { ...plain, disguised: true };
const guard = { boss: false }, boss = { boss: true };
assert(inspectionRate(guard, 160, dressed) < 2, 'saluted at parade distance');
assert(inspectionRate(guard, 60, dressed) > 20, 'face studied close');
assert(inspectionRate(boss, 200, dressed) > 10, 'VOSS inspects at range');
assert(inspectionRate(boss, 200, { ...dressed, tailored: true }) <
  inspectionRate(boss, 200, dressed), 'tailoring halves VOSS');
assert(inspectionRate(guard, 60, { ...dressed, strongbox: true }) ===
  2 * inspectionRate(guard, 60, dressed), 'strongbox bulge doubles');
assert(inspectionRate(guard, 160, plain) > 30, 'plain clothes alarm');
assert(blindDashEV() === -415, 'blind dash EV');
assert(MOVES.length === 4 && MOVES[3].gain === 610, 'priced moves');
const a = almanacPage();
assert(a.ranks.length === 12 && a.drills.length === 18 && a.cover.length === 20, 'almanac');
assert(drillCost('face check') > 0, 'drill cost');
console.log(`PASS ${GROUNDS}/${GROUNDS} grounds crossed unseen, worst peak ${worstPeak.toFixed(0)}%, ` +
  `${salutes} salutes received, ${checks} checks`);
