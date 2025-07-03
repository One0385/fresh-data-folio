
import { useState } from 'react';
import CategoryFilter from './CategoryFilter';
import CourseDistributionChart from './CourseDistributionChart';
import LearningTimelineChart from './LearningTimelineChart';
import ProfessionalCertifications from './ProfessionalCertifications';
import CompletedCertifications from './CompletedCertifications';
import FutureLearningGoals from './FutureLearningGoals';

const LearningProgressChart = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [monthFilter, setMonthFilter] = useState<{ month: string; courses: string[] } | null>(null);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setMonthFilter(null); // Reset month filter when category changes
  };

  const handleMonthFilter = (month: string, courses: string[]) => {
    setMonthFilter({ month, courses });
  };

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Learning Journey <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Overview</span>
      </h2>
      
      {/* Global Filter */}
      <CategoryFilter 
        selectedCategory={selectedCategory} 
        onCategoryChange={handleCategoryChange}
      />

      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-8">
        {/* Course Distribution Chart */}
        <CourseDistributionChart 
          selectedCategory={selectedCategory}
          onCategorySelect={handleCategoryChange}
        />

        {/* Learning Timeline Chart */}
        <LearningTimelineChart 
          selectedCategory={selectedCategory} 
          onMonthFilter={handleMonthFilter}
        />
      </div>

      {/* Filtered sections */}
      <div className="mt-12 space-y-8" data-month-filter>
        <ProfessionalCertifications selectedCategory={selectedCategory} />
        <CompletedCertifications 
          selectedCategory={selectedCategory} 
          monthFilter={monthFilter}
        />
        <FutureLearningGoals selectedCategory={selectedCategory} />
      </div>
    </div>
  );
};

export default LearningProgressChart;
