
import { ChevronDown, Github, Linkedin, FileText, GraduationCap, Eye, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ContactModal from './ContactModal';

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const trackButtonClick = (buttonName: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'click', {
        event_category: 'engagement',
        event_label: buttonName,
        value: 1
      });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 relative overflow-hidden">
      {/* Asymmetrical Background Elements */}
      <div className="absolute inset-0 opacity-10 dark:opacity-20">
        <div className="absolute top-32 -left-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl transform -rotate-12"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-teal-500 rounded-full blur-2xl transform rotate-45"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-indigo-600 rounded-full blur-xl transform rotate-12"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-32 bg-blue-700 transform -rotate-45 blur-2xl"></div>
      </div>
      
      {/* Geometric Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-24 h-24 border-2 border-blue-300/30 dark:border-blue-600/30 transform rotate-45"></div>
        <div className="absolute bottom-40 left-16 w-16 h-16 bg-teal-400/20 transform rotate-12"></div>
        <div className="absolute top-1/2 left-8 w-2 h-32 bg-gradient-to-b from-blue-500/30 to-transparent transform -rotate-12"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Left Column - Content */}
          <div className="animate-fade-in lg:pr-8">
            <div className="relative">
              {/* Expressive Typography with Layered Composition */}
              <h1 className="text-6xl md:text-8xl font-bold text-gray-900 dark:text-white mb-6 relative">
                <span className="block">Hi, I'm</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-teal-600 to-indigo-700 dark:from-blue-300 dark:via-teal-400 dark:to-indigo-300 relative">
                  Lokman
                  <div className="absolute -top-4 -right-8 w-8 h-8 bg-teal-400/30 rounded-full blur-sm"></div>
                </span>
                <span className="block text-5xl md:text-6xl mt-2 transform -rotate-1">Hakim</span>
              </h1>
              
              {/* Overlapping Data-focused Description */}
              <div className="relative mb-8">
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-600 to-teal-600 transform -skew-y-2"></div>
                <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed pl-8">
                  <span className="font-bold text-blue-700 dark:text-blue-300 text-2xl md:text-3xl">Data Analyst</span>
                  <br />
                  <span className="text-lg">aspiring toward</span>
                  <br />
                  <span className="font-semibold text-teal-600 dark:text-teal-400">Machine Learning Engineering</span>
                  <br />
                  <span className="text-base opacity-80">Transforming data into actionable insights</span>
                </p>
              </div>
            </div>
            
            {/* Motion-driven Button Layout */}
            <div className="space-y-4 mb-12">
              <div className="flex flex-col sm:flex-row gap-4">
                <ContactModal>
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-teal-600 to-blue-700 hover:from-teal-700 hover:to-blue-800 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 w-48"
                    onClick={() => trackButtonClick('Contact')}
                  >
                    <FileText className="mr-2 h-5 w-5" />
                    Get In Touch
                  </Button>
                </ContactModal>
                <Link to="/projects">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="px-8 py-3 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 w-48 transform hover:scale-105"
                    onClick={() => trackButtonClick('View Projects')}
                  >
                    <Eye className="mr-2 h-5 w-5" />
                    View My Work
                  </Button>
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 transform translate-x-4">
                <Link to="/experience">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="px-8 py-3 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 w-48 transform hover:scale-105"
                    onClick={() => trackButtonClick('View Experience')}
                  >
                    <Briefcase className="mr-2 h-5 w-5" />
                    Experience
                  </Button>
                </Link>
                <Link to="/training">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="px-8 py-3 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 w-48 transform hover:scale-105"
                    onClick={() => trackButtonClick('View Training')}
                  >
                    <GraduationCap className="mr-2 h-5 w-5" />
                    Training
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Social Links with Asymmetrical Layout */}
            <div className="flex space-x-6 mb-8">
              <a 
                href="https://github.com/One0385" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 transform hover:-rotate-6"
                onClick={() => trackButtonClick('GitHub Profile')}
              >
                <Github className="h-6 w-6 text-gray-700 dark:text-gray-300" />
              </a>
              <a 
                href="https://www.linkedin.com/in/lokman-hakim-muhd/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 transform hover:rotate-6"
                onClick={() => trackButtonClick('LinkedIn Profile')}
              >
                <Linkedin className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </a>
              <a 
                href="https://drive.google.com/drive/folders/1aZVOXOJXHOmLLunE5V4oxFf9lmi-VjX8?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 transform hover:-rotate-3"
                onClick={() => trackButtonClick('Resume')}
              >
                <FileText className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </a>
            </div>
          </div>
          
          {/* Right Column - Personal Photo with Overlapping Elements */}
          <div className="relative lg:pl-8">
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-teal-400/30 to-blue-500/30 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-tl from-indigo-400/20 to-purple-500/20 transform rotate-45"></div>
              
              {/* Photo Container with Asymmetrical Frame */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-teal-600/20 rounded-full transform rotate-3 scale-105"></div>
                <img 
                  src="/lovable-uploads/b0048fe1-18bd-426b-932a-b8d6b65c8bdb.png" 
                  alt="Lokman Hakim" 
                  className="w-80 h-80 mx-auto rounded-full object-cover shadow-2xl border-4 border-white dark:border-gray-700 relative z-10 transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Floating Data Elements */}
              <div className="absolute top-16 -right-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg transform rotate-12 hover:rotate-6 transition-transform duration-300">
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400">pandas.DataFrame</span>
              </div>
              <div className="absolute bottom-20 -left-6 bg-teal-50 dark:bg-teal-900/30 p-2 rounded shadow-md transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                <span className="text-xs font-mono text-teal-600 dark:text-teal-400">ML.predict()</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-gray-400 dark:text-gray-500" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
