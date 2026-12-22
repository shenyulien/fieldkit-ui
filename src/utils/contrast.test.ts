import { describe, expect, it } from 'vitest';
import { contrastRatio, passesAA } from './contrast';

describe('contrastRatio', () => {
  it('黑白對比是 21:1', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
  });

  it('同色對比是 1:1', () => {
    expect(contrastRatio('#1e50bb', '#1e50bb')).toBeCloseTo(1, 5);
  });

  it('前景背景順序不影響結果', () => {
    expect(contrastRatio('#5a6577', '#ffffff')).toBeCloseTo(contrastRatio('#ffffff', '#5a6577'), 10);
  });

  it('不合法色碼會丟錯', () => {
    expect(() => contrastRatio('#fff', '#000000')).toThrow();
  });
});

describe('passesAA', () => {
  it('#767676 在白底剛好達到文字 AA', () => {
    expect(passesAA('#767676', '#ffffff', 'text')).toBe(true);
    expect(passesAA('#777777', '#ffffff', 'text')).toBe(false);
  });

  it('非文字元件只需 3:1', () => {
    expect(passesAA('#868e96', '#ffffff', 'ui')).toBe(true);
    expect(passesAA('#868e96', '#ffffff', 'text')).toBe(false);
  });
});
