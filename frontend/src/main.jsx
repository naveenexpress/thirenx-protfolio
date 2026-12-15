import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: '#0b1228',
          color: '#f1f5f9',
          border: '1px solid rgba(51, 65, 85, 0.8)',
        },
      }}
    />
  </React.StrictMode>
);
