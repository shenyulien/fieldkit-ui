import type { Meta, StoryObj } from '@storybook/react-vite';
import { contrastPairs, statusColors, statusNames } from '../tokens/contrast-pairs';
import * as tokens from '../tokens/tokens.js';
import { AA_MINIMUM, contrastRatio } from '../utils/contrast';
import styles from './Foundations.module.css';

const meta: Meta = {
  title: 'Foundations/Colors',
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj;

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className={styles.swatch}>
      <div className={styles.chip} style={{ background: value }} />
      <div className={styles.swatchName}>{name}</div>
      <code className={styles.swatchValue}>{value}</code>
    </div>
  );
}

const colorEntries = Object.entries(tokens).filter(
  (entry): entry is [string, string] => typeof entry[1] === 'string' && entry[0].startsWith('Color'),
);

function group(prefix: string) {
  return colorEntries.filter(([key]) => key.startsWith(prefix));
}

export const Primitive: Story = {
  render: () => (
    <section>
      <h2 className={styles.heading}>Primitive</h2>
      <p className={styles.lead}>原始色票，元件不直接引用；要用請透過 semantic token。</p>
      <div className={styles.grid}>
        {colorEntries
          .filter(([key]) => !/^Color(Text|Surface|Border|Focus|Action|Status)/.test(key))
          .map(([key, value]) => (
            <Swatch key={key} name={key} value={value} />
          ))}
      </div>
    </section>
  ),
};

export const Semantic: Story = {
  render: () => (
    <section>
      {(['ColorText', 'ColorSurface', 'ColorBorder', 'ColorAction'] as const).map((prefix) => (
        <div key={prefix}>
          <h2 className={styles.heading}>{prefix.replace('Color', '')}</h2>
          <div className={styles.grid}>
            {group(prefix).map(([key, value]) => (
              <Swatch key={key} name={key} value={value} />
            ))}
          </div>
        </div>
      ))}
    </section>
  ),
};

const statusLabels: Record<(typeof statusNames)[number], string> = {
  available: '可出借',
  borrowed: '借出中',
  returned: '已歸還（待確認）',
  overdue: '逾期未歸還',
  abnormal: '設備異常',
  retired: '已報廢',
};

export const Status: Story = {
  render: () => (
    <section>
      <h2 className={styles.heading}>Status</h2>
      <p className={styles.lead}>設備狀態的語意色，每組 fg／bg 都通過 WCAG AA 4.5:1。</p>
      <div className={styles.statusRow}>
        {statusNames.map((s) => (
          <span key={s} className={styles.badge} style={{ background: statusColors[s].bg, color: statusColors[s].fg }}>
            {statusLabels[s]}
          </span>
        ))}
      </div>
    </section>
  ),
};

export const ContrastReport: Story = {
  name: 'Contrast report',
  render: () => (
    <section>
      <h2 className={styles.heading}>WCAG AA 對比檢查</h2>
      <p className={styles.lead}>
        與 <code>npm run check:contrast</code> 使用同一份清單；CI 會擋下不合格的組合。
      </p>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">範例</th>
            <th scope="col">組合</th>
            <th scope="col">對比</th>
            <th scope="col">門檻</th>
            <th scope="col">結果</th>
          </tr>
        </thead>
        <tbody>
          {contrastPairs.map((p) => {
            const ratio = contrastRatio(p.fg, p.bg);
            const min = AA_MINIMUM[p.kind];
            const ok = ratio >= min;
            return (
              <tr key={p.name}>
                <td>
                  {p.kind === 'text' ? (
                    <span className={styles.sample} style={{ color: p.fg, background: p.bg }}>
                      文字 Aa
                    </span>
                  ) : (
                    <span className={styles.sample} style={{ background: p.bg, boxShadow: `inset 0 0 0 2px ${p.fg}` }}>
                      &nbsp;
                    </span>
                  )}
                </td>
                <td>{p.name}</td>
                <td>{ratio.toFixed(2)}:1</td>
                <td>{min}:1</td>
                <td>{ok ? 'PASS' : 'FAIL'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  ),
};
