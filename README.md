# fieldkit-ui

給資料密集營運後台（設備租借、派工、案件管理）用的 React + TypeScript Design System。
Token 優先、可存取性內建：所有前景／背景組合都在 CI 檢查 WCAG AA 對比。

## 技術棧

- React 19 + TypeScript（strict）
- Vite
- Style Dictionary：DTCG 格式的 JSON token → CSS 變數＋TS 常數
- CSS Modules
- Storybook（addon-docs、addon-a11y）
- Vitest + Testing Library

## 指令

| 指令 | 用途 |
|---|---|
| `npm run tokens` | 從 `tokens/*.json` 產生 `src/styles/tokens.css`、`src/tokens/tokens.js` |
| `npm run check:contrast` | 檢查所有前景／背景組合是否達 WCAG AA |
| `npm run storybook` | 本機開啟 Storybook（http://localhost:6006） |
| `npm run verify` | token → 對比 → 型別 → 測試，一次跑完 |

## Token 三層架構

```
tokens/
  primitive.json   原始值：色票、間距、圓角、字級（元件不直接引用）
  semantic.json    語意：text.secondary、surface.card、status.overdue…
  component.json   元件：chip.bg-active、badge.radius…
```

規則：元件只能引用 semantic 或 component token，不寫死數值。
換主題（例如深色模式）只要換掉 semantic 層。

## 對比檢查

要達到 AA 的組合都列在 [`src/tokens/contrast-pairs.ts`](src/tokens/contrast-pairs.ts)。
文字需 4.5:1，輸入框外框、焦點框等非文字元件需 3:1（WCAG 1.4.11）。
Storybook 的 **Foundations / Colors / Contrast report** 會顯示同一份清單的檢查結果。

## 元件完成標準

- [ ] Props 型別完整，不用 `any`，樣式變化用 union type
- [ ] hover、`:focus-visible`、active、disabled、loading 狀態齊全
- [ ] 鍵盤可完整操作，ARIA 正確
- [ ] Storybook 有每種樣式與狀態的 story，以及使用說明
- [ ] 至少一個行為測試＋一個 a11y 測試
- [ ] 不寫死數值，全部引用 token
