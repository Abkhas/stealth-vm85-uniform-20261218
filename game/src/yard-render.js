// Scene-first parade yard: solid cones (straw patrol, amber wary,
// orange searching, red seen), the player in a red stolen tunic with
// a gold ring, named guard pills, tailor hut, EXIT, NEXT MOVE rail.
import { CRATES, EXIT, TAILOR } from './campaign-data.js';
import { MOVES } from './priced-moves.js';
export const CONE_FILL = { PATROL: 'rgba(242,227,172,0.55)',
  WARY: 'rgba(245,192,78,0.62)', SEARCHING: 'rgba(240,140,46,0.66)',
  'SEEN!': 'rgba(226,59,59,0.72)' };
export function drawCone(ctx, g) {
  ctx.save();
  ctx.beginPath(); ctx.moveTo(g.x, g.y);
  ctx.arc(g.x, g.y, 214, g.facing - 0.46, g.facing + 0.46);
  ctx.closePath(); ctx.fillStyle = CONE_FILL[g.state]; ctx.fill();
  ctx.restore();
}
export function drawGuard(ctx, g) {
  drawCone(ctx, g);
  ctx.beginPath(); ctx.arc(g.x, g.y, g.boss ? 17 : 14, 0, 7);
  ctx.fillStyle = g.boss ? '#e23b3b' : '#d8dee8'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#101820'; ctx.stroke();
  ctx.fillStyle = '#101820'; ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(g.boss ? 'V' : g.name[0], g.x, g.y);
  const label = `${g.name} ${g.saluting ? 'SALUTES' : g.state} ${Math.round(g.suspicion)}%`;
  ctx.font = 'bold 15px sans-serif';
  const w = ctx.measureText(label).width + 18;
  ctx.fillStyle = '#101820';
  ctx.beginPath(); ctx.roundRect(g.x - w / 2, g.y - 48, w, 24, 6); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillText(label, g.x, g.y - 36);
}
export function drawYard(ctx, state) {
  ctx.fillStyle = '#101820'; ctx.fillRect(0, 0, 1024, 640);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#fff'; ctx.font = 'bold 23px sans-serif';
  ctx.fillText('THE STOLEN UNIFORM — guards salute you, VOSS inspects your face', 24, 34);
  ctx.fillStyle = state.bannerColor; ctx.font = 'bold 21px sans-serif';
  ctx.fillText(state.banner, 24, 66);
  ctx.fillStyle = '#1d2f42'; ctx.fillRect(24, 84, 772, 452);
  ctx.strokeStyle = '#33506e'; ctx.lineWidth = 3; ctx.strokeRect(24, 84, 772, 452);
  ctx.strokeStyle = '#243a50'; ctx.lineWidth = 1;
  for (let x = 24; x <= 796; x += 92) { ctx.beginPath(); ctx.moveTo(x, 84); ctx.lineTo(x, 536); ctx.stroke(); }
  for (let y = 84; y <= 536; y += 92) { ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(796, y); ctx.stroke(); }
  ctx.fillStyle = '#5a4632'; ctx.fillRect(TAILOR.x, TAILOR.y, TAILOR.w, TAILOR.h);
  ctx.strokeStyle = '#3c2d1e'; ctx.strokeRect(TAILOR.x, TAILOR.y, TAILOR.w, TAILOR.h);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 17px sans-serif';
  ctx.fillText('TAILOR HUT', TAILOR.x + 14, TAILOR.y + 28);
  ctx.font = '14px sans-serif'; ctx.fillText('stolen tunic · rank: sergeant', TAILOR.x + 10, TAILOR.y + 52);
  ctx.fillText('papers · fit · buttons', TAILOR.x + 10, TAILOR.y + 72);
  for (const c of CRATES) {
    ctx.fillStyle = '#8a6a42'; ctx.fillRect(c.x, c.y, c.w, c.h);
    ctx.strokeStyle = '#6e5433'; ctx.lineWidth = 3; ctx.strokeRect(c.x, c.y, c.w, c.h);
    ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + c.w, c.y + c.h); ctx.stroke();
  }
  ctx.fillStyle = '#37d67a'; ctx.fillRect(EXIT.x, EXIT.y, EXIT.w, EXIT.h);
  ctx.fillStyle = '#062a1a'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('EXIT', EXIT.x + EXIT.w / 2, EXIT.y + EXIT.h / 2 + 6);
  ctx.save(); ctx.beginPath(); ctx.rect(24, 84, 772, 452); ctx.clip();
  for (const g of state.guards) drawGuard(ctx, g);
  drawGuard(ctx, state.captain);
  const p = state.player;
  ctx.beginPath(); ctx.arc(p.x, p.y, 21, 0, 7);
  ctx.strokeStyle = '#37d67a'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.arc(p.x, p.y, 15, 0, 7);
  ctx.fillStyle = p.disguised ? '#c22f2f' : '#ffe9a8'; ctx.fill();
  ctx.strokeStyle = '#101820'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = p.disguised ? '#fff' : '#101820'; ctx.font = 'bold 11px sans-serif';
  ctx.fillText('YOU', p.x, p.y + 4);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = 'bold 19px sans-serif';
  ctx.fillText('NEXT MOVE', 816, 104);
  MOVES.forEach((m, i) => {
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`${m.key} ${m.name}`, 816, 136 + i * 52);
    ctx.fillStyle = '#c8d2e1'; ctx.font = '14px sans-serif';
    ctx.fillText(m.note, 816, 156 + i * 52);
  });
  ctx.fillStyle = '#37d67a'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText(state.railNote, 816, 368);
  ctx.fillStyle = '#c8d2e1'; ctx.font = '14px sans-serif';
  ctx.fillText('disguise cools behind cover:', 816, 404);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 17px sans-serif';
  ctx.fillText(state.coolNote, 816, 430);
  ctx.fillStyle = '#a0afc3'; ctx.font = '13px sans-serif';
  ctx.fillText(state.logLine, 816, 468);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 18px sans-serif';
  ctx.fillText(`Ground ${state.ground}/512 · 1,536 guards · 1,536 medals · cash $${state.cash} · WASD + F uniform`, 24, 568);
  ctx.fillStyle = '#f5c04e'; ctx.font = 'bold 17px sans-serif';
  ctx.fillText('Rule: disguised = saluted far, inspected near · VOSS inspects at any range · caught = lose all', 24, 600);
}
