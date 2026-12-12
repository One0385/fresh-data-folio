import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Music,
  Quote,
  UtensilsCrossed,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import SiteHeader from '@/components/SiteHeader';
import ContactModal from '@/components/ContactModal';
import SpotifyModal from '@/components/SpotifyModal';
import CodmModal from '@/components/CodmModal';
import AskMeAnythingModal from '@/components/AskMeAnythingModal';
import CaseStudyModal, { CaseStudy, caseStudies } from '@/components/CaseStudyModal';
import { useAnalytics } from '@/hooks/useAnalytics';
import mainProfilePhoto from '@/assets/main_profile_picture.jpg';
import secondaryPhoto from '@/assets/secondary_picture.jpg';

const Index = () => {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [showAskModal, setShowAskModal] = useState(false);
  const { trackCaseStudyOpen, trackOutboundLink, trackResumeClick, trackSocialClick, trackEvent } = useAnalytics();

  const metrics = [
    { value: 'RM150M', label: 'IT Budget Tracked in BI' },
    { value: '94%', label: 'Faster Executive Reporting' },
    { value: '98%', label: 'Audit Time Eliminated' },
    { value: '100% SLA', label: 'Network Alert Compliance' },
  ];

  const career = [
    {
      period: 'Aug 2026 – Present',
      role: 'Cloud Engineer',
      org: 'Hong Leong Bank Berhad · Hybrid',
      detail:
        'Spearheading migration for 200+ engineering seats from Jira to self-hosted open-source Multica to reduce licensing cost and enable AI-native SDLC (planning, coding & QC/QA), alongside GCP Infrastructure/Platform Engineering & Development.',
    },
    {
      period: 'Sep 2025 – Aug 2026',
      role: 'Cloud, AI & Automation Engineer (Graduate Trainee)',
      org: 'Hong Leong Bank Berhad · Group Technology',
      detail:
        'Delivered Gemini-powered KEDB (1,000+ incidents, 40+ staff, ~15–20m → <3m triage lookup), Loan Origination LLM chatbot (20+ users), Cisco ISE 100% SLA agent, BNM RMIT/MAS TPRM WAF blueprint, and APAC GLPi governance rollout.',
    },
    {
      period: 'Sep 2024 – Jan 2025',
      role: 'Digital Intern',
      org: 'Bank Islam Malaysia Berhad',
      detail:
        'Automated RM150M CAPEX/OPEX Power BI dashboards (4h → 15m) and Flexera VBA software audits (5h → 5m).',
    },
    {
      period: 'Oct 2021 – Jan 2025',
      role: 'B.Sc. (Hons.) Computer Science — Big Data Analytics',
      org: 'Universiti Teknologi MARA (UiTM)',
      detail:
        'CGPA 3.48 · 4x Dean’s List · Secretary of Computer Science Club · Microsoft Certified Power BI Data Analyst (PL-300).',
    },
  ];

  const stackRows = [
    {
      group: 'Cloud & Platform',
      items:
        'Google Cloud Platform (GCP) · Cloud Infrastructure · Serverless · Multica (AI SDLC) · Docker · Google Apps Script · Azure · AWS · Git',
    },
    {
      group: 'AIOps & GenAI',
      items:
        'Google Gemini · LLM Retrieval · AIOps · Workflow Automation · OpenAI API · Scikit-learn',
    },
    {
      group: 'Data & Governance',
      items:
        'Python · SQL · PostgreSQL · PySpark · Power BI (PL-300) · GLPi · Cisco ISE · BNM RMIT & MAS TPRM',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <SiteHeader />

      <main className="max-w-3xl mx-auto px-6">
        {/* Editorial Hero */}
        <section className="pt-14 pb-14 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-6">
            <img
              src={mainProfilePhoto}
              alt="Lokman Hakim"
              className="w-16 h-16 rounded-full object-cover object-[46%_18%] border-2 border-white dark:border-slate-800 shadow-md"
            />
            <div>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Cloud Engineer @ Hong Leong Bank · Kuala Lumpur
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Hey, I&apos;m Lokman (call me Loki 👋)
              </p>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] mb-5">
            I engineer cloud, AIOps &amp; GenAI systems that{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
              eliminate manual ops and protect banking SLAs.
            </span>
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
            Focused on Google Cloud Platform (GCP), serverless automation, and LLM workflows inside regulated financial environments—turning slow manual processes into reliable, compliant self-service tools.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <a href="#work">
              <Button className="bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-full px-6">
                Explore Case Studies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <ContactModal>
              <Button variant="outline" className="rounded-full px-6">
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
            </ContactModal>
            <div className="flex items-center gap-2 sm:ml-auto text-sm text-slate-500 dark:text-slate-400">
              <a
                href="https://www.linkedin.com/in/lokman-hakim-muhd/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick('linkedin', 'home_hero')}
                className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800 hover:text-blue-600 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/One0385"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick('github', 'home_hero')}
                className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                title="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://drive.google.com/drive/folders/1aZVOXOJXHOmLLunE5V4oxFf9lmi-VjX8?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackResumeClick('home_hero')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800 text-xs font-medium transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-slate-200/70 dark:border-slate-800/70">
            {metrics.map((m) => (
              <div key={m.label}>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{m.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Case Studies */}
        <section id="work" className="py-14 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-1">
                Selected Case Studies
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold">Problems Solved in Production</h2>
            </div>
            <Link
              to="/projects"
              className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center"
            >
              All projects <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {caseStudies.slice(0, 3).map((study) => (
              <article key={study.id} className="py-7 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {study.org} · {study.category}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {study.metricHighlight}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{study.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Problem: </span>
                  {study.problem}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {study.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    {study.liveDemoUrl && (
                      <a
                        href={study.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Opens public synthetic starter demo on Render (may take ~45s to wake from sleep)"
                        onClick={() => trackOutboundLink(study.liveDemoUrl!, `Home Live Demo: ${study.id}`)}
                        className="inline-flex items-center text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm py-1"
                      >
                        <ExternalLink className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                        {study.liveDemoLabel || 'Try Live Demo'}
                      </a>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        trackCaseStudyOpen(study.id, study.title, 'home');
                        setSelectedStudy(study);
                      }}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-700 px-0 font-semibold"
                    >
                      Read Case Study &amp; Architecture
                      <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Manager Recommendation */}
        <section className="py-14 border-b border-slate-200 dark:border-slate-800">
          <Quote className="h-8 w-8 text-blue-500/40 mb-4" />
          <blockquote className="text-lg sm:text-xl text-slate-800 dark:text-slate-200 leading-relaxed italic mb-6">
            &ldquo;His most notable achievement was the development of an LLM-powered Knowledge Error Database (KEDB), which has become a valuable knowledge platform across the entire Technology organization... Even as a Graduate Trainee, he demonstrated ownership, professionalism, and the ability to deliver solutions that create lasting value.&rdquo;
          </blockquote>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div>
              <span className="font-bold text-slate-900 dark:text-white">
                Salahhuddin Al-Ayubi Samsuddin
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {' '}· Head of IT Operations at Malaysia Airports (Direct Manager, June 2026)
              </span>
            </div>
            <a
              href="https://www.linkedin.com/in/lokman-hakim-muhd/details/recommendations/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick('linkedin_recommendation', 'home')}
              className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center text-xs font-medium"
            >
              Verify on LinkedIn <ExternalLink className="ml-1 h-3 w-3" />
            </a>
          </div>
        </section>

        {/* Experience & Stack */}
        <section className="py-14 border-b border-slate-200 dark:border-slate-800 space-y-12">
          <div>
            <div className="flex items-end justify-between mb-6">
              <h2 className="text-2xl font-bold">Experience &amp; Education</h2>
              <Link
                to="/experience"
                className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center"
              >
                Full breakdown <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-6">
              {career.map((item) => (
                <div key={item.role} className="grid sm:grid-cols-12 gap-2 sm:gap-6">
                  <div className="sm:col-span-4 text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
                    {item.period}
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="font-bold text-slate-900 dark:text-white">{item.role}</h3>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1.5">
                      {item.org}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200/70 dark:border-slate-800/70">
            <div className="flex items-end justify-between mb-4">
              <h2 className="text-xl font-bold">Core Stack</h2>
              <Link
                to="/training"
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center"
              >
                27 certifications <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="space-y-3 text-sm">
              {stackRows.map((row) => (
                <div key={row.group} className="grid sm:grid-cols-12 gap-1 sm:gap-6">
                  <span className="sm:col-span-4 font-semibold text-slate-800 dark:text-slate-200">
                    {row.group}
                  </span>
                  <span className="sm:col-span-8 text-slate-600 dark:text-slate-300">
                    {row.items}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Warm "Off the Clock" Personal Section */}
        <section className="py-12 border-b border-slate-200 dark:border-slate-800">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center">
            <img
              src={secondaryPhoto}
              alt="Lokman Hakim off the clock"
              className="w-28 h-28 rounded-xl object-cover object-[48%_55%] flex-shrink-0 shadow-sm"
            />
            <div className="flex-1 text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-1">
                Off the Clock
              </p>
              <h3 className="text-lg font-bold mb-2">
                When I&apos;m not automating cloud workflows...
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                You&apos;ll find me perfecting my homemade lasagna recipe, hiking around Selangor, bowling, queueing Call of Duty: Mobile (Garena), or sharing Malaysian personal-finance &amp; Takaful tips.
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                <SpotifyModal>
                  <Button variant="outline" size="sm" className="rounded-full text-xs">
                    <Music className="mr-1.5 h-3.5 w-3.5 text-green-500" aria-hidden="true" />
                    My Playlists
                  </Button>
                </SpotifyModal>
                <CodmModal source="home">
                  <Button variant="outline" size="sm" className="rounded-full text-xs cursor-pointer">
                    <Gamepad2 className="mr-1.5 h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    Add Me on CODM
                  </Button>
                </CodmModal>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full text-xs"
                  onClick={() => {
                    trackEvent('ask_me_anything_open', 'engagement', 'home');
                    setShowAskModal(true);
                  }}
                >
                  <MessageCircle className="mr-1.5 h-3.5 w-3.5 text-blue-500" />
                  Ask Me Anything
                </Button>
                <Link
                  to="/links"
                  onClick={() => trackEvent('links_page_cta_click', 'navigation', 'home_off_the_clock')}
                >
                  <Button variant="outline" size="sm" className="rounded-full text-xs">
                    <UtensilsCrossed className="mr-1.5 h-3.5 w-3.5 text-orange-500" />
                    Lasagna &amp; Takaful Links
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Simple Contact Footer */}
        <footer id="contact" className="py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold mb-1">Let&apos;s build something reliable.</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> Kuala Lumpur, Malaysia ·{' '}
              <a href="mailto:lokman.hakim0385@gmail.com" className="hover:underline">
                lokman.hakim0385@gmail.com
              </a>
            </p>
          </div>
          <ContactModal>
            <Button className="rounded-full px-6 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
              <Mail className="mr-2 h-4 w-4" />
              Send a Message
            </Button>
          </ContactModal>
        </footer>
      </main>

      <CaseStudyModal
        study={selectedStudy}
        open={!!selectedStudy}
        onOpenChange={(open) => !open && setSelectedStudy(null)}
      />
      <AskMeAnythingModal isOpen={showAskModal} onClose={() => setShowAskModal(false)} />
    </div>
  );
};

export default Index;
