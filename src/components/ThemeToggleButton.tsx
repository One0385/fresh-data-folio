
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const ThemeToggleButton = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 flex items-center bg-gray-800 dark:bg-gray-200 rounded-full p-1 transition-all duration-300 hover:shadow-lg hover:scale-105"
      aria-label="Toggle theme"
    >
      {/* Light mode indicator */}
      <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
        !isDarkMode ? 'bg-white shadow-sm' : 'bg-transparent'
      }`}>
        <Sun className={`h-4 w-4 transition-colors duration-300 ${
          !isDarkMode ? 'text-yellow-500' : 'text-gray-400'
        }`} />
      </div>
      
      {/* Dark mode indicator */}
      <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
        isDarkMode ? 'bg-gray-800 shadow-sm' : 'bg-transparent'
      }`}>
        <Moon className={`h-4 w-4 transition-colors duration-300 ${
          isDarkMode ? 'text-blue-400' : 'text-gray-600'
        }`} />
      </div>
    </button>
  );
};

export default ThemeToggleButton;
