// THE STOLEN UNIFORM — walk the parade ground in a sergeant's tunic.
// Guards salute you inside their cones; get close and they inspect
// your face. CAPTAIN VOSS inspects at any range. WASD move, Shift
// sneak (soldiers do not creep — it raises inspection), F uniform
// on/off, 1-4 priced moves, R restart, N next ground.
import { makeGround, CRATES, EXIT } from './campaign-data.js';
import { stepSuspicion, worstSuspicion } from './disguise-meter.js';
import { stepPatrol, armPatrols, nearestGuard } from './guard-patrol.js';
import { applyMove } from './priced-moves.js';
import { drawYard } from './yard-render.js';
import { almanacPage } from './almanac-codex.js';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const keys = {};
let state;
function fresh(ground = 137) {
  const g = makeGround(ground);
  armPatrols(g.guards, g.captain);
  state = { ground, guards: g.guards, captain: g.captain, cash: 240,
    player: { x: 90, y: 480, disguised: true, sneaking: false,
      strongbox: false, forgedPapers: 0, tailored: false },
    banner: 'DISGUISED — guards salute at parade distance', bannerColor: '#37d67a',
    railNote: 'stay far, walk bold', coolNote: '68% > 12% in 4s',
    logLine: `Ground ${ground} · tunic on`, done: null, banked: 0, t: 0,
    almanac: almanacPage() };
}
fresh();
addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key >= '1' && e.key <= '4')
    applyMove(state, Number(e.key) - 1, s => { state.logLine = s; });
  if (e.key.toLowerCase() === 'f') {
    state.player.disguised = !state.player.disguised;
    state.logLine = state.player.disguised ? 'tunic ON — saluted far' : 'tunic OFF — plain clothes alarm';
  }
  if (e.key.toLowerCase() === 'r') fresh(state.ground);
  if (e.key.toLowerCase() === 'n') fresh((state.ground % 512) + 1);
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const p = state.player;
  if (!state.done) {
    state.t += dt;
    p.sneaking = !!keys['shift'];
    const sp = (p.sneaking ? 95 : 175) * dt;
    if (keys['w'] || keys['arrowup']) p.y -= sp;
    if (keys['s'] || keys['arrowdown']) p.y += sp;
    if (keys['a'] || keys['arrowleft']) p.x -= sp;
    if (keys['d'] || keys['arrowright']) p.x += sp;
    p.x = Math.max(44, Math.min(776, p.x));
    p.y = Math.max(104, Math.min(516, p.y));
    for (const c of CRATES)
      if (p.x > c.x - 14 && p.x < c.x + c.w + 14 && p.y > c.y - 14 && p.y < c.y + c.h + 14)
        p.y = c.y - 15;
    if (p.forgedPapers > 0) p.forgedPapers -= dt;
    for (const g of [...state.guards, state.captain]) {
      stepPatrol(g, state.t, dt, p);
      stepSuspicion(g, p, CRATES, dt);
    }
    const worst = worstSuspicion(state.guards, state.captain);
    const near = nearestGuard(state.guards, state.captain, p);
    if (worst >= 100) state.done = p.strongbox
      ? 'CAUGHT with the strongbox — lose all $610' : 'CAUGHT — face recognised';
    else if (p.x > EXIT.x && p.y > EXIT.y && p.y < EXIT.y + EXIT.h)
      state.done = p.strongbox ? 'OUT with $610 — saluted all the way'
        : 'OUT unseen — bank $240';
    state.banner = state.done ?? (state.captain.suspicion >= 26
      ? `VOSS INSPECTING ${Math.round(state.captain.suspicion)}% — break his cone, cool behind cover`
      : near.dist < 96 && p.disguised
        ? `${near.guard.name} STUDIES YOUR FACE — back off past 96px`
        : p.disguised ? 'SALUTED — walk bold at parade distance'
        : 'PLAIN CLOTHES — every cone is an alarm');
    state.bannerColor = worst >= 62 ? '#f08c2e' : worst >= 26 ? '#f5c04e' : '#37d67a';
    state.coolNote = `${Math.round(worst)}% cools 14%/s`;
    state.railNote = p.strongbox ? 'strongbox $610 or bank $240'
      : p.tailored ? 'tailored — VOSS halved' : 'stay far, walk bold';
  }
  drawYard(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
