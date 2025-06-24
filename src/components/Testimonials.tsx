
import { Star, Quote, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          What Others Say
        </h2>
        
        <div className="flex justify-center">
          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 relative overflow-hidden backdrop-blur-sm bg-white/80 dark:bg-gray-800/80 max-w-md">
            {/* Coming Soon overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 flex items-center justify-center z-10">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-pink-400/30 dark:bg-pink-600/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Heart className="h-8 w-8 text-pink-600 dark:text-pink-400 animate-pulse" />
                </div>
                <p className="text-pink-600 dark:text-pink-400 font-bold text-lg mb-2">
                  Still Waiting for Fame! 🌟
                </p>
                <p className="text-sm text-pink-500 dark:text-pink-500">
                  My mom says I'm amazing, but apparently <br />
                  that doesn't count as a professional testimonial! 😅
                </p>
              </div>
            </div>
            
            <CardContent className="p-6 opacity-30">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616c9b32b93?w=150&h=150&fit=crop&crop=face" 
                  alt="Dr. Sarah Chen" 
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Dr. Sarah Chen</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Senior Data Scientist, TechCorp</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 italic">
                "Lokman's analytical approach to complex data problems is impressive. His ability to translate technical insights into business value makes him a valuable asset to any data team."
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
