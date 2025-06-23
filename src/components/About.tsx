
import { MapPin, Search, Clock } from 'lucide-react';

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
              As a Computer Science graduate specializing in Big Data, I've gained practical experience through 
              internships at Bank Islam Malaysia Berhad, where I developed automated reporting solutions and 
              Power BI dashboards managing RM150 million in budget allocations.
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
                <span>Currently seeking entry-level permanent or contract position in data analytics and data science</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <MapPin className="h-5 w-5 mr-2 text-purple-600 dark:text-purple-400" />
                <span>Preferred Work Area: Kuala Lumpur or Selangor, Malaysia</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Clock className="h-5 w-5 mr-2 text-orange-600 dark:text-orange-400" />
                <span>Available: Immediately</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/lovable-uploads/2bb64bc4-92a9-4ee7-905b-f644500ce7d7.png" 
                alt="Sky view representing endless possibilities"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">
                "This sky's got nothin' on your eyes... let's ditch this digital canvas and find a real-life view... preferably one where I can actually see those eyes sparkle. Coffee & arts, photography, foodie, conquering the world – your call." ✨
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
