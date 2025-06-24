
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
      
      for (const section of sections.slice(1)) {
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
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    console.log('Trying to scroll to section:', sectionId);
    
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Try to find the element by ID first
    let element = document.getElementById(sectionId);
    
    // If not found, try alternative selectors based on the actual section structure
    if (!element) {
      const alternativeSelectors = {
        'skills': ['#skills', 'section[id="skills"]', '[data-section="skills"]'],
        'projects': ['#projects', 'section[id="projects"]', '[data-section="projects"]'],
        'timeline': ['#timeline', 'section[id="timeline"]', '[data-section="timeline"]'],
        'testimonials': ['#testimonials', 'section[id="testimonials"]', '[data-section="testimonials"]'],
        'blog': ['#blog', 'section[id="blog"]', '[data-section="blog"]'],
        'about': ['#about', 'section[id="about"]', '[data-section="about"]'],
        'contact': ['#contact', 'section[id="contact"]', '[data-section="contact"]']
      };

      const selectors = alternativeSelectors[sectionId as keyof typeof alternativeSelectors];
      if (selectors) {
        for (const selector of selectors) {
          element = document.querySelector(selector) as HTMLElement;
          if (element) break;
        }
      }
    }

    if (element) {
      console.log('Found element:', element);
      const offset = 80; // Account for any fixed headers
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      console.error('Could not find section:', sectionId);
      // Fallback: try to find any element with text content matching the section
      const allSections = document.querySelectorAll('section, div[class*="section"]');
      console.log('Available sections:', Array.from(allSections).map(s => ({ id: s.id, classes: s.className })));
    }
  };

  return (
    <div className="fixed left-2 top-1/2 transform -translate-y-1/2 z-40 hidden md:block">
      <div className={`bg-white/10 dark:bg-gray-900/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/30 transition-all duration-300 ${
        isCollapsed ? 'w-12' : 'w-44'
      }`}>
        {/* Toggle button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white/10 dark:bg-gray-900/10 backdrop-blur-md rounded-full shadow-lg border border-white/20 dark:border-gray-700/30 flex items-center justify-center hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors duration-200"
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
                  ? 'bg-blue-100/50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/30 dark:hover:bg-gray-700/30'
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
