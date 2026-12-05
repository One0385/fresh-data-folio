
import { GraduationCap, Briefcase, Award, Code } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Timeline = () => {
  const timelineEvents = [
    {
      year: "Aug 2026 – Present",
      title: "Cloud Engineer",
      description: "Driving two core pillars—Infrastructure/Platform Engineering and Development—leveraging Google Cloud Platform (GCP) and scalable cloud infrastructure to power enterprise banking operations.",
      type: "professional",
      icon: Briefcase,
      color: "from-blue-600 to-indigo-600",
      organization: "Hong Leong Bank Berhad"
    },
    {
      year: "Sep 2025 – Sep 2026",
      title: "Cloud, AI & Automation Engineer (Graduate Trainee)",
      description: "Completed rotations across Cloud & AI Automation, Security Engineering, ITSM/AIOps, and IT Governance: architected a Gemini-powered Knowledge Error Database (KEDB), deployed a Loan Origination LLM chatbot, built Google Flows and Cisco ISE 100% SLA email agents, assessed global WAF vendors against BNM RMIT & MAS TPRM, and governed APAC GLPi rollout.",
      type: "professional",
      icon: Briefcase,
      color: "from-blue-500 to-teal-500",
      organization: "Hong Leong Bank Berhad"
    },
    {
      year: "Sep 2025",
      title: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
      description: "Earned Microsoft PL-300 certification alongside completing the MyMahir Data Analytics program and DataCamp's Data Analyst in Python Skill Track.",
      type: "education",
      icon: Award,
      color: "from-amber-500 to-orange-500",
      organization: "Microsoft"
    },
    {
      year: "Sep 2024 – Jan 2025",
      title: "Digital Intern",
      description: "Built interactive Power BI dashboards tracking RM150 million CAPEX/OPEX allocations—reducing report generation time by 94% (4 hours to 15 minutes)—and automated Flexera software audits with Excel VBA (98% time reduction).",
      type: "professional",
      icon: Briefcase,
      color: "from-purple-500 to-purple-600",
      organization: "Bank Islam Malaysia Berhad"
    },
    {
      year: "Oct 2021 – Jan 2025",
      title: "B.Sc. (Hons.) Computer Science — Big Data Analytics",
      description: "Graduated with CGPA 3.48/4.00 and earned 4x Dean's List Awards (GPA > 3.5). Served as Secretary of the Computer Science Club (coordinating 5 events for 50+ attendees and mentoring 20 members) and built an 82%-accuracy Cross-Cultural Speech Emotion Recognition FYP.",
      type: "education",
      icon: GraduationCap,
      color: "from-green-500 to-green-600",
      organization: "Universiti Teknologi MARA (UiTM)"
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
