import { GraduationCap, ExternalLink, Award, BookOpen, TrendingUp, Wrench, Coffee, Target, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const TrainingPage = () => {
  const courses = [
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

  const futureCertifications = [
    {
      title: "Microsoft Certified: Azure Fundamentals",
      provider: "Microsoft",
      category: "Cloud Computing",
      priority: "High"
    },
    {
      title: "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)",
      provider: "Microsoft",
      category: "Business Intelligence",
      priority: "High"
    },
    {
      title: "AWS Certified AI Practitioner (AIF-C01)",
      provider: "Amazon Web Services",
      category: "Artificial Intelligence",
      priority: "High"
    },
    {
      title: "AWS Certified Solutions Architect Associate",
      provider: "Amazon Web Services",
      category: "Cloud Architecture",
      priority: "Medium"
    },
    {
      title: "AWS Certified Solutions Architect Professional",
      provider: "Amazon Web Services",
      category: "Cloud Architecture",
      priority: "Medium"
    },
    {
      title: "AWS Certified Data Engineer Professional",
      provider: "Amazon Web Services",
      category: "Data Engineering",
      priority: "Medium"
    },
    {
      title: "AWS Certified Machine Learning Specialty",
      provider: "Amazon Web Services",
      category: "Machine Learning",
      priority: "Medium"
    },
    {
      title: "Tableau Desktop Specialist",
      provider: "Tableau",
      category: "Data Visualization",
      priority: "Medium"
    },
    {
      title: "Certified Tableau Data Analyst",
      provider: "Tableau",
      category: "Data Analysis",
      priority: "Medium"
    },
    {
      title: "SnowPro Core Certification",
      provider: "Snowflake",
      category: "Data Platform",
      priority: "Low"
    },
    {
      title: "SnowPro Advanced Architect",
      provider: "Snowflake",
      category: "Data Architecture",
      priority: "Low"
    },
    {
      title: "SnowPro Advanced Data Engineer",
      provider: "Snowflake",
      category: "Data Engineering",
      priority: "Low"
    },
    {
      title: "SnowPro Advanced Data Analyst",
      provider: "Snowflake",
      category: "Data Analysis",
      priority: "Low"
    },
    {
      title: "Databricks Data Analyst",
      provider: "Databricks",
      category: "Data Analysis",
      priority: "Low"
    },
    {
      title: "Databricks Data Engineer Associate",
      provider: "Databricks",
      category: "Data Engineering",
      priority: "Low"
    },
    {
      title: "Databricks Data Engineer Professional",
      provider: "Databricks",
      category: "Data Engineering",
      priority: "Low"
    }
  ];

  const categoryColors = {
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

  const priorityColors = {
    "High": "from-red-500 to-red-600",
    "Medium": "from-yellow-500 to-yellow-600",
    "Low": "from-green-500 to-green-600"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      {/* Header */}
      <div className="container mx-auto px-6 py-8">
        <Link to="/">
          <Button variant="outline" className="mb-8">
            ← Back to Home
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white">
            <GraduationCap className="h-10 w-10" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Continuous <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Learning</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            My commitment to professional development and staying current with evolving data technologies
          </p>
        </div>

        {/* Learning Philosophy */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="shadow-xl border-0 dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                <BookOpen className="mr-3 h-6 w-6 text-blue-600" />
                Why I Pursue Continuous Learning
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed space-y-4">
              <p className="mb-12">
                In the rapidly evolving field of data science and analytics, staying current with new technologies, 
                methodologies, and best practices is not just beneficial—it's essential. My commitment to continuous 
                learning stems from several key beliefs:
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Innovation-Driven</h4>
                  <p className="text-sm">Data science is constantly evolving. New tools and techniques emerge regularly, 
                  and staying updated ensures I can leverage the most effective solutions.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 flex items-center justify-center">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Excellence Pursuit</h4>
                  <p className="text-sm">Every new skill acquired enhances my ability to deliver higher quality 
                  insights and more impactful data-driven solutions.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 flex items-center justify-center">
                    <GraduationCap className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Career Growth</h4>
                  <p className="text-sm">Continuous learning positions me to take on more challenging projects 
                  and advance in my career as a data professional.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Professional Certification Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Professional Certifications
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 relative overflow-hidden">
              {/* Under Maintenance Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 flex items-center justify-center z-10">
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-6 border-2 border-dashed border-yellow-500 text-center">
                  <Wrench className="h-8 w-8 text-yellow-600 mx-auto mb-3 animate-pulse" />
                  <h4 className="font-bold text-yellow-800 dark:text-yellow-300 mb-2">Under Construction 🚧</h4>
                  <p className="text-sm text-yellow-700 dark:text-yellow-400">
                    Currently cramming for PL-300... <br />
                    Please excuse the brain fog! ☕
                  </p>
                </div>
              </div>
              
              <CardContent className="p-6 opacity-50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Microsoft Certified: Power BI Data Analyst Associate (PL-300)
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Microsoft</p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500 to-blue-600 text-white mb-4">
                  Business Intelligence
                </span>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Coffee className="mr-2 h-4 w-4" />
                  Status: Preparing (fueled by coffee and determination)
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 relative overflow-hidden">
              {/* Under Maintenance Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 flex items-center justify-center z-10">
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-6 border-2 border-dashed border-yellow-500 text-center">
                  <Wrench className="h-8 w-8 text-yellow-600 mx-auto mb-3 animate-pulse" />
                  <h4 className="font-bold text-yellow-800 dark:text-yellow-300 mb-2">Under Construction 🚧</h4>
                  <p className="text-sm text-yellow-700 dark:text-yellow-400">
                    Currently studying for CLF-C02... <br />
                    Cloud computing here I come! ☁️
                  </p>
                </div>
              </div>
              
              <CardContent className="p-6 opacity-50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  AWS Certified Cloud Practitioner (CLF-C02)
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Amazon Web Services</p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-yellow-500 to-yellow-600 text-white mb-4">
                  Cloud Computing
                </span>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Coffee className="mr-2 h-4 w-4" />
                  Status: Preparing (learning the cloud basics!)
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Future Learning Goals Section */}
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
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryColors[cert.category]} text-white mb-4`}>
                    {cert.category}
                  </span>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="mr-2 h-4 w-4" />
                    Planned Learning Goal
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Completed Certifications & Courses */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Completed Certifications & Courses
          </h2>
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
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                    onClick={() => window.open(course.url, '_blank')}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Certificate
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrainingPage;
