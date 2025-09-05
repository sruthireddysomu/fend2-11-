import React, { useState } from 'react';

const RemovableList = () => {
  const [items, setItems] = useState(['Apple', 'Banana', 'Cherry']);

  const handleRemove = (indexToRemove) => {
    setItems(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>My List</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item, index) => (
          <li key={index} style={{ marginBottom: '10px' }}>
            {item}
            <button onClick={() => handleRemove(index)} style={{ marginLeft: '10px' }}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RemovableList;
