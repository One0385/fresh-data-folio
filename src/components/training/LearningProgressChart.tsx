
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const LearningProgressChart = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Course data from CompletedCertifications
  const allCourses = [
    { category: "Data Analytics", count: 7 },
    { category: "Programming", count: 2 },
    { category: "Business Intelligence", count: 3 },
    { category: "Database", count: 1 },
    { category: "Data Science", count: 2 },
    { category: "Soft Skill", count: 2 }
  ];

  const categoryColors = {
    "Programming": "#6366f1",
    "Business Intelligence": "#ef4444",
    "Data Analytics": "#14b8a6",
    "Data Engineering": "#10b981",
    "Data Science": "#ec4899",
    "Cloud Computing": "#f59e0b",
    "Database": "#f97316",
    "Artificial Intelligence": "#f43f5e",
    "Machine Learning": "#8b5cf6",
    "Soft Skill": "#3b82f6"
  };

  const categories = ['All', ...allCourses.map(course => course.category)];

  const filteredData = selectedCategory === 'All' 
    ? allCourses 
    : allCourses.filter(course => course.category === selectedCategory);

  const totalCourses = filteredData.reduce((sum, course) => sum + course.count, 0);

  const pieData = filteredData.map(course => ({
    name: course.category,
    value: course.count,
    color: categoryColors[course.category as keyof typeof categoryColors]
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percentage = ((data.value / totalCourses) * 100).toFixed(1);
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="font-medium text-gray-900 dark:text-white">{data.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {data.value} courses ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const renderSectionContent = () => {
    const categoryFilter = selectedCategory === 'All' ? null : selectedCategory;
    
    return (
      <div className="space-y-8 mt-8">
        {/* Professional Certifications */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Certifications {categoryFilter && `- ${categoryFilter}`}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            {categoryFilter 
              ? `Showing professional certifications for ${categoryFilter} category`
              : 'All professional certifications across all categories'
            }
          </p>
        </div>

        {/* Certifications & Courses */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Certifications & Courses {categoryFilter && `- ${categoryFilter}`}
          </h3>
          
          {/* Currently in Progress */}
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">
              Currently in Progress {categoryFilter && `- ${categoryFilter}`}
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {categoryFilter 
                ? `Active courses and certifications in ${categoryFilter}`
                : 'All currently active courses and certifications'
              }
            </p>
          </div>

          {/* Completed */}
          <div>
            <h4 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">
              Completed {categoryFilter && `- ${categoryFilter}`}
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {categoryFilter 
                ? `Completed courses and certifications in ${categoryFilter}`
                : 'All completed courses and certifications'
              }
            </p>
          </div>
        </div>

        {/* Future Learning Goals */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Future Learning Goals {categoryFilter && `- ${categoryFilter}`}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            {categoryFilter 
              ? `Planned learning goals for ${categoryFilter} category`
              : 'All planned learning goals across all categories'
            }
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Learning Journey <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Overview</span>
      </h2>
      
      <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 animate-fade-in max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            Course Distribution by Category
          </CardTitle>
          
          {/* Filter buttons */}
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`transition-all duration-300 ${
                  selectedCategory === category 
                    ? "bg-gradient-to-r from-blue-600 to-teal-600 text-white" 
                    : "hover:bg-blue-50 dark:hover:bg-blue-900/30"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Pie Chart */}
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name }) => name}
                    labelLine={false}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend and Statistics */}
            <div className="space-y-4">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {totalCourses}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {selectedCategory === 'All' ? 'Total Courses' : `${selectedCategory} Courses`}
                </div>
              </div>

              <div className="space-y-3">
                {filteredData.map((course, index) => (
                  <div key={course.category} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: categoryColors[course.category as keyof typeof categoryColors] }}
                      ></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {course.category}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        {course.count}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        ({((course.count / totalCourses) * 100).toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section Content based on filter */}
          {renderSectionContent()}
        </CardContent>
      </Card>
    </div>
  );
};

export default LearningProgressChart;
