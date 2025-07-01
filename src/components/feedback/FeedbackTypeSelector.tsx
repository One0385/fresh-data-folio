
import { Button } from '@/components/ui/button';
import { Bug, Lightbulb } from 'lucide-react';

interface FeedbackTypeSelectorProps {
  feedbackType: 'bug' | 'feature';
  onTypeChange: (type: 'bug' | 'feature') => void;
}

const FeedbackTypeSelector = ({ feedbackType, onTypeChange }: FeedbackTypeSelectorProps) => {
  return (
    <div className="flex gap-2 mb-6">
      <Button
        variant={feedbackType === 'bug' ? 'default' : 'outline'}
        onClick={() => onTypeChange('bug')}
        className="flex-1"
      >
        <Bug className="mr-2 h-4 w-4" />
        Report a Bug
      </Button>
      <Button
        variant={feedbackType === 'feature' ? 'default' : 'outline'}
        onClick={() => onTypeChange('feature')}
        className="flex-1"
      >
        <Lightbulb className="mr-2 h-4 w-4" />
        Suggest a Feature
      </Button>
    </div>
  );
};

export default FeedbackTypeSelector;
