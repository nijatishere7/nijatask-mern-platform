import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { FeedbackProvider } from './context/FeedbackContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { listenForErrors } from './services/errorReport';
import { catchInstallPrompt } from './features/install/useInstallPrompt';

if (import.meta.env.PROD) listenForErrors();
catchInstallPrompt();

// Production only: so the cache does not serve stale code on the dev server
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      {/* The search field takes its value from the URL. In a transition (the default) React puts the old text back first, and the cursor jumps to the end */}
      <BrowserRouter useTransitions={false}>
        <FeedbackProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </FeedbackProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);
