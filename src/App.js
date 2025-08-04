import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  return (
    <div className="app-container">
      <h1>{darkMode ? 'Dark Mode' : 'Light Mode'} Enabled</h1>
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
  );
}

export default App;
