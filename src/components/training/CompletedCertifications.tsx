import { Award, ExternalLink, Calendar } from 'lucide-react';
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
    <div className="mb-14">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Completed Certifications &amp; Courses ({filteredCompletedCourses.length})
        </h2>
        {monthFilter && (
          <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-1">
            Filtered by: {monthFilter.month} ({monthFilter.courses.length} courses)
          </div>
        )}
      </div>

      {/* Completed Certifications */}
      {filteredCompletedCourses.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCompletedCourses.map((course, index) => (
            <Card key={index} className="group hover:shadow-md transition-all duration-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
              <CardContent className="p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${categoryColors[course.category]} flex items-center justify-center`}>
                      <Award className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      {course.issuedDate}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{course.provider}</p>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-gradient-to-r ${categoryColors[course.category]} text-white mb-4`}>
                    {course.category}
                  </span>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  className="w-full rounded-xl text-xs"
                  onClick={() => {
                    trackCertificateView(course.title);
                    window.open(course.url, '_blank', 'noopener,noreferrer');
                  }}
                >
                  <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                  View Certificate
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompletedCertifications;
