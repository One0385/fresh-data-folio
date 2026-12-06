
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { allCourses, categoryColors } from './data/courseData';

interface CourseDistributionChartProps {
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
}

const CourseDistributionChart = ({ selectedCategory, onCategorySelect }: CourseDistributionChartProps) => {
  const filteredData = selectedCategory === 'All' 
    ? allCourses 
    : allCourses.filter(course => course.category === selectedCategory);

  const totalCourses = filteredData.reduce((sum, course) => sum + course.count, 0);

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

  return (
    <Card className="group hover:shadow-md transition-all duration-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm animate-fade-in">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          Course Distribution by Category
        </CardTitle>
        <p className="text-sm text-gray-600 dark:text-gray-400">Completed courses only</p>
      </CardHeader>
      
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  onClick={(data) => onCategorySelect(data.name)}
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
              {allCourses.map((course) => {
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
                    onClick={() => onCategorySelect(course.category)}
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
  );
};

export default CourseDistributionChart;
