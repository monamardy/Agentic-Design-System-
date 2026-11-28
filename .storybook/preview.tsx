import type { Preview } from '@storybook/react-vite';
import { useEffect } from 'react';
// The same CSS the app uses, made from the tokens.
import '../build/css/tokens.css';
import '../build/css/tokens.dark.css';
import '../src/pages/pages.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Light or Dark',
      toolbar: { title: 'Theme', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      const dark = context.globals.theme === 'dark';
      useEffect(() => {
        if (dark) document.documentElement.dataset.theme = 'dark';
        else delete document.documentElement.dataset.theme;
      }, [dark]);
      return (
        <div className="page">
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
  },
};

export default preview;
