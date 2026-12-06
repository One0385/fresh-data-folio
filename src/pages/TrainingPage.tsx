import SiteHeader from '@/components/SiteHeader';
import TrainingHero from '@/components/training/TrainingHero';
import LearningPhilosophy from '@/components/training/LearningPhilosophy';
import LearningProgressChart from '@/components/training/LearningProgressChart';

const TrainingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <SiteHeader />

      <main className="max-w-4xl mx-auto px-6 pb-20">
        <TrainingHero />
        <LearningPhilosophy />
        <LearningProgressChart />
      </main>
    </div>
  );
};

export default TrainingPage;
