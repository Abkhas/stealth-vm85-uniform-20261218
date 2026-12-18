// Disguise + inspection: in the stolen uniform, ordinary guards salute
// you inside their cone — suspicion barely moves at parade distance.
// Inside INSPECT_RANGE they study your face and suspicion climbs fast;
// CAPTAIN VOSS inspects at any range. Out of every cone (or behind
// cover) suspicion cools — the recovery the HUD announces by number.
export const CONE_RANGE = 214;
export const CONE_HALF = 0.46; // radians
export const INSPECT_RANGE = 96;
export function angleGap(a, b) {
  let d = Math.abs(a - b) % (Math.PI * 2);
  return d > Math.PI ? Math.PI * 2 - d : d;
}
export function inCone(guard, px, py) {
  const dx = px - guard.x, dy = py - guard.y;
  const dist = Math.hypot(dx, dy);
  if (dist > CONE_RANGE) return { seen: false, dist };
  return { seen: angleGap(Math.atan2(dy, dx), guard.facing) < CONE_HALF, dist };
}
export function blockedByCover(guard, px, py, crates) {
  // Sample the sight line; a crate crossing hides you completely.
  for (let t = 0.12; t < 0.92; t += 0.08) {
    const x = guard.x + (px - guard.x) * t;
    const y = guard.y + (py - guard.y) * t;
    for (const c of crates)
      if (x > c.x && x < c.x + c.w && y > c.y && y < c.y + c.h) return true;
  }
  return false;
}
// Suspicion points per second for one guard looking at the player.
export function inspectionRate(guard, dist, player) {
  if (!player.disguised) return guard.boss ? 46 : 34; // plain clothes: alarm
  let rate;
  if (guard.boss) rate = dist < INSPECT_RANGE ? 30 : 11; // VOSS knows faces
  else rate = dist < INSPECT_RANGE ? 22 : 1.6; // saluted at parade distance
  if (player.strongbox) rate *= 2; // the bulge under the tunic
  if (player.forgedPapers > 0) rate *= 0.5;
  if (player.tailored) rate *= guard.boss ? 0.5 : 0.35; // perfect fit
  if (player.sneaking) rate *= 1.5; // soldiers do not creep
  return rate;
}
export function stepSuspicion(guard, player, crates, dt) {
  const { seen, dist } = inCone(guard, player.x, player.y);
  const visible = seen && !blockedByCover(guard, player.x, player.y, crates);
  if (visible) {
    guard.suspicion = Math.min(100,
      guard.suspicion + inspectionRate(guard, dist, player) * dt);
    guard.saluting = player.disguised && !guard.boss && dist >= INSPECT_RANGE;
  } else {
    guard.suspicion = Math.max(0, guard.suspicion - 14 * dt); // cools 14%/s
    guard.saluting = false;
  }
  guard.state = guard.suspicion >= 100 ? 'SEEN!'
    : guard.suspicion >= 62 ? 'SEARCHING'
    : guard.suspicion >= 26 ? 'WARY' : 'PATROL';
  return visible;
}
export function worstSuspicion(guards, captain) {
  return Math.max(captain.suspicion, ...guards.map(g => g.suspicion));
}
