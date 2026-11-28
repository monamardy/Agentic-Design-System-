import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Our CSS, made from the tokens by `npm run tokens`. Imported, never copied.
import '../build/css/tokens.css';
import '../build/css/tokens.dark.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
