
import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

interface ProjectFilterProps {
  technologies: string[];
  selectedFilters: string[];
  onFilterChange: (filters: string[]) => void;
}

const ProjectFilter = ({ technologies, selectedFilters, onFilterChange }: ProjectFilterProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleFilterToggle = (tech: string) => {
    const newFilters = selectedFilters.includes(tech)
      ? selectedFilters.filter(f => f !== tech)
      : [...selectedFilters, tech];
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    onFilterChange([]);
  };

  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-center gap-4 mb-4">
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2"
        >
          <Filter className="h-4 w-4" />
          Filter Projects
          {selectedFilters.length > 0 && (
            <Badge variant="secondary" className="ml-2">
              {selectedFilters.length}
            </Badge>
          )}
        </Button>

        {selectedFilters.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700"
          >
            <X className="h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {isOpen && (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-lg animate-fade-in">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
            Filter by Technology
          </h3>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <Button
                key={tech}
                variant={selectedFilters.includes(tech) ? "default" : "outline"}
                size="sm"
                onClick={() => handleFilterToggle(tech)}
                className={`transition-all duration-200 ${
                  selectedFilters.includes(tech)
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'hover:bg-blue-50 dark:hover:bg-blue-900/30'
                }`}
              >
                {tech}
              </Button>
            ))}
          </div>
        </div>
      )}

      {selectedFilters.length > 0 && (
        <div className="flex items-center gap-2 mt-4">
          <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
          <div className="flex flex-wrap gap-2">
            {selectedFilters.map((filter) => (
              <Badge
                key={filter}
                variant="secondary"
                className="flex items-center gap-1 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
                onClick={() => handleFilterToggle(filter)}
              >
                {filter}
                <X className="h-3 w-3" />
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectFilter;
