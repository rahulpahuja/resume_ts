import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {createRoot} from 'react-dom/client';
import {defineTheme, Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from './astryx-themes';
import App from './App';
import './app.css';

const theme = defineTheme({
  name: 'store-tools',
  extends: themes[defaultThemeSlug],
  tokens: {
    '--color-accent': '#4f35e8',
    '--color-on-accent': '#ffffff',
    '--color-accent-muted': '#eeebff',
    '--color-background-body': '#fbfaf7',
  },
});

createRoot(document.getElementById('root')!).render(<Theme theme={theme} mode="light"><App /></Theme>);
