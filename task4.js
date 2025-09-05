import React, { useState } from 'react';

const LiveInput = () => {
  const [text, setText] = useState('');

  const handleChange = (e) => setText(e.target.value);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Type something..."
        style={{ padding: '0.5rem', fontSize: '1rem' }}
      />
      <p>You typed: {text}</p>
    </div>
  );
};

export default LiveInput;
