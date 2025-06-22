import { ChevronDown, Github, Linkedin, FileText, GraduationCap, Eye, Briefcase, Music } from 'lucide-react';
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

  const handleNGLClick = () => {
    trackButtonClick('Ask Me Anything');
    window.open('https://ngl.link/loki20608', '_blank');
  };

  const handleSpotifyClick = () => {
    trackButtonClick('Spotify Profile');
    window.open('https://open.spotify.com/user/31lyvhquaedbqg6owjk6j5jor2iq?si=c74a42af8e9b46db', '_blank');
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 dark:opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-600 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-700 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500 rounded-full blur-2xl"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Lokman Hakim</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Computer Science Graduate specializing in <span className="font-semibold text-blue-700 dark:text-blue-300">Big Data Analytics</span>
            <br />
            Passionate about turning data into actionable insights
          </p>
          
          {/* Personal Photo */}
          <div className="mb-8">
            <img 
              src="/lovable-uploads/b0048fe1-18bd-426b-932a-b8d6b65c8bdb.png" 
              alt="Lokman Hakim" 
              className="w-48 h-48 mx-auto rounded-full object-cover shadow-xl border-4 border-white dark:border-gray-700"
            />
          </div>

          {/* Ask Me Anything Button - repositioned below picture */}
          <div className="mb-8">
            <Button 
              onClick={handleNGLClick}
              className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105"
            >
              <span className="relative z-10 flex items-center">
                💬 Ask me anything
              </span>
              {/* Animated light rays on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-300/20 to-white/20 animate-pulse"></div>
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-400/30 to-pink-400/30 blur-sm animate-pulse"></div>
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-300/20 to-pink-300/20 blur-md animate-pulse"></div>
              </div>
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <ContactModal>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 w-48"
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
                className="px-8 py-3 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 w-48"
                onClick={() => trackButtonClick('View Projects')}
              >
                <Eye className="mr-2 h-5 w-5" />
                View My Work
              </Button>
            </Link>
            <Link to="/experience">
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-3 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 w-48"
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
                className="px-8 py-3 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 w-48"
                onClick={() => trackButtonClick('View Training')}
              >
                <GraduationCap className="mr-2 h-5 w-5" />
                Training
              </Button>
            </Link>
          </div>
          
          {/* Repositioned 4 buttons in a 2x2 grid - now circular */}
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8">
            <button 
              onClick={handleSpotifyClick}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
            >
              <Music className="h-6 w-6 text-white" />
            </button>
            <a 
              href="https://github.com/One0385" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
              onClick={() => trackButtonClick('GitHub Profile')}
            >
              <Github className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            </a>
            <a 
              href="https://www.linkedin.com/in/lokman-hakim-muhd/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
              onClick={() => trackButtonClick('LinkedIn Profile')}
            >
              <Linkedin className="h-6 w-6 text-white" />
            </a>
            <a 
              href="https://drive.google.com/drive/folders/1aZVOXOJXHOmLLunE5V4oxFf9lmi-VjX8?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
              onClick={() => trackButtonClick('Resume')}
            >
              <FileText className="h-6 w-6 text-white" />
            </a>
          </div>
          
          <div className="flex justify-center animate-bounce">
            <ChevronDown className="h-8 w-8 text-gray-400 dark:text-gray-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
