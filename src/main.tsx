import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './catalogue';
import { App } from './app/App';
import './app/app.css';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
