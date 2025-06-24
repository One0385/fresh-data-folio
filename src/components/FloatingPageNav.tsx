
import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, User, Wrench, MapPin, Users, BookOpen, MessageCircle, Home } from 'lucide-react';

const FloatingPageNav = () => {
  const [activeSection, setActiveSection] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sections = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'skills', label: 'Skills', icon: Wrench },
    { id: 'projects', label: 'Projects', icon: BookOpen },
    { id: 'timeline', label: 'Journey', icon: MapPin },
    { id: 'testimonials', label: 'Testimonials', icon: Users },
    { id: 'blog', label: 'Articles', icon: BookOpen },
    { id: 'about', label: 'About', icon: User },
    { id: 'contact', label: 'Contact', icon: MessageCircle }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      // Check for hero section first (top of page)
      if (scrollPosition < 300) {
        setActiveSection('hero');
        return;
      }
      
      for (const section of sections.slice(1)) { // Skip hero since we handled it above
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
    handleScroll(); // Call once to set initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId === 'skills') {
      const element = document.getElementById('skills');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (sectionId === 'timeline') {
      const element = document.getElementById('timeline');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (sectionId === 'about') {
      const element = document.getElementById('about');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (sectionId === 'contact') {
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="fixed left-2 top-1/2 transform -translate-y-1/2 z-40 hidden md:block">
      <div className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 transition-all duration-300 ${
        isCollapsed ? 'w-12' : 'w-44'
      }`}>
        {/* Toggle button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-colors duration-200"
        >
          {isCollapsed ? (
            <ChevronRight className="h-3 w-3 text-gray-600 dark:text-gray-400" />
          ) : (
            <ChevronLeft className="h-3 w-3 text-gray-600 dark:text-gray-400" />
          )}
        </button>

        {/* Navigation items */}
        <div className="p-1">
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
              <section.icon className={`h-4 w-4 ${isCollapsed ? '' : 'mr-3'}`} />
              {!isCollapsed && (
                <span className="text-xs font-medium">{section.label}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FloatingPageNav;
