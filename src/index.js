import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter  } from 'react-router-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { HelmetProvider } from "react-helmet-async";

// Google Analytics 4
const GA_MEASUREMENT_ID = 'G-9CQ7F659X5';

window.dataLayer = window.dataLayer || [];

function gtag() {
  window.dataLayer.push(arguments);
}

window.gtag = gtag;

gtag('js', new Date());
gtag('config', GA_MEASUREMENT_ID);



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  
  <HelmetProvider>
  <HashRouter >
    <App />
  </HashRouter >
  </HelmetProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
