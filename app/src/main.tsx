import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {App} from './App';
import '../../design/tokens.css'; // shared design system (single source of truth)
import './app.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
