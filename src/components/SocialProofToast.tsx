import { useCallback, useEffect, useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';

const DAY_MS = 86_400_000;
const MIN_WINDOW_S = 120;
const MAX_WINDOW_S = 180;
const MAX_PER_VISIT = 3;
const SHOWN_KEY = 'mc-shown-toast-events';
const VISIBLE_MS = 4500;
const FADE_MS = 450;

const countryWeights: Array<[string, number]> = [
  ['United Kingdom', 30],
  ['United States', 30],
  ['Canada', 10],
  ['Germany', 10],
  ['Australia', 4],
  ['Netherlands', 4],
  ['Austria', 4],
  ['Sweden', 4],
  ['Finland', 4],
];

type ToastData = {
  eventId: string;
  action: string;
  country: string;
  timestamp: number;
};

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function utcDayStart(now: number): number {
  const d = new Date(now);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

const dayCache = new Map<number, number[]>();

function eventsForDay(dayStart: number): number[] {
  const cached = dayCache.get(dayStart);
  if (cached) return cached;

  const events: number[] = [];
  const daySeed = String(dayStart);
  let windowStart = dayStart;
  let index = 0;

  while (windowStart < dayStart + DAY_MS) {
    const seed = `${daySeed}:${index}`;
    const windowLengthS =
      MIN_WINDOW_S + (hashString(`${seed}:len`) % (MAX_WINDOW_S - MIN_WINDOW_S + 1));
    const second = hashString(`${seed}:sec`) % windowLengthS;
    const timestamp = windowStart + second * 1000;
    if (timestamp >= dayStart && timestamp < dayStart + DAY_MS) events.push(timestamp);
    windowStart += windowLengthS * 1000;
    index++;
  }

  dayCache.set(dayStart, events);
  return events;
}

function getTimeline(now: number): { past: number[]; next: number | null } {
  const today = utcDayStart(now);
  const all = [...eventsForDay(today - DAY_MS), ...eventsForDay(today), ...eventsForDay(today + DAY_MS)];
  const past = all.filter((ts) => ts <= now);
  const next = all.find((ts) => ts > now) ?? null;
  return { past, next };
}

function eventIdFor(timestamp: number): string {
  return `evt-${timestamp}`;
}

function actionFor(eventId: string): string {
  return hashString(`${eventId}:action`) % 2 === 0
    ? 'New application submitted'
    : 'New discovery call scheduled';
}

function countryFor(eventId: string): string {
  const roll = hashString(`${eventId}:country`) % 100;
  let accumulated = 0;
  for (const [country, weight] of countryWeights) {
    accumulated += weight;
    if (roll < accumulated) return country;
  }
  return countryWeights[0][0];
}

function ageLabel(timestamp: number, now: number): string {
  const age = now - timestamp;
  if (age <= 30_000) return 'Just now';
  return `${Math.max(1, Math.floor(age / 60_000))} min ago`;
}

function loadShownIds(): Set<string> {
  try {
    const raw = localStorage.getItem(SHOWN_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return new Set(parsed.filter((v): v is string => typeof v === 'string'));
  } catch {
    // ignore
  }
  return new Set();
}

function persistShownIds(ids: Set<string>) {
  try {
    const recent = Array.from(ids).slice(-100);
    localStorage.setItem(SHOWN_KEY, JSON.stringify(recent));
  } catch {
    // ignore
  }
}

export default function SocialProofToast() {
  const [toast, setToast] = useState<ToastData | null>(null);
  const [visible, setVisible] = useState(false);
  const [stopped, setStopped] = useState(false);

  const shownCount = useRef(0);
  const shownIds = useRef<Set<string>>(loadShownIds());
  const lastChecked = useRef(Date.now());
  const hideTimer = useRef<number | undefined>(undefined);
  const removeTimer = useRef<number | undefined>(undefined);

  const clearTimers = useCallback(() => {
    if (hideTimer.current !== undefined) window.clearTimeout(hideTimer.current);
    if (removeTimer.current !== undefined) window.clearTimeout(removeTimer.current);
    hideTimer.current = undefined;
    removeTimer.current = undefined;
  }, []);

  const hideToast = useCallback(() => {
    clearTimers();
    setVisible(false);
    removeTimer.current = window.setTimeout(() => setToast(null), FADE_MS);
  }, [clearTimers]);

  const showEvent = useCallback(
    (timestamp: number, now: number): boolean => {
      if (shownCount.current >= MAX_PER_VISIT) {
        setStopped(true);
        return false;
      }

      const eventId = eventIdFor(timestamp);
      if (shownIds.current.has(eventId)) return false;

      shownIds.current.add(eventId);
      persistShownIds(shownIds.current);
      shownCount.current += 1;
      if (shownCount.current >= MAX_PER_VISIT) setStopped(true);

      clearTimers();
      setToast({
        eventId,
        action: actionFor(eventId),
        country: countryFor(eventId),
        timestamp,
      });
      window.requestAnimationFrame(() => setVisible(true));
      hideTimer.current = window.setTimeout(() => {
        setVisible(false);
        removeTimer.current = window.setTimeout(() => setToast(null), FADE_MS);
      }, VISIBLE_MS);
      return true;
    },
    [clearTimers]
  );

  // Catch-up: 8 seconds after landing, show 1 recent past event from the global timeline.
  useEffect(() => {
    const catchUpTimer = window.setTimeout(() => {
      const { past } = getTimeline(Date.now());
      for (const ts of past.slice(-10).reverse()) {
        if (shownIds.current.has(eventIdFor(ts))) continue;
        showEvent(ts, Date.now());
        break;
      }
    }, 8000);
    return () => window.clearTimeout(catchUpTimer);
  }, [showEvent]);

  // Live sync: fire each scheduled global event the moment its UTC timestamp passes.
  useEffect(() => {
    if (stopped) return;
    lastChecked.current = Date.now();
    const interval = window.setInterval(() => {
      const now = Date.now();
      const previous = lastChecked.current;
      lastChecked.current = now;
      const { past } = getTimeline(now);
      const due = past.filter((ts) => ts > previous);
      if (due.length > 0) showEvent(due[due.length - 1], now);
      if (shownCount.current >= MAX_PER_VISIT) setStopped(true);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [stopped, showEvent]);

  useEffect(() => clearTimers, [clearTimers]);

  if (!toast) return null;

  return (
    <div
      className={`pointer-events-auto fixed bottom-4 left-1/2 z-[70] w-max min-w-[240px] max-w-[calc(100vw-32px)] [transform:translate3d(-50%,0,0)] transition-opacity duration-[450ms] ease-out sm:bottom-5 sm:left-5 sm:max-w-[380px] sm:[transform:translate3d(0,0,0)] ${visible ? 'opacity-100' : 'opacity-0'}`}
      role="status"
      aria-live="polite"
    >
      <div className="animate-toast-in relative flex items-start gap-3 rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 pr-9 text-left shadow-[0_8px_30px_rgba(0,0,0,0.45)] [-webkit-font-smoothing:antialiased] [text-rendering:geometricPrecision]">
        <span className="mt-[3px] h-2 w-2 shrink-0 rounded-full bg-[#ff1493]" aria-hidden="true" />
        <div className="flex min-w-0 flex-col gap-[3px]">
          <p className="text-[13px] font-semibold leading-snug tracking-[-0.01em] text-white sm:text-[13.5px]">{toast.action}</p>
          <p className="flex items-center gap-[5px] text-xs font-medium leading-snug text-white/70">
            <MapPin className="h-3 w-3 shrink-0 text-[#ff1493]" strokeWidth={2.2} aria-hidden="true" />
            <span>{toast.country}</span>
          </p>
          <p className="text-[11.5px] leading-snug text-white/50">{ageLabel(toast.timestamp, Date.now())}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            clearTimers();
            setVisible(false);
            setToast(null);
          }}
          className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full text-white/45 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Close notification"
        >
          <X className="h-3 w-3" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
