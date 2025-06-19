
import { Link } from 'react-router-dom';
import FloatingNavigation from '@/components/FloatingNavigation';
import TrainingHero from '@/components/training/TrainingHero';
import LearningPhilosophy from '@/components/training/LearningPhilosophy';
import ProfessionalCertifications from '@/components/training/ProfessionalCertifications';
import CompletedCertifications from '@/components/training/CompletedCertifications';
import FutureLearningGoals from '@/components/training/FutureLearningGoals';

const TrainingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <FloatingNavigation />

      {/* Hero Section */}
      <TrainingHero />

      {/* Learning Philosophy */}
      <div className="container mx-auto px-6">
        <LearningPhilosophy />

        {/* Professional Certification Section */}
        <ProfessionalCertifications />

        {/* Completed Certifications & Courses */}
        <CompletedCertifications />

        {/* Future Learning Goals Section */}
        <FutureLearningGoals />
      </div>
    </div>
  );
};

export default TrainingPage;
