import React, { useState } from 'react';
import { StarIcon } from './Icon';

interface StarRatingInputProps {
  rating: number;
  onRate: (rating: number) => void;
  disabled?: boolean;
}

const StarRatingInput: React.FC<StarRatingInputProps> = ({ rating, onRate, disabled = false }) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={disabled}
          className={`text-gray-300 transition-colors duration-150 ${!disabled ? 'hover:text-amber-400' : ''}`}
          onClick={() => onRate(star)}
          onMouseEnter={() => !disabled && setHoverRating(star)}
          onMouseLeave={() => !disabled && setHoverRating(0)}
          aria-label={`Rate ${star} star`}
        >
          <StarIcon 
            className="w-5 h-5" 
            filled={(hoverRating || rating) >= star}
          />
        </button>
      ))}
    </div>
  );
};

export default StarRatingInput;
