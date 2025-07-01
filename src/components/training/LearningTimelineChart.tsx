
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { timelineData, categoryColors } from './data/courseData';

interface LearningTimelineChartProps {
  selectedCategory: string;
}

const LearningTimelineChart = ({ selectedCategory }: LearningTimelineChartProps) => {
  const filteredTimelineData = selectedCategory === 'All' 
    ? timelineData.map(item => ({ ...item, value: item.total }))
    : timelineData.map(item => ({ 
        ...item, 
        value: Number(item[selectedCategory as keyof typeof item]) || 0
      }));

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

  return (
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
  );
};

export default LearningTimelineChart;
