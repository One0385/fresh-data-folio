import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Archive,
  Check,
  Eye,
  EyeOff,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MailOpen,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type MessageStatus = 'unread' | 'read' | 'archived';
type FilterKey = 'all' | MessageStatus;

interface AmaMessage {
  id: string;
  key: string;
  monthKey: string;
  message: string;
  createdAt: string;
  status: MessageStatus;
}

interface InboxData {
  monthKey: string;
  resetsAt: string;
  used: number;
  limit: number;
  remaining: number;
  paused: boolean;
  envDisabled: boolean;
  effectiveOpen: boolean;
  updatedAt: string | null;
  messages: AmaMessage[];
}

type ViewState = 'loading' | 'unconfigured' | 'preview' | 'locked' | 'ready' | 'error';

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

function formatMessageTime(isoTimestamp: string): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) return isoTimestamp;
  return parsed.toLocaleString('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kuala_Lumpur',
  });
}

const AmaAdminPage = () => {
  const [viewState, setViewState] = useState<ViewState>('loading');
  const [inbox, setInbox] = useState<InboxData | null>(null);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [killswitchBusy, setKillswitchBusy] = useState(false);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const loadInbox = useCallback(async () => {
    setActionError(null);
    setViewState((prev) => (prev === 'ready' ? 'ready' : 'loading'));

    try {
      const res = await fetch('/api/ama-admin/inbox', {
        credentials: 'same-origin',
        cache: 'no-store',
      });
      const contentType = res.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) {
        setViewState('preview');
        return;
      }

      const data = await res.json();

      if (res.status === 503 && data.configured === false) {
        setInbox(null);
        setAuthError(data.error ?? null);
        setViewState('unconfigured');
        return;
      }

      if (res.status === 401) {
        setInbox(null);
        setViewState('locked');
        return;
      }

      if (!res.ok) {
        setActionError(data.error ?? 'Could not load inbox right now.');
        setViewState('error');
        return;
      }

      setInbox({
        monthKey: String(data.monthKey ?? ''),
        resetsAt: String(data.resetsAt ?? ''),
        used: Number(data.used ?? 0),
        limit: Number(data.limit ?? 80),
        remaining: Number(data.remaining ?? 0),
        paused: Boolean(data.paused),
        envDisabled: Boolean(data.envDisabled),
        effectiveOpen: Boolean(data.effectiveOpen),
        updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : null,
        messages: Array.isArray(data.messages) ? data.messages : [],
      });
      setViewState('ready');
    } catch {
      setActionError('Network error while contacting the AMA inbox.');
      setViewState('error');
    }
  }, []);

  useEffect(() => {
    loadInbox();
  }, [loadInbox]);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);
    if (!passcode.trim()) {
      setAuthError('Enter your admin passcode.');
      return;
    }

    setAuthBusy(true);
    try {
      const res = await fetch('/api/ama-admin/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 503 && data.configured === false) {
        setAuthError(data.error ?? 'Admin passcode not configured.');
        setViewState('unconfigured');
        return;
      }

      if (!res.ok) {
        setAuthError(data.error ?? 'Invalid passcode.');
        return;
      }

      setPasscode('');
      setShowPasscode(false);
      await loadInbox();
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    setActionError(null);
    try {
      await fetch('/api/ama-admin/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
    } finally {
      setInbox(null);
      setConfirmDeleteKey(null);
      setViewState('locked');
    }
  };

  const handleToggleKillswitch = async () => {
    if (!inbox || inbox.envDisabled) return;
    setActionError(null);
    setKillswitchBusy(true);

    try {
      const nextPaused = !inbox.paused;
      const res = await fetch('/api/ama-admin/killswitch', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paused: nextPaused }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setViewState('locked');
        return;
      }
      if (!res.ok) {
        setActionError(data.error ?? 'Could not update the inbox killswitch.');
        return;
      }

      setInbox((prev) => {
        if (!prev) return prev;
        const paused = Boolean(data.paused);
        return {
          ...prev,
          paused,
          updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : prev.updatedAt,
          effectiveOpen: !prev.envDisabled && !paused && prev.used < prev.limit,
        };
      });
    } catch {
      setActionError('Network error while updating killswitch.');
    } finally {
      setKillswitchBusy(false);
    }
  };

  const handleStatusChange = async (key: string, status: MessageStatus) => {
    setActionError(null);
    setBusyKey(key);
    try {
      const res = await fetch('/api/ama-admin/messages', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, status }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setViewState('locked');
        return;
      }
      if (!res.ok) {
        setActionError(data.error ?? 'Could not update message status.');
        return;
      }

      setInbox((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          messages: prev.messages.map((item) =>
            item.key === key ? { ...item, status } : item,
          ),
        };
      });
    } catch {
      setActionError('Network error while updating message.');
    } finally {
      setBusyKey(null);
    }
  };

  const handleDelete = async (key: string) => {
    setActionError(null);
    setBusyKey(key);
    try {
      const res = await fetch('/api/ama-admin/messages', {
        method: 'DELETE',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setViewState('locked');
        return;
      }
      if (!res.ok) {
        setActionError(data.error ?? 'Could not delete message.');
        return;
      }

      setConfirmDeleteKey(null);
      setInbox((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          messages: prev.messages.filter((item) => item.key !== key),
        };
      });
    } catch {
      setActionError('Network error while deleting message.');
    } finally {
      setBusyKey(null);
    }
  };

  const counts = useMemo(() => {
    const messages = inbox?.messages ?? [];
    return {
      all: messages.length,
      unread: messages.filter((m) => m.status === 'unread').length,
      read: messages.filter((m) => m.status === 'read').length,
      archived: messages.filter((m) => m.status === 'archived').length,
    };
  }, [inbox]);

  const filteredMessages = useMemo(() => {
    const messages = inbox?.messages ?? [];
    if (filter === 'all') return messages;
    return messages.filter((item) => item.status === filter);
  }, [inbox, filter]);

  const usagePercent = inbox ? Math.min(100, Math.round((inbox.used / Math.max(1, inbox.limit)) * 100)) : 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <SiteHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
        {viewState === 'loading' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 flex items-center justify-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Checking private inbox session...
          </div>
        )}

        {viewState === 'preview' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              AMA Admin Inbox
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Local preview mode detected. Open this route on{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                lokmanportfolio.netlify.app/ama-admin
              </span>{' '}
              to connect to live Netlify Blobs and Edge Functions.
            </p>
          </div>
        )}

        {viewState === 'unconfigured' && (
          <section className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-6 space-y-3">
            <div className="flex items-start gap-2.5">
              <Lock className="h-5 w-5 text-amber-700 dark:text-amber-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div className="space-y-1.5">
                <h1 className="text-lg font-bold text-slate-900 dark:text-white">
                  Set AMA_ADMIN_SECRET to unlock
                </h1>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  For safety, this dashboard stays locked until you add an admin passcode in Netlify.
                </p>
                <ol className="list-decimal list-inside text-sm text-slate-700 dark:text-slate-300 space-y-1 pt-1">
                  <li>Open Netlify Site Configuration → Environment variables.</li>
                  <li>Add <code className="font-mono text-xs bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded">AMA_ADMIN_SECRET</code> (Functions scope) with a strong passcode.</li>
                  <li>Trigger a redeploy, then refresh this page.</li>
                </ol>
              </div>
            </div>
            <Button type="button" size="sm" variant="outline" onClick={loadInbox} className="cursor-pointer">
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Recheck Setup
            </Button>
          </section>
        )}

        {viewState === 'error' && (
          <section
            role="alert"
            className="rounded-2xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-6 space-y-3"
          >
            <div className="flex items-start gap-2.5 text-sm text-red-800 dark:text-red-200">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span>{actionError ?? 'Unable to load AMA admin dashboard.'}</span>
            </div>
            <Button type="button" size="sm" variant="outline" onClick={loadInbox} className="cursor-pointer">
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </Button>
          </section>
        )}

        {viewState === 'locked' && (
          <section className="max-w-md mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-2">
                <Lock className="h-5 w-5 text-slate-700 dark:text-slate-200" aria-hidden="true" />
              </div>
              <h1 className="text-xl font-bold tracking-tight">AMA Admin Inbox</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Enter your passcode to read anonymous messages and control the monthly killswitch.
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs text-red-800 dark:text-red-200"
              >
                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="ama-passcode">Admin passcode</Label>
                <div className="relative">
                  <Input
                    id="ama-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    autoComplete="current-password"
                    placeholder="Enter passcode"
                    disabled={authBusy}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {showPasscode ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={authBusy || !passcode.trim()}
                className="w-full cursor-pointer disabled:cursor-not-allowed bg-slate-900 hover:bg-slate-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {authBusy ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    Verifying...
                  </>
                ) : (
                  'Unlock Inbox'
                )}
              </Button>
            </form>
          </section>
        )}

        {viewState === 'ready' && inbox && (
          <>
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2">
                  <Inbox className="h-6 w-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  AMA Admin Inbox
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Private Netlify Blobs storage · no sender IPs or personal data saved
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={loadInbox}
                  className="cursor-pointer"
                >
                  <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Refresh
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleLogout}
                  className="cursor-pointer"
                >
                  <LogOut className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Sign Out
                </Button>
              </div>
            </header>

            {actionError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs text-red-800 dark:text-red-200"
              >
                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>{actionError}</span>
              </div>
            )}

            {/* Quota & Killswitch Controls */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Monthly Quota ({inbox.monthKey})
                  </p>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {inbox.remaining} left
                  </span>
                </div>
                <div className="text-3xl font-bold tracking-tight">
                  {inbox.used}
                  <span className="text-base font-medium text-slate-500 dark:text-slate-400">
                    {' '}/ {inbox.limit}
                  </span>
                </div>
                <div
                  className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={inbox.used}
                  aria-valuemin={0}
                  aria-valuemax={inbox.limit}
                  aria-label="Monthly anonymous inbox quota usage"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      usagePercent >= 100
                        ? 'bg-red-600'
                        : usagePercent >= 80
                          ? 'bg-amber-500'
                          : 'bg-blue-600'
                    }`}
                    style={{ width: `${usagePercent}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Resets automatically on {formatResetDate(inbox.resetsAt)} (UTC). Deleting messages does not restore monthly quota.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Instant Killswitch
                  </p>
                  <p
                    className={`text-lg font-bold ${
                      inbox.effectiveOpen
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {inbox.envDisabled
                      ? 'Locked by AMA_DISABLED env'
                      : inbox.paused
                        ? 'Paused Manually'
                        : inbox.used >= inbox.limit
                          ? 'Monthly Limit Reached'
                          : 'Accepting Messages'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {inbox.envDisabled
                      ? 'Remove AMA_DISABLED=true in Netlify env vars and redeploy to reopen.'
                      : 'Pause submissions immediately without redeploying your site.'}
                  </p>
                </div>

                <Button
                  type="button"
                  size="sm"
                  disabled={inbox.envDisabled || killswitchBusy}
                  onClick={handleToggleKillswitch}
                  className={`w-full cursor-pointer disabled:cursor-not-allowed font-semibold ${
                    inbox.paused
                      ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950'
                  }`}
                >
                  {killswitchBusy ? (
                    <>
                      <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />
                      Updating...
                    </>
                  ) : inbox.paused ? (
                    <>
                      <PlayCircle className="mr-1.5 h-4 w-4" aria-hidden="true" />
                      Resume Inbox
                    </>
                  ) : (
                    <>
                      <PauseCircle className="mr-1.5 h-4 w-4" aria-hidden="true" />
                      Pause Inbox
                    </>
                  )}
                </Button>
              </div>
            </section>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter messages by status">
              {(['all', 'unread', 'read', 'archived'] as FilterKey[]).map((key) => {
                const isActive = filter === key;
                const label = key[0].toUpperCase() + key.slice(1);
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(key)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'bg-slate-900 text-white dark:bg-blue-600'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {label} ({counts[key]})
                  </button>
                );
              })}
            </div>

            {/* Messages List */}
            <section className="space-y-3">
              {filteredMessages.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    No {filter === 'all' ? '' : `${filter} `}messages yet.
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Anonymous questions sent through your portfolio AMA box will appear here.
                  </p>
                </div>
              ) : (
                filteredMessages.map((item) => {
                  const isBusy = busyKey === item.key;
                  const confirmingDelete = confirmDeleteKey === item.key;
                  return (
                    <article
                      key={item.key}
                      className={`rounded-2xl border bg-white dark:bg-slate-900 p-5 space-y-3 ${
                        item.status === 'unread'
                          ? 'border-blue-300 dark:border-blue-800'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span
                          className={`px-2 py-0.5 rounded-md font-semibold ${
                            item.status === 'unread'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300'
                              : item.status === 'archived'
                                ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                          }`}
                        >
                          {item.status === 'unread'
                            ? 'Unread'
                            : item.status === 'archived'
                              ? 'Archived'
                              : 'Read'}
                        </span>
                        <time className="text-slate-500 dark:text-slate-400" dateTime={item.createdAt}>
                          {formatMessageTime(item.createdAt)} MYT
                        </time>
                      </div>

                      <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap break-words">
                        {item.message}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                        {item.status === 'unread' ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={isBusy}
                            onClick={() => handleStatusChange(item.key, 'read')}
                            className="cursor-pointer text-xs"
                          >
                            <Check className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            Mark Read
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={isBusy}
                            onClick={() => handleStatusChange(item.key, 'unread')}
                            className="cursor-pointer text-xs"
                          >
                            <MailOpen className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            Mark Unread
                          </Button>
                        )}

                        {item.status === 'archived' ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={isBusy}
                            onClick={() => handleStatusChange(item.key, 'read')}
                            className="cursor-pointer text-xs"
                          >
                            <Inbox className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            Unarchive
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={isBusy}
                            onClick={() => handleStatusChange(item.key, 'archived')}
                            className="cursor-pointer text-xs"
                          >
                            <Archive className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            Archive
                          </Button>
                        )}

                        {confirmingDelete ? (
                          <div className="flex items-center gap-2 ml-auto">
                            <Button
                              type="button"
                              size="sm"
                              variant="destructive"
                              disabled={isBusy}
                              onClick={() => handleDelete(item.key)}
                              className="cursor-pointer text-xs"
                            >
                              {isBusy ? 'Deleting...' : 'Confirm Delete'}
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteKey(null)}
                              className="cursor-pointer text-xs"
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteKey(item.key)}
                            className="ml-auto cursor-pointer text-xs text-red-700 hover:text-red-800 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                          >
                            <Trash2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                            Delete
                          </Button>
                        )}
                      </div>
                    </article>
                  );
                })
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default AmaAdminPage;
