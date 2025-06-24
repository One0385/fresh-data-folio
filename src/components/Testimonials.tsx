
import { Star, Quote, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What People Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Client testimonials and feedback from colleagues and collaborators
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 overflow-hidden max-w-md">
            <CardContent className="p-8 text-center">
              <div className="bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900 dark:to-blue-900 rounded-2xl p-8 mb-6">
                <Users className="h-16 w-16 text-green-500 dark:text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Coming Soon!</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Amazing testimonials are on their way! 🌟<br />
                  My clients are still busy being impressed. 😉
                </p>
              </div>
              
              <div className="relative">
                <Quote className="h-8 w-8 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <blockquote className="text-lg text-gray-600 dark:text-gray-300 italic mb-4">
                  "Testimonials loading... Please wait while we collect all the praise! 🎉"
                </blockquote>
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-900 dark:text-white">Future Happy Clients</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Various Industries</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
