
import { Button } from '@/components/ui/button';
import { allCourses } from './data/courseData';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  const categories = ['All', ...allCourses.map(course => course.category)];

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-8">
      {categories.map((category) => (
        <Button
          key={category}
          size="sm"
          variant={selectedCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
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
  );
};

export default CategoryFilter;
