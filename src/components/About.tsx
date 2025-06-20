
import { GraduationCap, MapPin, Heart, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Asymmetrical Background Elements */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute top-20 left-0 w-96 h-64 bg-blue-600 transform -rotate-12 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-teal-500 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            From Computer Science graduate to aspiring data professional, driven by curiosity and passion for insights
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Column - Image */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-br from-blue-500/20 to-teal-500/20 rounded-full blur-xl"></div>
            <div className="relative transform hover:scale-105 transition-transform duration-500">
              <img 
                src="/lovable-uploads/5b43a4a0-57a0-4013-9c33-797141012194.png" 
                alt="Lokman Hakim - Journey" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                  "Alhamdulillah for all the opportunities, and I just love the sky so much — can't wait to bring you to see the sky together!"
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 transform -rotate-1 hover:rotate-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Educational Background</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Bachelor of Computer Science (Honours) in Big Data Analytics from Asia Pacific University of Technology & Innovation (APU). My academic journey has equipped me with a strong foundation in data structures, algorithms, and statistical analysis, preparing me for the evolving landscape of data science.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 transform rotate-1 hover:rotate-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Career Aspirations</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Seeking an entry-level Data Analyst position to launch my career trajectory toward Machine Learning Engineering and Data Engineering roles. I'm passionate about transforming raw data into actionable insights that drive business decisions.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 transform -rotate-1 hover:rotate-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">What Drives Me</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  I believe in the power of data to solve real-world problems and create meaningful impact. Whether it's analyzing customer sentiment, optimizing business processes, or building predictive models, I'm driven by curiosity and the desire to make data-driven decisions accessible to everyone.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
