import { Award, Building2, Calendar, GraduationCap, MapPin } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import hongLeongBankLogo from '@/assets/hong-leong-bank-logo.png';

const ExperiencePage = () => {
  const rotations = [
    {
      title: '#1 Cloud & Workflow Automation',
      pillar: 'AI & Data',
      bullets: [
        'Deployed an LLM chatbot for the Loan Origination System supporting 20+ users, adopted globally by the AI Program team to eliminate external training fees.',
        'Architected Google Flows agents (email labelling, summaries, trackers) across Group Technology.',
      ],
    },
    {
      title: '#2 Security Engineering',
      pillar: 'Cybersecurity',
      bullets: [
        'Assessed global WAF vendors against BNM RMIT & MAS TPRM frameworks, delivering executive RFI blueprints.',
        'Diagnosed wireless anomalies via Cisco ISE logs and built an automated email agent achieving 100% SLA compliance.',
      ],
    },
    {
      title: '#3 ITSM, GenAI & AIOps',
      pillar: 'Problem Management',
      bullets: [
        'Built a Google Gemini-powered KEDB on Apps Script indexing 1,000+ incidents for 40+ staff—cutting known-error triage lookup from ~15–20 mins to under 3 mins while avoiding USD 55–160+/agent/month commercial ITSM AI suites.',
        'Delivered a real-time Problem Management Dashboard and trained Incident & Support teams.',
      ],
    },
    {
      title: '#4 IT Governance & Assurance',
      pillar: 'Governance',
      bullets: [
        'Automated IT asset data collection across APAC, neutralizing entry errors and speeding up monthly executive reporting.',
        'Governed enterprise rollout of GLPi Asset Management to ensure BNM regulatory compliance ahead of Q3 2026.',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <SiteHeader />

      <main className="max-w-3xl mx-auto px-6 py-14 space-y-10">
        <header className="pb-8 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            Career Narrative
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Work Experience
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            From enterprise BI automation to cloud infrastructure, AIOps, and generative AI engineering inside regulated financial institutions.
          </p>
        </header>

        {/* Current Role — Cloud Engineer */}
        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Current Role
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> Aug 2026 – Present
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">Cloud Engineer</h2>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" /> Hong Leong Bank Berhad
                </span>
                <span className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> Kuala Lumpur · Hybrid
                </span>
              </p>
            </div>
            <div className="bg-white rounded-lg p-2 border border-slate-200 shadow-xs">
              <img src={hongLeongBankLogo} alt="Hong Leong Bank Berhad" className="h-7 w-auto object-contain" />
            </div>
          </div>

          <ul className="space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
            <li>
              Spearheading enterprise migration for 200+ engineering seats from Jira to self-hosted open-source <strong>Multica</strong> to reduce tooling licensing costs while centralizing engineering execution.
            </li>
            <li>
              Enabling AI-native SDLC workflows where developers leverage managed AI agents for technical planning, code development, and QC/QA validation with traceable human-in-the-loop review gates.
            </li>
            <li>
              Driving <strong>Infrastructure / Platform Engineering</strong> and <strong>Development</strong>—architecting reliable, compliant, and scalable enterprise cloud foundations on Google Cloud Platform (GCP).
            </li>
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {['Google Cloud Platform (GCP)', 'Multica (AI SDLC)', 'Docker', 'Cloud Infrastructure', 'Platform Engineering', 'AIOps', 'GenAI Integrations', 'Serverless Architecture'].map(
              (skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </article>

        {/* Graduate Trainee — Hong Leong Bank */}
        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  4 Completed Rotations
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> Sep 2025 – Aug 2026
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Cloud, AI &amp; Automation Engineer | Graduate Trainee
              </h2>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" /> Hong Leong Bank Berhad
                </span>
                <span className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> Kuala Lumpur · On-site
                </span>
              </p>
            </div>
            <div className="bg-white rounded-lg p-2 border border-slate-200 shadow-xs">
              <img src={hongLeongBankLogo} alt="Hong Leong Bank Berhad" className="h-7 w-auto object-contain" />
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Engineered custom AI and serverless solutions to eliminate manual overhead, enforce banking compliance, and scale enterprise efficiency across Group Technology.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {rotations.map((rot) => (
              <div
                key={rot.title}
                className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{rot.title}</h3>
                  <span className="text-[11px] font-medium text-blue-600 dark:text-blue-400 whitespace-nowrap">
                    {rot.pillar}
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed list-disc list-inside">
                  {rot.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['Google Gemini & LLMs', 'AIOps & KEDB', 'Google Apps Script', 'BNM RMIT & MAS TPRM', 'Cisco ISE Automation', 'GLPi Governance', 'Problem Management'].map(
              (skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </article>

        {/* Digital Intern — Bank Islam */}
        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> Sep 2024 – Jan 2025
              </span>
              <h2 className="text-xl sm:text-2xl font-bold">Digital Intern</h2>
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" /> Bank Islam Malaysia Berhad
                </span>
                <span className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> Kuala Lumpur · Hybrid
                </span>
              </p>
            </div>
            <div className="bg-white rounded-lg p-2 border border-slate-200 shadow-xs">
              <img
                src="/lovable-uploads/e2c13cd8-4a21-4cf5-a26b-4b954ef1ab79.png"
                alt="Bank Islam Malaysia Berhad"
                className="h-7 w-auto object-contain"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/60 p-4">
              <p className="text-lg font-bold text-emerald-700 dark:text-emerald-400">94% Faster Reporting</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                4 hours → 15 minutes via automated Power BI dashboards tracking RM150M CAPEX/OPEX
              </p>
            </div>
            <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/60 p-4">
              <p className="text-lg font-bold text-blue-700 dark:text-blue-400">98% Less Audit Time</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                5 hours → 5 minutes using Excel VBA automation for Flexera software verification
              </p>
            </div>
          </div>

          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside leading-relaxed">
            <li>
              Delivered 2 automated reporting solutions across IT Budget and Asset Management teams, partnering directly with the Head of IT Planning Innovation.
            </li>
            <li>
              Engineered real-time budget visualization enabling stakeholders to identify cost optimization opportunities across RM150M allocations.
            </li>
          </ul>
        </article>

        {/* Education & Training Programs */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl font-bold">Education &amp; Specialized Programs</h2>
          </div>

          <div className="space-y-4">
            <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-base">B.Sc. (Hons.) Computer Science — Big Data Analytics</h3>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Oct 2021 – Jan 2025</span>
              </div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1.5">
                Universiti Teknologi MARA (UiTM) · CGPA 3.48 · 4x Dean&apos;s List Award (GPA &gt; 3.5)
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Foundation in Engineering at UiTM (2020–2021, CGPA 3.63). Final Year Project built a Cultural-Sensitive Speech Emotion Recognition pipeline across Malaysian, US, and German speech datasets.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3.5 border border-slate-200/70 dark:border-slate-700/70">
                <p className="font-bold text-slate-900 dark:text-white mb-0.5">MyMahir Data Analytics</p>
                <p className="text-slate-500 dark:text-slate-400 mb-1">Jun 2025 – Aug 2025</p>
                <p className="text-slate-600 dark:text-slate-300">BI, Data Modelling &amp; ETL curriculum leading to Microsoft PL-300.</p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3.5 border border-slate-200/70 dark:border-slate-700/70">
                <p className="font-bold text-slate-900 dark:text-white mb-0.5">DataCamp Python Track</p>
                <p className="text-slate-500 dark:text-slate-400 mb-1">Jan 2025 – Jun 2025</p>
                <p className="text-slate-600 dark:text-slate-300">Pandas, NumPy, Statistics &amp; Scikit-learn Data Analyst Track.</p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3.5 border border-slate-200/70 dark:border-slate-700/70">
                <p className="font-bold text-slate-900 dark:text-white mb-0.5">SHRDC × Cognizant AI</p>
                <p className="text-slate-500 dark:text-slate-400 mb-1">Jan 2025</p>
                <p className="text-slate-600 dark:text-slate-300">Led capstone building an LLM ATS Resume Checker presented to Cognizant executives.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership & Volunteering */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl font-bold">Leadership &amp; Volunteering</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-200/70 dark:border-slate-700/70">
              <h3 className="font-bold mb-1">Secretary, Computer Science Club</h3>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-2">
                Sep 2023 – Jun 2024 · UiTM Shah Alam
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Coordinated 5 events for 50+ attendees with 3 faculty clubs and MDEC, produced 10+ assets, and mentored 20 new members.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-200/70 dark:border-slate-700/70">
              <h3 className="font-bold mb-1">Program Manager, SULAM Initiatives</h3>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-2">
                Minda Generasi Muda (2022) &amp; Smart Gardening (2024)
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Directed budgets, cross-functional teams, and community partnerships for youth mental health and sustainable vertical gardening in Padang Jawa.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ExperiencePage;
