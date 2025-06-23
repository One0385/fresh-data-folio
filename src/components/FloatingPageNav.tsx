
import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const FloatingPageNav = () => {
  const [activeSection, setActiveSection] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sections = [
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'timeline', label: 'Journey' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'blog', label: 'Articles' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40">
      <div className={`bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 ${
        isCollapsed ? 'w-12' : 'w-48'
      }`}>
        {/* Toggle button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white dark:bg-gray-800 rounded-full shadow-md border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          {isCollapsed ? (
            <ChevronRight className="h-3 w-3 text-gray-600 dark:text-gray-400" />
          ) : (
            <ChevronLeft className="h-3 w-3 text-gray-600 dark:text-gray-400" />
          )}
        </button>

        {/* Navigation items */}
        <div className="p-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`w-full text-left p-2 rounded-lg transition-all duration-200 flex items-center ${
                activeSection === section.id
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50'
              } ${isCollapsed ? 'justify-center' : ''}`}
            >
              <div className={`w-2 h-2 rounded-full ${
                activeSection === section.id
                  ? 'bg-blue-600 dark:bg-blue-400'
                  : 'bg-gray-400 dark:bg-gray-500'
              } ${isCollapsed ? '' : 'mr-3'}`}></div>
              {!isCollapsed && (
                <span className="text-sm font-medium">{section.label}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FloatingPageNav;
