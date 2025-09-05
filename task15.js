import React, { useState } from 'react';

const Counter = ({ label }) => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ marginBottom: '20px' }}>
      <h3>{label}: {count}</h3>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>−</button>
    </div>
  );
};

const MultiCounterApp = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <Counter label="Counter A" />
      <Counter label="Counter B" />
      <Counter label="Counter C" />
    </div>
  );
};

export default MultiCounterApp;
