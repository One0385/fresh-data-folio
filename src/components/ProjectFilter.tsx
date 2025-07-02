
import { Filter, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

interface ProjectFilterProps {
  technologies: string[];
  selectedFilters: string[];
  onFilterChange: (filters: string[]) => void;
  mainTools: string[];
  selectedMainTools: string[];
  onMainToolsChange: (tools: string[]) => void;
}

const mainToolLogos = {
  "Power BI": "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
  "Microsoft Excel": "https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg",
  "SQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "Tableau": "https://cdn.worldvectorlogo.com/logos/tableau-software.svg",
  "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "R": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg"
};

const ProjectFilter = ({ technologies, selectedFilters, onFilterChange, mainTools, selectedMainTools, onMainToolsChange }: ProjectFilterProps) => {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const handleMainToolToggle = (tool: string) => {
    const newTools = selectedMainTools.includes(tool)
      ? selectedMainTools.filter(t => t !== tool)
      : [...selectedMainTools, tool];
    onMainToolsChange(newTools);
  };

  const handleAdvancedFilterToggle = (tech: string) => {
    const newFilters = selectedFilters.includes(tech)
      ? selectedFilters.filter(f => f !== tech)
      : [...selectedFilters, tech];
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    onFilterChange([]);
    onMainToolsChange([]);
  };

  const totalActiveFilters = selectedFilters.length + selectedMainTools.length;

  return (
    <div className="mb-8">
      {/* Main Project Tools Filter */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Filter by Main Project Tools
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {mainTools.map((tool) => (
            <Button
              key={tool}
              variant={selectedMainTools.includes(tool) ? "default" : "outline"}
              onClick={() => handleMainToolToggle(tool)}
              className={`h-auto p-3 flex flex-col items-center gap-2 transition-all duration-200 ${
                selectedMainTools.includes(tool)
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'hover:bg-blue-50 dark:hover:bg-blue-900/30'
              }`}
            >
              <img 
                src={mainToolLogos[tool as keyof typeof mainToolLogos]} 
                alt={tool}
                className="w-8 h-8"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="text-xs font-medium text-center">{tool}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <Button
            variant="outline"
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            Advanced Filters
            <ChevronDown className={`h-4 w-4 transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`} />
            {selectedFilters.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {selectedFilters.length}
              </Badge>
            )}
          </Button>

          {totalActiveFilters > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-700"
            >
              <X className="h-4 w-4" />
              Clear All ({totalActiveFilters})
            </Button>
          )}
        </div>

        {isAdvancedOpen && (
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-lg animate-fade-in">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
              Additional Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <Button
                  key={tech}
                  variant={selectedFilters.includes(tech) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleAdvancedFilterToggle(tech)}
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

        {/* Active Filters Display */}
        {(selectedMainTools.length > 0 || selectedFilters.length > 0) && (
          <div className="flex items-center gap-2 mt-4">
            <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
            <div className="flex flex-wrap gap-2">
              {selectedMainTools.map((tool) => (
                <Badge
                  key={tool}
                  variant="default"
                  className="flex items-center gap-1 cursor-pointer hover:bg-blue-700"
                  onClick={() => handleMainToolToggle(tool)}
                >
                  {tool}
                  <X className="h-3 w-3" />
                </Badge>
              ))}
              {selectedFilters.map((filter) => (
                <Badge
                  key={filter}
                  variant="secondary"
                  className="flex items-center gap-1 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
                  onClick={() => handleAdvancedFilterToggle(filter)}
                >
                  {filter}
                  <X className="h-3 w-3" />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectFilter;
