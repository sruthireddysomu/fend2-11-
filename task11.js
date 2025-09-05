import React, { useState } from 'react';

const TextColorToggle = () => {
  const [color, setColor] = useState('black');

  const toggleColor = () => {
    setColor(prev => (prev === 'black' ? 'crimson' : 'black'));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <p style={{ color, fontSize: '1.5rem' }}>This text changes color!</p>
      <button onClick={toggleColor} style={{ padding: '0.5rem 1rem' }}>
        Toggle Color
      </button>
    </div>
  );
};

export default TextColorToggle;
