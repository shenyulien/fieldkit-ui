// 必須達到 WCAG AA 的前景／背景組合。新增狀態色或元件 token 時要一起加進來，
// CI 會跑 npm run check:contrast 擋住不合格的組合。
import * as t from './tokens.js';
import type { ContrastKind } from '../utils/contrast';

export interface ContrastPair {
  name: string;
  fg: string;
  bg: string;
  kind: ContrastKind;
}

const surfaces = {
  page: t.ColorSurfacePage,
  card: t.ColorSurfaceCard,
  subtle: t.ColorSurfaceSubtle,
};

const textOnSurfaces: ContrastPair[] = (
  [
    ['text.primary', t.ColorTextPrimary],
    ['text.secondary', t.ColorTextSecondary],
    ['text.link', t.ColorTextLink],
    ['text.danger', t.ColorTextDanger],
  ] as const
).flatMap(([name, fg]) =>
  Object.entries(surfaces).map(([surface, bg]) => ({
    name: `${name} on surface.${surface}`,
    fg,
    bg,
    kind: 'text' as const,
  })),
);

export const statusNames = ['available', 'borrowed', 'returned', 'overdue', 'abnormal', 'retired'] as const;
export type StatusName = (typeof statusNames)[number];

export const statusColors: Record<StatusName, { bg: string; fg: string }> = {
  available: { bg: t.ColorStatusAvailableBg, fg: t.ColorStatusAvailableFg },
  borrowed: { bg: t.ColorStatusBorrowedBg, fg: t.ColorStatusBorrowedFg },
  returned: { bg: t.ColorStatusReturnedBg, fg: t.ColorStatusReturnedFg },
  overdue: { bg: t.ColorStatusOverdueBg, fg: t.ColorStatusOverdueFg },
  abnormal: { bg: t.ColorStatusAbnormalBg, fg: t.ColorStatusAbnormalFg },
  retired: { bg: t.ColorStatusRetiredBg, fg: t.ColorStatusRetiredFg },
};

const statusPairs: ContrastPair[] = statusNames.map((s) => ({
  name: `status.${s}.fg on status.${s}.bg`,
  fg: statusColors[s].fg,
  bg: statusColors[s].bg,
  kind: 'text',
}));

const actionPairs: ContrastPair[] = [
  { name: 'action.primary.fg on bg', fg: t.ColorActionPrimaryFg, bg: t.ColorActionPrimaryBg, kind: 'text' },
  { name: 'action.primary.fg on bg-hover', fg: t.ColorActionPrimaryFg, bg: t.ColorActionPrimaryBgHover, kind: 'text' },
  { name: 'action.primary.fg on bg-active', fg: t.ColorActionPrimaryFg, bg: t.ColorActionPrimaryBgActive, kind: 'text' },
  { name: 'chip.fg on chip.bg', fg: t.ChipFg, bg: t.ChipBg, kind: 'text' },
  { name: 'chip.fg-active on chip.bg-active', fg: t.ChipFgActive, bg: t.ChipBgActive, kind: 'text' },
];

const uiPairs: ContrastPair[] = [
  { name: 'border.control on surface.card', fg: t.ColorBorderControl, bg: t.ColorSurfaceCard, kind: 'ui' },
  { name: 'border.control on surface.page', fg: t.ColorBorderControl, bg: t.ColorSurfacePage, kind: 'ui' },
  { name: 'focus.ring on surface.card', fg: t.ColorFocusRing, bg: t.ColorSurfaceCard, kind: 'ui' },
  { name: 'focus.ring on surface.page', fg: t.ColorFocusRing, bg: t.ColorSurfacePage, kind: 'ui' },
];

export const contrastPairs: ContrastPair[] = [...textOnSurfaces, ...statusPairs, ...actionPairs, ...uiPairs];
