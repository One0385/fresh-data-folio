
import { Home, Moon, Sun, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import FeedbackModal from './FeedbackModal';

const FloatingNavigation = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const trackNavigation = (action: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'navigation', {
        event_category: 'engagement',
        event_label: action,
        value: 1
      });
    }
  };

  const handleThemeToggle = () => {
    trackNavigation(`Theme Toggle: ${isDarkMode ? 'Light' : 'Dark'}`);
    toggleTheme();
  };

  const handleFeedbackClick = () => {
    trackNavigation('Feedback Button');
    setIsFeedbackOpen(true);
  };

  return (
    <>
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        {!isHomePage && (
          <Link to="/" onClick={() => trackNavigation('Home Button')}>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full w-12 h-12 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md border border-white/30 dark:border-gray-700/30"
            >
              <Home className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            </Button>
          </Link>
        )}
        
        <Button
          variant="outline"
          size="icon"
          onClick={handleFeedbackClick}
          className="rounded-full w-12 h-12 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md border border-white/30 dark:border-gray-700/30"
        >
          <MessageSquare className="h-5 w-5 text-gray-700 dark:text-gray-300" />
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          onClick={handleThemeToggle}
          className="rounded-full w-12 h-12 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md border border-white/30 dark:border-gray-700/30"
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5 text-yellow-500" />
          ) : (
            <Moon className="h-5 w-5 text-gray-700" />
          )}
        </Button>
      </div>

      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
      />
    </>
  );
};

export default FloatingNavigation;
