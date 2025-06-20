
import { Award, ExternalLink, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Course, CategoryColors } from '@/types/training';

const CompletedCertifications = () => {
  const trackCertificateView = (certificateName: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'view_certificate', {
        event_category: 'engagement',
        event_label: certificateName,
        value: 1
      });
    }
  };

  // Calculate progress for ongoing certification - Fixed start date
  const calculateProgress = () => {
    const startDate = new Date('2025-06-14'); // Fixed start date: 14th June 2025
    const endDate = new Date('2025-08-24');
    const currentDate = new Date();
    
    const totalDuration = endDate.getTime() - startDate.getTime();
    const elapsed = currentDate.getTime() - startDate.getTime();
    
    const progress = Math.min(Math.max((elapsed / totalDuration) * 100, 0), 100);
    return Math.round(progress);
  };

  const courses: Course[] = [
    {
      title: "Data Manipulation with pandas",
      provider: "DataCamp",
      category: "Python & Data Analysis",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/1d15b0d5723c8fd2dcec2e2c27e1712c70c14077"
    },
    {
      title: "Exploratory Data Analysis in Python",
      provider: "DataCamp",
      category: "Data Analysis",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/0cf7be03d95818cebd1967ef3095ea59eb4d0ff9"
    },
    {
      title: "Intermediate Python",
      provider: "DataCamp",
      category: "Programming",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/d7d4aeb6cdab9092f0320b7ba468b59539573d34"
    },
    {
      title: "Introduction to Data Visualization with Seaborn",
      provider: "DataCamp",
      category: "Data Visualization",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/0ed43c4f196d11019c2177c8cfe2d907201184c2"
    },
    {
      title: "Introduction to Python",
      provider: "DataCamp",
      category: "Programming",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/b7a3062802ef00f03c3a26376cb4b90221a8911c"
    },
    {
      title: "Introduction to Statistics in Python",
      provider: "DataCamp",
      category: "Statistics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/a62f27cf45ac1992a41a83103e784ccc8e8134a2"
    },
    {
      title: "Joining Data with pandas",
      provider: "DataCamp",
      category: "Data Analysis",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/ad19f9e3a6cb1ae930b870d4b2e8dd653a07ba97"
    },
    {
      title: "MySQL Data Analysis",
      provider: "Maven Analytics",
      category: "Database & SQL",
      url: "https://certificates.mavenanalytics.io/de2b24cf-340e-4187-a63b-b3276ef633bd#acc.HyOWhx8d"
    },
    {
      title: "Power Query, Power Pivot & DAX",
      provider: "Maven Analytics",
      category: "Business Intelligence",
      url: "https://certificates.mavenanalytics.io/efbe0570-ef93-41d3-9f59-42b375e2e7e1#acc.OfABc4Dr"
    },
    {
      title: "Data Manipulation in KNIME",
      provider: "DataCamp",
      category: "Data Tools",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/7021d98b6696b9d00abbde50e5a40a85aac1b3fc"
    },
    {
      title: "Introduction to KNIME",
      provider: "DataCamp",
      category: "Data Tools",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/f98afa8e621104cf47ff62df9264a2e06b85af71"
    },
    {
      title: "Microsoft Power BI Data Analyst",
      provider: "Trainocate",
      category: "Business Intelligence",
      url: "https://trainocate.com/certificate/46a0696f-f409-4189-b38c-fad486c88742"
    }
  ];

  const ongoingCourse = {
    title: "Microsoft Certified Power BI Data Analyst Associate",
    provider: "Beyond4 & MyMAHIR",
    category: "Business Intelligence",
    description: "Currently brewing some Power BI magic! ☕✨ Diving deep into data modeling, visualization, and analytics. Stay tuned for the certificate reveal – it's going to be legendary! 🚀",
    startDate: "14th June 2025",
    endDate: "24th Aug 2025"
  };

  const progressPercentage = calculateProgress();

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

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Certifications & Courses
      </h2>
      
      {/* Ongoing Certification Card */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Currently In Progress</h3>
        <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-dashed border-yellow-300 dark:border-yellow-600 shadow-lg dark:bg-gray-800">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Clock className="h-6 w-6 text-white animate-pulse" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              {ongoingCourse.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{ongoingCourse.provider}</p>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-yellow-400 to-orange-500 text-white mb-3">
              {ongoingCourse.category}
            </span>
            <p className="text-sm text-gray-600 dark:text-gray-400 italic mb-4">
              {ongoingCourse.description}
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
              <div 
                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {progressPercentage}% Complete • Started on {ongoingCourse.startDate} • Ends on {ongoingCourse.endDate}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Completed Certifications */}
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Completed</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800">
            <CardContent className="p-6">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${categoryColors[course.category]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                {course.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{course.provider}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryColors[course.category]} text-white mb-4`}>
                {course.category}
              </span>
              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-teal-600 to-blue-700 hover:from-teal-700 hover:to-blue-800 text-white"
                onClick={() => {
                  trackCertificateView(course.title);
                  window.open(course.url, '_blank');
                }}
              >
                <ExternalLink className="mr-2 h-4 w-4 text-white" />
                View Certificate
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CompletedCertifications;
