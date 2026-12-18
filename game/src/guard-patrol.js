// Patrols you can learn: each guard sweeps a fixed arc on a fixed
// period (phase from the ground seed), footsteps tick louder as a
// guard nears, and a SEARCHING guard turns toward your last position.
export function stepPatrol(guard, t, dt, player) {
  if (guard.state === 'SEARCHING' || guard.state === 'SEEN!') {
    const want = Math.atan2(player.y - guard.y, player.x - guard.x);
    let d = want - guard.facing;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    guard.facing += Math.max(-1.6 * dt, Math.min(1.6 * dt, d));
  } else {
    guard.facing = guard.baseFacing + Math.sin(t * guard.turn + guard.phase) * 1.05;
  }
}
export function armPatrols(guards, captain) {
  for (const g of [...guards, captain]) g.baseFacing = g.facing;
}
export function footstepVolume(guard, player) {
  const d = Math.hypot(player.x - guard.x, player.y - guard.y);
  return Math.max(0, Math.min(1, 1 - d / 340));
}
export function nearestGuard(guards, captain, player) {
  let best = captain, bd = Infinity;
  for (const g of [...guards, captain]) {
    const d = Math.hypot(player.x - g.x, player.y - g.y);
    if (d < bd) { bd = d; best = g; }
  }
  return { guard: best, dist: bd };
}
