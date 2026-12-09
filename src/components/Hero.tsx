
import React, { useState } from 'react';
import { ChevronDown, Github, Linkedin, FileText, GraduationCap, Eye, Briefcase, Music, Link2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ContactModal from './ContactModal';
import SpotifyModal from './SpotifyModal';
import AskMeAnythingModal from './AskMeAnythingModal';
import mainProfilePhoto from '@/assets/main_profile_picture.jpg';

const Hero = () => {
  const [showAskModal, setShowAskModal] = useState(false);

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
    setShowAskModal(true);
  };

  return (
    <>
      <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10 dark:opacity-20">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-600 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-700 rounded-full blur-xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500 rounded-full blur-2xl"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="animate-fade-in">
            <div className="relative inline-block">
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Lokman Hakim</span>
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Cloud Engineer at <span className="font-semibold text-blue-700 dark:text-blue-300">Hong Leong Bank</span>
              <br />
              AIOps, GenAI Integrations &amp; Serverless Architecture
            </p>
            
            {/* Personal Photo with repositioned "Call me Loki!" message */}
            <div className="mb-8 relative inline-block">
              <img 
                src={mainProfilePhoto} 
                alt="Lokman Hakim" 
                className="w-48 h-48 mx-auto rounded-full object-cover object-[46%_18%] shadow-xl border-4 border-white dark:border-gray-700"
              />
              
              {/* Repositioned "Call me Loki!" message to top right corner of picture */}
              <div className="absolute -top-2 -right-2">
                <div className="animate-wiggle bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm font-medium shadow-lg border-2 border-yellow-300 dark:border-yellow-700">
                  Call me Loki! 👋
                </div>
              </div>
            </div>

            {/* Ask Me Anything Button with Rainbow Hover Effect */}
            <div className="mb-8">
              <Button 
                onClick={handleNGLClick}
                variant="outline"
                className="group relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white/80 dark:hover:bg-gray-800/80 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10 flex items-center text-sm font-medium transition-all duration-500 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:via-yellow-500 group-hover:via-green-500 group-hover:via-blue-500 group-hover:via-indigo-500 group-hover:to-purple-500">
                  💬 Ask Me Anything
                </span>
              </Button>
            </div>
            
            {/* Clean minimalist button grid with enhanced hover effects */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
              <ContactModal>
                <Button 
                  variant="outline"
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-sm font-medium hover:scale-105 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400"
                  onClick={() => trackButtonClick('Contact')}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Get In Touch
                </Button>
              </ContactModal>
              <Link to="/projects">
                <Button 
                  variant="outline"
                  className="w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-sm font-medium hover:scale-105 hover:border-green-300 dark:hover:border-green-600 hover:text-green-600 dark:hover:text-green-400"
                  onClick={() => trackButtonClick('View Projects')}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View My Work
                </Button>
              </Link>
              <Link to="/experience">
                <Button 
                  variant="outline"
                  className="w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-sm font-medium hover:scale-105 hover:border-orange-300 dark:hover:border-orange-600 hover:text-orange-600 dark:hover:text-orange-400"
                  onClick={() => trackButtonClick('View Experience')}
                >
                  <Briefcase className="mr-2 h-4 w-4" />
                  Experience
                </Button>
              </Link>
              <Link to="/training">
                <Button 
                  variant="outline"
                  className="w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-sm font-medium hover:scale-105 hover:border-teal-300 dark:hover:border-teal-600 hover:text-teal-600 dark:hover:text-teal-400"
                  onClick={() => trackButtonClick('View Training')}
                >
                  <GraduationCap className="mr-2 h-4 w-4" />
                  Training
                </Button>
              </Link>
            </div>
            
            {/* 5 circular buttons in a single line (1x5 grid) */}
            <div className="flex justify-center gap-4 mb-8">
              <Link to="/links">
                <button 
                  className="w-12 h-12 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110 flex items-center justify-center group"
                  onClick={() => trackButtonClick('Links Page')}
                >
                  <Link2 className="h-4 w-4 text-gray-700 dark:text-gray-300 group-hover:text-orange-500 transition-colors duration-300" />
                </button>
              </Link>
              <SpotifyModal>
                <button 
                  className="w-12 h-12 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110 flex items-center justify-center group"
                  onClick={() => trackButtonClick('Spotify Profile')}
                >
                  <Music className="h-4 w-4 text-gray-700 dark:text-gray-300 group-hover:text-green-500 transition-colors duration-300" />
                </button>
              </SpotifyModal>
              <a 
                href="https://github.com/One0385" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110 flex items-center justify-center group"
                onClick={() => trackButtonClick('GitHub Profile')}
              >
                <Github className="h-4 w-4 text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300" />
              </a>
              <a 
                href="https://www.linkedin.com/in/lokman-hakim-muhd/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110 flex items-center justify-center group"
                onClick={() => trackButtonClick('LinkedIn Profile')}
              >
                <Linkedin className="h-4 w-4 text-gray-700 dark:text-gray-300 group-hover:text-blue-500 transition-colors duration-300" />
              </a>
              <a 
                href="https://drive.google.com/drive/folders/1aZVOXOJXHOmLLunE5V4oxFf9lmi-VjX8?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110 flex items-center justify-center group"
                onClick={() => trackButtonClick('Resume')}
              >
                <FileText className="h-4 w-4 text-gray-700 dark:text-gray-300 group-hover:text-purple-500 transition-colors duration-300" />
              </a>
            </div>
            
            <div className="flex justify-center animate-bounce">
              <ChevronDown className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
          </div>
        </div>
      </section>

      <AskMeAnythingModal 
        isOpen={showAskModal} 
        onClose={() => setShowAskModal(false)} 
      />
    </>
  );
};

export default Hero;
