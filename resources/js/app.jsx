import React from 'react';
import { createRoot } from 'react-dom/client';
import Home from './pages/home.jsx';
import '../css/app.css';

createRoot(document.getElementById('app')).render(
    <React.StrictMode>
        <Home />
    </React.StrictMode>
);
