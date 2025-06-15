
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import TrainingHero from '@/components/training/TrainingHero';
import LearningPhilosophy from '@/components/training/LearningPhilosophy';
import ProfessionalCertifications from '@/components/training/ProfessionalCertifications';
import FutureLearningGoals from '@/components/training/FutureLearningGoals';
import CompletedCertifications from '@/components/training/CompletedCertifications';

const TrainingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      {/* Header */}
      <div className="container mx-auto px-6 py-8">
        <Link to="/">
          <Button variant="outline" className="mb-8">
            ← Back to Home
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <TrainingHero />

      {/* Learning Philosophy */}
      <div className="container mx-auto px-6">
        <LearningPhilosophy />

        {/* Professional Certification Section */}
        <ProfessionalCertifications />

        {/* Future Learning Goals Section */}
        <FutureLearningGoals />

        {/* Completed Certifications & Courses */}
        <CompletedCertifications />
      </div>
    </div>
  );
};

export default TrainingPage;
