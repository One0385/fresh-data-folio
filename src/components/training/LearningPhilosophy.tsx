
import { BookOpen, TrendingUp, Award, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const LearningPhilosophy = () => {
  return (
    <div className="max-w-4xl mx-auto mb-16">
      <Card className="shadow-xl border-0 dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <BookOpen className="mr-3 h-6 w-6 text-blue-600" />
            Why I Pursue Continuous Learning
          </CardTitle>
        </CardHeader>
        <CardContent className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed space-y-4">
          <p className="mb-12">
            In the rapidly evolving fields of cloud engineering, generative AI, and data analytics, staying current with new technologies, 
            methodologies, and best practices is not just beneficial—it's essential. My commitment to continuous 
            learning stems from several key beliefs:
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Innovation-Driven</h4>
              <p className="text-sm">Cloud and AI technologies evolve constantly. New tools and architectures emerge regularly, 
              and staying updated ensures I can engineer the most effective solutions.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 flex items-center justify-center">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Excellence Pursuit</h4>
              <p className="text-sm">Every new skill acquired enhances my ability to deliver resilient, compliant, 
              and impactful cloud and data-driven solutions.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 flex items-center justify-center">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Career Growth</h4>
              <p className="text-sm">Continuous learning positions me to architect larger systems 
              and grow as a Cloud, AIOps, and Data professional.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LearningPhilosophy;
