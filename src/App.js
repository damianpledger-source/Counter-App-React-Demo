import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [pokemon, setPokemon] = useState('');

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon/ditto')
      .then(res => res.json())
      .then(data => setPokemon(data.name))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f0f4f8',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '15px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        textAlign: 'center',
        width: '320px'
      }}>
        <h1 style={{ color: '#333' }}>Counter App</h1>
        <p style={{ fontSize: '18px', margin: '20px 0' }}>Current count: <strong>{count}</strong></p>
        <div style={{ marginBottom: '30px' }}>
          <button onClick={() => setCount(count + 1)} style={buttonStyle}>Increase</button>
          <button onClick={() => setCount(count - 1)} style={{ ...buttonStyle, marginLeft: '10px' }}>Decrease</button>
          <button onClick={() => setCount(0)} style={{ ...buttonStyle, marginLeft: '10px' }}>Reset</button>
        </div>

        
      </div>
    </div>
  );
}

// Reusable button style
const buttonStyle = {
  padding: '10px 20px',
  fontSize: '16px',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  backgroundColor: '#0070f3',
  color: '#fff',
  transition: '0.3s',
};

export default App;