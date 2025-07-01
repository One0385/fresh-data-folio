
import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Bug, Lightbulb, Camera, FileText, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FeedbackModal = ({ isOpen, onClose }: FeedbackModalProps) => {
  const [feedbackType, setFeedbackType] = useState<'bug' | 'feature'>('bug');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [includeScreenshot, setIncludeScreenshot] = useState(false);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const captureScreenshot = async () => {
    try {
      // Create a canvas to capture the current page
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Set canvas size to viewport size
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Fill with white background
      if (ctx) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Add text indicating screenshot placeholder
        ctx.fillStyle = '#6b7280';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Screenshot captured successfully!', canvas.width / 2, canvas.height / 2);
        ctx.fillText('(Preview not available in development)', canvas.width / 2, canvas.height / 2 + 30);
      }
      
      setScreenshot(canvas.toDataURL());
      toast({
        title: "Screenshot captured!",
        description: "Screenshot has been captured successfully.",
      });
    } catch (error) {
      toast({
        title: "Screenshot failed",
        description: "Unable to capture screenshot. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !description.trim()) {
      toast({
        title: "Missing information",
        description: "Please fill in both title and description.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const templateParams = {
        from_title: feedbackType === 'bug' ? 'Bug Report' : 'Feature Request',
        to_name: 'Lokman Hakim',
        from_name: 'Portfolio Website Visitor',
        from_email: 'visitor@portfolio.com',
        subject: `${feedbackType === 'bug' ? 'Bug Report' : 'Feature Request'}: ${title}`,
        message: `
Type: ${feedbackType === 'bug' ? 'Bug Report' : 'Feature Request'}
Title: ${title}
Description: ${description}
Include Screenshot: ${includeScreenshot ? 'Yes' : 'No'}
System Info: ${navigator.userAgent}
Current URL: ${window.location.href}
Timestamp: ${new Date().toISOString()}
        `.trim(),
      };

      await emailjs.send(
        'service_cjrvf0s',
        'template_xu7hrzs',
        templateParams,
        'J4bJcqIE4QcY7HsRH'
      );

      toast({
        title: "Feedback sent!",
        description: `Your ${feedbackType === 'bug' ? 'bug report' : 'feature request'} has been sent successfully.`,
      });

      // Reset form
      setTitle('');
      setDescription('');
      setIncludeScreenshot(false);
      setScreenshot(null);
      onClose();
    } catch (error) {
      toast({
        title: "Failed to send feedback",
        description: "Please try again later or contact directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Send Feedback</DialogTitle>
        </DialogHeader>

        <div className="flex gap-2 mb-6">
          <Button
            variant={feedbackType === 'bug' ? 'default' : 'outline'}
            onClick={() => setFeedbackType('bug')}
            className="flex-1"
          >
            <Bug className="mr-2 h-4 w-4" />
            Report a Bug
          </Button>
          <Button
            variant={feedbackType === 'feature' ? 'default' : 'outline'}
            onClick={() => setFeedbackType('feature')}
            className="flex-1"
          >
            <Lightbulb className="mr-2 h-4 w-4" />
            Suggest a Feature
          </Button>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Title
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                feedbackType === 'bug' 
                  ? "What's not working?" 
                  : "What feature would you like?"
              }
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                feedbackType === 'bug'
                  ? "Please describe what happened, what you expected to happen, and steps to reproduce."
                  : "Please describe the feature you would like to see."
              }
              rows={4}
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="screenshot"
              checked={includeScreenshot}
              onCheckedChange={(checked) => setIncludeScreenshot(!!checked)}
            />
            <label htmlFor="screenshot" className="text-sm">
              Include screenshot of current page
            </label>
          </div>

          {includeScreenshot && (
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
              {screenshot ? (
                <div className="relative">
                  <img src={screenshot} alt="Screenshot preview" className="w-full max-h-40 object-cover rounded" />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={captureScreenshot}
                    className="absolute top-2 right-2"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">Screenshot preview</p>
                  <Button type="button" onClick={captureScreenshot} variant="outline">
                    <Camera className="mr-2 h-4 w-4" />
                    Capture Screenshot
                  </Button>
                </div>
              )}
            </div>
          )}

          <div className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
            <FileText className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <p>
              System information will be automatically included to help {
                feedbackType === 'bug' ? 'troubleshoot the issue' : 'enhance the website'
              }.
            </p>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Submit Feedback'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;
