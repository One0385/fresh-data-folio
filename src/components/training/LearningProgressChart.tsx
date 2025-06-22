
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const LearningProgressChart = () => {
  const learningData = [
    { month: 'Jan 2023', skills: 65, certifications: 2, projects: 3 },
    { month: 'Mar 2023', skills: 70, certifications: 3, projects: 5 },
    { month: 'Jun 2023', skills: 78, certifications: 4, projects: 8 },
    { month: 'Sep 2023', skills: 85, certifications: 6, projects: 12 },
    { month: 'Dec 2023', skills: 88, certifications: 8, projects: 15 },
    { month: 'Mar 2024', skills: 92, certifications: 10, projects: 18 },
    { month: 'Jun 2024', skills: 95, certifications: 12, projects: 22 },
  ];

  const skillBreakdown = [
    { skill: 'Data Analysis', level: 95 },
    { skill: 'Machine Learning', level: 88 },
    { skill: 'Python', level: 92 },
    { skill: 'Power BI', level: 85 },
    { skill: 'SQL', level: 90 },
    { skill: 'Statistics', level: 87 },
  ];

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Learning Journey <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Visualization</span>
      </h2>
      
      <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {/* Progress Over Time Chart */}
        <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              Skills Development Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={learningData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="month" 
                  className="text-xs"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  className="text-xs"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="skills"
                  stroke="#3B82F6"
                  fill="url(#skillsGradient)"
                  strokeWidth={3}
                />
                <defs>
                  <linearGradient id="skillsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Skills Proficiency */}
        <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              Current Skill Proficiency
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {skillBreakdown.map((skill, index) => (
              <div key={skill.skill} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-gray-700 dark:text-gray-300">{skill.skill}</span>
                  <span className="text-blue-600 dark:text-blue-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-teal-600 h-2.5 rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${skill.level}%`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LearningProgressChart;
