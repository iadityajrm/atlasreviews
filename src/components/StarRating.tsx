
import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onRatingChange }) => {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [animatingStars, setAnimatingStars] = useState<number[]>([]);

  const handleStarClick = (selectedRating: number) => {
    onRatingChange(selectedRating);
    
    // Trigger animation for selected stars
    const starsToAnimate = Array.from({ length: selectedRating }, (_, i) => i + 1);
    setAnimatingStars(starsToAnimate);
    
    // Clear animation after delay
    setTimeout(() => {
      setAnimatingStars([]);
    }, 400);
  };

  const handleStarHover = (hoverRating: number) => {
    setHoveredRating(hoverRating);
  };

  const handleStarLeave = () => {
    setHoveredRating(0);
  };

  return (
    <div className="flex gap-2 justify-center mb-8">
      {[1, 2, 3, 4, 5].map((star) => {
        const isActive = star <= (hoveredRating || rating);
        const isAnimating = animatingStars.includes(star);
        
        return (
          <button
            key={star}
            onClick={() => handleStarClick(star)}
            onMouseEnter={() => handleStarHover(star)}
            onMouseLeave={handleStarLeave}
            className={`transition-all duration-200 hover:scale-110 ${
              isAnimating ? 'animate-star-jump' : ''
            }`}
            style={{
              animationDelay: isAnimating ? `${(star - 1) * 0.1}s` : '0s'
            }}
          >
            <Star
              size={48}
              className={`transition-colors duration-300 ${
                isActive
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300 hover:text-yellow-200'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
