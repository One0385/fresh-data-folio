
import { GraduationCap, Briefcase, Award, Code } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Timeline = () => {
  const timelineEvents = [
    {
      year: "2025-Present",
      title: "Technology Graduate Trainee",
      description: "Participating in a comprehensive 2-year program across four core technology areas: AI & Data (Cloud Engineer), Cybersecurity, IT Service Management, and IT Lifecycle & Governance. Contributing to Hong Leong Bank's Digital-at-the-Core transformation while developing enterprise technology expertise in financial services.",
      type: "professional",
      icon: Briefcase,
      color: "from-blue-500 to-blue-600",
      organization: "Hong Leong Bank"
    },
    {
      year: "2025",
      title: "Graduated with Computer Science Degree",
      description: "Completed Bachelor of Computer Science (Honours) degree specializing in Big Data Analytics with second upper class (CGPA 3.48/4.00). Consistently achieved GPA above 3.5, earning Dean's List Award for 4 semesters. Final year project on cross-cultural speech emotion recognition achieved 82% accuracy.",
      type: "education",
      icon: GraduationCap,
      color: "from-green-500 to-green-600"
    },
    {
      year: "2024-2025",
      title: "Digital Intern",
      description: "Built interactive Power BI dashboards tracking RM150 million budget allocations. Reduced report generation time by 94% from 4 hours to 15 minutes.",
      type: "professional",
      icon: Briefcase,
      color: "from-purple-500 to-purple-600",
      organization: "Bank Islam Malaysia Berhad"
    },
    {
      year: "2023-2024",
      title: "Final Year Project Achievement",
      description: "Developed Cultural-Sensitive Speech Emotion Recognition system achieving 82% accuracy, analyzing 4,000+ MFCCs to address cultural bias in emotion detection.",
      type: "project",
      icon: Code,
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A timeline of my academic achievements and professional milestones
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 to-teal-200 dark:from-blue-800 dark:to-teal-800"></div>
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div key={index} className="relative flex items-start group">
                  {/* Timeline dot */}
                  <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r ${event.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 z-10`}>
                    <event.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className="ml-8 flex-1">
                    <Card className="group-hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg dark:bg-gray-800 dark:shadow-gray-900/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${event.color} text-white`}>
                            {event.year}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            event.type === 'education' 
                              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                              : event.type === 'professional'
                              ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                              : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                          }`}>
                            {event.type === 'education' ? 'Education' : event.type === 'professional' ? 'Professional' : 'Project'}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                          {event.title}
                        </h3>
                        {event.organization && (
                          <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">
                            {event.organization}
                          </p>
                        )}
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {event.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
