import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, ExternalLink, Lock, Sparkles, Github } from 'lucide-react';
import { useAnalytics } from '@/hooks/useAnalytics';

export interface CaseStudy {
  id: string;
  title: string;
  org: string;
  role: string;
  category: string;
  metricHighlight: string;
  summary: string;
  problem: string;
  architectureNodes: {
    label: string;
    detail: string;
  }[];
  impactBullets: string[];
  tech: string[];
  isConfidential: boolean;
  githubUrl?: string;
  githubLabel?: string;
  liveDemoUrl?: string;
  liveDemoLabel?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'multica-sdlc',
    title: 'AI-Native SDLC Platform Migration (Jira → Multica)',
    org: 'Hong Leong Bank Berhad',
    role: 'Cloud Engineer',
    category: 'Platform Engineering & AI SDLC',
    metricHighlight: '200+ seats · Lower licensing cost & AI SDLC',
    summary:
      'Migrating 200+ engineering seats from Jira to self-hosted open-source Multica to cut tooling overhead while equipping teams with AI-assisted planning, coding, and QC/QA workflows.',
    problem:
      'Commercial issue-tracking licensing scales steeply across 200+ engineering seats, while traditional ticketing tools isolate work tracking from AI-assisted planning, implementation, and quality validation.',
    architectureNodes: [
      {
        label: 'Ticket & Spec Intake',
        detail: 'Normalized backlog structure and human-in-the-loop task definitions',
      },
      {
        label: 'Self-Hosted Multica Core',
        detail: 'Containerized Go, Next.js & PostgreSQL workspace replacing commercial per-seat licensing',
      },
      {
        label: 'AI Agent Execution',
        detail: 'Managed coding agents assisting with technical planning, code development & QC/QA checks',
      },
      {
        label: 'Review & Delivery Gate',
        detail: 'Live run transcripts, diff inspection, and engineer sign-off before merge or release',
      },
    ],
    impactBullets: [
      'Spearheading migration for 200+ engineering seats from Jira to self-hosted open-source Multica to reduce enterprise tooling licensing costs.',
      'Enabling end-to-end AI-assisted SDLC workflows across technical planning, code development, and QC/QA verification.',
      'Preserving engineering governance with traceable agent execution transcripts and mandatory human review gates.',
    ],
    tech: ['Multica (AI SDLC)', 'Docker', 'PostgreSQL', 'Google Cloud Platform (GCP)', 'AI Coding Agents', 'Platform Engineering'],
    isConfidential: true,
  },
  {
    id: 'kedb',
    title: 'AI-Powered Knowledge Error Database (KEDB)',
    org: 'Hong Leong Bank Berhad',
    role: 'Cloud, AI & Automation Engineer',
    category: 'AIOps & GenAI',
    metricHighlight: '1,000+ incidents · ~15–20m → <3m triage lookup',
    summary:
      'Natural-language incident search across 1,000+ records powered by Google Gemini and a multi-stage Apps Script governance portal—cutting triage lookup to <3 mins.',
    problem:
      'During incident triage, 40+ Incident, Problem & Support staff spent ~15–20 mins manually digging through fragmented historical logs for proven workarounds, while commercial ITSM AI add-ons carry steep per-agent licensing fees (USD 55–160+/agent/month).',
    architectureNodes: [
      {
        label: 'Historical Incident Logs',
        detail: '1,000+ cleansed records & mapped affected systems into standardized baselines',
      },
      {
        label: 'Google Gemini Search',
        detail: 'Natural-language keyword retrieval with standardized LLM output templates',
      },
      {
        label: 'Governance Portal',
        detail: 'Google Apps Script submission, validation & multi-stage approval workflow',
      },
      {
        label: 'Live Triage Response',
        detail: 'Known workarounds surfaced in <3 mins for 40+ Incident, Problem & Support staff',
      },
    ],
    impactBullets: [
      'Indexed 1,000+ historical incidents for 40+ Incident, Problem & Support staff, cutting known-error workaround lookup during triage from ~15–20 mins to under 3 mins.',
      'Delivered commercial-grade AI knowledge retrieval without recurring enterprise ITSM AI add-on licensing (comparable to USD 55–160+/agent/month suites).',
      'Enforced knowledge quality via a multi-stage approval portal before publishing into the live KEDB repository.',
      'Highlighted by the Head of IT Operations (Problem Management) as a go-to AI platform across Technology.',
    ],
    tech: ['Google Gemini', 'Google Apps Script', 'AIOps', 'LLM Retrieval', 'ITSM Governance'],
    isConfidential: true,
    liveDemoUrl: 'https://gemini-kedb-starter.onrender.com',
    liveDemoLabel: 'Try Live Demo',
    githubUrl: 'https://github.com/One0385/gemini-kedb-starter',
    githubLabel: 'Starter Repo',
  },
  {
    id: 'genai-automation',
    title: 'Enterprise GenAI & Network Workflow Automation',
    org: 'Hong Leong Bank Berhad',
    role: 'Cloud, AI & Automation Engineer',
    category: 'Cloud, Security & AIOps',
    metricHighlight: '100% SLA compliance · Zero external training fees',
    summary:
      'Loan Origination LLM chatbot, Group Technology Google Flows agents, Cisco ISE automated anomaly updates, and real-time Problem Management visibility.',
    problem:
      'Repetitive administrative workflows, external training expenses for the Loan Origination System, and manual wireless network anomaly follow-ups slowed operations and risked SLA breaches.',
    architectureNodes: [
      {
        label: 'Operational Signals',
        detail: 'LOS user queries, Group Tech emails & Cisco ISE wireless anomaly logs',
      },
      {
        label: 'AI & Agent Layer',
        detail: 'LOS LLM chatbot + Google Flows labelling/summary agents + ISE diagnostic agent',
      },
      {
        label: 'Automated Delivery',
        detail: 'Real-time Problem/CAPA dashboard & automated SLA-compliant user updates',
      },
    ],
    impactBullets: [
      'Deployed a Loan Origination System LLM chatbot supporting 20+ users (adopted globally by the AI Program team), eliminating external training fees.',
      'Built automated wireless anomaly diagnostics from Cisco ISE logs with an email agent achieving 100% SLA compliance.',
      'Delivered a real-time Problem Management Dashboard tracking open Problems and CAPAs for leadership.',
      'Assessed global WAF vendors against BNM RMIT & MAS TPRM compliance frameworks.',
    ],
    tech: ['LLMs', 'Google Flows', 'Cisco ISE', 'BNM RMIT & MAS TPRM', 'Problem Management'],
    isConfidential: true,
  },
  {
    id: 'bank-islam-bi',
    title: 'RM150M IT Budget BI & Flexera Audit Automation',
    org: 'Bank Islam Malaysia Berhad',
    role: 'Digital Intern · IT Planning & Asset Management',
    category: 'BI & Process Automation',
    metricHighlight: '94% faster reporting · 98% less audit time',
    summary:
      'Interactive Power BI budget dashboards tracking RM150M CAPEX/OPEX allocations paired with Excel VBA software audit automation.',
    problem:
      'Compiling IT CAPEX/OPEX budget reports took 4 hours of manual spreadsheet work, and verifying Flexera software installations across infrastructure required 5 hours of manual auditing.',
    architectureNodes: [
      {
        label: 'CAPEX/OPEX & Flexera',
        detail: 'Raw financial allocations and infrastructure software inventory exports',
      },
      {
        label: 'Automated Transform',
        detail: 'Power Query data models + Excel VBA Flexera cross-verification scripts',
      },
      {
        label: 'Executive Decisions',
        detail: 'Real-time RM150M Power BI cost-optimization dashboards (15m refresh, 5m audit)',
      },
    ],
    impactBullets: [
      'Accelerated monthly/executive report generation by 94% (from 4 hours down to 15 minutes).',
      'Eliminated 98% of manual audit time (from 5 hours down to 5 minutes) with Excel VBA automation.',
      'Tracked RM150 million in CAPEX/OPEX allocations directly alongside the Head of IT Planning Innovation.',
    ],
    tech: ['Microsoft Power BI', 'DAX & Power Query', 'Excel VBA', 'Flexera Verification'],
    isConfidential: true,
  },
  {
    id: 'speech-emotion',
    title: 'Cultural-Sensitive Speech Emotion Recognition',
    org: 'Universiti Teknologi MARA (UiTM) · Final Year Project',
    role: 'Data Science & ML Researcher',
    category: 'Machine Learning',
    metricHighlight: '82% cross-cultural accuracy · 4,000+ MFCCs',
    summary:
      'Machine learning pipeline analyzing acoustic MFCC features across Malaysian, US, and German speech datasets to reduce cultural bias.',
    problem:
      'Speech emotion models trained on a single region misclassify emotional tone across different accents and linguistic cultures.',
    architectureNodes: [
      {
        label: 'Multi-Culture Audio',
        detail: 'Malaysian, USA & German speech emotion corpora',
      },
      {
        label: 'Feature Extraction',
        detail: '4,000+ MFCC acoustic features extracted with Librosa',
      },
      {
        label: 'Model Benchmarking',
        detail: 'MLP, KNN & SVM evaluation (82% USA, 79% Malaysia, 69% German)',
      },
    ],
    impactBullets: [
      'Achieved 82% classification accuracy on USA and 79% on Malaysian datasets with KNN, and 69% on German with MLP.',
      'Identified key cross-cultural linguistic patterns contributing to emotion misclassification.',
    ],
    tech: ['Python', 'Scikit-learn', 'Librosa', 'MLP / KNN / SVM'],
    isConfidential: false,
  },
  {
    id: 'sentiment-analysis',
    title: 'E-commerce Gaming Mouse Sentiment Analysis',
    org: 'Universiti Teknologi MARA (UiTM) · Data Science Project',
    role: 'Data Science & NLP Developer',
    category: 'Machine Learning',
    metricHighlight: '85% accuracy · 1,000 Amazon reviews',
    summary:
      'Automated Amazon review scraping and comparative NLP sentiment modeling using VADER and DistilBERT transformers.',
    problem:
      'Raw customer reviews on e-commerce listings are unstructured and noisy, making it hard for product and marketing teams to isolate which hardware features drive positive or negative sentiment.',
    architectureNodes: [
      {
        label: 'Amazon Reviews Scraping',
        detail: 'Collected 1,000 balanced reviews via Selenium web scraping',
      },
      {
        label: 'VADER & DistilBERT NLP',
        detail: 'Lexicon vs. transformer classification achieving 85% accuracy',
      },
      {
        label: 'Feature Sentiment Insights',
        detail: 'Mapped key product attributes driving customer satisfaction',
      },
    ],
    impactBullets: [
      'Built a balanced 1,000-review dataset (35% negative, 30% neutral, 35% positive) from Amazon.',
      'Achieved 85% sentiment classification accuracy comparing VADER and DistilBERT.',
    ],
    tech: ['Python', 'DistilBERT', 'VADER', 'Selenium', 'NLTK'],
    isConfidential: false,
    githubUrl: 'https://github.com/One0385/Sentiment-Analysis-with-Product-Review-Data',
  },
];

interface CaseStudyModalProps {
  study: CaseStudy | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CaseStudyModal = ({ study, open, onOpenChange }: CaseStudyModalProps) => {
  const { trackOutboundLink, trackSocialClick } = useAnalytics();

  if (!study) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-2 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="text-xs font-medium">
              {study.category}
            </Badge>
            <span className="text-xs text-muted-foreground">{study.org}</span>
          </div>
          <DialogTitle className="text-2xl font-bold leading-snug">
            {study.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {study.role} ·{' '}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {study.metricHighlight}
            </span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          {/* Problem */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 p-4 border border-slate-200 dark:border-slate-800">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              The Problem
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {study.problem}
            </p>
          </div>

          {/* Visual Architecture Flow */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-blue-500" />
              Solution Architecture
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {study.architectureNodes.map((node, index) => (
                <div
                  key={node.label}
                  className="relative rounded-xl border border-blue-200/80 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/30 p-3"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300">
                      0{index + 1}
                    </span>
                    {index < study.architectureNodes.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-blue-400 hidden lg:block" />
                    )}
                  </div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white mb-1">
                    {node.label}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Measurable Impact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              Measurable Impact
            </h4>
            <ul className="space-y-2">
              {study.impactBullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech */}
          <div className="flex flex-wrap gap-2">
            {study.tech.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Footer / Confidentiality Note */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            {study.isConfidential ? (
              <p className="text-xs text-muted-foreground flex items-start gap-1.5">
                <Lock className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>
                  {study.liveDemoUrl || study.githubUrl
                    ? 'NDA-safe summary: internal bank code and data are omitted. The live demo and starter repo use 100% synthetic data (Render Free tier may take ~45s to wake).'
                    : 'Architecture & impact shown at an NDA-safe summary level; proprietary code and internal datasets are omitted.'}
                </span>
              </p>
            ) : !study.githubUrl && !study.liveDemoUrl ? (
              <span className="text-xs text-muted-foreground">Academic research project · UiTM</span>
            ) : (
              <span className="text-xs text-muted-foreground">Public case study · UiTM</span>
            )}
            <div className="flex flex-wrap items-center gap-2 sm:justify-end flex-shrink-0">
              {study.liveDemoUrl && (
                <Button
                  asChild
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <a
                    href={study.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackOutboundLink(study.liveDemoUrl!, `Case Study Live Demo: ${study.id}`)}
                  >
                    <ExternalLink className="h-4 w-4 mr-1.5" aria-hidden="true" />
                    {study.liveDemoLabel || 'Try Live Demo'}
                  </a>
                </Button>
              )}
              {study.githubUrl && (
                <Button asChild variant="outline" size="sm">
                  <a
                    href={study.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSocialClick('github_repo', study.id)}
                  >
                    <Github className="h-4 w-4 mr-1.5" aria-hidden="true" />
                    {study.githubLabel === 'Starter Repo' ? 'View Starter Repo' : 'View on GitHub'}
                  </a>
                </Button>
              )}
              <Button
                variant={study.liveDemoUrl ? 'secondary' : 'default'}
                size="sm"
                onClick={() => onOpenChange(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CaseStudyModal;
