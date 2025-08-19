import React from 'react';

const StarRating = ({ rating, maxStars = 5 }) => {
  const stars = [];
  
  for (let i = 1; i <= maxStars; i++) {
    stars.push(
      <span 
        key={i} 
        className={`text-warning ${i <= rating ? 'fas fa-star' : 'far fa-star'}`}
        style={{ fontSize: '1.2rem' }}
      >
        ⭐
      </span>
    );
  }
  
  return <div className="star-rating">{stars}</div>;
};

export default StarRating;
