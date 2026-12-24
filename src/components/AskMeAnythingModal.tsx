import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Lock, MessageCircle, Send } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAnalytics } from '@/hooks/useAnalytics';

const MIN_MESSAGE_LENGTH = 5;
const MAX_MESSAGE_LENGTH = 500;
const FALLBACK_LIMIT = 80;

interface AskMeAnythingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface QuotaStatus {
  open: boolean;
  disabled?: boolean;
  used: number;
  limit: number;
  remaining: number;
  resetsAt: string;
}

type LoadState = 'loading' | 'ready' | 'preview' | 'error';

function formatResetDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return 'the 1st of next month';
  return parsed.toLocaleDateString('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const AskMeAnythingModal = ({ isOpen, onClose }: AskMeAnythingModalProps) => {
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [quota, setQuota] = useState<QuotaStatus | null>(null);
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setLoadState('loading');
    setSubmitted(false);
    setErrorText(null);

    const checkQuota = async () => {
      try {
        const res = await fetch('/api/ama-status', { cache: 'no-store' });
        const contentType = res.headers.get('content-type') ?? '';
        if (!contentType.includes('application/json')) {
          if (!cancelled) {
            setQuota(null);
            setLoadState('preview');
          }
          return;
        }

        const data = await res.json();
        if (cancelled) return;

        if (!res.ok) {
          setQuota(null);
          setLoadState('error');
          setErrorText(data.error ?? 'Unable to verify monthly quota right now.');
          return;
        }

        setQuota({
          open: Boolean(data.open),
          disabled: Boolean(data.disabled),
          used: Number(data.used ?? 0),
          limit: Number(data.limit ?? FALLBACK_LIMIT),
          remaining: Number(data.remaining ?? 0),
          resetsAt: String(data.resetsAt ?? ''),
        });
        setLoadState('ready');
      } catch {
        if (!cancelled) {
          setQuota(null);
          setLoadState('error');
          setErrorText('Unable to check monthly quota right now. Please try again later.');
        }
      }
    };

    checkQuota();
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const trimmedLength = message.trim().length;
  const isClosed = loadState === 'ready' && quota !== null && !quota.open;
  const canType = loadState === 'ready' && quota !== null && quota.open && !submitting;
  const canSubmit =
    canType && trimmedLength >= MIN_MESSAGE_LENGTH && trimmedLength <= MAX_MESSAGE_LENGTH;

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setErrorText(null);
      setSubmitted(false);
      onClose();
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorText(null);
    setSubmitted(false);

    const trimmed = message.trim();
    if (trimmed.length < MIN_MESSAGE_LENGTH || trimmed.length > MAX_MESSAGE_LENGTH) {
      setErrorText(`Please write between ${MIN_MESSAGE_LENGTH} and ${MAX_MESSAGE_LENGTH} characters.`);
      return;
    }

    setSubmitting(true);
    try {
      const body = new URLSearchParams({
        'form-name': 'anonymous-ama',
        'bot-field': botField,
        message: trimmed,
      }).toString();

      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });

      const contentType = res.headers.get('content-type') ?? '';
      const payload = contentType.includes('application/json') ? await res.json() : null;

      if (res.ok) {
        setMessage('');
        setBotField('');
        setSubmitted(true);
        trackEvent('ama_submit', 'engagement', 'netlify_forms');
        setQuota((prev) => {
          if (!prev) return prev;
          const nextUsed = prev.used + 1;
          const nextRemaining = Math.max(0, prev.limit - nextUsed);
          return {
            ...prev,
            used: nextUsed,
            remaining: nextRemaining,
            open: nextUsed < prev.limit && !prev.disabled,
          };
        });
        return;
      }

      if (res.status === 429 && payload?.limitReached) {
        const limit = Number(payload.limit ?? quota?.limit ?? FALLBACK_LIMIT);
        const used = Number(payload.used ?? limit);
        const resetsAt = String(payload.resetsAt ?? quota?.resetsAt ?? '');
        setQuota({
          open: false,
          disabled: false,
          used,
          limit,
          remaining: 0,
          resetsAt,
        });
        setErrorText(null);
        return;
      }

      if (payload?.disabled) {
        setQuota((prev) => (prev ? { ...prev, open: false, disabled: true } : prev));
        setErrorText(payload.error ?? 'Anonymous inbox is temporarily paused.');
        return;
      }

      setErrorText(
        payload?.error ?? 'Could not deliver your message right now. Please try again later.',
      );
    } catch {
      setErrorText('Network error while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-left">
          <DialogTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <MessageCircle
              className="h-5 w-5 text-blue-600 dark:text-blue-400"
              aria-hidden="true"
            />
            Ask Me Anything
          </DialogTitle>
          <DialogDescription>
            Send a question or note anonymously. No name or email is collected.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Quota Status Banner */}
          {loadState === 'loading' && (
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300">
              <Loader2 className="h-3.5 w-3.5 animate-spin flex-shrink-0" aria-hidden="true" />
              Checking monthly inbox availability...
            </div>
          )}

          {loadState === 'ready' && quota && quota.open && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">
                {quota.remaining} of {quota.limit}
              </span>{' '}
              anonymous slots left this month · resets {formatResetDate(quota.resetsAt)} (UTC)
            </div>
          )}

          {isClosed && quota && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3.5 py-3 text-xs text-amber-900 dark:text-amber-200"
            >
              <Lock className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  {quota.disabled
                    ? 'Anonymous inbox is temporarily paused.'
                    : `Monthly limit reached (${quota.used}/${quota.limit}).`}
                </p>
                <p className="mt-0.5 leading-relaxed">
                  {quota.disabled
                    ? 'Please check back later or use the regular Contact form.'
                    : `To stay safely within the free tier, submissions are paused and automatically reopen on ${formatResetDate(quota.resetsAt)} (UTC).`}
                </p>
              </div>
            </div>
          )}

          {loadState === 'preview' && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300">
              Local preview mode: live monthly quota guardrails run on{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                lokmanportfolio.netlify.app
              </span>
              .
            </div>
          )}

          {submitted && (
            <div
              aria-live="polite"
              className="flex items-start gap-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-3 text-xs text-emerald-900 dark:text-emerald-200"
            >
              <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span>
                Message delivered anonymously. No personal info was collected.
              </span>
            </div>
          )}

          {errorText && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3.5 py-3 text-xs text-red-800 dark:text-red-200"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span>{errorText}</span>
            </div>
          )}

          <form name="anonymous-ama" method="POST" onSubmit={handleSubmit} className="space-y-3">
            <input type="hidden" name="form-name" value="anonymous-ama" />
            <p className="hidden" aria-hidden="true">
              <label>
                Leave blank
                <input
                  name="bot-field"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </p>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="ama-message" className="text-sm font-medium">
                  Your anonymous message
                </Label>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {trimmedLength} / {MAX_MESSAGE_LENGTH}
                </span>
              </div>
              <Textarea
                id="ama-message"
                name="message"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorText) setErrorText(null);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={
                  isClosed
                    ? 'Submissions reopen next month.'
                    : 'Ask about cloud engineering, GCP, career advice, or say hi...'
                }
                rows={4}
                maxLength={MAX_MESSAGE_LENGTH}
                disabled={!canType}
                className="resize-none disabled:cursor-not-allowed"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Minimum {MIN_MESSAGE_LENGTH} characters. Max 3 messages per day per visitor.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleOpenChange(false)}
                className="cursor-pointer"
              >
                Close
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={!canSubmit}
                className="cursor-pointer disabled:cursor-not-allowed bg-slate-900 hover:bg-slate-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    Send Anonymously
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AskMeAnythingModal;
