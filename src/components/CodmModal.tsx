import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Gamepad2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useAnalytics } from '@/hooks/useAnalytics';
import codmProfile from '@/assets/codm_profile.jpg';

const CODM_UID = '6743835736505581569';
const CODM_IGN = 'X7 • MoonSamosa';
const CODM_REMARK = 'From your portfolio website.';

type CopiedField = 'uid' | 'ign' | 'remark' | null;

interface CodmModalProps {
  children: React.ReactNode;
  source?: 'home' | 'links_page';
}

async function copyTextWithFallback(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall back to execCommand when Clipboard API is restricted.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

const CodmModal = ({ children, source = 'home' }: CodmModalProps) => {
  const [open, setOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<CopiedField>(null);
  const timerRef = useRef<number | null>(null);
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      trackEvent('codm_modal_open', 'engagement', source);
    } else {
      setCopiedField(null);
    }
  };

  const handleCopy = async (field: Exclude<CopiedField, null>, value: string) => {
    const copied = await copyTextWithFallback(value);
    if (copied) {
      setCopiedField(field);
      trackEvent('codm_copy', 'engagement', field);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-left">
          <DialogTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Gamepad2 className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            Call of Duty: Mobile (Garena)
          </DialogTitle>
          <DialogDescription>
            Garena server (SEA). Copy my UID below to add me in-game.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <img
            src={codmProfile}
            alt="Call of Duty: Mobile Garena player profile for X7 MoonSamosa"
            width={1024}
            height={460}
            className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-800"
          />

          <div className="space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  UID
                </p>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white select-all break-all">
                  {CODM_UID}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => handleCopy('uid', CODM_UID)}
                className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-semibold flex-shrink-0 focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {copiedField === 'uid' ? (
                  <>
                    <Check className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                    Copy UID
                  </>
                )}
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  In-Game Name
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white select-all">
                  {CODM_IGN}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleCopy('ign', CODM_IGN)}
                className="cursor-pointer flex-shrink-0 focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {copiedField === 'ign' ? (
                  <>
                    <Check className="h-3.5 w-3.5 mr-1.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                    Copy IGN
                  </>
                )}
              </Button>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Include this remark when sending your friend request:
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1 select-all">
                    &ldquo;{CODM_REMARK}&rdquo;
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleCopy('remark', CODM_REMARK)}
                  className="cursor-pointer flex-shrink-0 focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {copiedField === 'remark' ? (
                    <>
                      <Check className="h-3.5 w-3.5 mr-1.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Copy Remark
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500 dark:text-slate-400" aria-live="polite">
              {copiedField ? `Copied ${copiedField.toUpperCase()} to clipboard.` : 'MP / BR casual or ranked lobbies welcome.'}
            </p>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => handleOpenChange(false)}
              className="cursor-pointer"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CodmModal;
