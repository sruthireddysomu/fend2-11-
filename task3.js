import React, { useState } from 'react';

const ColorChanger = () => {
  const colors = ['#FFADAD', '#FFD6A5', '#FDFFB6', '#CAFFBF', '#9BF6FF', '#A0C4FF', '#BDB2FF'];
  const [index, setIndex] = useState(0);

  const handleClick = () => {
    setIndex((prevIndex) => (prevIndex + 1) % colors.length);
  };

  return (
    <div style={{ backgroundColor: colors[index], height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <button onClick={handleClick} style={{ padding: '1rem 2rem', fontSize: '1.2rem' }}>
        Change Background
      </button>
    </div>
  );
};

export default ColorChanger;
