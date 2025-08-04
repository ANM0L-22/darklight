import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.body.className = darkMode ? "dark-mode" : "light-mode";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="app">
      <div className="toggle-container">
        <span>{darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</span>
        <label className="switch">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          <span className="slider round"></span>
        </label>
      </div>
      <h1>Welcome to the {darkMode ? "Dark" : "Light"} Side</h1>
      <p>This is a sleek and responsive theme toggle example.</p>
    </div>
  );
}

export default App;
