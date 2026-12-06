
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { timelineData, categoryColors } from './data/courseData';

interface LearningTimelineChartProps {
  selectedCategory: string;
  onMonthFilter?: (month: string, courses: string[]) => void;
}

const LearningTimelineChart = ({ selectedCategory, onMonthFilter }: LearningTimelineChartProps) => {
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const filteredTimelineData = selectedCategory === 'All' 
    ? timelineData.map(item => ({ ...item, value: item.total }))
    : timelineData.map(item => ({ 
        ...item, 
        value: Number(item[selectedCategory as keyof typeof item]) || 0
      }));

  // Define courses by month and category for filtering
  const monthCourseDetails = {
    'Aug 2024': {
      'Business Intelligence': ['Microsoft Power BI Data Analyst']
    },
    'Oct 2024': {
      'Soft Skill': ['Practical Leadership Skills', 'Master Confident Presentations']
    },
    'Jan 2025': {
      'Data Science': ['Data Manipulation in KNIME', 'Introduction to KNIME']
    },
    'Feb 2025': {
      'Artificial Intelligence': ['BERSAMA MALAYSIA: Microsoft AI For All']
    },
    'Apr 2025': {
      'Business Intelligence': ['Power Query, Power Pivot & DAX'],
      'Database': ['SQL (Basic)']
    },
    'May 2025': {
      'Data Analytics': ['Data Manipulation with pandas', 'Exploratory Data Analysis in Python', 'Introduction to Data Visualization with Seaborn', 'Introduction to Statistics in Python', 'Joining Data with pandas'],
      'Database': ['MySQL Data Analysis'],
      'Programming': ['Introduction to Python', 'Intermediate Python']
    },
    'Jun 2025': {
      'Data Analytics': ['Data Analyst in Python Skill Track', 'Hypothesis Testing in Python', 'Sampling in Python'],
      'Database': ['Introduction to SQL', 'Intermediate SQL', 'Joining Data in SQL']
    },
    'Jul 2025': {
      'Database': ['SQL (Advanced)', 'SQL (Intermediate)', 'Data Manipulation in SQL']
    },
    'Sep 2025': {
      'Business Intelligence': ['Microsoft Certified Power BI Data Analyst Associate']
    },
    'Dec 2025': {
      'Cloud Computing': ['AWS Cloud Practitioner Essentials']
    }
  };

  const handleDotClick = (data: any, event: any) => {
    event.stopPropagation();
    const month = data.payload.month;
    const monthData = monthCourseDetails[month as keyof typeof monthCourseDetails];
    
    if (monthData) {
      let relevantCourses: string[] = [];
      
      if (selectedCategory === 'All') {
        // Get all courses for that month
        relevantCourses = Object.values(monthData).flat();
      } else if (monthData[selectedCategory as keyof typeof monthData]) {
        // Get courses for specific category
        relevantCourses = monthData[selectedCategory as keyof typeof monthData] as string[];
      }
      
      setSelectedMonth(month);
      if (onMonthFilter) {
        onMonthFilter(month, relevantCourses);
      }
      
      // Scroll to completed certifications section
      const completedSection = document.querySelector('[data-month-filter]');
      if (completedSection) {
        completedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const TimelineTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const month = label;
      const value = payload[0].value;
      const monthData = monthCourseDetails[month as keyof typeof monthCourseDetails];
      
      let coursesList: string[] = [];
      if (monthData) {
        if (selectedCategory === 'All') {
          coursesList = Object.values(monthData).flat();
        } else if (monthData[selectedCategory as keyof typeof monthData]) {
          coursesList = monthData[selectedCategory as keyof typeof monthData] as string[];
        }
      }
      
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 max-w-xs">
          <p className="font-medium text-gray-900 dark:text-white">{label}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
            {value} courses completed
          </p>
          {coursesList.length > 0 && (
            <div className="text-xs text-gray-500 dark:text-gray-400">
              <p className="font-medium mb-1">Courses:</p>
              <ul className="list-disc list-inside space-y-1">
                {coursesList.map((course, index) => (
                  <li key={index}>{course}</li>
                ))}
              </ul>
              <p className="mt-2 text-blue-600 dark:text-blue-400 font-medium">Click to filter</p>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="group hover:shadow-md transition-all duration-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm animate-fade-in">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          Learning Timeline
        </CardTitle>
        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly completion progress (completed courses only)</p>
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
                dot={{ 
                  fill: selectedCategory === 'All' ? '#14b8a6' : categoryColors[selectedCategory as keyof typeof categoryColors] || '#14b8a6', 
                  strokeWidth: 2, 
                  r: 6,
                  cursor: 'pointer'
                }}
                activeDot={{ 
                  r: 8, 
                  stroke: selectedCategory === 'All' ? '#14b8a6' : categoryColors[selectedCategory as keyof typeof categoryColors] || '#14b8a6', 
                  strokeWidth: 2,
                  cursor: 'pointer',
                  onClick: handleDotClick,
                  onMouseEnter: () => document.body.style.cursor = 'pointer',
                  onMouseLeave: () => document.body.style.cursor = 'default'
                }}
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
          {selectedMonth && (
            <div className="mt-2 text-xs text-blue-600 dark:text-blue-400">
              Filtered by: {selectedMonth}
            </div>
          )}
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            💡 Click on any point to filter courses by month
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LearningTimelineChart;
