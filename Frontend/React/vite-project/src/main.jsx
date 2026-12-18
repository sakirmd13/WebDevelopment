
/*
==========================================================
             REACT APPLICATION ENTRY POINT
==========================================================

File: main.jsx

Purpose:
Ye file React application ko HTML document ke saath
connect karti hai aur App component ko browser mein
render karwati hai.
*/

// ========================================================
// 1. IMPORT REACT STRICT MODE
// ========================================================

// StrictMode React ka development tool hai.

// Ye development ke time potential problems aur
// unsafe patterns ko identify karne mein help karta hai.

// Important:
// StrictMode production build mein extra checks
// perform nahi karta.

import { StrictMode } from "react";


// ========================================================
// 2. IMPORT CREATE ROOT
// ========================================================

// createRoot React DOM ka function hai.

// Iska use HTML document ke kisi DOM element ko
// React application ka root banane ke liye hota hai.

// React 18 se createRoot modern root API hai.

import { createRoot } from "react-dom/client";


// ========================================================
// 3. IMPORT CSS FILE
// ========================================================

// index.css file ko import kar rahe hain.

// Is file mein application ki global CSS likhte hain.
// Jaise: body, html, fonts, colors, margin, etc.

import "./index.css";


// ========================================================
// 4. IMPORT APP COMPONENT
// ========================================================

// App.jsx hamara main/root application component hai.

// Is component ke andar hum apni application ka UI
// develop karte hain.

import App from "./App.jsx";


// ========================================================
// 5. CREATE REACT ROOT
// ========================================================

// document.getElementById("root"):
// HTML document mein id="root" wala element find karta hai.

// createRoot():
// Us HTML element ko React root ke roop mein initialize
// karta hai.

// Important:
// index.html mein id="root" wala element hona chahiye.

const root = createRoot(document.getElementById("root"));


// ========================================================
// 6. RENDER REACT APPLICATION
// ========================================================

// root.render():
// React component ko browser DOM mein render karta hai.

// StrictMode:
// Development ke time additional checks enable karta hai.

// <App />:
// Hamara main application component hai.

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
