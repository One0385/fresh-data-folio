
import { Mail, MapPin, Github, Linkedin, Music, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ContactModal from './ContactModal';
import { useAnalytics } from '@/hooks/useAnalytics';

const Contact = () => {
  const { trackOutboundLink } = useAnalytics();
  
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "lokman.hakim0385@gmail.com",
      link: "mailto:lokman.hakim0385@gmail.com?subject=Let's Connect&body=Hi Lokman, I'd like to connect with you regarding...",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Kuala Lumpur, Malaysia",
      color: "from-purple-500 to-purple-600"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      url: "https://github.com/One0385",
      color: "hover:text-gray-900 dark:hover:text-gray-100"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/lokman-hakim-muhd/",
      color: "hover:text-blue-600 dark:hover:text-blue-400"
    },
    {
      icon: Music,
      name: "Spotify",
      url: "https://open.spotify.com/user/31lyvhquaedbqg6owjk6j5jor2iq?si=c74a42af8e9b46db",
      color: "hover:text-green-500 dark:hover:text-green-400"
    },
    {
      icon: FileText,
      name: "Resume",
      url: "https://drive.google.com/drive/folders/1aZVOXOJXHOmLLunE5V4oxFf9lmi-VjX8?usp=sharing",
      color: "hover:text-purple-600 dark:hover:text-purple-400"
    }
  ];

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
    trackButtonClick('Ask Me Anything - Contact');
    window.open('https://ngl.link/loki20608', '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Connect</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            I'm always interested in discussing new opportunities, data science projects, or just having a chat about technology
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {contactInfo.map((info, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 dark:shadow-gray-900/20">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${info.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <info.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{info.title}</h3>
                  {info.link ? (
                    <a href={info.link} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-600 dark:text-gray-300">{info.value}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Ready to Get Started?</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Whether you're looking for a fresh perspective on data analytics or want to discuss potential opportunities, 
                I'd love to hear from you.
              </p>
              <div className="mb-6">
                <ContactModal>
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 w-48"
                    onClick={() => trackButtonClick('Send Message')}
                  >
                    <Mail className="mr-2 h-5 w-5" />
                    Get In Touch
                  </Button>
                </ContactModal>
              </div>

              {/* Social Links with Spotify, Resume, and Ask Me Anything */}
              <div className="flex justify-center space-x-4 mb-6">
                <a
                  href="https://github.com/One0385"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
                  aria-label="GitHub"
                  onClick={() => trackOutboundLink('https://github.com/One0385', 'GitHub - Contact')}
                >
                  <Github className="h-6 w-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/lokman-hakim-muhd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                  aria-label="LinkedIn"
                  onClick={() => trackOutboundLink('https://www.linkedin.com/in/lokman-hakim-muhd/', 'LinkedIn - Contact')}
                >
                  <Linkedin className="h-6 w-6" />
                </a>
                <Button 
                  size="lg" 
                  className="group relative overflow-hidden bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 w-48"
                  onClick={() => {
                    trackButtonClick('Spotify - Contact');
                    window.open('https://open.spotify.com/user/31lyvhquaedbqg6owjk6j5jor2iq?si=c74a42af8e9b46db', '_blank');
                  }}
                >
                  <span className="relative z-10 flex items-center">
                    <Music className="mr-2 h-5 w-5" />
                    Spotify
                  </span>
                </Button>
                <Button 
                  size="lg" 
                  className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 w-48"
                  onClick={() => {
                    trackButtonClick('Resume - Contact');
                    window.open('https://drive.google.com/drive/folders/1aZVOXOJXHOmLLunE5V4oxFf9lmi-VjX8?usp=sharing', '_blank');
                  }}
                >
                  <span className="relative z-10 flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    Resume
                  </span>
                </Button>
              </div>

              {/* Ask Me Anything button below the social links */}
              <div className="flex justify-center">
                <Button 
                  size="lg" 
                  className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 w-48"
                  onClick={handleNGLClick}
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
            </div>

            <div className="flex justify-center space-x-6 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 text-gray-600 dark:text-gray-300 ${social.color}`}
                  aria-label={social.name}
                  onClick={() => trackOutboundLink(social.url, `${social.name} - Contact`)}
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
