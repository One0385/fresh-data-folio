
import { GraduationCap, Briefcase, Award, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const milestones = [
    {
      icon: GraduationCap,
      title: "Computer Science Graduate",
      subtitle: "University of Technology",
      description: "Specialized in Big Data Analytics and Machine Learning. Graduated Magna Cum Laude with GPA 3.8/4.0",
      date: "2023",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Briefcase,
      title: "Data Engineer Intern",
      subtitle: "TechCorp Solutions",
      description: "Developed ETL pipelines processing 100K+ records daily. Optimized database queries reducing execution time by 40%",
      date: "2023",
      color: "from-teal-500 to-teal-600"
    },
    {
      icon: Award,
      title: "Academic Excellence Award",
      subtitle: "Best Final Year Project",
      description: "Recognized for developing an innovative real-time fraud detection system using machine learning",
      date: "2023",
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Me</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Fresh computer science graduate with a passion for big data analytics and a drive to solve complex problems through innovative technology solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">My Journey</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              As a recent computer science graduate, I've developed a strong foundation in big data technologies 
              through academic projects and internship experience. My journey began with a fascination for how 
              data can drive decision-making and create meaningful impact.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              During my studies, I specialized in distributed systems and machine learning, working on projects 
              that involved processing large datasets and building scalable analytics solutions. I'm eager to 
              apply my skills in a professional environment and contribute to data-driven innovations.
            </p>
            
            <div className="flex items-center text-gray-600">
              <MapPin className="h-5 w-5 mr-2 text-blue-600" />
              <span>San Francisco Bay Area</span>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&h=400&fit=crop" 
                alt="Professional workspace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-xl">
              CS
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Key Milestones</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {milestones.map((milestone, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${milestone.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <milestone.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-sm font-semibold text-blue-600 mb-2">{milestone.date}</div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h4>
                  <div className="text-blue-600 font-medium mb-4">{milestone.subtitle}</div>
                  <p className="text-gray-600 text-sm leading-relaxed">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
