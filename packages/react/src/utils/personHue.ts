// 13.0: a stable 1–8 hue per person, the same on web and native (@nexub/react-native personHue).
// FNV-1a 32-bit over the UTF-8 bytes of the id (TextEncoder; lone surrogates become U+FFFD),
// then (hash % 8) + 1.

export type PersonHue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/**
 * The person hue (1–8) for an id: use `--color-person-N-container` / `--color-on-person-N-container`.
 * Hash: FNV-1a 32-bit of the UTF-8 bytes of `id`, then `(h % 8) + 1`.
 * Pass a stable id (user id or email), not a display name that can change.
 */
export function personHue(id: string): PersonHue {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(id)) {
    h ^= b;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return ((h % 8) + 1) as PersonHue;
}
