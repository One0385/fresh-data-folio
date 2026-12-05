
import { Calendar, MapPin, Building2, TrendingUp, Zap, Award, Cloud } from 'lucide-react';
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
              Professional journey across cloud engineering, AIOps, generative AI automation, and enterprise business intelligence.
            </p>
          </div>

          {/* Experience Cards */}
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Current Role - Cloud Engineer @ Hong Leong Bank */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden dark:bg-gray-800 dark:shadow-gray-900/20">
              <div className="relative h-48 md:h-40 bg-gradient-to-r from-blue-700 to-indigo-700">
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                
                {/* Hong Leong Bank Logo - positioned in top-right */}
                <div className="absolute top-4 right-4 md:right-6 bg-white rounded-lg p-2 md:p-3 shadow-md">
                  <img 
                    src={hongLeongBankLogo}
                    alt="Hong Leong Bank Berhad"
                    className="h-6 md:h-8 w-auto object-contain"
                  />
                </div>
                
                {/* Company and Position Info - positioned in bottom-left */}
                <div className="absolute bottom-4 left-4 md:left-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 md:h-5 w-4 md:w-5" />
                    <span className="text-xs md:text-sm font-medium">Hong Leong Bank Berhad</span>
                    <span className="px-2 py-0.5 text-xs font-medium bg-green-500/90 text-white rounded-full">Current Role</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold">Cloud Engineer</h2>
                </div>
                
                {/* Date and Location Info */}
                <div className="absolute top-4 left-4 md:left-6 text-white">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 md:h-4 w-3 md:w-4" />
                      <span className="text-xs md:text-sm">Aug 2026 – Present</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 md:h-4 w-3 md:w-4" />
                      <span className="text-xs md:text-sm">Kuala Lumpur, Malaysia · Hybrid</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 p-5 rounded-xl border border-blue-200 dark:border-blue-700 flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center flex-shrink-0">
                      <Cloud className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Two Core Engineering Pillars</h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base">
                        Focused on two core pillars: <strong>Infrastructure / Platform Engineering</strong> and <strong>Development</strong>—building reliable, compliant, and scalable enterprise cloud foundations on Google Cloud Platform (GCP).
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Core Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Google Cloud Platform (GCP)', 'Cloud Infrastructure', 'Platform Engineering', 'AIOps', 'GenAI Integrations', 'Serverless Architecture'].map((tech, index) => (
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

            {/* Graduate Trainee - Hong Leong Bank */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden dark:bg-gray-800 dark:shadow-gray-900/20">
              <div className="relative h-48 md:h-40 bg-gradient-to-r from-blue-600 to-teal-600">
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                
                {/* Hong Leong Bank Logo - positioned in top-right */}
                <div className="absolute top-4 right-4 md:right-6 bg-white rounded-lg p-2 md:p-3 shadow-md">
                  <img 
                    src={hongLeongBankLogo}
                    alt="Hong Leong Bank Berhad"
                    className="h-6 md:h-8 w-auto object-contain"
                  />
                </div>
                
                {/* Company and Position Info - positioned in bottom-left */}
                <div className="absolute bottom-4 left-4 md:left-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 md:h-5 w-4 md:w-5" />
                    <span className="text-xs md:text-sm font-medium">Hong Leong Bank Berhad</span>
                    <span className="px-2 py-0.5 text-xs font-medium bg-white/20 text-white rounded-full">Completed</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold">Cloud, AI &amp; Automation Engineer | Graduate Trainee</h2>
                </div>
                
                {/* Date and Location Info - positioned in top-left, stacked vertically */}
                <div className="absolute top-4 left-4 md:left-6 text-white">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 md:h-4 w-3 md:w-4" />
                      <span className="text-xs md:text-sm">Sep 2025 – Sep 2026</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 md:h-4 w-3 md:w-4" />
                      <span className="text-xs md:text-sm">Kuala Lumpur, Malaysia · On-site</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                      Engineered custom AI and serverless solutions to eliminate manual overhead, enforce banking compliance, and scale enterprise efficiency across four structured rotations in Group Technology:
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      {/* #1 Cloud Engineering & Workflow Automation */}
                      <div className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-900/30 dark:to-teal-900/30 p-5 rounded-xl border border-blue-200 dark:border-blue-700">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">
                            #1 Cloud &amp; Workflow Automation
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-full">AI &amp; Data</span>
                        </div>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1.5 list-disc list-inside">
                          <li>Deployed an LLM chatbot for the Loan Origination System, adopted globally to eliminate external training fees.</li>
                          <li>Architected Google Flows agents for email labelling, summaries, and trackers across Group Technology.</li>
                        </ul>
                      </div>
                      
                      {/* #2 Security Engineering & Workflow Automation */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 p-5 rounded-xl border border-purple-200 dark:border-purple-700">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                            #2 Security Engineering
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-full">Cybersecurity</span>
                        </div>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1.5 list-disc list-inside">
                          <li>Assessed global WAF vendors against BNM RMIT &amp; MAS TPRM frameworks, delivering executive RFI blueprints.</li>
                          <li>Diagnosed wireless anomalies via Cisco ISE logs and built an automated email agent achieving 100% SLA compliance.</li>
                        </ul>
                      </div>
                      
                      {/* #3 ITSM, GenAI, AIOps & Automation */}
                      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 p-5 rounded-xl border border-emerald-200 dark:border-emerald-700">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                            #3 ITSM, GenAI &amp; AIOps
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 rounded-full">Problem Mgmt</span>
                        </div>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1.5 list-disc list-inside">
                          <li>Built a Google Gemini-powered KEDB on Apps Script with standardized LLM templates &amp; multi-stage validation portal.</li>
                          <li>Delivered a real-time Problem Management Dashboard and trained Incident &amp; Support teams across Technology.</li>
                        </ul>
                      </div>
                      
                      {/* #4 IT Governance & Assurance */}
                      <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 p-5 rounded-xl border border-amber-200 dark:border-amber-700">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                            #4 IT Governance &amp; Assurance
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-full">Governance</span>
                        </div>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1.5 list-disc list-inside">
                          <li>Automated IT asset data collection across APAC, neutralizing entry errors and speeding up monthly executive reporting.</li>
                          <li>Governed the enterprise deployment of GLPi Asset Management to ensure BNM regulatory compliance ahead of Q3 2026.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Program Focus Areas</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Google Gemini & LLMs', 'AIOps & KEDB', 'Google Apps Script', 'BNM RMIT & MAS TPRM', 'Cisco ISE Automation', 'GLPi Governance', 'Problem Management', 'Serverless Workflows'].map((tech, index) => (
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

            {/* Leadership & Community */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden dark:bg-gray-800 dark:shadow-gray-900/20">
              <div className="relative h-36 bg-gradient-to-r from-indigo-600 to-purple-600">
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="absolute bottom-4 left-4 md:left-6 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <Award className="h-4 w-4" />
                    <span className="text-xs md:text-sm font-medium">Universiti Teknologi MARA (UiTM) &amp; Community</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold">Leadership &amp; Volunteering</h2>
                </div>
              </div>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 p-5 rounded-xl">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">Secretary of Computer Science Club</h3>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mb-2">Sep 2023 – Jun 2024 · UiTM Shah Alam</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      Coordinated 5 events reaching 50+ attendees with 3 faculty clubs and MDEC, produced 10+ media assets, and mentored 20 new members on planning and documentation.
                    </p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-5 rounded-xl">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">Program Manager — SULAM Community Programs</h3>
                    <p className="text-xs text-purple-600 dark:text-purple-400 font-medium mb-2">Minda Generasi Muda (2022) &amp; Smart Gardening (2024)</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      Led cross-functional teams, budgets, and stakeholder operations for youth mental health awareness and sustainable vertical gardening initiatives in Padang Jawa.
                    </p>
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
