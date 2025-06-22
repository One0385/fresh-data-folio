
import FloatingNavigation from '@/components/FloatingNavigation';
import ThemeToggleButton from '@/components/ThemeToggleButton';
import TrainingHero from '@/components/training/TrainingHero';
import LearningPhilosophy from '@/components/training/LearningPhilosophy';
import LearningProgressChart from '@/components/training/LearningProgressChart';
import ProfessionalCertifications from '@/components/training/ProfessionalCertifications';
import CompletedCertifications from '@/components/training/CompletedCertifications';
import AchievementBadges from '@/components/training/AchievementBadges';
import FutureLearningGoals from '@/components/training/FutureLearningGoals';

const TrainingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <FloatingNavigation />
      <ThemeToggleButton />

      {/* Hero Section */}
      <TrainingHero />

      {/* Content */}
      <div className="container mx-auto px-6">
        <LearningPhilosophy />
        <LearningProgressChart />
        <AchievementBadges />
        <ProfessionalCertifications />
        <CompletedCertifications />
        <FutureLearningGoals />
      </div>
    </div>
  );
};

export default TrainingPage;
