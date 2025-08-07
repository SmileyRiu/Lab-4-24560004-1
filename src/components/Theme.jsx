import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

export default function Theme({ children }) {
  const themes = {
    light: {
      name: 'light',
      background: '#ffffff',
      text: '#000000',
      border: '#ccc',
      buttonBg: '#333333',
      buttonText: '#ffffff',
    },
    dark: {
      name: 'dark',
      background: '#333333',
      text: '#ffffff',
      border: '#555',
      buttonBg: '#ffffff',
      buttonText: '#333333',
    },
  };

  const [themeName, setThemeName] = useState('light');
  const theme = themes[themeName];

  const toggleTheme = () => {
    setThemeName(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme.background,
          color: theme.text,
          minHeight: '100vh',
          transition: 'all 0.3s ease',
          margin: '20px auto',      
          textAlign: 'center',
          border: '1px solid #ddd',  
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      >
        <div style={{ textAlign: 'right' }}>
          <button
            onClick={toggleTheme}
            style={{
              padding: '10px',
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginBottom: '10px',
            }}
          >
            Switch to {theme.name === 'light' ? 'Dark' : 'Light'} Theme
          </button>
        </div>

        {children}
      </div>
    </ThemeContext.Provider>
  );
}
