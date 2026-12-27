/**
 * Exact, bug-proof SVG path generators for circles and ellipses centered at (cx, cy).
 */
export function circlePath(cx: number, cy: number, r: number): string {
  const d = r * 2;
  return `M ${cx} ${cy - r} a ${r} ${r} 0 1 1 0 ${d} a ${r} ${r} 0 1 1 0 ${-d} Z`;
}

export function ellipsePath(cx: number, cy: number, rx: number, ry: number): string {
  const dy = ry * 2;
  return `M ${cx} ${cy - ry} a ${rx} ${ry} 0 1 1 0 ${dy} a ${rx} ${ry} 0 1 1 0 ${-dy} Z`;
}
