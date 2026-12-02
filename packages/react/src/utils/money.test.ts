import { describe, it, expect } from 'vitest';
import { currencySymbol, formatForDisplay, formatForEditing, fractionDigits, moneyFormatter, parseMoney } from './money.js';

describe('parseMoney', () => {
  it.each([
    ['1,234.56', 'USD', 'en-US', 1234.56],
    ['1234.5', 'USD', 'en-US', 1234.5],
    ['$ 1,234.56', 'USD', 'en-US', 1234.56],
    ['-12.50', 'USD', 'en-US', -12.5],
    ['−7', 'USD', 'en-US', -7],
    ['1.234,56', 'EUR', 'de-DE', 1234.56],
    ['1 234,5', 'EUR', 'fr-FR', 1234.5],
    ['12.345', 'USD', 'en-US', 12.35], // rounded to the currency's 2 digits
    ['1,999', 'JPY', 'ja-JP', 1999], // JPY has no minor unit
    ['0', 'USD', 'en-US', 0],
  ])('%s (%s, %s) → %s', (text, currency, locale, expected) => {
    expect(parseMoney(text, currency, locale)).toBe(expected);
  });

  // #634: Arabic narrow symbols contain "." and de-AT groups currency with "." but plain numbers with a space.
  it.each([
    ['12.50 ر.س.', 'SAR', 'ar-SA', 12.5],
    ['١٢٫٥٠ ر.س.', 'SAR', 'ar-SA', 12.5],
    ['1,234.50 د.إ.\u200f', 'AED', 'ar-AE', 1234.5],
    ['د.إ. 12.5', 'AED', 'ar-AE', 12.5],
    ['12.5 د.إ', 'AED', 'ar-AE', 12.5], // symbol typed without its last dot
    ['١٢٫٥٠٠ د.ك.', 'KWD', 'ar-EG', 12.5],
    ['1.234,50', 'EUR', 'de-AT', 1234.5],
    ['€ 1.234,50', 'EUR', 'de-AT', 1234.5],
    ['1.234', 'EUR', 'de-AT', 1234],
    ['1.234', 'JPY', 'de-AT', 1234],
    ['1\u00a0234,50', 'EUR', 'de-AT', 1234.5],
    ['1 234,5', 'EUR', 'de-AT', 1234.5],
    ["1'234.50", 'CHF', 'de-CH', 1234.5],
    ['1’234.50', 'CHF', 'de-CH', 1234.5],
    ['CHF 1’234.50', 'CHF', 'de-CH', 1234.5],
  ])('%s (%s, %s) → %s', (text, currency, locale, expected) => {
    expect(parseMoney(text, currency, locale)).toBe(expected);
  });

  it.each([
    ['SAR', 'ar-SA', 12.5],
    ['AED', 'ar-AE', 1234.5],
    ['KWD', 'ar-EG', 12.5],
    ['KWD', 'ar-KW', -1234.567],
    ['EUR', 'de-AT', 1234.5],
    ['EUR', 'de-AT', -98765.43],
    ['CHF', 'de-CH', 1234.5],
    ['EUR', 'fr-FR', 1234.5],
    ['EUR', 'de-DE', 1234.5],
    ['USD', 'en-US', -1234.56],
    ['INR', 'en-IN', 1234567.89],
    ['JPY', 'ja-JP', 1234],
  ])('reads back moneyFormatter output (%s, %s, %s)', (currency, locale, value) => {
    expect(parseMoney(moneyFormatter(currency, locale).format(value), currency, locale)).toBe(value);
  });

  it.each(['', '   ', 'abc', '-', '1.2.3'])('rejects %j', (text) => {
    expect(parseMoney(text, 'USD', 'en-US')).toBeNull();
  });
});

describe('formatting', () => {
  it('uses the currency minor unit', () => {
    expect(fractionDigits('USD', 'en-US')).toBe(2);
    expect(fractionDigits('JPY', 'ja-JP')).toBe(0);
    expect(formatForDisplay(1234.5, 'USD', 'en-US')).toBe('1,234.50');
    expect(formatForDisplay(1234.5, 'EUR', 'de-DE')).toBe('1.234,50');
  });

  it('edits without grouping and round-trips through parseMoney', () => {
    expect(formatForEditing(1234.5, 'EUR', 'de-DE')).toBe('1234,5');
    expect(parseMoney(formatForEditing(1234.5, 'EUR', 'de-DE'), 'EUR', 'de-DE')).toBe(1234.5);
    expect(parseMoney(formatForDisplay(-98765.43, 'USD', 'en-US'), 'USD', 'en-US')).toBe(-98765.43);
  });

  it('finds the narrow symbol', () => {
    expect(currencySymbol('USD', 'en-US')).toBe('$');
    expect(currencySymbol('EUR', 'de-DE')).toBe('€');
  });
});
