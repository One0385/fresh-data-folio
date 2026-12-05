
import { Star, Quote, ExternalLink } from 'lucide-react';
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
            LinkedIn recommendations and feedback from technology leaders and direct managers
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg dark:bg-gray-800 overflow-hidden max-w-3xl w-full">
            <CardContent className="p-8 md:p-10">
              <div className="flex items-center justify-between mb-6">
                <Quote className="h-10 w-10 text-blue-500/30 dark:text-blue-400/30" />
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              <div className="space-y-4 text-gray-700 dark:text-gray-300 text-base md:text-lg leading-relaxed italic mb-8">
                <p>
                  "Although his rotation with the Problem Management team was only three months, Lokman made a remarkable impact through his technical expertise, initiative, and innovative approach to solving operational challenges. He successfully developed a comprehensive Problem Management Dashboard providing real-time visibility into open Problems, CAPAs, and key operational metrics."
                </p>
                <p>
                  "His most notable achievement was the development of an LLM-powered Knowledge Error Database (KEDB), which has become a valuable knowledge platform across the entire Technology organization, particularly for Incident Management—helping reduce incident recovery time and empowering Incident Managers to resolve issues independently."
                </p>
                <p>
                  "Lokman is highly responsive, proactive, and has become our go-to person for AI-related initiatives and innovation. Even as a Graduate Trainee, he demonstrated ownership, professionalism, and the ability to deliver solutions that create lasting value for the organization."
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-gray-100 dark:border-gray-700">
                <div>
                  <p className="font-bold text-lg text-gray-900 dark:text-white">
                    Salahhuddin Al-Ayubi Samsuddin
                  </p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    Head of IT Operations at Malaysia Airports
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Direct Manager during Problem Management Rotation · June 2026
                  </p>
                </div>

                <a
                  href="https://www.linkedin.com/in/lokman-hakim-muhd/details/recommendations/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View on LinkedIn
                  <ExternalLink className="ml-1.5 h-4 w-4" />
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
