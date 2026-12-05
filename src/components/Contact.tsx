
import { Mail, MapPin } from 'lucide-react';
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
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Connect</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Always keen to connect with fellow software engineers, cloud architects, and tech leaders building scalable systems and generative AI workflows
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
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Let&apos;s Build Something Scalable</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Whether you want to collaborate on cloud architecture, AIOps &amp; GenAI workflows, or data automation, 
                I&apos;d love to hear from you.
              </p>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
