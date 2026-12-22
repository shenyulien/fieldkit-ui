// 檢查 src/tokens/contrast-pairs.ts 列出的所有組合是否達 WCAG AA，不合格就以非 0 結束（給 CI 用）。
import { contrastPairs } from '../src/tokens/contrast-pairs';
import { AA_MINIMUM, contrastRatio } from '../src/utils/contrast';

let failed = 0;

for (const pair of contrastPairs) {
  const ratio = contrastRatio(pair.fg, pair.bg);
  const min = AA_MINIMUM[pair.kind];
  const ok = ratio >= min;
  if (!ok) failed += 1;
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${ratio.toFixed(2).padStart(5)}:1  (需 ${min}:1)  ${pair.name}  ${pair.fg} / ${pair.bg}`,
  );
}

console.log(`\n共 ${contrastPairs.length} 組，${failed} 組不合格`);
if (failed > 0) process.exit(1);
