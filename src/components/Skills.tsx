
import { Database, BarChart3, Brain, Code, Cloud, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
    {
      icon: Database,
      title: "Data Management & Processing",
      skills: ["SQL", "MySQL", "PostgreSQL", "MongoDB", "Data Preprocessing", "Web Scraping"],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: BarChart3,
      title: "Data Analytics & ML",
      skills: ["Python", "R", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Statistical Analysis"],
      color: "from-teal-500 to-teal-600"
    },
    {
      icon: Code,
      title: "Programming Languages",
      skills: ["SQL", "Python", "R", "C", "C++", "C#", "Java", "HTML", "CSS", "JavaScript", "PHP"],
      color: "from-indigo-500 to-indigo-600"
    },
    {
      icon: Cloud,
      title: "Tools & Platforms",
      skills: ["Microsoft Excel", "Power BI", "VBA Excel", "AWS", "Azure", "GCP", "Selenium", "VADER"],
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Proficient in data analytics, machine learning, and business intelligence tools
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 dark:shadow-gray-900/20">
              <CardContent className="p-8">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
