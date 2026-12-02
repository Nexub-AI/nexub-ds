// Locale-aware money formatting and parsing for Amount / MoneyInput.
// Everything goes through Intl.NumberFormat; no hand-rolled separators.
// Hermes on iOS has format() but not every Intl method (resolvedOptions,
// formatToParts), so each read has a fallback that derives the same fact from
// format() output. Browsers and Hermes on Android take the first branch.

/** The part of `n` formatted by `fmt` that has `type`, from formatToParts or format(). */
function part(fmt: Intl.NumberFormat, n: number, type: 'decimal' | 'group'): string | undefined {
  if (typeof fmt.formatToParts === 'function') return fmt.formatToParts(n).find((p) => p.type === type)?.value;
  // The separator is the non-digit run between digits: 1.1 → ".", 10000 → ",".
  return /\p{Nd}([^\p{Nd}]+)\p{Nd}/u.exec(fmt.format(n))?.[1];
}

export function moneyFormatter(currency: string, locale?: string, options: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'narrowSymbol', ...options });
}

/** The currency's fraction digits for this locale (JPY 0, USD 2, KWD 3). */
export function fractionDigits(currency: string, locale?: string): number {
  const fmt = moneyFormatter(currency, locale);
  if (typeof fmt.resolvedOptions === 'function') return fmt.resolvedOptions().maximumFractionDigits ?? 2;
  // "$0.00" → 2, "¥0" → 0, "KWD 0.000" → 3: the digit run after the first one.
  const runs = fmt.format(0).match(/\p{Nd}+/gu) ?? [];
  return runs.length > 1 ? runs[runs.length - 1]!.length : 0;
}

/** The narrow symbol on its own, e.g. "$", "€", "₹". */
export function currencySymbol(currency: string, locale?: string): string {
  const fmt = moneyFormatter(currency, locale);
  if (typeof fmt.formatToParts === 'function')
    return fmt.formatToParts(0).find((p) => p.type === 'currency')?.value ?? currency;
  const symbol = fmt.format(0).replace(/[\p{Nd}\s.,\u00a0\u202f\u066b\u066c'’-]/gu, '');
  return symbol || currency;
}

/** Plain number text for editing: locale decimal separator, no grouping, no symbol. */
export function formatForEditing(value: number, currency: string, locale?: string): string {
  return new Intl.NumberFormat(locale, {
    useGrouping: false,
    maximumFractionDigits: fractionDigits(currency, locale),
  }).format(value);
}

/** Display text: grouping and the currency's full fraction digits, no symbol. */
export function formatForDisplay(value: number, currency: string, locale?: string): string {
  const digits = fractionDigits(currency, locale);
  return new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

/**
 * Parses what a person typed into a number, or null when empty/unparseable.
 * The locale's grouping separators (for plain numbers and for currency, which
 * differ in de-AT) are dropped and its decimal separator marks the fraction
 * (so in de-DE "1.234,5" is 1234.5). The currency symbol is ignored, including
 * symbols that contain "." such as ar-SA "ر.س.". Rounds to the currency's
 * fraction digits.
 */
export function parseMoney(text: string, currency: string, locale?: string): number | null {
  const plain = new Intl.NumberFormat(locale);
  const money = moneyFormatter(currency, locale);
  const decimal = part(plain, 1.1, 'decimal') ?? '.';
  const groups = new Set([part(plain, 10000, 'group'), part(money, 10000, 'group')]);
  // The locale's own digits (ar-EG "١٢٣", fa, bn …) read as 0-9: the field shows them, so it must parse them.
  const digits = [...new Intl.NumberFormat(locale, { useGrouping: false }).format(9876543210)].reverse();
  let s = text.trim().split(currencySymbol(currency, locale)).join('');
  // Dots that touch a letter belong to a symbol ("ر.س", "د.إ.", "Rs."), never to the number.
  s = s.replace(/[\p{L}\p{M}]\.+|\.+(?=[\p{L}\p{M}])/gu, '').replace(/[\s\u00a0\u202f]/g, '');
  if (digits[0] !== '0') s = s.replace(/\p{Nd}/gu, (d) => (digits.indexOf(d) < 0 ? d : String(digits.indexOf(d))));
  for (const group of groups) if (group && group !== decimal) s = s.split(group).join('');
  s = s.replace(decimal, '.').replace(/[−–]/g, '-').replace(/[^0-9.-]/g, '');
  const negative = s.startsWith('-');
  s = s.replace(/-/g, '');
  if (!/\d/.test(s) || (s.match(/\./g) ?? []).length > 1) return null;
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  const f = 10 ** fractionDigits(currency, locale);
  return (negative ? -1 : 1) * (Math.round(n * f) / f);
}
