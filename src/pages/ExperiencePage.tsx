
import { Calendar, MapPin, Building2, TrendingUp, Clock, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import FloatingNavigation from '@/components/FloatingNavigation';
import hongLeongBankLogo from '@/assets/hong-leong-bank-logo.png';

const ExperiencePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      <FloatingNavigation />
      
      {/* Header */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">Experience</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Professional journey in data analytics and business intelligence, delivering impactful solutions in enterprise environments.
            </p>
          </div>

          {/* Experience Cards */}
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Current Job - Hong Leong Bank */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden dark:bg-gray-800 dark:shadow-gray-900/20">
              <div className="relative h-48 md:h-40 bg-gradient-to-r from-blue-600 to-blue-700">
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                
                {/* Hong Leong Bank Logo - positioned in top-right */}
                <div className="absolute top-4 right-4 md:right-6 bg-white rounded-lg p-2 md:p-3 shadow-md">
                  <img 
                    src={hongLeongBankLogo}
                    alt="Hong Leong Bank"
                    className="h-6 md:h-8 w-auto object-contain"
                  />
                </div>
                
                {/* Company and Position Info - positioned in bottom-left */}
                <div className="absolute bottom-4 left-4 md:left-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 md:h-5 w-4 md:w-5" />
                    <span className="text-xs md:text-sm font-medium">Hong Leong Bank</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold">Technology Graduate Trainee</h2>
                </div>
                
                {/* Date and Location Info - positioned in top-left, stacked vertically */}
                <div className="absolute top-4 left-4 md:left-6 text-white">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 md:h-4 w-3 md:w-4" />
                      <span className="text-xs md:text-sm">Sep 2025 – Current</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 md:h-4 w-3 md:w-4" />
                      <span className="text-xs md:text-sm">Kuala Lumpur, Malaysia</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-8">
                <div className="space-y-6">
                  {/* Description */}
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                      Starting a comprehensive 2-year program designed to develop well-rounded technology professionals within Hong Leong Bank's Group Technology Division. Gaining hands-on experience across four core areas through structured rotations:
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      {/* Cloud Engineer - Current Role */}
                      <div className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-900/30 dark:to-teal-900/30 p-4 rounded-xl border border-blue-200 dark:border-blue-700">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 animate-pulse">
                            Cloud Engineer
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 rounded-full">Current</span>
                        </div>
                        <p className="font-medium text-gray-800 dark:text-gray-200">AI & Data</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Sep 2025 - Nov 2025</p>
                      </div>
                      
                      {/* Solution Architecture - Active */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 p-4 rounded-xl border border-purple-200 dark:border-purple-700">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                            Solution Architecture
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-full">Active</span>
                        </div>
                        <p className="font-medium text-gray-800 dark:text-gray-200">IT Security Management/Cybersecurity</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Dec 2025 - Feb 2026</p>
                      </div>
                      
                      {/* Coming Soon - IT Service Management */}
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 opacity-60">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-bold text-gray-400 dark:text-gray-500">
                            Coming Soon
                          </span>
                          <Clock className="h-4 w-4 text-gray-400" />
                        </div>
                        <p className="font-medium text-gray-600 dark:text-gray-400">IT Service Management</p>
                        <p className="text-sm text-gray-400 dark:text-gray-500">Mar 2026 - May 2026</p>
                      </div>
                      
                      {/* Coming Soon - IT Lifecycle & Governance */}
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 opacity-60">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-bold text-gray-400 dark:text-gray-500">
                            Coming Soon
                          </span>
                          <Clock className="h-4 w-4 text-gray-400" />
                        </div>
                        <p className="font-medium text-gray-600 dark:text-gray-400">IT Lifecycle & Governance</p>
                        <p className="text-sm text-gray-400 dark:text-gray-500">Jun 2026 - Aug 2026</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-6">
                      Applying academic foundation in Computer Science and Data Science to contribute to Hong Leong Bank's Digital-at-the-Core transformation while developing enterprise technology expertise in financial services.
                    </p>
                  </div>

                  {/* Technologies & Skills Expected */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Program Focus Areas</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Cloud Engineering', 'AI & Data Analytics', 'Cybersecurity', 'IT Service Management', 'IT Governance', 'Digital Transformation', 'Financial Technology', 'Enterprise Solutions'].map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Previous Job - Bank Islam */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden dark:bg-gray-800 dark:shadow-gray-900/20">
              <div className="relative h-48 md:h-40 bg-gradient-to-r from-emerald-600 to-green-600">
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                
                {/* Bank Islam Logo - positioned in top-right */}
                <div className="absolute top-4 right-4 md:right-6 bg-white rounded-lg p-2 md:p-3 shadow-md">
                  <img 
                    src="/lovable-uploads/e2c13cd8-4a21-4cf5-a26b-4b954ef1ab79.png"
                    alt="Bank Islam Malaysia Berhad"
                    className="h-6 md:h-8 w-auto object-contain"
                  />
                </div>
                
                {/* Company and Position Info - positioned in bottom-left */}
                <div className="absolute bottom-4 left-4 md:left-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 md:h-5 w-4 md:w-5" />
                    <span className="text-xs md:text-sm font-medium">Bank Islam Malaysia Berhad</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold">Digital Intern</h2>
                </div>
                
                {/* Date and Location Info - positioned in top-left, stacked vertically */}
                <div className="absolute top-4 left-4 md:left-6 text-white">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 md:h-4 w-3 md:w-4" />
                      <span className="text-xs md:text-sm">Sep 2024 – Jan 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 md:h-4 w-3 md:w-4" />
                      <span className="text-xs md:text-sm">Kuala Lumpur, Malaysia</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-8">
                <div className="space-y-8">
                  {/* Key Achievements */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                          <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Efficiency Gains</h3>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                        Accelerated report generation by <span className="font-bold text-blue-600 dark:text-blue-400">94%</span> (4 hours to 15 minutes) through automated dashboard processes
                      </p>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                          <Zap className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Process Optimization</h3>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                        Eliminated <span className="font-bold text-green-600 dark:text-green-400">98%</span> of manual audit time (5 hours to 5 minutes) with Excel VBA automation
                      </p>
                    </div>
                  </div>

                  {/* Key Responsibilities */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Key Achievements</h3>
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Cross-functional Collaboration</h4>
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            Delivered 2 automated reporting solutions across IT Budget and Asset Management teams, partnering directly with Head of IT Planning Innovation to streamline enterprise operations.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Business Intelligence</h4>
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            Engineered interactive Power BI dashboards tracking <span className="font-semibold">RM150 million</span> CAPEX/OPEX allocations, empowering stakeholders to identify cost optimization opportunities through real-time budget visualization.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Technical Innovation</h4>
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            Developed Excel VBA automation for Flexera software verification across company infrastructure, ensuring real-time accuracy for executive decisions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Technologies Used */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Technologies & Tools</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Power BI', 'Excel VBA', 'Data Visualization', 'Business Intelligence', 'Process Automation', 'Dashboard Development'].map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Soft Skills */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Soft Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Cross-functional Collaboration', 'Stakeholder Management', 'Problem Solving', 'Process Improvement', 'Strategic Thinking', 'Executive Communication'].map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExperiencePage;
