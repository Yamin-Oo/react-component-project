import React from 'react';
import './App.css';
import Greetings from './Greetings';
import User from './User';

function App() {
  return (
    <div className="App">
      <Greetings />
      <User name="Yamin Oo" />
    </div>
  );
}

export default App;