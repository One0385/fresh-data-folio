
import FloatingNavigation from '@/components/FloatingNavigation';
import TrainingHero from '@/components/training/TrainingHero';
import LearningPhilosophy from '@/components/training/LearningPhilosophy';
import LearningProgressChart from '@/components/training/LearningProgressChart';

const TrainingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <FloatingNavigation />

      {/* Hero Section */}
      <TrainingHero />

      {/* Content */}
      <div className="container mx-auto px-6">
        <LearningPhilosophy />
        <LearningProgressChart />
      </div>
    </div>
  );
};

export default TrainingPage;
