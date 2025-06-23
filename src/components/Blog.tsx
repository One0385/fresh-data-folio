
import { Calendar, ArrowRight, BookOpen, TrendingUp, PenTool, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Blog = () => {
  const articles = [
    {
      title: "Understanding Cultural Bias in AI Systems",
      excerpt: "Exploring how cultural differences impact emotion recognition in machine learning models and strategies to build more inclusive AI systems.",
      date: "2024-03-15",
      readTime: "8 min read",
      category: "AI Ethics",
      image: "photo-1677442136019-21780ecad995",
      featured: true
    },
    {
      title: "From VADER to DistilBERT: Comparing NLP Approaches",
      excerpt: "A comprehensive comparison of traditional lexicon-based sentiment analysis versus modern transformer models in e-commerce review analysis.",
      date: "2024-02-28",
      readTime: "12 min read",
      category: "NLP",
      image: "photo-1516321318423-f06f85e504b3",
      featured: false
    },
    {
      title: "Building Effective Data Dashboards with Power BI",
      excerpt: "Best practices for creating business intelligence dashboards that drive decision-making and improve operational efficiency.",
      date: "2024-01-20",
      readTime: "6 min read",
      category: "Business Intelligence",
      image: "photo-1551288049-bebda4e38f71",
      featured: false
    }
  ];

  const handleArticleClick = (title: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'article_click', {
        event_category: 'engagement',
        event_label: title,
        value: 1
      });
    }
    console.log(`Article clicked: ${title}`);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900" id="blog">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Articles</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Insights on data science, machine learning, and the future of AI
          </p>

          {/* Future Planning Notice */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 mb-12 max-w-3xl mx-auto shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-center mb-3">
              <PenTool className="h-5 w-5 text-indigo-600 mr-2" />
              <Sparkles className="h-5 w-5 text-indigo-600" />
            </div>
            <h3 className="text-lg font-semibold text-indigo-800 dark:text-indigo-300 mb-2">
              📝 Fresh Content in the Works!
            </h3>
            <p className="text-indigo-700 dark:text-indigo-400 leading-relaxed">
              I'm currently in my "writing cave" crafting some mind-blowing articles! 🧙‍♂️✍️ 
              Think of me as a data science storyteller, weaving tales of algorithms and insights 
              that will make you go "Aha!" and maybe even "Wow!" I promise they'll be worth the wait – 
              no boring technical jargon, just pure knowledge gold! Keep checking back for some epic content drops! 🚀✨
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {articles.map((article, index) => (
            <Card 
              key={index} 
              className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-3 border-0 shadow-lg overflow-hidden dark:bg-gray-800 dark:shadow-gray-900/20 cursor-pointer animate-fade-in relative ${
                article.featured ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
              onClick={() => handleArticleClick(article.title)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Blur overlay */}
              <div className="absolute inset-0 backdrop-blur-sm bg-white/60 dark:bg-gray-800/60 z-10 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="text-4xl mb-2">🏗️</div>
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Article Under Construction
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Coming Soon with Epic Content!
                  </div>
                </div>
              </div>

              <div className={`relative overflow-hidden ${article.featured ? 'h-64' : 'h-48'}`}>
                <img 
                  src={`https://images.unsplash.com/${article.image}?w=600&h=300&fit=crop`} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-gray-900">
                    {article.category}
                  </Badge>
                </div>
                {article.featured && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                      <T

rendingUp className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                )}
              </div>
              
              <CardHeader className="pb-2">
                <h3 className={`font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 ${
                  article.featured ? 'text-2xl' : 'text-xl'
                }`}>
                  {article.title}
                </h3>
              </CardHeader>
              
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(article.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-2" />
                    {article.readTime}
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="group/btn hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
