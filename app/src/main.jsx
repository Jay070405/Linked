import React from 'react';
import { createRoot } from 'react-dom/client';
import './v16.css';
import App from './App';
import BackgroundMusic from './components/BackgroundMusic';
import siteTouches from './components/site-touches';
siteTouches();
createRoot(document.getElementById('root')).render(<BackgroundMusic><App /></BackgroundMusic>);
