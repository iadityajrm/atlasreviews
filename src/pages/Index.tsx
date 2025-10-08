
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import StarRating from '@/components/StarRating';
import FeedbackForm from '@/components/FeedbackForm';

const Index = () => {
  const [rating, setRating] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) return;

    if (rating <= 3) {
      setShowFeedback(true);
    } else {
      // Redirect to Google Maps review for Zoca Cafe with specific place ID
      window.open('https://search.google.com/local/writereview?placeid=ChIJQVsl-2dXqDsRdRJ0OM1_-vo', '_blank');
      setSubmitted(true);
    }
  };

  const handleFeedbackSubmit = () => {
    setSubmitted(true);
  };

  const resetForm = () => {
    setRating(0);
    setShowFeedback(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center animate-fade-in-up">
            <div className="text-6xl mb-6">🙏</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Thank You!
            </h1>
            <p className="text-gray-600 mb-8 text-lg">
              We appreciate your time and feedback.
            </p>
            <Button 
              onClick={resetForm}
              className="bg-gradient-brand text-white font-semibold py-3 px-8 text-lg hover:opacity-90 transition-opacity"
            >
              Leave Another Review
            </Button>
          </div>
        </div>
        
        <footer className="p-4 text-center">
          <a 
            href="https://atlasedge.space" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-700 transition-colors text-sm"
          >
            AtlasEdge Technologies 2025
          </a>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md text-center">
          {!showFeedback ? (
            <>
              <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-2 leading-tight">
                  How was{' '}
                  <span className="bg-gradient-brand bg-clip-text text-transparent font-extrabold">
                    Zoca Cafe
                  </span>
                  ?
                </h1>
              </div>
              
              <StarRating rating={rating} onRatingChange={setRating} />
              
              <Button 
                onClick={handleSubmit}
                disabled={rating === 0}
                className="w-full bg-gradient-brand text-white font-semibold py-3 text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Review
              </Button>
            </>
          ) : (
            <FeedbackForm onSubmit={handleFeedbackSubmit} />
          )}
        </div>
      </div>
      
      <footer className="p-4 text-center">
        <a 
          href="https://atlasedge.space" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-gray-700 transition-colors text-sm"
        >
          AtlasEdge Technologies 2025
        </a>
      </footer>
    </div>
  );
};

export default Index;
