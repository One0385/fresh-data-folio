
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import ProfessionalCertifications from './ProfessionalCertifications';
import CompletedCertifications from './CompletedCertifications';
import FutureLearningGoals from './FutureLearningGoals';

const LearningProgressChart = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Course data from CompletedCertifications
  const allCourses = [
    { category: "Data Analytics", count: 10 },
    { category: "Programming", count: 2 },
    { category: "Business Intelligence", count: 4 },
    { category: "Database", count: 3 },
    { category: "Data Science", count: 2 },
    { category: "Soft Skill", count: 2 },
    { category: "Cloud Computing", count: 1 }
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

  // For pie chart, we show all data but dim non-selected categories when filtering
  const pieData = allCourses.map(course => ({
    name: course.category,
    value: course.count,
    color: categoryColors[course.category as keyof typeof categoryColors],
    isSelected: selectedCategory === 'All' || selectedCategory === course.category
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const totalAllCourses = allCourses.reduce((sum, course) => sum + course.count, 0);
      const percentage = ((data.value / totalAllCourses) * 100).toFixed(1);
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

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name, value }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    // Only show label on larger screens and for larger slices
    if (window.innerWidth < 768 || value < 2) return null;

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="text-xs font-medium"
      >
        {name}
      </text>
    );
  };

  const handlePieClick = (data: any) => {
    setSelectedCategory(data.name);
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
                    label={renderCustomLabel}
                    labelLine={false}
                    onClick={handlePieClick}
                    className="cursor-pointer"
                  >
                    {pieData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color} 
                        fillOpacity={entry.isSelected ? 1 : 0.3}
                        stroke={entry.isSelected ? entry.color : 'transparent'}
                        strokeWidth={entry.isSelected ? 2 : 0}
                        className="hover:opacity-80 transition-opacity duration-200"
                      />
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
                {allCourses.map((course, index) => {
                  const isVisible = selectedCategory === 'All' || selectedCategory === course.category;
                  const totalAllCourses = allCourses.reduce((sum, course) => sum + course.count, 0);
                  
                  return (
                    <div 
                      key={course.category} 
                      className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 cursor-pointer ${
                        isVisible 
                          ? 'bg-gray-50 dark:bg-gray-700/50 opacity-100' 
                          : 'bg-gray-25 dark:bg-gray-800/30 opacity-30'
                      }`}
                      onClick={() => setSelectedCategory(course.category)}
                    >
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
                          ({((course.count / totalAllCourses) * 100).toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filtered sections */}
      <div className="mt-12 space-y-8">
        <ProfessionalCertifications selectedCategory={selectedCategory} />
        <CompletedCertifications selectedCategory={selectedCategory} />
        <FutureLearningGoals selectedCategory={selectedCategory} />
      </div>
    </div>
  );
};

export default LearningProgressChart;
