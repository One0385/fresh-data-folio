
import { MapPin, Search, Clock } from 'lucide-react';
import animatedPhoto from '@/assets/animated-photo.png';

const About = () => {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Me</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Computer Science graduate with hands-on experience in data analytics, business intelligence, and machine learning, passionate about solving real-world problems through innovative technology solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">My Journey</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              As a Computer Science graduate specializing in Big Data, I've gained comprehensive experience through 
              my internship at Bank Islam Malaysia Berhad, where I developed automated reporting solutions and 
              Power BI dashboards managing RM150 million in budget allocations, achieving 94% efficiency improvements.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Currently serving as a Technology Graduate Trainee at Hong Leong Bank, I'm participating in a comprehensive 
              2-year program across AI & Data, Cybersecurity, IT Service Management, and IT Lifecycle & Governance. 
              This rotational experience is advancing my expertise in enterprise technology solutions and financial services innovation.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              My academic journey includes achieving Dean's List recognition for 4 semesters and developing 
              innovative projects like a cultural-sensitive speech emotion recognition system. I'm passionate 
              about leveraging data science and machine learning to create meaningful business impact. Oh, and I'm a lasagna expert too!
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <MapPin className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
                <span>Kuala Lumpur, Malaysia</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Search className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                <span>Currently employed at Hong Leong Bank, upskilling expertise in data analytics and data science</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <MapPin className="h-5 w-5 mr-2 text-purple-600 dark:text-purple-400" />
                <span>Preferred Work Area: Kuala Lumpur or Selangor, Malaysia</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Clock className="h-5 w-5 mr-2 text-orange-600 dark:text-orange-400" />
                <span>Will be available for new opportunities in late 2027</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-800">
              <img 
                src={animatedPhoto} 
                alt="One of my favorite moments"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">
                "One of my fav moments. Anyone can love a thing because. That's as easy as putting a penny in your pocket. But to love something despite. To know the flaws and love them too. That is rare and pure and perfect."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
