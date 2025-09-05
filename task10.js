import React, { useState } from 'react';

const CharacterCounter = () => {
  const [text, setText] = useState('');
  const maxLength = 100;

  const handleChange = (e) => setText(e.target.value);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        maxLength={maxLength}
        placeholder="Type something..."
        style={{ padding: '0.5rem', fontSize: '1rem', width: '300px' }}
      />
      <p>{text.length} / {maxLength} characters</p>
    </div>
  );
};

export default CharacterCounter;
