/** A thread wound around round keys: straight tangents joined by arcs. */
export interface Turn {
  x: number;
  y: number;
  /** Distance from the centre; 0 is a loose end. */
  r: number;
  /** Clockwise on screen when true. */
  cw?: boolean;
}

const TAU = Math.PI * 2;
const n = (value: number) => Number(value.toFixed(2));

/** The angle of the normal at which the thread leaves `a` and reaches `b`. */
function normal(a: Turn, b: Turn) {
  const signed = (turn: Turn) => (turn.cw ? turn.r : -turn.r);
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  return Math.atan2(dy, dx) - Math.acos((signed(a) - signed(b)) / Math.hypot(dx, dy));
}

function point(turn: Turn, angle: number) {
  const r = turn.cw ? turn.r : -turn.r;
  return `${n(turn.x + r * Math.cos(angle))} ${n(turn.y + r * Math.sin(angle))}`;
}

function arc(turn: Turn, from: number, to: number) {
  if (turn.r === 0) return '';
  const sweep = (((turn.cw ? to - from : from - to) % TAU) + TAU) % TAU;
  return `A${turn.r} ${turn.r} 0 ${sweep > Math.PI ? 1 : 0} ${turn.cw ? 1 : 0} ${point(turn, to)}`;
}

/** An open thread from the first turn to the last, which are its loose ends. */
export function thread(turns: Turn[]) {
  const angles = turns.slice(1).map((turn, i) => normal(turns[i], turn));
  return turns
    .slice(1)
    .map((turn, i) => (i === 0 ? `M${point(turns[0], angles[0])}` : arc(turns[i], angles[i - 1], angles[i])) + `L${point(turn, angles[i])}`)
    .join('');
}

/** A closed loop around all the turns. */
export function loop(turns: Turn[]) {
  const angles = turns.map((turn, i) => normal(turn, turns[(i + 1) % turns.length]));
  return (
    `M${point(turns[0], angles[0])}` +
    turns
      .map((_, i) => {
        const next = (i + 1) % turns.length;
        return `L${point(turns[next], angles[i])}${arc(turns[next], angles[i], angles[next])}`;
      })
      .join('') +
    'Z'
  );
}
