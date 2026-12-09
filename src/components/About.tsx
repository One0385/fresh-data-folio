
import { MapPin, Briefcase, Cloud, Users } from 'lucide-react';
import secondaryPhoto from '@/assets/secondary_picture.jpg';

const About = () => {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Me</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I engineer custom AI, cloud, and serverless solutions that eliminate manual overhead, enforce strict banking compliance, and scale enterprise efficiency.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">From Data Analytics to Cloud &amp; AIOps Engineering</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I specialize in bridging the gap between IT operations and strategic automation within highly regulated financial environments. As a Computer Science graduate from UiTM (Big Data Analytics, 4x Dean&apos;s List), I don&apos;t just maintain infrastructure—I architect automated workflows and generative AI integrations that slash turnaround times, neutralize human error, and guarantee SLA compliance.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              My industry journey began at Bank Islam Malaysia Berhad, where I built Power BI dashboards tracking RM150 million in CAPEX/OPEX allocations (94% faster reporting) and automated Flexera software audits with Excel VBA (98% time saved).
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              At Hong Leong Bank Berhad, I rotated across Cloud Engineering, Security Engineering, ITSM/AIOps, and IT Governance—delivering a Google Gemini-powered Knowledge Error Database (KEDB), a Loan Origination LLM chatbot, Cisco ISE automated anomaly alerts (100% SLA compliance), BNM RMIT &amp; MAS TPRM WAF assessments, and APAC GLPi governance rollout.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Today, as a Cloud Engineer at Hong Leong Bank, I focus on Infrastructure/Platform Engineering and Development on Google Cloud Platform (GCP)—and when I&apos;m away from the terminal, you&apos;ll still find me perfecting my lasagna recipe.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <MapPin className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span>Kuala Lumpur, Malaysia</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Briefcase className="h-5 w-5 mr-2 text-green-600 dark:text-green-400 flex-shrink-0" />
                <span>Cloud Engineer at Hong Leong Bank — Infrastructure/Platform Engineering &amp; Development</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Cloud className="h-5 w-5 mr-2 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                <span>Focus: Google Cloud Platform (GCP), AIOps, GenAI Integrations &amp; Serverless Architecture</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Users className="h-5 w-5 mr-2 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                <span>Always keen to connect with cloud architects, software engineers &amp; tech leaders</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-800">
              <img 
                src={secondaryPhoto} 
                alt="One of my favorite moments"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">
                "One of my fav moments. Anyone can love a thing because. That's as easy as putting a penny in your pocket. But to love something despite. To know the flaws and love them too. That is rare and pure and perfect."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
