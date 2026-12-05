
import { GraduationCap } from 'lucide-react';

const TrainingHero = () => {
  return (
    <section className="container mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white">
          <GraduationCap className="h-10 w-10" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Continuous <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Learning</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
          My commitment to professional development and staying current with evolving cloud, AI, and data technologies
        </p>
      </div>
    </section>
  );
};

export default TrainingHero;
