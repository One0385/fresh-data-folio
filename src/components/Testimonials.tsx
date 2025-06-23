
import { Quote, Star, Clock, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "Professor of Computer Science",
      organization: "University of Technology",
      content: "Lokman demonstrated exceptional analytical skills in his final year project on cross-cultural speech emotion recognition. His ability to identify and address cultural bias in AI systems shows remarkable insight into responsible AI development.",
      rating: 5,
      image: "photo-1494790108755-2616b612b786"
    }
  ];

  // Placeholder testimonials for blurry overlay
  const placeholderTestimonials = [
    {
      name: "Coming Soon...",
      role: "Future Testimonial",
      organization: "Stay Tuned!",
      content: "Amazing testimonial content will appear here once I collect more feedback from my amazing colleagues and mentors!",
      rating: 5,
      image: "photo-1472099645785-5658abf4ff4e"
    },
    {
      name: "More Stories...",
      role: "Another Future Testimonial", 
      organization: "Exciting Updates Ahead!",
      content: "Another wonderful testimonial is on its way! I'm reaching out to more people who can share their experiences working with me.",
      rating: 5,
      image: "photo-1438761681033-6461ffad8d80"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900" id="testimonials">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What Others <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Say</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Testimonials from professors, colleagues, and project supervisors
          </p>
          
          {/* Future Planning Notice */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 mb-12 max-w-3xl mx-auto border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-center mb-3">
              <Heart className="h-5 w-5 text-blue-600 mr-2" />
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-300 mb-2">
              🌟 More Amazing Stories Coming Soon!
            </h3>
            <p className="text-blue-700 dark:text-blue-400 leading-relaxed">
              I'm currently on a mission to collect testimonials from my awesome colleagues and mentors! 
              Think of it as my "social proof treasure hunt" 🕵️‍♂️. While I work my networking magic and 
              convince people to write nice things about me (without bribing them with cookies... maybe just a little), 
              this section will be getting some fantastic updates soon! Stay tuned for some heartwarming stories! 😊✨
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Real testimonial */}
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 dark:shadow-gray-900/20 relative overflow-hidden animate-fade-in">
              <div className="absolute top-4 right-4 opacity-20">
                <Quote className="h-8 w-8 text-blue-600" />
              </div>
              
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center">
                  <img 
                    src={`https://images.unsplash.com/${testimonial.image}?w=60&h=60&fit=crop&crop=face`}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      {testimonial.organization}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Blurry placeholder testimonials */}
          {placeholderTestimonials.map((testimonial, index) => (
            <Card key={`placeholder-${index}`} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 dark:shadow-gray-900/20 relative overflow-hidden animate-fade-in">
              {/* Blur overlay */}
              <div className="absolute inset-0 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 z-10 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="text-4xl mb-2">🚧</div>
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Under Construction
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Coming Soon!
                  </div>
                </div>
              </div>

              <div className="absolute top-4 right-4 opacity-20">
                <Quote className="h-8 w-8 text-blue-600" />
              </div>
              
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center">
                  <img 
                    src={`https://images.unsplash.com/${testimonial.image}?w=60&h=60&fit=crop&crop=face`}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      {testimonial.organization}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
