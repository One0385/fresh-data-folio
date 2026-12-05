import { MessageCircle, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LinksPage = () => {
  const handleWhatsAppClick = () => {
    window.open('http://www.wasap.my/601136127501/', '_blank');
  };

  const handleLasagnaClick = () => {
    window.open('http://www.wasap.my/601172673485/NakOrderLasagna', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md text-center space-y-8">
        {/* Profile Image */}
        <div className="flex justify-center">
          <img 
            src="/lovable-uploads/b97139b3-4dfb-485c-a7d4-0d7106e30cd3.png" 
            alt="Lokman Hakim" 
            className="w-32 h-32 rounded-full object-cover shadow-xl border-4 border-white dark:border-gray-700"
          />
        </div>

        {/* Profile Text */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Lokman Hakim (Loki)
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Cloud Engineer @ Hong Leong Bank · Takaful &amp; Lasagna part-timer
          </p>
        </div>

        {/* Links */}
        <div className="space-y-4">
          <Button
            onClick={handleWhatsAppClick}
            className="w-full py-6 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-base font-medium"
          >
            <MessageCircle className="mr-3 h-5 w-5" />
            Direct Message Me
          </Button>

          <Button
            onClick={handleLasagnaClick}
            className="w-full py-6 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-base font-medium"
          >
            <Store className="mr-3 h-5 w-5" />
            Nak Order Lasagna 🍝
          </Button>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-400 dark:text-gray-500 pt-8">
          © {new Date().getFullYear()} Lokman Hakim
        </p>
      </div>
    </div>
  );
};

export default LinksPage;
