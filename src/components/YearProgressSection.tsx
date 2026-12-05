
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, TrendingUp } from 'lucide-react';

const YearProgressSection = () => {
  // Calculate the current year progress using Malaysia Time (UTC+8)
  const malaysiaTime = new Date(Date.now() + 8 * 60 * 60 * 1000);
  const currentYear = malaysiaTime.getUTCFullYear();
  const currentMonth = malaysiaTime.getUTCMonth();
  const startOfYear = Date.UTC(currentYear, 0, 1);
  const endOfYear = Date.UTC(currentYear + 1, 0, 1);
  const totalDays = (endOfYear - startOfYear) / 86400000;
  const elapsedDays = (malaysiaTime.getTime() - startOfYear) / 86400000;
  const daysPassed = Math.floor(elapsedDays);
  const daysRemaining = Math.max(0, Math.ceil((endOfYear - malaysiaTime.getTime()) / 86400000));
  const progressPercent = Math.min(Math.max((elapsedDays / totalDays) * 100, 0), 100);

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-blue-900">
      <div className="container mx-auto px-6">
        <Card className="max-w-4xl mx-auto shadow-xl border-0 dark:bg-gray-800/50 backdrop-blur-sm">
          <CardContent className="p-6 md:p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {currentYear}: The Year of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Beautiful Chaos</span> 🎭
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
                Because organized chaos is still chaos, right? 😅
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Year Progress
                  </span>
                </div>
                <div className="text-left md:text-right">
                  <div className="text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {progressPercent.toFixed(1)}%
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    completed
                  </div>
                </div>
              </div>

              <div className="relative mb-8">
                {/* Current position indicator - positioned well above the progress bar */}
                <div 
                  className="absolute -top-16 md:-top-14 transform -translate-x-1/2 z-10"
                  style={{ left: `${Math.max(10, Math.min(90, progressPercent))}%` }}
                >
                  <div className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full shadow-lg whitespace-nowrap">
                    Currently we are here! 👇🏻
                  </div>
                  <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-purple-600 mx-auto"></div>
                </div>
                
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all duration-1000 ease-out relative"
                    style={{ width: `${progressPercent}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Month indicators */}
              <div className="grid grid-cols-6 md:flex md:justify-between gap-1 md:gap-0 text-xs text-gray-500 dark:text-gray-400">
                {months.map((month, index) => (
                  <div 
                    key={month} 
                    className={`text-center ${
                      index <= currentMonth 
                        ? 'text-blue-600 dark:text-blue-400 font-semibold' 
                        : 'text-gray-400 dark:text-gray-600'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${
                      index <= currentMonth 
                        ? 'bg-blue-600 dark:bg-blue-400' 
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}></div>
                    {month}
                  </div>
                ))}
              </div>
            </div>

            {/* Fun Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
                <div className="text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">
                  {daysPassed}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Days Survived
                </div>
              </div>
              <div className="text-center p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
                <div className="text-xl md:text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {daysRemaining}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Days Remaining
                </div>
              </div>
              <div className="text-center p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
                <div className="text-xl md:text-2xl font-bold text-purple-600 dark:text-purple-400">
                  ∞
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Possibilities
                </div>
              </div>
            </div>

            {/* Phrases of Year */}
            <div className="text-center">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center space-x-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                <span>Phrase of {currentYear}</span>
              </h3>
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-lg p-4 md:p-6">
                <p className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-2">
                  "What if it all works out?"
                </p>
                <p className="text-gray-600 dark:text-gray-300 italic text-sm md:text-base">
                  Because optimism is the only rational response to chaos! ✨
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default YearProgressSection;
