import React from 'react';
import { createRoot } from 'react-dom/client';
import TodoList from './app.jsx';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('No element with id "root" found in index.html');

createRoot(rootEl).render(
  <React.StrictMode>
    <TodoList />
  </React.StrictMode>
);
