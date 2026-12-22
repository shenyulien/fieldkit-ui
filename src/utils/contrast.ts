// WCAG 2.x 對比度計算（https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio）

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function parseHex(hex: string): [number, number, number] {
  const digits = /^#?([0-9a-f]{6})$/i.exec(hex.trim())?.[1];
  if (digits === undefined) throw new Error(`不是 6 碼 hex 色碼：${hex}`);
  const n = parseInt(digits, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/** text：一般文字 AA 4.5:1；ui：元件外框、焦點框等非文字 AA 3:1（WCAG 1.4.11） */
export type ContrastKind = 'text' | 'ui';

export const AA_MINIMUM: Record<ContrastKind, number> = { text: 4.5, ui: 3 };

export function passesAA(fg: string, bg: string, kind: ContrastKind = 'text'): boolean {
  return contrastRatio(fg, bg) >= AA_MINIMUM[kind];
}
