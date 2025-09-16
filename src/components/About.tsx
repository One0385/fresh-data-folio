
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
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">From Data Dreams to Digital Reality</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              What started as curiosity about how numbers tell stories has evolved into a journey of transforming complex data into meaningful business solutions. As a Computer Science graduate specializing in Big Data, I've discovered that the real magic happens when technology meets human insight.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              My adventure began at Bank Islam Malaysia Berhad, where I turned spreadsheet chaos into streamlined automated reporting solutions and Power BI dashboards. Managing RM150 million in budget allocations taught me that behind every data point is a decision that matters, and achieving 94% efficiency improvements showed me the tangible impact of good data storytelling.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Now, as a Technology Graduate Trainee at Hong Leong Bank, I'm diving deeper into the intersection of finance and technology through a comprehensive 2-year program spanning AI & Data, Cybersecurity, IT Service Management, and IT Lifecycle & Governance. Each rotation unveils new perspectives on how enterprise technology can drive innovation in financial services.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Beyond the technical achievements, like earning Dean's List recognition for 4 semesters and developing a cultural-sensitive speech emotion recognition system; I'm driven by a simple belief: data science and machine learning should create solutions that genuinely improve how businesses serve people.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              When I'm not analyzing datasets or building dashboards, you'll find me perfecting my lasagna recipe (because even data scientists need a creative outlet that doesn't involve Python!).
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
                <span>Will be available for new opportunities in late 2028 or 2029</span>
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
