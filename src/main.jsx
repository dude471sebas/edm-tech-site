import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const path = window.location.pathname;
const lang = path.startsWith("/en") ? "en" : "fr";
const page = path.includes("/veille") || path.includes("/brief") ? "pitstop" : "home";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App lang={lang} page={page} />
  </React.StrictMode>
);
