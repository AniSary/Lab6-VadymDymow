import React, { useContext, useState } from 'react';
import { FantasyContext } from './FantasyContext';
import { translations, themes } from './constants';
import './SecondSet.css';

const SecondSet = () => {
  const { language, toggleLanguage, theme, toggleTheme } = useContext(FantasyContext);
  const [screens, setScreens] = useState([]);
  const [currentName, setCurrentName] = useState('');
  const [currentContent, setCurrentContent] = useState('');

  const t = translations[language];
  const themeStyle = themes[theme];

  const handleAddScreen = () => {
    if (currentName.trim() && currentContent.trim()) {
      setScreens([...screens, { name: currentName, content: currentContent }]);
      setCurrentName('');
      setCurrentContent('');
    }
  };

  const handleSaveJSON = () => {
    const jsonData = JSON.stringify(screens, null, 2);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/json;charset=utf-8,' + encodeURIComponent(jsonData));
    element.setAttribute('download', 'screens.json');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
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
    border: `1px solid ${themeStyle.border}`,
    width: '100%',
    boxSizing: 'border-box'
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

  const screenItemStyle = {
    backgroundColor: themeStyle.background,
    border: `1px solid ${themeStyle.border}`,
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '5px'
  };

  return (
    <div style={containerStyle}>
      <h1>{t.dynamicInput}</h1>

      <div>
        <label>{t.screenName}</label>
        <input
          type="text"
          value={currentName}
          onChange={(e) => setCurrentName(e.target.value)}
          placeholder={t.enterContent}
          style={inputStyle}
        />
      </div>

      <div>
        <label>{t.enterContent}</label>
        <textarea
          value={currentContent}
          onChange={(e) => setCurrentContent(e.target.value)}
          placeholder={t.enterContent}
          style={{ ...inputStyle, minHeight: '100px', fontFamily: 'Arial' }}
        />
      </div>

      <button onClick={handleAddScreen} style={buttonStyle}>
        {t.addScreen}
      </button>
      <button onClick={handleSaveJSON} style={buttonStyle}>
        {t.saveJSON}
      </button>
      <button onClick={toggleLanguage} style={buttonStyle}>
        {t.switchLanguage}
      </button>
      <button onClick={toggleTheme} style={buttonStyle}>
        {t.switchTheme}
      </button>

      <div style={{ marginTop: '20px' }}>
        {screens.map((screen, index) => (
          <div key={index} style={screenItemStyle}>
            <h3>{screen.name}</h3>
            <p>{screen.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecondSet;
