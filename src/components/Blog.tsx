
import { Calendar, ArrowRight, Clock, Coffee } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Blog = () => {
  const articles = [
    {
      title: "The Future of Big Data Analytics in 2024",
      excerpt: "Exploring emerging trends in data analytics and how they're shaping business intelligence strategies for the next decade.",
      date: "2024-03-15",
      readTime: "8 min read",
      category: "Data Analytics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Latest Articles
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Insights, tutorials, and thoughts on data analytics, technology, and professional development
          </p>
        </div>
        
        <div className="flex justify-center">
          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-900 overflow-hidden max-w-md relative">
            {/* Coming Soon Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 flex items-center justify-center z-10">
              <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-6 border-2 border-dashed border-blue-500 text-center">
                <Coffee className="h-8 w-8 text-blue-600 mx-auto mb-3 animate-pulse" />
                <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-2">Brewing Something Amazing! ☕</h4>
                <p className="text-sm text-blue-700 dark:text-blue-400">
                  Currently crafting some mind-blowing articles... <br />
                  My coffee cup is working overtime! 🚀
                </p>
              </div>
            </div>

            <div className="aspect-video overflow-hidden opacity-30">
              <img 
                src={articles[0].image} 
                alt={articles[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardHeader className="opacity-30">
              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-xs font-medium">
                  {articles[0].category}
                </span>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {articles[0].readTime}
                </div>
              </div>
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 line-clamp-2">
                {articles[0].title}
              </CardTitle>
            </CardHeader>
            <CardContent className="opacity-30">
              <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                {articles[0].excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(articles[0].date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
                <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                  Read More <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Blog;
