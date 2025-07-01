
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import ProfessionalCertifications from './ProfessionalCertifications';
import CompletedCertifications from './CompletedCertifications';
import FutureLearningGoals from './FutureLearningGoals';

const LearningProgressChart = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Course data from CompletedCertifications
  const allCourses = [
    { category: "Data Analytics", count: 12 },
    { category: "Database", count: 5 },
    { category: "Business Intelligence", count: 4 },
    { category: "Programming", count: 2 },
    { category: "Data Science", count: 2 },
    { category: "Soft Skill", count: 2 },
    { category: "Cloud Computing", count: 1 }
  ];

  // Timeline data for the line chart with category breakdown
  const timelineData = [
    { 
      month: 'Aug 2024', 
      total: 1,
      'Business Intelligence': 1,
      'Data Analytics': 0,
      'Database': 0,
      'Programming': 0,
      'Data Science': 0,
      'Soft Skill': 0,
      'Cloud Computing': 0
    },
    { 
      month: 'Oct 2024', 
      total: 2,
      'Business Intelligence': 0,
      'Data Analytics': 0,
      'Database': 0,
      'Programming': 0,
      'Data Science': 0,
      'Soft Skill': 2,
      'Cloud Computing': 0
    },
    { 
      month: 'Jan 2025', 
      total: 2,
      'Business Intelligence': 0,
      'Data Analytics': 2,
      'Database': 0,
      'Programming': 0,
      'Data Science': 0,
      'Soft Skill': 0,
      'Cloud Computing': 0
    },
    { 
      month: 'Apr 2025', 
      total: 1,
      'Business Intelligence': 1,
      'Data Analytics': 0,
      'Database': 0,
      'Programming': 0,
      'Data Science': 0,
      'Soft Skill': 0,
      'Cloud Computing': 0
    },
    { 
      month: 'May 2025', 
      total: 8,
      'Business Intelligence': 0,
      'Data Analytics': 6,
      'Database': 1,
      'Programming': 1,
      'Data Science': 0,
      'Soft Skill': 0,
      'Cloud Computing': 0
    },
    { 
      month: 'Jun 2025', 
      total: 6,
      'Business Intelligence': 0,
      'Data Analytics': 4,
      'Database': 2,
      'Programming': 0,
      'Data Science': 0,
      'Soft Skill': 0,
      'Cloud Computing': 0
    }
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

  // Filter timeline data based on selected category
  const filteredTimelineData = selectedCategory === 'All' 
    ? timelineData.map(item => ({ ...item, value: item.total }))
    : timelineData.map(item => ({ 
        ...item, 
        value: item[selectedCategory as keyof typeof item] || 0 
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

  const TimelineTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="font-medium text-gray-900 dark:text-white">{label}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {payload[0].value} courses completed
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
      
      {/* Global Filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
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

      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-8">
        {/* Course Distribution Chart */}
        <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              Course Distribution by Category
            </CardTitle>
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

              {/* Statistics */}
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

        {/* Learning Timeline Chart */}
        <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg dark:bg-gray-800 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              Learning Timeline
            </CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">Monthly completion progress</p>
          </CardHeader>
          
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={filteredTimelineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12 }}
                    className="text-gray-600 dark:text-gray-400"
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    className="text-gray-600 dark:text-gray-400"
                  />
                  <Tooltip content={<TimelineTooltip />} />
                  <Line 
                    type="monotone"
                    dataKey="value"
                    stroke={selectedCategory === 'All' ? '#14b8a6' : categoryColors[selectedCategory as keyof typeof categoryColors] || '#14b8a6'}
                    strokeWidth={3}
                    dot={{ fill: selectedCategory === 'All' ? '#14b8a6' : categoryColors[selectedCategory as keyof typeof categoryColors] || '#14b8a6', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: selectedCategory === 'All' ? '#14b8a6' : categoryColors[selectedCategory as keyof typeof categoryColors] || '#14b8a6', strokeWidth: 2 }}
                    className="drop-shadow-sm"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4 text-center">
              <div className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                {filteredTimelineData.reduce((sum, month) => sum + month.value, 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {selectedCategory === 'All' ? 'Total Courses' : `${selectedCategory} Courses`} Completed
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
