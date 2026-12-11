import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SiteHeader from '@/components/SiteHeader';
import CaseStudyModal, { CaseStudy, caseStudies } from '@/components/CaseStudyModal';
import { useAnalytics } from '@/hooks/useAnalytics';

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const { trackCaseStudyOpen, trackOutboundLink, trackSocialClick } = useAnalytics();

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(caseStudies.map((s) => s.category)))],
    []
  );

  const filteredStudies = useMemo(() => {
    if (selectedCategory === 'All') return caseStudies;
    return caseStudies.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <SiteHeader />

      <main className="max-w-3xl mx-auto px-6 py-14">
        <header className="pb-10 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            Case Study Archive
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Projects &amp; Case Studies
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            Real-world cloud engineering, AIOps, generative AI, and business intelligence solutions—organized by the problem solved and the measurable outcome delivered.
          </p>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <Button
                  key={category}
                  size="sm"
                  variant={isActive ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full text-xs ${
                    isActive
                      ? 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500'
                      : 'bg-white dark:bg-slate-900'
                  }`}
                >
                  {category}
                </Button>
              );
            })}
          </div>
        </header>

        <section className="divide-y divide-slate-200 dark:divide-slate-800">
          {filteredStudies.map((study) => (
            <article key={study.id} className="py-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {study.org} · {study.category}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {study.metricHighlight}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold mb-2">{study.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                <span className="font-semibold text-slate-800 dark:text-slate-200">Problem: </span>
                {study.problem}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {study.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {study.liveDemoUrl && (
                    <a
                      href={study.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Opens public synthetic starter demo on Render (may take ~45s to wake from sleep)"
                      onClick={() => trackOutboundLink(study.liveDemoUrl!, `Projects Live Demo: ${study.id}`)}
                      className="inline-flex items-center text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm py-1"
                    >
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      {study.liveDemoLabel || 'Try Live Demo'}
                    </a>
                  )}
                  {study.githubUrl && (
                    <a
                      href={study.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSocialClick('github_repo', study.id)}
                      className="inline-flex items-center text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm py-1"
                    >
                      <Github className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      {study.githubLabel || 'View Code'}
                      <ArrowUpRight className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      trackCaseStudyOpen(study.id, study.title, 'projects_page');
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
        </section>
      </main>

      <CaseStudyModal
        study={selectedStudy}
        open={!!selectedStudy}
        onOpenChange={(open) => !open && setSelectedStudy(null)}
      />
    </div>
  );
};

export default ProjectsPage;
