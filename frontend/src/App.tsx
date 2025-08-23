import React from 'react';
import './App.css';
import Header from './components/Header';
import PatternCanvas from './components/PatternCanvas';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <PatternCanvas />
      </main>
    </div>
  );
}

export default App;
