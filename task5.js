import React, { useState } from 'react';

const PasswordToggle = () => {
  const [visible, setVisible] = useState(false);
  const toggleVisibility = () => setVisible(prev => !prev);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <input
        type={visible ? 'text' : 'password'}
        placeholder="Enter your password"
        style={{ padding: '0.5rem', fontSize: '1rem' }}
      />
      <button onClick={toggleVisibility} style={{ marginLeft: '10px' }}>
        {visible ? 'Hide' : 'Show'}
      </button>
    </div>
  );
};

export default PasswordToggle;
