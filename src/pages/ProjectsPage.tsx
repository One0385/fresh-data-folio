
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ProjectsPage = () => {
  const projects = [
    {
      title: "Real-time Data Pipeline",
      description: "Built a scalable data pipeline processing 1M+ events per hour using Apache Kafka, Spark Streaming, and AWS. Implemented real-time analytics dashboard with sub-second latency for monitoring system performance and data flow.",
      tech: ["Apache Kafka", "Spark", "AWS", "Python", "Docker"],
      image: "photo-1461749280684-dccba630e2f6",
      githubUrl: "https://github.com/yourusername/data-pipeline", // Replace with your actual repo
      demoUrl: "https://your-demo-url.com", // Replace with your actual demo
      status: "Completed"
    },
    {
      title: "Customer Analytics Platform",
      description: "Developed a comprehensive analytics platform analyzing customer behavior patterns. Used machine learning to predict churn with 87% accuracy, resulting in 23% reduction in customer attrition for the client.",
      tech: ["Python", "TensorFlow", "PostgreSQL", "React", "D3.js"],
      image: "photo-1487058792275-0ad4aaf24ca7",
      githubUrl: "https://github.com/yourusername/customer-analytics", // Replace with your actual repo
      demoUrl: "https://your-demo-url.com", // Replace with your actual demo
      status: "Completed"
    },
    {
      title: "Distributed Data Warehouse",
      description: "Designed and implemented a distributed data warehouse handling 500GB+ daily data ingestion. Optimized query performance by 60% using partitioning and indexing strategies.",
      tech: ["Hadoop", "Hive", "Spark SQL", "Airflow", "MongoDB"],
      image: "photo-1498050108023-c5249f4df085",
      githubUrl: "https://github.com/yourusername/data-warehouse", // Replace with your actual repo
      demoUrl: "", // Leave empty if no demo available
      status: "In Progress"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors">
              <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Projects</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A collection of data engineering projects showcasing real-world applications, 
              from real-time processing to machine learning implementations.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-0 shadow-lg overflow-hidden">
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
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {project.status}
                    </span>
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
    </div>
  );
};

export default ProjectsPage;
