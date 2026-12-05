
import { ExternalLink, BarChart3, Zap, Database, Github } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import MaintenanceDialog from '@/components/MaintenanceDialog';
import ProjectFilter from '@/components/ProjectFilter';

const Projects = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<"github" | "demo" | "nda">("github");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedMainTools, setSelectedMainTools] = useState<string[]>([]);

  const trackProjectInteraction = (action: string, projectTitle: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'project_interaction', {
        event_category: 'engagement',
        event_label: `${action}: ${projectTitle}`,
        value: 1
      });
    }
  };

  const handleButtonClick = (type: "github" | "demo" | "nda", projectTitle?: string, isNDA?: boolean, githubUrl?: string) => {
    if (isNDA) {
      setDialogType("nda");
      trackProjectInteraction('NDA Dialog', projectTitle || 'Confidential Project');
      setDialogOpen(true);
      return;
    }
    if (type === "github" && githubUrl) {
      trackProjectInteraction('GitHub Link', projectTitle || 'Project');
      window.open(githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setDialogType(type);
    trackProjectInteraction(type === "github" ? 'GitHub Button' : 'Demo Button', projectTitle || 'Unknown Project');
    setDialogOpen(true);
  };

  const mainTools = ["GenAI & Apps Script", "Python", "Power BI", "SQL"];

  const projects = [
    {
      title: "AI-Powered Knowledge Error Database (KEDB)",
      description: "Architected a Google Gemini-powered KEDB on Apps Script enabling natural-language search across historical incidents to surface verified workarounds and cut high-severity resolution times, paired with a multi-stage validation & approval portal.",
      tech: ["Google Gemini", "Google Apps Script", "AIOps", "LLM Retrieval", "ITSM Automation"],
      mainTool: "GenAI & Apps Script",
      icon: Zap,
      gradient: "from-blue-600 to-indigo-600",
      image: "photo-1460925895917-afdab827c52f",
      demoUrl: "",
      isNDA: true
    },
    {
      title: "IT Budget Management Dashboard",
      description: "Built interactive Power BI dashboards tracking RM150 million CAPEX/OPEX allocations—accelerating reporting by 94% (4 hours to 15 minutes)—plus Excel VBA automation that reduced Flexera software audit time by 98%.",
      tech: ["Power BI", "Excel VBA", "Data Visualization", "Business Intelligence"],
      mainTool: "Power BI",
      icon: Database,
      gradient: "from-purple-500 to-indigo-500",
      image: "photo-1551288049-bebda4e38f71",
      demoUrl: "",
      isNDA: true
    },
    {
      title: "Cultural-Sensitive Speech Emotion Recognition",
      description: "Developed cross-cultural speech emotion recognition system analyzing audio features (MFCCs) from Malaysian, USA, and German datasets using machine learning models (MLP, KNN, SVM) to address cultural bias in AI systems.",
      tech: ["Scikit-learn", "Librosa", "MLP", "KNN", "SVM"],
      mainTool: "Python",
      icon: BarChart3,
      gradient: "from-yellow-400 to-orange-500",
      image: "photo-1507003211169-0a1dd7228f2d",
      demoUrl: "",
      isNDA: false
    }
  ];

  // Get all unique technologies for advanced filtering (excluding main tools)
  const allTechnologies = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach(project => {
      project.tech.forEach(tech => techs.add(tech));
    });
    return Array.from(techs).sort();
  }, [projects]);

  // Filter projects based on selected filters
  const filteredProjects = useMemo(() => {
    let filtered = projects;
    
    // Filter by main tools
    if (selectedMainTools.length > 0) {
      filtered = filtered.filter(project =>
        selectedMainTools.includes(project.mainTool)
      );
    }
    
    // Filter by advanced technologies
    if (selectedFilters.length > 0) {
      filtered = filtered.filter(project =>
        selectedFilters.some(filter => project.tech.includes(filter))
      );
    }
    
    return filtered;
  }, [projects, selectedFilters, selectedMainTools]);

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Real-world cloud, AIOps, generative AI, and data analytics solutions built for impact
          </p>
          <Link to="/projects">
            <Button variant="outline" className="hover:bg-gray-50 dark:hover:bg-gray-800">
              View All Projects
            </Button>
          </Link>
        </div>

        <div className="max-w-7xl mx-auto">
          <ProjectFilter
            technologies={allTechnologies}
            selectedFilters={selectedFilters}
            onFilterChange={setSelectedFilters}
            mainTools={mainTools}
            selectedMainTools={selectedMainTools}
            onMainToolsChange={setSelectedMainTools}
          />
          
          <div className="grid lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-0 shadow-lg overflow-hidden dark:bg-gray-800 dark:shadow-gray-900/20">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={`https://images.unsplash.com/${project.image}?w=400&h=200&fit=crop`} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-80`}></div>
                  <div className="absolute top-4 right-4">
                    <div className={`w-12 h-12 rounded-full bg-white bg-opacity-20 flex items-center justify-center backdrop-blur-sm`}>
                      <project.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-gray-800 hover:bg-white/90">
                      {project.mainTool}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="flex-1 hover:bg-gray-50 dark:hover:bg-gray-700"
                      onClick={() => handleButtonClick("github", project.title, project.isNDA)}
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white"
                      onClick={() => handleButtonClick("demo", project.title, project.isNDA)}
                    >
                      <ExternalLink className="mr-2 h-4 w-4 text-white" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                No projects found matching the selected filters.
              </p>
            </div>
          )}
        </div>
      </div>

      <MaintenanceDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
        type={dialogType}
      />
    </section>
  );
};

export default Projects;
