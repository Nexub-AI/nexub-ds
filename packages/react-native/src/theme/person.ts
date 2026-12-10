// 13.0: person hues. The same id gets the same hue on web and native.

/** One of the eight person hues (1-based, as `--color-person-1` … `-8` on web). */
export type PersonHue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

// UTF-8 by hand: Hermes has no TextEncoder on every React Native version we support.
function forEachUtf8Byte(s: string, fn: (b: number) => void) {
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    // A surrogate pair is one code point; a lone surrogate encodes as U+FFFD, as TextEncoder does.
    if (c >= 0xd800 && c <= 0xdbff) {
      const next = i + 1 < s.length ? s.charCodeAt(i + 1) : 0;
      if (next >= 0xdc00 && next <= 0xdfff) {
        c = 0x10000 + ((c - 0xd800) << 10) + (next - 0xdc00);
        i++;
      } else c = 0xfffd;
    } else if (c >= 0xdc00 && c <= 0xdfff) c = 0xfffd;
    if (c < 0x80) fn(c);
    else if (c < 0x800) {
      fn(0xc0 | (c >> 6));
      fn(0x80 | (c & 0x3f));
    } else if (c < 0x10000) {
      fn(0xe0 | (c >> 12));
      fn(0x80 | ((c >> 6) & 0x3f));
      fn(0x80 | (c & 0x3f));
    } else {
      fn(0xf0 | (c >> 18));
      fn(0x80 | ((c >> 12) & 0x3f));
      fn(0x80 | ((c >> 6) & 0x3f));
      fn(0x80 | (c & 0x3f));
    }
  }
}

/**
 * The person hue (1–8) for a stable id (user id, email): FNV-1a 32-bit over the
 * id's UTF-8 bytes, mod 8. The web `personHue` runs the same algorithm, so a
 * person keeps their colour across platforms. Pass an id, not a display name,
 * so renaming someone doesn't recolour them.
 */
export function personHue(id: string): PersonHue {
  let h = 0x811c9dc5;
  forEachUtf8Byte(id, (b) => {
    h ^= b;
    h = Math.imul(h, 0x01000193) >>> 0;
  });
  return ((h % 8) + 1) as PersonHue;
}
