import React, { createContext, useState } from 'react';

export const FantasyContext = createContext();

export const FantasyProvider = ({ children }) => {
  const [fantasy, setFantasy] = useState('');
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');

  const updateFantasy = (point_b, point_c) => {
    setFantasy({ pointB: point_b, pointC: point_c });
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'pl' : 'en');
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const value = {
    fantasy,
    updateFantasy,
    language,
    toggleLanguage,
    theme,
    toggleTheme
  };

  return (
    <FantasyContext.Provider value={value}>
      {children}
    </FantasyContext.Provider>
  );
};
