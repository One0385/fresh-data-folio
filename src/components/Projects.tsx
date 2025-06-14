
import { ExternalLink, Github, Database, BarChart3, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Projects = () => {
  const projects = [
    {
      title: "Real-time Data Pipeline",
      description: "Built a scalable data pipeline processing 1M+ events per hour using Apache Kafka, Spark Streaming, and AWS. Implemented real-time analytics dashboard with sub-second latency.",
      tech: ["Apache Kafka", "Spark", "AWS", "Python", "Docker"],
      icon: Zap,
      gradient: "from-yellow-400 to-orange-500",
      image: "photo-1461749280684-dccba630e2f6",
      githubUrl: "https://github.com/yourusername/data-pipeline", // Replace with your actual repo
      demoUrl: "https://your-demo-url.com" // Replace with your actual demo
    },
    {
      title: "Customer Analytics Platform",
      description: "Developed a comprehensive analytics platform analyzing customer behavior patterns. Used machine learning to predict churn with 87% accuracy, resulting in 23% reduction in customer attrition.",
      tech: ["Python", "TensorFlow", "PostgreSQL", "React", "D3.js"],
      icon: BarChart3,
      gradient: "from-blue-500 to-teal-500",
      image: "photo-1487058792275-0ad4aaf24ca7",
      githubUrl: "https://github.com/yourusername/customer-analytics", // Replace with your actual repo
      demoUrl: "https://your-demo-url.com" // Replace with your actual demo
    },
    {
      title: "Distributed Data Warehouse",
      description: "Designed and implemented a distributed data warehouse handling 500GB+ daily data ingestion. Optimized query performance by 60% using partitioning and indexing strategies.",
      tech: ["Hadoop", "Hive", "Spark SQL", "Airflow", "MongoDB"],
      icon: Database,
      gradient: "from-purple-500 to-indigo-500",
      image: "photo-1498050108023-c5249f4df085",
      githubUrl: "https://github.com/yourusername/data-warehouse", // Replace with your actual repo
      demoUrl: "" // Leave empty if no demo available
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Real-world applications showcasing big data expertise and problem-solving skills
          </p>
          <Link to="/projects">
            <Button variant="outline" className="hover:bg-gray-50">
              View All Projects
            </Button>
          </Link>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-0 shadow-lg overflow-hidden">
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
              </div>
              
              <CardHeader className="pb-4">
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 hover:bg-gray-50"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                  {project.demoUrl && (
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                      onClick={() => window.open(project.demoUrl, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
