
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';

interface FeedbackFormProps {
  onSubmit: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSubmit }) => {
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim()) {
      toast({
        title: "Thank you for your feedback!",
        description: "We appreciate your input and will work to improve our service.",
      });
      onSubmit();
    }
  };

  return (
    <div className="animate-fade-in-up">
      <h3 className="text-xl font-semibold text-center mb-4 text-gray-800">
        How can we improve our service?
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          placeholder="Please share your thoughts on how we can make your experience better..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className="min-h-[120px] text-base"
          required
        />
        <Button 
          type="submit" 
          className="w-full bg-gradient-brand text-white font-semibold py-3 text-lg hover:opacity-90 transition-opacity"
        >
          Submit Feedback
        </Button>
      </form>
    </div>
  );
};

export default FeedbackForm;
