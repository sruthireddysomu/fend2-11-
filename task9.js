import React, { useState } from 'react';

const UserProfile = () => {
  const [user, setUser] = useState({ name: 'Sruthi', age: 25 });

  const updateAge = () => {
    setUser(prev => ({
      ...prev,
      age: prev.age + 1
    }));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>{user.name}</h2>
      <p>Age: {user.age}</p>
      <button onClick={updateAge}>Increase Age</button>
    </div>
  );
};

export default UserProfile;
