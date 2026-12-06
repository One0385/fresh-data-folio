import { BookOpen, TrendingUp, Award, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const LearningPhilosophy = () => {
  return (
    <div className="mb-14">
      <Card className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-900 dark:text-white flex items-center">
            <BookOpen className="mr-2.5 h-5 w-5 text-blue-600 dark:text-blue-400" />
            Why I Pursue Continuous Learning
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed space-y-6">
          <p>
            In cloud engineering, generative AI, and data analytics, staying current with evolving tools and architectures is essential. My learning approach centers on three principles:
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/70 p-4">
              <div className="w-10 h-10 mb-3 rounded-lg bg-blue-600 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Innovation-Driven</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Staying sharp on GCP, LLMs, and serverless workflows ensures I can engineer practical solutions quickly.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/70 p-4">
              <div className="w-10 h-10 mb-3 rounded-lg bg-teal-600 flex items-center justify-center">
                <Award className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Excellence Pursuit</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Every verified skill strengthens my ability to ship resilient, compliant, and measurable systems.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/70 p-4">
              <div className="w-10 h-10 mb-3 rounded-lg bg-indigo-600 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Career Growth</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Structured study builds the foundation to architect larger enterprise cloud platforms.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LearningPhilosophy;
