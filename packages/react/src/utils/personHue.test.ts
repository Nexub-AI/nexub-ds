import { describe, expect, it } from 'vitest';
import { personHue } from './personHue.js';

const reference = (id: string) => {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(id)) {
    h ^= b;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return (h % 8) + 1;
};

describe('personHue', () => {
  // Shared with @nexub/react-native: both platforms must return these.
  it.each([
    ['', 6],
    ['a', 5],
    ['alice@nexub.com', 5],
    ['user_123', 2],
  ])('personHue(%j) is %i', (id, hue) => {
    expect(personHue(id)).toBe(hue);
  });

  it('hashes UTF-8 bytes, as TextEncoder encodes them', () => {
    for (const id of ['é', 'Zoë', '李雷', '👩🏽‍💻 dev', 'x\ud800y', '\udc00']) {
      expect(personHue(id)).toBe(reference(id));
    }
  });

  it('is always 1 to 8', () => {
    for (let i = 0; i < 500; i++) {
      const hue = personHue(`user-${i}`);
      expect(hue).toBeGreaterThanOrEqual(1);
      expect(hue).toBeLessThanOrEqual(8);
    }
  });
});
