import { Cloud, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface FutureLearningGoalsProps {
  selectedCategory?: string;
}

const FutureLearningGoals = ({ selectedCategory = 'All' }: FutureLearningGoalsProps) => {
  const cloudGoals = [
    {
      title: 'Google Cloud Associate Cloud Engineer',
      provider: 'Google Cloud',
      stage: 'Primary Focus',
      focus: 'Core GCP compute, IAM, networking, GKE & Cloud Run operations.',
    },
    {
      title: 'Google Cloud Professional Cloud Architect',
      provider: 'Google Cloud',
      stage: 'Next Milestone',
      focus: 'Designing resilient, compliant enterprise cloud architectures on GCP.',
    },
    {
      title: 'AWS Certified Solutions Architect – Associate',
      provider: 'Amazon Web Services',
      stage: 'Multi-Cloud Expansion',
      focus: 'Cross-cloud architecture fluency alongside core GCP platform work.',
    },
  ];

  if (selectedCategory !== 'All' && selectedCategory !== 'Cloud Computing') {
    return null;
  }

  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 mb-6">
        <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Focused Cloud Roadmap
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {cloudGoals.map((goal) => (
          <Card
            key={goal.title}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm"
          >
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center">
                  <Cloud className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <Badge variant="secondary" className="text-[11px] font-medium">
                  {goal.stage}
                </Badge>
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                  {goal.title}
                </h3>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-0.5">
                  {goal.provider}
                </p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {goal.focus}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FutureLearningGoals;
