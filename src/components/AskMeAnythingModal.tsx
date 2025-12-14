import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { MessageCircle, Clock, Instagram } from 'lucide-react';
interface AskMeAnythingModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const AskMeAnythingModal = ({
  isOpen,
  onClose
}: AskMeAnythingModalProps) => {
  const handleSendMessage = () => {
    window.open('https://ngl.link/loki31692', '_blank');
    onClose();
  };
  return <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-center">
            💬 Ask Me Anything!
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto">
              <MessageCircle className="h-8 w-8 text-white" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Hi there! 👋</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Feel free to ask me anything anonymously! I'll do my best to answer your questions 
                through my <span className="font-medium">WhatsApp status</span> or 
                <span className="font-medium"> Instagram stories</span> on weekends.
              </p>
            </div>
            
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
              <div className="flex items-center justify-center space-x-2 text-yellow-800 dark:text-yellow-200">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">Response Time</span>
              </div>
              <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">
                Weekly/Bi-weekly responses on weekends 📅
              </p>
            </div>
            
            <p className="text-xs text-gray-500 dark:text-gray-400 italic">
              Sorry for any delayed responses! Life gets busy, but I promise to get back to you! 😅
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Maybe Later
            </Button>
            <Button onClick={handleSendMessage} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-slate-50">
              Send Message Anonymously
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>;
};
export default AskMeAnythingModal;