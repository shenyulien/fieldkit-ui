import type { Preview } from '@storybook/react-vite';
import '../src/styles/base.css';

const preview: Preview = {
  parameters: {
    layout: 'padded',
    backgrounds: {
      options: {
        page: { name: 'Page（surface.page）', value: '#f8fafc' },
        card: { name: 'Card（surface.card）', value: '#ffffff' },
      },
    },
    a11y: {
      // 'error'：a11y 違規會讓 story 測試失敗，不只是警告
      test: 'error',
    },
  },
  initialGlobals: {
    backgrounds: { value: 'page' },
  },
};

export default preview;
