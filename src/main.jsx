// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ContextProvider from './context/ContextProvider';
import './index.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root <div id="root"> not found in index.html');
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <ContextProvider>
        <App />
      </ContextProvider>
    </BrowserRouter>
  </StrictMode>
);
