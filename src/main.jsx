import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App lang={window.location.pathname.startsWith("/en") ? "en" : "fr"} />
  </React.StrictMode>
);
