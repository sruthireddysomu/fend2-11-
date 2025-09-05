import React, { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa'; // Font Awesome icons

const LikeButton = () => {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => setLiked(prev => !prev);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <button onClick={toggleLike} style={{ fontSize: '2rem', background: 'none', border: 'none', cursor: 'pointer' }}>
        {liked ? <FaHeart color="crimson" /> : <FaRegHeart color="gray" />}
      </button>
    </div>
  );
};

export default LikeButton;
