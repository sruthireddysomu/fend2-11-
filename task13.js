import React, { useState } from 'react';

const RandomNumberGenerator = () => {
  const [number, setNumber] = useState(null);

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1; // Range: 1–100
    setNumber(random);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>{number !== null ? `Your number is: ${number}` : 'Click to generate a number'}</h2>
      <button onClick={generateNumber} style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>
        Generate
      </button>
    </div>
  );
};

export default RandomNumberGenerator;
