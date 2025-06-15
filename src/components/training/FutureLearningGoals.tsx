
import { Target, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FutureCertification, CategoryColors, PriorityColors } from '@/types/training';

const FutureLearningGoals = () => {
  const futureCertifications: FutureCertification[] = [
    {
      title: "Microsoft Certified: Azure Fundamentals",
      provider: "Microsoft",
      category: "Cloud Computing",
      priority: "High",
      status: "Planning Phase"
    },
    {
      title: "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)",
      provider: "Microsoft",
      category: "Business Intelligence",
      priority: "High",
      status: "Study Materials Ready"
    },
    {
      title: "AWS Certified AI Practitioner (AIF-C01)",
      provider: "Amazon Web Services",
      category: "Artificial Intelligence",
      priority: "High",
      status: "Roadmap Defined"
    },
    {
      title: "AWS Certified Solutions Architect Associate",
      provider: "Amazon Web Services",
      category: "Cloud Architecture",
      priority: "Medium",
      status: "Future Goal"
    },
    {
      title: "AWS Certified Solutions Architect Professional",
      provider: "Amazon Web Services",
      category: "Cloud Architecture",
      priority: "Medium",
      status: "Long-term Plan"
    },
    {
      title: "AWS Certified Data Engineer Professional",
      provider: "Amazon Web Services",
      category: "Data Engineering",
      priority: "Medium",
      status: "Future Goal"
    },
    {
      title: "AWS Certified Machine Learning Specialty",
      provider: "Amazon Web Services",
      category: "Machine Learning",
      priority: "Medium",
      status: "Research Phase"
    },
    {
      title: "Tableau Desktop Specialist",
      provider: "Tableau",
      category: "Data Visualization",
      priority: "Medium",
      status: "Planning Phase"
    },
    {
      title: "Certified Tableau Data Analyst",
      provider: "Tableau",
      category: "Data Analysis",
      priority: "Medium",
      status: "Future Goal"
    },
    {
      title: "SnowPro Core Certification",
      provider: "Snowflake",
      category: "Data Platform",
      priority: "Low",
      status: "Long-term Plan"
    },
    {
      title: "SnowPro Advanced Architect",
      provider: "Snowflake",
      category: "Data Architecture",
      priority: "Low",
      status: "Long-term Plan"
    },
    {
      title: "SnowPro Advanced Data Engineer",
      provider: "Snowflake",
      category: "Data Engineering",
      priority: "Low",
      status: "Long-term Plan"
    },
    {
      title: "SnowPro Advanced Data Analyst",
      provider: "Snowflake",
      category: "Data Analysis",
      priority: "Low",
      status: "Long-term Plan"
    },
    {
      title: "Databricks Data Analyst",
      provider: "Databricks",
      category: "Data Analysis",
      priority: "Low",
      status: "Future Goal"
    },
    {
      title: "Databricks Data Engineer Associate",
      provider: "Databricks",
      category: "Data Engineering",
      priority: "Low",
      status: "Future Goal"
    },
    {
      title: "Databricks Data Engineer Professional",
      provider: "Databricks",
      category: "Data Engineering",
      priority: "Low",
      status: "Long-term Plan"
    }
  ];

  const categoryColors: CategoryColors = {
    "Python & Data Analysis": "from-blue-500 to-blue-600",
    "Data Analysis": "from-teal-500 to-teal-600",
    "Programming": "from-indigo-500 to-indigo-600",
    "Data Visualization": "from-purple-500 to-purple-600",
    "Statistics": "from-green-500 to-green-600",
    "Database & SQL": "from-orange-500 to-orange-600",
    "Business Intelligence": "from-red-500 to-red-600",
    "Data Tools": "from-pink-500 to-pink-600",
    "Cloud Computing": "from-yellow-500 to-yellow-600",
    "Cloud Architecture": "from-cyan-500 to-cyan-600",
    "Data Engineering": "from-emerald-500 to-emerald-600",
    "Machine Learning": "from-violet-500 to-violet-600",
    "Artificial Intelligence": "from-rose-500 to-rose-600",
    "Data Platform": "from-amber-500 to-amber-600",
    "Data Architecture": "from-lime-500 to-lime-600"
  };

  const priorityColors: PriorityColors = {
    "High": "from-red-500 to-red-600",
    "Medium": "from-yellow-500 to-yellow-600",
    "Low": "from-green-500 to-green-600"
  };

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Future Learning Goals
      </h2>
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="shadow-xl border-0 dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
              <Target className="mr-3 h-6 w-6 text-purple-600" />
              Strategic Certification Roadmap
            </CardTitle>
          </CardHeader>
          <CardContent className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            <p className="mb-6">
              My professional development roadmap focuses on building expertise across key areas of modern data 
              and cloud technologies. These certifications are strategically planned to enhance my capabilities 
              in cloud architecture, data engineering, machine learning, and advanced analytics platforms.
            </p>
            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-red-500 to-red-600 mr-2"></div>
                <span className="text-sm font-medium">High Priority</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 mr-2"></div>
                <span className="text-sm font-medium">Medium Priority</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-500 to-green-600 mr-2"></div>
                <span className="text-sm font-medium">Long-term Goal</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {futureCertifications.map((cert, index) => (
          <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${categoryColors[cert.category]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${priorityColors[cert.priority]} text-white`}>
                  {cert.priority}
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                {cert.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{cert.provider}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryColors[cert.category]} text-white mb-3`}>
                {cert.category}
              </span>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-500 dark:text-gray-400">
                  <Calendar className="mr-2 h-4 w-4" />
                  Planned Learning Goal
                </div>
                <Badge variant="outline" className="text-xs">
                  {cert.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FutureLearningGoals;
