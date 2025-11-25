import React, { useContext, useState } from 'react';
import { FantasyContext } from './FantasyContext';
import { translations, themes } from './constants';
import './FirstSet.css';

const FirstSet = () => {
  const { fantasy, updateFantasy, language, toggleLanguage, theme, toggleTheme } = useContext(FantasyContext);
  const [pointB, setPointB] = useState('');
  const [pointC, setPointC] = useState('');
  
  const t = translations[language];
  const themeStyle = themes[theme];

  const handleCreate = () => {
    updateFantasy(pointB, pointC);
  };

  const containerStyle = {
    backgroundColor: themeStyle.background,
    color: themeStyle.text,
    padding: '20px',
    minHeight: '100vh'
  };

  const inputStyle = {
    borderColor: themeStyle.border,
    backgroundColor: themeStyle.background,
    color: themeStyle.text,
    padding: '10px',
    marginBottom: '10px',
    border: `1px solid ${themeStyle.border}`
  };

  const buttonStyle = {
    backgroundColor: themeStyle.buttonBg,
    color: themeStyle.buttonText,
    padding: '10px 20px',
    margin: '5px',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '5px'
  };

  return (
    <div style={containerStyle}>
      <h1>{t.title}</h1>
      
      <div>
        <label>{t.enterPointB}</label>
        <input
          type="text"
          value={pointB}
          onChange={(e) => setPointB(e.target.value)}
          placeholder={t.enterContent}
          style={inputStyle}
        />
      </div>

      <div>
        <label>{t.enterPointC}</label>
        <input
          type="text"
          value={pointC}
          onChange={(e) => setPointC(e.target.value)}
          placeholder={t.enterContent}
          style={inputStyle}
        />
      </div>

      <button onClick={handleCreate} style={buttonStyle}>
        {t.createFantasy}
      </button>
      <button onClick={toggleLanguage} style={buttonStyle}>
        {t.switchLanguage}
      </button>
      <button onClick={toggleTheme} style={buttonStyle}>
        {t.switchTheme}
      </button>

      {fantasy && (
        <div style={{ marginTop: '20px', padding: '10px', border: `1px solid ${themeStyle.border}` }}>
          <h2>{t.yourFantasy}</h2>
          <p>Point (b): {fantasy.pointB}</p>
          <p>Point (c): {fantasy.pointC}</p>
        </div>
      )}
    </div>
  );
};

export default FirstSet;
