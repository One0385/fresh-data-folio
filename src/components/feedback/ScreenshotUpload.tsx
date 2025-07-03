
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, FileText, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ScreenshotUploadProps {
  includeScreenshot: boolean;
  onIncludeScreenshotChange: (include: boolean) => void;
  screenshot: File | null;
  onScreenshotChange: (file: File | null) => void;
}

const ScreenshotUpload = ({ 
  includeScreenshot, 
  onIncludeScreenshotChange, 
  screenshot, 
  onScreenshotChange 
}: ScreenshotUploadProps) => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid file type",
          description: "Please upload an image file.",
          variant: "destructive",
        });
        return;
      }
      onScreenshotChange(file);
      toast({
        title: "Screenshot uploaded!",
        description: "Screenshot has been uploaded successfully.",
      });
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onScreenshotChange(file);
      toast({
        title: "Screenshot uploaded!",
        description: "Screenshot has been uploaded successfully.",
      });
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const removeScreenshot = () => {
    onScreenshotChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <div className="flex items-center space-x-2">
        <Checkbox
          id="screenshot"
          checked={includeScreenshot}
          onCheckedChange={(checked) => onIncludeScreenshotChange(!!checked)}
        />
        <label htmlFor="screenshot" className="text-sm">
          Include screenshot of current page
        </label>
      </div>

      {includeScreenshot && (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
          {screenshot ? (
            <div className="relative">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{screenshot.name}</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={removeScreenshot}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div 
              className="text-center py-8 cursor-pointer"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="mx-auto h-8 w-8 text-gray-400 mb-4" />
              <p className="text-gray-500 mb-2">Drop screenshot here or click to upload</p>
              <p className="text-xs text-gray-400 mb-2">Max size: 2MB • Recommended: 1920x1080 or smaller</p>
              <Button type="button" variant="outline" size="sm">
                Choose File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                name="screenshot_attachment"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ScreenshotUpload;
