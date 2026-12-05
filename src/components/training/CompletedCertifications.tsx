import { Award, ExternalLink, Clock, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Course, CategoryColors } from '@/types/training';

interface CompletedCertificationsProps {
  selectedCategory?: string;
  monthFilter?: { month: string; courses: string[] } | null;
}

const CompletedCertifications = ({ selectedCategory = 'All', monthFilter = null }: CompletedCertificationsProps) => {
  const trackCertificateView = (certificateName: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'view_certificate', {
        event_category: 'engagement',
        event_label: certificateName,
        value: 1
      });
    }
  };

  const courses: Course[] = [
    {
      title: "AWS Cloud Practitioner Essentials",
      provider: "Trainocate",
      category: "Cloud Computing",
      url: "https://trainocate.com/certificate/2d2480db-45bf-437a-bdcf-c591eb9cec02",
      issuedDate: "Dec 2025"
    },
    {
      title: "Microsoft Certified Power BI Data Analyst Associate",
      provider: "Microsoft",
      category: "Business Intelligence",
      url: "https://learn.microsoft.com/api/credentials/share/en-us/LokmanHakimMuhd-0198/37660A29D83E910E?sharingId=1A076AD3E2600219",
      issuedDate: "Sep 2025"
    },
    {
      title: "SQL (Advanced)",
      provider: "HackerRank",
      category: "Database",
      url: "https://www.hackerrank.com/certificates/c3e7f68da4ce",
      issuedDate: "Jul 2025"
    },
    {
      title: "SQL (Intermediate)",
      provider: "HackerRank",
      category: "Database",
      url: "https://www.hackerrank.com/certificates/109935ca70f7",
      issuedDate: "Jul 2025"
    },
    {
      title: "Data Manipulation in SQL",
      provider: "DataCamp",
      category: "Database",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/3f9bca60b973fc976c39cc7456021a81b88f7ac8",
      issuedDate: "Jul 2025"
    },
    {
      title: "Data Analyst in Python Skill Track",
      provider: "DataCamp",
      category: "Data Analytics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/98f6c198b66408dd0c58665f1566e2d43b76edd6",
      issuedDate: "Jun 2025"
    },
    {
      title: "Hypothesis Testing in Python",
      provider: "DataCamp",
      category: "Data Analytics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/fb19aa7c3e3894a9a5cc151e9d8164f564e73f0e",
      issuedDate: "Jun 2025"
    },
    {
      title: "Introduction to SQL",
      provider: "DataCamp",
      category: "Database",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/1d866672db33c33a5c85d82904bc43bcda2543df",
      issuedDate: "Jun 2025"
    },
    {
      title: "Intermediate SQL",
      provider: "DataCamp",
      category: "Database",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/027e05ea1620d41f3dc3bab71043eafbb956d2d5",
      issuedDate: "Jun 2025"
    },
    {
      title: "Joining Data in SQL",
      provider: "DataCamp",
      category: "Database",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/1821bd9a9d3c945efcd429644974b69ef6d24c13",
      issuedDate: "Jun 2025"
    },
    {
      title: "Sampling in Python",
      provider: "DataCamp",
      category: "Data Analytics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/19ba6100dd53ee42cd91cbed9ab64dc6ee6831d7",
      issuedDate: "Jun 2025"
    },
    {
      title: "Data Manipulation with pandas",
      provider: "DataCamp",
      category: "Data Analytics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/1d15b0d5723c8fd2dcec2e2c27e1712c70c14077",
      issuedDate: "May 2025"
    },
    {
      title: "Exploratory Data Analysis in Python",
      provider: "DataCamp",
      category: "Data Analytics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/0cf7be03d95818cebd1967ef3095ea59eb4d0ff9",
      issuedDate: "May 2025"
    },
    {
      title: "Intermediate Python",
      provider: "DataCamp",
      category: "Programming",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/d7d4aeb6cdab9092f0320b7ba468b59539573d34",
      issuedDate: "May 2025"
    },
    {
      title: "Introduction to Data Visualization with Seaborn",
      provider: "DataCamp",
      category: "Data Analytics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/0ed43c4f196d11019c2177c8cfe2d907201184c2",
      issuedDate: "May 2025"
    },
    {
      title: "Introduction to Python",
      provider: "DataCamp",
      category: "Programming",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/b7a3062802ef00f03c3a26376cb4b90221a8911c",
      issuedDate: "May 2025"
    },
    {
      title: "Introduction to Statistics in Python",
      provider: "DataCamp",
      category: "Data Analytics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/a62f27cf45ac1992a41a83103e784ccc8e8134a2",
      issuedDate: "May 2025"
    },
    {
      title: "Joining Data with pandas",
      provider: "DataCamp",
      category: "Data Analytics",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/ad19f9e3a6cb1ae930b870d4b2e8dd653a07ba97",
      issuedDate: "May 2025"
    },
    {
      title: "MySQL Data Analysis",
      provider: "Maven Analytics",
      category: "Database",
      url: "https://certificates.mavenanalytics.io/de2b24cf-340e-4187-a63b-b3276ef633bd#acc.HyOWhx8d",
      issuedDate: "May 2025"
    },
    {
      title: "SQL (Basic)",
      provider: "HackerRank",
      category: "Database",
      url: "https://www.hackerrank.com/certificates/iframe/0007b8681877",
      issuedDate: "Apr 2025"
    },
    {
      title: "Power Query, Power Pivot & DAX",
      provider: "Maven Analytics",
      category: "Business Intelligence",
      url: "https://certificates.mavenanalytics.io/efbe0570-ef93-41d3-9f59-42b375e2e7e1#acc.OfABc4Dr",
      issuedDate: "Apr 2025"
    },
    {
      title: "BERSAMA MALAYSIA: Microsoft AI For All",
      provider: "Microsoft",
      category: "Artificial Intelligence",
      url: "https://pepper-s-site-1c7b.thinkific.com/certificates/tguvhcciuq",
      issuedDate: "Feb 2025"
    },
    {
      title: "Data Manipulation in KNIME",
      provider: "DataCamp",
      category: "Data Science",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/7021d98b6696b9d00abbde50e5a40a85aac1b3fc",
      issuedDate: "Jan 2025"
    },
    {
      title: "Introduction to KNIME",
      provider: "DataCamp",
      category: "Data Science",
      url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/f98afa8e621104cf47ff62df9264a2e06b85af71",
      issuedDate: "Jan 2025"
    },
    {
      title: "Practical Leadership Skills",
      provider: "Udemy",
      category: "Soft Skill",
      url: "https://www.udemy.com/certificate/UC-b7471911-4b9e-49f6-a716-3c68e41fbd9d/",
      issuedDate: "Oct 2024"
    },
    {
      title: "Master Confident Presentations",
      provider: "Udemy",
      category: "Soft Skill",
      url: "https://www.udemy.com/certificate/UC-d29685c9-e690-4b58-a035-45c5c8585325/",
      issuedDate: "Oct 2024"
    },
    {
      title: "Microsoft Power BI Data Analyst",
      provider: "Trainocate",
      category: "Business Intelligence",
      url: "https://trainocate.com/certificate/46a0696f-f409-4189-b38c-fad486c88742",
      issuedDate: "Aug 2024"
    }
  ];

  const ongoingCourses = [
    {
      title: "Associate Data Analyst in SQL Skill Track",
      provider: "DataCamp",
      category: "Database",
      description: "🚫 PAUSED! My DataCamp membership expired and my wallet is crying! 💸 Will be back when I stop eating instant noodles! 🍜",
      endDate: "TBD (when wallet recovers)",
      progress: 20,
      isPaused: true
    },
    {
      title: "Data Analyst in R Skill Track",
      provider: "DataCamp",
      category: "Data Analytics",
      description: "🚫 PAUSED! Budget says no, but R says yes... eventually! 📊 Hibernating until funds are available! 💰",
      endDate: "TBD (saving pennies)",
      progress: 15,
      isPaused: true
    },
    {
      title: "Data Analyst in Tableau Skill Track",
      provider: "DataCamp",
      category: "Data Analytics",
      description: "🚫 PAUSED! Tableau will have to wait while I master the art of budgeting! 🎨💸 Coming back stronger!",
      endDate: "TBD (budget planning)",
      progress: 10,
      isPaused: true
    }
  ];

  const categoryColors: CategoryColors = {
    "Programming": "from-indigo-500 to-indigo-600",
    "Business Intelligence": "from-red-500 to-red-600",
    "Data Analytics": "from-teal-500 to-teal-600",
    "Data Engineering": "from-emerald-500 to-emerald-600",
    "Data Science": "from-pink-500 to-pink-600",
    "Cloud Computing": "from-amber-500 to-amber-600",
    "Database": "from-orange-500 to-orange-600",
    "Artificial Intelligence": "from-rose-500 to-rose-600",
    "Machine Learning": "from-violet-500 to-violet-600",
    "Soft Skill": "from-blue-500 to-blue-600"
  };

  // Filter courses based on selected category
  const filteredOngoingCourses = selectedCategory === 'All' 
    ? ongoingCourses 
    : ongoingCourses.filter(course => course.category === selectedCategory);

  let filteredCompletedCourses = selectedCategory === 'All' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  // Apply month filter if active
  if (monthFilter) {
    filteredCompletedCourses = filteredCompletedCourses.filter(course => 
      monthFilter.courses.includes(course.title)
    );
  }

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Certifications & Courses
        {monthFilter && (
          <div className="text-base font-normal text-blue-600 dark:text-blue-400 mt-2">
            Filtered by: {monthFilter.month} ({monthFilter.courses.length} courses)
          </div>
        )}
      </h2>
      
      {/* Ongoing Certification Cards */}
      {filteredOngoingCourses.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Currently In Progress</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {filteredOngoingCourses.map((course, index) => (
              <Card key={index} className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-dashed shadow-lg dark:bg-gray-800 ${course.isPaused ? 'border-red-300 dark:border-red-600' : 'border-yellow-300 dark:border-yellow-600'}`}>
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${course.isPaused ? 'from-red-400 to-red-500' : 'from-yellow-400 to-orange-500'}`}>
                    <Clock className={`h-6 w-6 text-white ${course.isPaused ? '' : 'animate-pulse'}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{course.provider}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryColors[course.category]} text-white mb-3`}>
                    <span className="font-bold">{course.category}</span>
                  </span>
                  <p className="text-sm text-gray-600 dark:text-gray-400 italic mb-4">
                    {course.description}
                  </p>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-1000 ease-out ${course.isPaused ? 'bg-gradient-to-r from-red-400 to-red-500' : 'bg-gradient-to-r from-yellow-400 to-orange-500'}`}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {course.progress}% Complete • {course.isPaused ? '⏸️ Paused' : `Ends on ${course.endDate}`}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Completed Certifications */}
      {filteredCompletedCourses.length > 0 && (
        <>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Completed</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompletedCourses.map((course, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${categoryColors[course.category]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{course.provider}</p>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <Calendar className="mr-1 h-3 w-3" />
                    Issued: {course.issuedDate}
                  </div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryColors[course.category]} text-white mb-4`}>
                    <span className="font-bold">{course.category}</span>
                  </span>
                   <Button 
                    size="sm" 
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white"
                    onClick={() => {
                      if (course.isPending) {
                        alert("Certificate will be issued by MyMAHIR soon! 🎓 Stay tuned!");
                        return;
                      }
                      trackCertificateView(course.title);
                      window.open(course.url, '_blank');
                    }}
                  >
                    <ExternalLink className="mr-2 h-4 w-4 text-white" />
                    {course.isPending ? "Certificate Pending" : "View Certificate"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CompletedCertifications;
