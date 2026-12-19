import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// createRoot() React app ka browser DOM entry point select karta hai.
// document.getElementById("root") index.html ke <div id="root"> ko pakadta hai.
createRoot(document.getElementById("root")).render(
  // StrictMode development mein extra checks aur effect lifecycle verification deta hai.
  // App hi application ka main parent component hai jo baaki saare components ko render karta hai.
  <StrictMode>
    <App />
  </StrictMode>,
);
