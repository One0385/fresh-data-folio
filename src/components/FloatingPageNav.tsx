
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
      
      // Check each section
      for (const section of sections.slice(1)) {
        let element = null;
        
        // Try to find the element by ID first
        element = document.getElementById(section.id);
        
        // If not found, try alternative selectors based on content
        if (!element) {
          switch (section.id) {
            case 'skills':
              // Look for section containing "Technical Skills" in heading
              element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
                h.textContent?.toLowerCase().includes('technical skills') ||
                h.textContent?.toLowerCase().includes('skills')
              )?.closest('section') as HTMLElement;
              break;
            case 'timeline':
              // Look for section containing "Journey" in heading
              element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
                h.textContent?.toLowerCase().includes('journey')
              )?.closest('section') as HTMLElement;
              break;
            case 'about':
              // Look for section containing "About" in heading
              element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
                h.textContent?.toLowerCase().includes('about me') ||
                h.textContent?.toLowerCase().includes('about')
              )?.closest('section') as HTMLElement;
              break;
            case 'contact':
              // Look for section containing "Connect" or "Contact" in heading
              element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
                h.textContent?.toLowerCase().includes("let's connect") ||
                h.textContent?.toLowerCase().includes('contact')
              )?.closest('section') as HTMLElement;
              break;
            case 'projects':
              // Look for section containing "Projects" in heading
              element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
                h.textContent?.toLowerCase().includes('projects')
              )?.closest('section') as HTMLElement;
              break;
            case 'testimonials':
              // Look for section containing "Testimonials" in heading
              element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
                h.textContent?.toLowerCase().includes('testimonials')
              )?.closest('section') as HTMLElement;
              break;
            case 'blog':
              // Look for section containing "Articles" in heading
              element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
                h.textContent?.toLowerCase().includes('articles') ||
                h.textContent?.toLowerCase().includes('blog')
              )?.closest('section') as HTMLElement;
              break;
          }
        }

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
    console.log(`Trying to scroll to section: ${sectionId}`);
    
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Try to find the element by ID first
    let element = document.getElementById(sectionId);
    
    // If not found, try alternative selectors based on the actual content
    if (!element) {
      console.log(`Could not find section: ${sectionId}, trying alternatives...`);
      
      switch (sectionId) {
        case 'skills':
          // Look for section containing "Technical Skills" or "Skills" in heading
          element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
            h.textContent?.toLowerCase().includes('technical skills') ||
            h.textContent?.toLowerCase().includes('skills')
          )?.closest('section') as HTMLElement;
          break;
        case 'timeline':
          // Look for section containing "Journey" in heading
          element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
            h.textContent?.toLowerCase().includes('journey')
          )?.closest('section') as HTMLElement;
          break;
        case 'about':
          // Look for section containing "About" in heading
          element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
            h.textContent?.toLowerCase().includes('about me') ||
            h.textContent?.toLowerCase().includes('about')
          )?.closest('section') as HTMLElement;
          break;
        case 'contact':
          // Look for section containing "Contact" or "Connect" in heading
          element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
            h.textContent?.toLowerCase().includes("let's connect") ||
            h.textContent?.toLowerCase().includes('contact')
          )?.closest('section') as HTMLElement;
          break;
        case 'projects':
          // Look for section containing "Projects" in heading
          element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
            h.textContent?.toLowerCase().includes('projects')
          )?.closest('section') as HTMLElement;
          break;
        case 'testimonials':
          // Look for section containing "Testimonials" in heading
          element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
            h.textContent?.toLowerCase().includes('testimonials')
          )?.closest('section') as HTMLElement;
          break;
        case 'blog':
          // Look for section containing "Articles" in heading
          element = Array.from(document.querySelectorAll('h2, h3')).find(h => 
            h.textContent?.toLowerCase().includes('articles') ||
            h.textContent?.toLowerCase().includes('blog')
          )?.closest('section') as HTMLElement;
          break;
      }
    }

    if (element) {
      console.log(`Found section: ${sectionId}, scrolling...`);
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.error(`Could not find section: ${sectionId}`);
    }
  };

  return (
    <div className="fixed left-2 top-1/2 transform -translate-y-1/2 z-40 hidden md:block">
      <div className={`bg-white/20 dark:bg-gray-800/20 backdrop-blur-md rounded-2xl shadow-lg border border-white/30 dark:border-gray-700/30 transition-all duration-300 ${
        isCollapsed ? 'w-12' : 'w-44'
      }`}>
        {/* Toggle button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md rounded-full shadow-sm border border-white/30 dark:border-gray-700/30 flex items-center justify-center hover:bg-white/30 dark:hover:bg-gray-800/30 transition-colors duration-200"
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
                  ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-gray-700/20'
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
