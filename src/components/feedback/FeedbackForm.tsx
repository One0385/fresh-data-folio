
import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';
import FeedbackTypeSelector from './FeedbackTypeSelector';
import ScreenshotUpload from './ScreenshotUpload';

interface FeedbackFormProps {
  onClose: () => void;
}

const FeedbackForm = ({ onClose }: FeedbackFormProps) => {
  const [feedbackType, setFeedbackType] = useState<'bug' | 'feature'>('bug');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [includeScreenshot, setIncludeScreenshot] = useState(false);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes
  const RECOMMENDED_MAX_WIDTH = 1920;
  const RECOMMENDED_MAX_HEIGHT = 1080;

  const validateImageFile = (file: File): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      if (file.size > MAX_FILE_SIZE) {
        toast({
          title: "File too large",
          description: "Please choose an image smaller than 2MB for better email delivery.",
          variant: "destructive",
        });
        resolve(false);
        return;
      }

      const img = new Image();
      img.onload = () => {
        if (img.width > RECOMMENDED_MAX_WIDTH || img.height > RECOMMENDED_MAX_HEIGHT) {
          toast({
            title: "Large image detected",
            description: `Image is ${img.width}x${img.height}. For best results, use images smaller than ${RECOMMENDED_MAX_WIDTH}x${RECOMMENDED_MAX_HEIGHT}.`,
          });
        }
        resolve(true);
      };
      img.onerror = () => {
        toast({
          title: "Invalid image",
          description: "Please upload a valid image file.",
          variant: "destructive",
        });
        resolve(false);
      };
      img.src = URL.createObjectURL(file);
    });
  };

  const convertImageToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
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
      if (includeScreenshot && screenshot) {
        const isValid = await validateImageFile(screenshot);
        if (!isValid) {
          setIsSubmitting(false);
          return;
        }
      }

      // Use sendForm with the actual form element for file attachments
      if (formRef.current) {
        // Add hidden inputs for dynamic data
        const hiddenInputs: HTMLInputElement[] = [];
        
        const addHiddenInput = (name: string, value: string) => {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = name;
          input.value = value;
          formRef.current!.appendChild(input);
          hiddenInputs.push(input);
        };

        addHiddenInput('from_title', feedbackType === 'bug' ? 'Bug Report' : 'Feature Request');
        addHiddenInput('to_name', 'Lokman Hakim');
        addHiddenInput('from_name', 'Portfolio Website Visitor');
        addHiddenInput('from_email', 'visitor@portfolio.com');
        addHiddenInput('subject', `${feedbackType === 'bug' ? 'Bug Report' : 'Feature Request'}: ${title}`);
        addHiddenInput('time', new Date().toLocaleString());
        addHiddenInput('title', title);
        addHiddenInput('description', description);
        addHiddenInput('feedback_type', feedbackType);
        addHiddenInput('system_info', navigator.userAgent);
        addHiddenInput('current_url', window.location.href);
        addHiddenInput('timestamp', new Date().toISOString());
        addHiddenInput('message', `
Type: ${feedbackType === 'bug' ? 'Bug Report' : 'Feature Request'}
Title: ${title}
Description: ${description}
Include Screenshot: ${includeScreenshot ? 'Yes' : 'No'}
System Info: ${navigator.userAgent}
Current URL: ${window.location.href}
Timestamp: ${new Date().toISOString()}
        `.trim());

        await emailjs.sendForm(
          'service_0c1ga4m',
          'template_6mt0c8n',
          formRef.current,
          'p8FiEabIOyAQoHFBA'
        );

        // Clean up hidden inputs
        hiddenInputs.forEach(input => input.remove());
      }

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
      console.error('EmailJS Error:', error);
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
    <>
      <FeedbackTypeSelector 
        feedbackType={feedbackType} 
        onTypeChange={setFeedbackType} 
      />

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

        <ScreenshotUpload
          includeScreenshot={includeScreenshot}
          onIncludeScreenshotChange={setIncludeScreenshot}
          screenshot={screenshot}
          onScreenshotChange={setScreenshot}
        />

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
    </>
  );
};

export default FeedbackForm;
