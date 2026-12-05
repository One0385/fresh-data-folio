
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState, useMemo } from 'react';
import FloatingNavigation from '@/components/FloatingNavigation';
import MaintenanceDialog from '@/components/MaintenanceDialog';
import ProjectFilter from '@/components/ProjectFilter';

const ProjectsPage = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<"github" | "demo" | "nda">("github");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedMainTools, setSelectedMainTools] = useState<string[]>([]);

  const handleButtonClick = (type: "github" | "demo" | "nda", projectTitle?: string, isNDA?: boolean, githubUrl?: string) => {
    if (isNDA) {
      setDialogType("nda");
      setDialogOpen(true);
      return;
    }
    if (type === "github" && githubUrl) {
      window.open(githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setDialogType(type);
    setDialogOpen(true);
  };

  const mainTools = ["GenAI & Apps Script", "Python", "Power BI", "SQL"];

  const projects = [
    {
      title: "AI-Powered Knowledge Error Database (KEDB)",
      description: "Architected an enterprise Gemini-powered KEDB on Google Apps Script enabling natural-language search across historical incidents to surface validated workarounds and permanent fixes. Standardized LLM output templates, cleansed historical records, implemented a multi-stage validation & approval portal, and trained Incident Management and Application Support teams.",
      tech: ["Google Gemini", "Google Apps Script", "AIOps", "LLM Retrieval", "ITSM Automation"],
      mainTool: "GenAI & Apps Script",
      image: "photo-1460925895917-afdab827c52f",
      demoUrl: "",
      isNDA: true,
      status: "Completed",
      type: "Enterprise AIOps"
    },
    {
      title: "Enterprise GenAI & Workflow Automation Suite",
      description: "Engineered custom LLM assistants and serverless workflow automations across Group Technology: deployed an LLM chatbot for the Loan Origination System (adopted globally to eliminate external training fees), built Google Flows agents for email labelling/summaries/trackers, automated Cisco ISE wireless anomaly email notifications with 100% SLA compliance, and delivered a real-time Problem Management Dashboard.",
      tech: ["LLMs", "Google Flows", "Cisco ISE", "AIOps", "Problem Management"],
      mainTool: "GenAI & Apps Script",
      image: "photo-1551288049-bebda4e38f71",
      demoUrl: "",
      isNDA: true,
      status: "Completed",
      type: "Cloud & AI"
    },
    {
      title: "IT Budget Management Dashboard & Audit Automation",
      description: "Built interactive Power BI dashboards to track and visualize annual CAPEX and OPEX performance, enabling stakeholders to monitor RM150 million budget allocations and identify cost optimization opportunities. Implemented automated dashboard refresh processes, reducing report generation time by 94% (4 hours to 15 minutes), and developed Excel VBA automation reducing Flexera audit time by 98% (5 hours to 5 minutes).",
      tech: ["Power BI", "Excel VBA", "Data Visualization", "Business Intelligence"],
      mainTool: "Power BI",
      image: "photo-1551288049-bebda4e38f71",
      demoUrl: "",
      isNDA: true,
      status: "Completed",
      type: "Professional Project"
    },
    {
      title: "Cultural-Sensitive Speech Emotion Recognition System",
      description: "Developed cross-cultural speech emotion recognition system analyzing audio features (MFCCs) from Malaysian, USA, and German datasets using machine learning models (MLP, KNN, SVM) to address cultural bias in AI systems. Achieved optimal performance with KNN model: 82% accuracy (USA), 79% (Malaysia), demonstrating cultural adaptation capabilities, while MLP excelled for German dataset (69% accuracy). Analyzed 4,000+ MFCCs and identified key cultural linguistic patterns affecting emotion detection.",
      tech: ["Scikit-learn", "Librosa", "MLP", "KNN", "SVM"],
      mainTool: "Python",
      image: "photo-1507003211169-0a1dd7228f2d",
      demoUrl: "",
      isNDA: false,
      status: "Completed",
      type: "Final Year Project"
    },
    {
      title: "E-commerce Gaming Mouse Sentiment Analysis",
      description: "Scraped and analyzed 1,000 gaming mouse reviews from Amazon using web scraping techniques, creating balanced dataset (35% negative, 30% neutral, 35% positive ratings). Implemented comparative sentiment analysis using VADER lexicon-based approach and DistilBERT transformer model, achieving 85% accuracy in sentiment classification. Identified key product features driving customer satisfaction and gained actionable insights for product improvement and marketing strategies.",
      tech: ["Transformer", "Selenium", "VADER", "DistilBERT", "NLP", "NLTK"],
      mainTool: "Python",
      image: "photo-1460925895917-afdab827c52f",
      demoUrl: "",
      githubUrl: "https://github.com/One0385/Sentiment-Analysis-with-Product-Review-Data",
      isNDA: false,
      status: "Completed",
      type: "Data Science Project"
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <FloatingNavigation />
      
      {/* Header */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Projects</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A collection of cloud engineering, AIOps, generative AI, data science, and business intelligence solutions delivering measurable impact.
            </p>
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

            {/* Projects Grid */}
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <Card key={index} className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-0 shadow-lg overflow-hidden dark:bg-gray-800 dark:shadow-gray-900/20">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={`https://images.unsplash.com/${project.image}?w=400&h=200&fit=crop`} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-600 to-teal-500 opacity-80"></div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        project.status === 'Completed' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' 
                          : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                        {project.type}
                      </span>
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
                        onClick={() => handleButtonClick("github", project.title, project.isNDA, project.githubUrl)}
                      >
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white"
                        onClick={() => handleButtonClick("demo", project.title, project.isNDA, project.githubUrl)}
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
      </section>

      <MaintenanceDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
        type={dialogType}
      />
    </div>
  );
};

export default ProjectsPage;
