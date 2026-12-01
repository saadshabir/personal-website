// Adapted from Andreas Gysin (ertdfgcvb), “Doom Flame”, in play.core v1.
// The original and this adaptation are available under Apache-2.0.
// See public/licenses/doom-flame.txt and https://github.com/ertdfgcvb/play.core/blob/v1/src/programs/demos/doom_flame.js.

const GLYPHS = "...::/\\/\\/\\+=*abcdef01XYZ#";
const NOISE_SIZE = 256;
const glyphCodes = Uint8Array.from({ length: 256 }, (_, heat) =>
  heat === 0 ? 32 : GLYPHS.charCodeAt(Math.min(heat, GLYPHS.length - 1)),
);
const decoder = new TextDecoder();

function createValueNoise() {
  const values = Array.from({ length: NOISE_SIZE }, () => Math.random());
  const permutation = Uint8Array.from({ length: NOISE_SIZE }, (_, index) => index);

  for (let index = NOISE_SIZE - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [permutation[index], permutation[other]] = [permutation[other], permutation[index]];
  }

  const sample = (x: number, y: number) =>
    values[permutation[(permutation[x % NOISE_SIZE] + y) % NOISE_SIZE]];
  const smooth = (value: number) => value * value * (3 - 2 * value);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  return (x: number, y: number) => {
    const left = Math.floor(x);
    const top = Math.floor(y);
    const u = smooth(x - left);
    const v = smooth(y - top);
    return mix(
      mix(sample(left, top), sample(left + 1, top), u),
      mix(sample(left, top + 1), sample(left + 1, top + 1), u),
      v,
    );
  };
}

export function createFlame(columns: number, rows: number) {
  return {
    columns, rows,
    heat: new Uint8Array(columns * rows),
    // Leave a newline between rows. Only glyph positions change from frame to frame.
    frame: new Uint8Array((columns + 1) * rows - 1).fill(10),
    noise: createValueNoise(),
  };
}

export function stepFlame(
  { columns, rows, heat, noise }: ReturnType<typeof createFlame>,
  ignited: boolean,
  time: number,
) {
  const floorOffset = (rows - 1) * columns;

  if (ignited) {
    for (let column = 0; column < columns; column++) {
      const cell = floorOffset + column;
      heat[cell] = Math.min(Math.floor(5 + 35 * noise(column * 0.05, time * 0.0015)), heat[cell] + 2);
    }
  }

  // Lift heat one row, with random sideways drift and cooling as it rises.
  for (let y = 0; y < rows; y++) {
    const row = y * columns;
    const below = Math.min(row + columns, floorOffset);
    for (let x = 0; x < columns; x++) {
      const drift = Math.floor(Math.random() * 3) - 1;
      const destination = row + Math.max(0, Math.min(columns - 1, x + drift));
      heat[destination] = Math.max(0, heat[below + x] - Math.floor(Math.random() * 3));
    }
  }
}

export function renderFlame({ columns, rows, heat, frame }: ReturnType<typeof createFlame>) {
  let hasHeat = false;

  for (let y = 0; y < rows; y++) {
    const row = y * columns;
    for (let x = 0; x < columns; x++) {
      const intensity = heat[row + x];
      if (intensity) hasHeat = true;
      frame[row + y + x] = glyphCodes[intensity];
    }
  }

  return hasHeat ? decoder.decode(frame) : "";
}
