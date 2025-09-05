import React, { useState } from 'react';

const ToggleImage = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleImage = () => setIsVisible(prev => !prev);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <button onClick={toggleImage} style={{ marginBottom: '20px' }}>
        {isVisible ? 'Hide Image' : 'Show Image'}
      </button>
      {isVisible && (
        <img
          src="https://via.placeholder.com/300"
          alt="Example"
          style={{ width: '300px', height: 'auto' }}
        />
      )}
    </div>
  );
};

export default ToggleImage;
