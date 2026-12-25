/** Below this length the arrows cancel out: two phones within about 2° of opposite each other. */
const NO_MIDDLE = 0.02;

/**
 * The middle of some hues on the colour circle, in degrees. Every hue is an arrow from the centre;
 * the middle is where the sum of the arrows points. Null when the arrows cancel out (0° and 180°,
 * or 0°, 120° and 240°): then no hue is closer to the middle than any other.
 */
export function middleHue(hues: number[]): number | null {
  if (hues.length === 0) return null;
  let x = 0;
  let y = 0;
  for (const hue of hues) {
    x += Math.cos((hue * Math.PI) / 180);
    y += Math.sin((hue * Math.PI) / 180);
  }
  if (Math.hypot(x, y) / hues.length < NO_MIDDLE) return null;
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}
