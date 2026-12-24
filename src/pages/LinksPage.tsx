import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  FileText,
  FolderGit2,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Music,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SpotifyModal from '@/components/SpotifyModal';
import CodmModal from '@/components/CodmModal';
import AskMeAnythingModal from '@/components/AskMeAnythingModal';
import { useAnalytics } from '@/hooks/useAnalytics';
import mainProfilePhoto from '@/assets/main_profile_picture.jpg';

const LinksPage = () => {
  const [showAskModal, setShowAskModal] = useState(false);
  const { trackSocialClick, trackResumeClick, trackEvent } = useAnalytics();

  const quickNavItems = [
    {
      to: '/',
      icon: FolderGit2,
      title: 'Portfolio & Case Studies',
      subtitle: 'Cloud, AIOps & GenAI impact',
    },
    {
      to: '/experience',
      icon: Briefcase,
      title: 'Work Experience',
      subtitle: 'Hong Leong Bank & Bank Islam',
    },
    {
      to: '/training',
      icon: Award,
      title: '27 Certifications',
      subtitle: 'Microsoft PL-300, Python & SQL',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <SiteHeader />

      <main className="max-w-lg mx-auto px-5 py-10 sm:py-14 space-y-6">
        {/* Warm Profile Header */}
        <section className="text-center space-y-4">
          <div className="relative inline-block">
            <img
              src={mainProfilePhoto}
              alt="Lokman Hakim"
              className="w-24 h-24 rounded-full object-cover object-[46%_18%] shadow-md border-4 border-white dark:border-slate-800 mx-auto"
            />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight">Lokman Hakim (Loki)</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed">
              Cloud Engineer specializing in GCP, AIOps &amp; GenAI automation
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center justify-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> Kuala Lumpur &amp; Selangor, Malaysia
            </p>
          </div>

          {/* Compact Social Row */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <a
              href="https://www.linkedin.com/in/lokman-hakim-muhd/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick('linkedin', 'links_page')}
              className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors shadow-xs"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/One0385"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick('github', 'links_page')}
              className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors shadow-xs"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="mailto:lokman.hakim0385@gmail.com"
              onClick={() => trackSocialClick('email', 'links_page')}
              className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-colors shadow-xs"
              aria-label="Email"
              title="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://drive.google.com/drive/folders/1aZVOXOJXHOmLLunE5V4oxFf9lmi-VjX8?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackResumeClick('links_page')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 transition-colors shadow-xs"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>
        </section>

        {/* Career & Engineering Quick Links */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 shadow-xs">
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Engineering &amp; Career
            </p>
          </div>
          {quickNavItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-blue-600 dark:text-blue-400 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.subtitle}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </Link>
          ))}
        </section>

        {/* Off the Clock */}
        <section className="grid grid-cols-2 gap-3">
          <SpotifyModal>
            <button
              type="button"
              className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-green-400 dark:hover:border-green-700 transition-colors shadow-xs cursor-pointer"
            >
              <Music className="h-5 w-5 text-green-500 mb-2" aria-hidden="true" />
              <p className="font-semibold text-sm">Spotify Playlists</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                What&apos;s playing while I build
              </p>
            </button>
          </SpotifyModal>

          <button
            type="button"
            onClick={() => {
              trackEvent('ask_me_anything_open', 'engagement', 'links_page');
              setShowAskModal(true);
            }}
            className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-blue-400 dark:hover:border-blue-700 transition-colors shadow-xs cursor-pointer"
          >
            <MessageCircle className="h-5 w-5 text-blue-500 mb-2" aria-hidden="true" />
            <p className="font-semibold text-sm">Ask Me Anything</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Send an anonymous question
            </p>
          </button>

          <CodmModal source="links_page">
            <button
              type="button"
              className="col-span-2 flex items-center justify-between gap-3 text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-amber-400 dark:hover:border-amber-600 transition-colors shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Gamepad2 className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold text-sm">Add Me on CODM (Garena)</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    X7 • MoonSamosa · Remark: &ldquo;From your portfolio website.&rdquo;
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
            </button>
          </CodmModal>
        </section>

        <footer className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
          © {new Date().getFullYear()} Lokman Hakim · Kuala Lumpur, Malaysia
        </footer>
      </main>

      <AskMeAnythingModal isOpen={showAskModal} onClose={() => setShowAskModal(false)} />
    </div>
  );
};

export default LinksPage;
