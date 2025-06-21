
import { GraduationCap, Briefcase, Award, MapPin, Search, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const milestones = [
    {
      icon: GraduationCap,
      title: "Bachelor of Computer Science (Honours)",
      subtitle: "Universiti Teknologi MARA",
      description: "Major in Big Data (Data Science) with CGPA 3.48/4.00. Consistently achieved GPA above 3.5, earning Dean's List Award for 4 semesters.",
      date: "Oct 2021 - Jan 2025",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Briefcase,
      title: "Digital Intern",
      subtitle: "Bank Islam Malaysia Berhad",
      description: "Built Power BI dashboards tracking RM150 million budget allocations. Reduced report generation time by 94% and manual audit time by 98% through automation.",
      date: "Sep 2024 - Jan 2025",
      color: "from-teal-500 to-teal-600"
    },
    {
      icon: Award,
      title: "Final Year Project Achievement",
      subtitle: "Cultural-Sensitive Speech Emotion Recognition",
      description: "Developed cross-cultural AI system achieving 82% accuracy, analyzing 4,000+ MFCCs to address cultural bias in emotion detection.",
      date: "Oct 2023 - Jul 2024",
      color: "from-purple-500 to-purple-600"
    }
  ];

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

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center mb-16">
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
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-xl">
              LH
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">
                "This sky's got nothin' on your eyes... let's ditch this digital canvas and find a real-life view... preferably one where I can actually see those eyes sparkle. Coffee & arts, photography, foodie, conquering the world – your call." ✨
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">Key Milestones</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {milestones.map((milestone, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 dark:shadow-gray-900/20">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${milestone.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <milestone.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">{milestone.date}</div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{milestone.title}</h4>
                  <div className="text-blue-600 dark:text-blue-400 font-medium mb-4">{milestone.subtitle}</div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{milestone.description}</p>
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
