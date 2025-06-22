
import { Award, Star, Trophy, Target, Zap, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const AchievementBadges = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "Academic Excellence",
      description: "Graduated with First Class Honours",
      category: "Academic",
      color: "from-yellow-500 to-yellow-600",
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
      textColor: "text-yellow-800 dark:text-yellow-300"
    },
    {
      icon: Star,
      title: "Research Innovation",
      description: "Cross-Cultural Speech Emotion Recognition Project",
      category: "Research",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
      textColor: "text-purple-800 dark:text-purple-300"
    },
    {
      icon: Zap,
      title: "Efficiency Master",
      description: "94% Reduction in Report Generation Time",
      category: "Impact",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50 dark:bg-green-900/20",
      textColor: "text-green-800 dark:text-green-300"
    },
    {
      icon: Target,
      title: "Problem Solver",
      description: "Multi-Model NLP Comparative Analysis",
      category: "Technical",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      textColor: "text-blue-800 dark:text-blue-300"
    },
    {
      icon: BookOpen,
      title: "Continuous Learner",
      description: "10+ Professional Courses Completed",
      category: "Learning",
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
      textColor: "text-indigo-800 dark:text-indigo-300"
    },
    {
      icon: Award,
      title: "Leadership Potential",
      description: "Project Team Leadership Experience",
      category: "Leadership",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      textColor: "text-red-800 dark:text-red-300"
    }
  ];

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Achievement <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Badges</span>
      </h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {achievements.map((achievement, index) => (
          <Card 
            key={index} 
            className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg dark:bg-gray-800 relative overflow-hidden animate-fade-in ${achievement.bgColor}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardContent className="p-6 text-center">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <achievement.icon className="h-8 w-8 text-white" />
              </div>
              
              <Badge 
                variant="secondary" 
                className={`mb-3 ${achievement.textColor} bg-white/70 dark:bg-gray-700/70`}
              >
                {achievement.category}
              </Badge>
              
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                {achievement.title}
              </h3>
              
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {achievement.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AchievementBadges;
