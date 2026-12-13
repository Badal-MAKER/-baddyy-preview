import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './app/app.css';
// Слой интерфейса опубликованной сборки (main: index.html <style>, brand/catalogue-view/workspace.css, start.js).
import './workspace/main-overrides.css';
import './workspace/brand.css';
import './workspace/catalogue-view.css';
import './workspace/home-how.css';
import './workspace/site-footer.css';
import './workspace/workspace.css';
import './workspace/project-guidance.js';
import './workspace/project-archive-ui.js';
import { mountWorkspace } from './workspace/workspace.js';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
mountWorkspace();

