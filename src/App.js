import React, { useState } from 'react';
import { FantasyProvider } from './FantasyContext';
import FirstSet from './FirstSet';
import SecondSet from './SecondSet';
import './App.css';

function App() {
  const [currentSet, setCurrentSet] = useState(1);

  return (
    <FantasyProvider>
      <div className="App">
        <nav style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
          <button onClick={() => setCurrentSet(1)} style={{ marginRight: '10px' }}>
            First Set
          </button>
          <button onClick={() => setCurrentSet(2)}>
            Second Set
          </button>
        </nav>
        {currentSet === 1 ? <FirstSet /> : <SecondSet />}
      </div>
    </FantasyProvider>
  );
}

export default App;
