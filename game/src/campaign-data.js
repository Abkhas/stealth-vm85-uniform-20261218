// THE STOLEN UNIFORM — campaign data: 512 parade grounds, each with
// three named patrols plus a captain who inspects faces up close.
// 24 uniform ranks, 18 inspection drills, 12 tailor patterns and a
// guard bestiary feed the almanac; medals are awarded per ground.
export const GROUNDS = 512;
export const GUARDS_PER_GROUND = 3;
export const TOTAL_GUARDS = GROUNDS * GUARDS_PER_GROUND; // 1,536
export const TOTAL_MEDALS = GROUNDS * 3; // 1,536
export const RANKS = ['private','lance','corporal','sergeant','colour-sergeant',
  'ensign','lieutenant','captain','major','colonel','brigadier','general'];
export const DRILLS = ['face check','button count','boot shine','salute angle',
  'password','regiment song','marching step','cap badge','glove seam',
  'belt buckle','collar stud','sleeve stripe','medal order','haircut',
  'accent','handshake','parade turn','drill call'];
export const COVER_KINDS = ['crate stack','drum wagon','flag stand','tent row',
  'cannon limber','water cart','bandstand','stable door','hay bale',
  'notice board','fountain rim','hedge','archway','barrel run','sentry box',
  'uniform rack','tailor cart','pay wagon','bell post','gate pillar'];
export const GUARD_NAMES = ['MIRA','JUNIPER','OSKAR','PETRA','HALE','TOMAS',
  'BRUNO','CELIA','DORIAN','ELSA','FELIX','GRETA'];
export const CAPTAIN = 'CAPTAIN VOSS';
export const EXIT = { x: 724, y: 118, w: 56, h: 84 };
export const CRATES = [
  { x: 196, y: 214, w: 104, h: 60 }, { x: 412, y: 336, w: 124, h: 60 },
  { x: 584, y: 196, w: 96, h: 92 }, { x: 306, y: 456, w: 132, h: 54 },
  { x: 652, y: 436, w: 96, h: 60 }, { x: 120, y: 356, w: 88, h: 54 },
];
export const TAILOR = { x: 96, y: 104, w: 132, h: 84 };
export function groundSeed(ground) { return (ground * 2654435761) >>> 0; }
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function makeGround(ground) {
  const rnd = mulberry(groundSeed(ground));
  const guards = [];
  for (let i = 0; i < GUARDS_PER_GROUND; i++) {
    guards.push({
      name: GUARD_NAMES[Math.floor(rnd() * GUARD_NAMES.length)],
      x: 260 + rnd() * 420, y: 180 + rnd() * 300,
      facing: rnd() * Math.PI * 2, turn: 0.25 + rnd() * 0.35,
      phase: rnd() * Math.PI * 2, suspicion: 0, state: 'PATROL',
    });
  }
  return { ground, guards,
    captain: { name: CAPTAIN, x: 646, y: 336, facing: 2.9, turn: 0.4,
      phase: 1.2, suspicion: 0, state: 'PATROL', boss: true } };
}
