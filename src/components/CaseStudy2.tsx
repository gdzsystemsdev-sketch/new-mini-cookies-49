import { useState, type FormEvent, type ReactNode } from 'react';
import { Check, Loader as Loader2 } from 'lucide-react';
import Footer from './Footer';
import Navbar from './Navbar';

type ProofItem = {
  label: string;
  value: string;
};

type OperationCardProps = {
  number: string;
  title: string;
  children: ReactNode;
  proofTitle: string;
  proofItems: ProofItem[];
};

type FinancialRow = {
  engine: string;
  gross: string;
  net: string;
  agency: string;
  effort: string;
};

type GrowthRow = {
  phase: string;
  gross: string;
  net: string;
  agency: string;
  hours?: string;
  milestones: string;
  peak?: boolean;
  isTotal?: boolean;
};

type Currency = 'GBP' | 'USD' | 'EUR';

const currencySymbols: Record<Currency, string> = { GBP: '£', USD: '$', EUR: '€' };
const currencyLabels: Record<Currency, string> = { GBP: 'GBP (£)', USD: 'USD ($)', EUR: 'EUR (€)' };

const gbpRates: Record<Currency, number> = {
  GBP: 1,
  USD: 1 / 0.79,
  EUR: 0.92 / 0.79,
};

function fmt(gbp: number, currency: Currency): string {
  return currencySymbols[currency] + (gbp * gbpRates[currency]).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function CurrencyBar({ currency, onChange }: { currency: Currency; onChange: (c: Currency) => void }) {
  const options: Currency[] = ['GBP', 'USD', 'EUR'];
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:p-4">
      <span className="mr-2 text-xs font-medium uppercase tracking-[0.2em] text-white/40">Currency</span>
      {options.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          aria-pressed={currency === c}
          className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
            currency === c
              ? 'bg-[#ff1493] text-black'
              : 'border border-white/20 text-white/60 hover:border-white/40 hover:text-white'
          }`}
        >
          {currencyLabels[c]}
        </button>
      ))}
    </div>
  );
}

const getHeroStats = (currency: Currency) => [
  {
    label: 'Current Weekly Net Take-Home',
    value: `${fmt(2400, currency)} – ${fmt(2700, currency)} / wk`,
    detail: `~${fmt(10400, currency)} – ${fmt(11700, currency)} / mo net`,
  },
  {
    label: 'Starting Experience',
    value: 'Complete Beginner',
    detail: 'Earned Same Day After Training',
  },
  {
    label: 'Partnership Timeline',
    value: '7 Months Active',
    detail: `${fmt(126500, currency)} total | ${fmt(52900, currency)} net | ${fmt(73600, currency)} agency`,
  },
  {
    label: 'Weekly Streaming Schedule',
    value: '~20 hrs / weekly',
    detail: '560 hours across 7 months / 28 weeks',
  },
];

const bottlenecks = [
  {
    title: 'Zero Experience, Zero Following',
    text: 'Starting completely from scratch with no broadcasting experience, no social media following, and no idea where to begin or how the industry even worked.',
  },
  {
    title: 'Overwhelming Skepticism & Fear',
    text: 'Hesitant about the industry, worried about privacy and whether anyone would ever find out, and unsure whether this could actually work for someone with no background at all.',
  },
  {
    title: 'No Technical or Privacy Setup',
    text: 'No streaming equipment configured, no privacy protections in place, and no understanding of platform mechanics, verification processes, or how to even get started safely.',
  },
];

const goals = [
  'Earn income from her very first day, even as a complete beginner with zero experience.',
  'Learn how to perform confidently on camera with live coaching and real-time support.',
  'Build full privacy protection from scratch — alias identity, geo-blocking, and complete anonymity.',
  'Scale from a single platform to a multi-stream, multi-income ecosystem within months.',
];

const getFinancialRows = (currency: Currency): FinancialRow[] => [
  {
    engine: 'Live Streaming (5 Platforms)',
    gross: fmt(8200, currency),
    net: fmt(4100, currency),
    agency: fmt(4100, currency),
    effort: '4–6 hrs/day, few days/wk',
  },
  {
    engine: 'Off-Platform Engine (WhatsApp, TG, Snap, Signal, Viber)',
    gross: fmt(9600, currency),
    net: fmt(2400, currency),
    agency: fmt(7200, currency),
    effort: '0 hrs (100% 24/7 team)',
  },
  {
    engine: '"Blue Page" (OnlyFans) & Subscriptions',
    gross: fmt(8400, currency),
    net: fmt(4200, currency),
    agency: fmt(4200, currency),
    effort: '0 hrs (Fully managed 24/7)',
  },
];

const getGrowthRows = (currency: Currency): GrowthRow[] => [
  {
    phase: 'Day 0 (Before Mini Cookies)',
    gross: fmt(0, currency),
    net: fmt(0, currency),
    agency: fmt(0, currency),
    hours: '0 hrs',
    milestones: 'Complete beginner with zero experience, zero followers, no equipment setup, and no privacy configuration. Skeptical but curious about whether this could actually work.',
  },
  {
    phase: 'Month 1 (Onboarding & First Earnings)',
    gross: fmt(7800, currency),
    net: fmt(3200, currency),
    agency: fmt(4600, currency),
    milestones: 'Full technical deployment: 5-platform simulcast, geo-blocking, alias identity, and profile creation. Personalized training completed. Amy earned on her very first day after going live.',
  },
  {
    phase: 'Month 2 (Building Consistency)',
    gross: fmt(11200, currency),
    net: fmt(4800, currency),
    agency: fmt(6400, currency),
    milestones: 'Returning regulars forming. Off-platform messaging apps (WhatsApp, Telegram) launched. Live room chat team fully activated on every stream.',
  },
  {
    phase: 'Month 3 (Gaining Momentum)',
    gross: fmt(15400, currency),
    net: fmt(6500, currency),
    agency: fmt(8900, currency),
    milestones: 'Subscription page funnel activated. Peak-hour streaming strategy optimized. Off-platform VIP funnel growing steadily with daily sales team coverage.',
  },
  {
    phase: 'Month 4 (Scaling Up)',
    gross: fmt(19200, currency),
    net: fmt(8100, currency),
    agency: fmt(11100, currency),
    milestones: 'All 5 streaming platforms running simultaneously. OnlyFans subscriber base expanding rapidly. High-ticket custom sales becoming a consistent revenue engine.',
  },
  {
    phase: 'Month 5 (Diversified Income)',
    gross: fmt(22400, currency),
    net: fmt(9400, currency),
    agency: fmt(13000, currency),
    milestones: '10-stream ecosystem fully operational. Off-platform earnings surpassing streaming alone. Amy working just 4–6 hours a day, a few days a week.',
  },
  {
    phase: 'Month 6 (Approaching Peak)',
    gross: fmt(24300, currency),
    net: fmt(10200, currency),
    agency: fmt(14100, currency),
    milestones: 'Whale tipping becoming regular. Subscription page hitting consistent monthly recurring revenue. Amy\'s confidence and on-camera presence at an all-time high.',
  },
  {
    phase: 'Month 7 (Current Run Rate)',
    gross: fmt(26200, currency),
    net: fmt(10700, currency),
    agency: fmt(15500, currency),
    milestones: 'Fully optimized 10-stream ecosystem at peak performance. £10,700/mo net take-home on ~20 hrs/wk. Amy started 7 months ago with zero experience and earned on day one.',
    peak: true,
  },
];

function SectionDivider({ number }: { number: string }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <span className="text-sm font-medium uppercase tracking-[0.3em] text-white/40">{number}</span>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}

function OperationCard({ number, title, children, proofTitle, proofItems }: OperationCardProps) {
  return (
    <article className="border-t border-white/10 py-10 first:border-t-0 sm:py-14">
      <div className="grid gap-6 lg:grid-cols-[5rem_minmax(0,1fr)] lg:gap-10">
        <div className="flex items-start gap-4 lg:block">
          <span className="text-2xl font-extrabold italic leading-none text-[#ff1493] sm:text-3xl">{number}</span>
          <div className="mt-2 hidden h-px w-10 bg-white/20 lg:block" />
        </div>
        <div className="min-w-0">
          <h3 className="max-w-4xl font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>{title}</h3>
          <div className="mt-7 space-y-6 text-sm leading-7 text-white/70 sm:text-base">{children}</div>
          {proofItems.length > 0 && (
            <div className="mt-10 border-t border-white/10 pt-6">
              <h4 className="font-bold uppercase tracking-[0.16em] text-[#ff1493]" style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)' }}>{proofTitle}</h4>
              <div className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {proofItems.map((item) => (
                  <div key={item.label} className="border-t border-white/10 py-4">
                    <p className="text-xs uppercase tracking-[0.12em] text-white/40">{item.label}</p>
                    <p className="mt-2 text-base font-bold leading-6 text-white sm:text-lg">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

const inputBase = 'w-full bg-white/[0.03] border rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-all duration-200 outline-none focus:border-white/40 focus:bg-white/[0.05]';
const labelBase = 'block text-xs font-medium tracking-wide uppercase text-white/50 mb-2';
const selectClasses = 'bg-neutral-900 text-white border-neutral-800';

function MiniApplicationForm() {
  const [form, setForm] = useState({
    stageName: '',
    contactHandle: '',
    experience: '',
    weeklyAvailability: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof typeof form, string>> = {};
    if (form.stageName.trim().length < 2) next.stageName = 'Please enter your stage name or alias.';
    if (form.contactHandle.trim().length < 2) next.contactHandle = 'Please enter your preferred contact handle.';
    if (!form.experience) next.experience = 'Please select your current experience.';
    if (!form.weeklyAvailability) next.weeklyAvailability = 'Please select your weekly availability.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col items-center justify-center text-center py-16 px-6 border border-[#ff1493]/40 rounded-2xl bg-[#ff1493]/[0.03] animate-fade-in">
          <div className="w-20 h-20 rounded-full border border-[#ff1493]/50 flex items-center justify-center mb-8">
            <Check className="w-10 h-10 text-[#ff1493]" strokeWidth={1.5} />
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold italic tracking-tight mb-4">Application Received</h3>
          <p className="text-white/55 font-light max-w-md leading-relaxed">
            Thank you, {form.stageName.trim()}. Our team will review your application and reach out to you within 24 hours.
          </p>
        </div>
      </div>
    );
  }

  const selectProps = { style: { colorScheme: 'dark' as const } };

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-2xl space-y-6">
      <div>
        <label className={labelBase} htmlFor="amy-stage-name">Stage Name / Alias</label>
        <input
          id="amy-stage-name"
          type="text"
          value={form.stageName}
          onChange={(e) => update('stageName', e.target.value)}
          placeholder="e.g. Amy"
          className={`${inputBase} ${errors.stageName ? 'border-red-400/60' : 'border-white/10'}`}
        />
        {errors.stageName && <p className="mt-1.5 text-xs text-red-400">{errors.stageName}</p>}
      </div>
      <div>
        <label className={labelBase} htmlFor="amy-contact">Preferred Contact Handle</label>
        <input
          id="amy-contact"
          type="text"
          value={form.contactHandle}
          onChange={(e) => update('contactHandle', e.target.value)}
          placeholder="e.g. WhatsApp: +44 1234 567890 or Telegram: @username"
          className={`${inputBase} ${errors.contactHandle ? 'border-red-400/60' : 'border-white/10'}`}
        />
        {errors.contactHandle && <p className="mt-1.5 text-xs text-red-400">{errors.contactHandle}</p>}
      </div>
      <div>
        <label className={labelBase} htmlFor="amy-experience">Current Experience</label>
        <select
          id="amy-experience"
          value={form.experience}
          onChange={(e) => update('experience', e.target.value)}
          className={`${inputBase} ${selectClasses} ${errors.experience ? 'border-red-400/60' : 'border-white/10'} appearance-none cursor-pointer`}
          {...selectProps}
        >
          <option className={selectClasses} value="" disabled hidden>Select</option>
          <option className={selectClasses} value="Complete beginner (no experience)">Complete beginner (no experience)</option>
          <option className={selectClasses} value="Some experience (1-2 platforms)">Some experience (1-2 platforms)</option>
          <option className={selectClasses} value="Established creator ready to scale">Established creator ready to scale</option>
        </select>
        {errors.experience && <p className="mt-1.5 text-xs text-red-400">{errors.experience}</p>}
      </div>
      <div>
        <label className={labelBase} htmlFor="amy-availability">Weekly Availability</label>
        <select
          id="amy-availability"
          value={form.weeklyAvailability}
          onChange={(e) => update('weeklyAvailability', e.target.value)}
          className={`${inputBase} ${selectClasses} ${errors.weeklyAvailability ? 'border-red-400/60' : 'border-white/10'} appearance-none cursor-pointer`}
          {...selectProps}
        >
          <option className={selectClasses} value="" disabled hidden>Select</option>
          <option className={selectClasses} value="Under 20 hrs/week">Under 20 hrs/week</option>
          <option className={selectClasses} value="20–30 hrs/week">20–30 hrs/week</option>
          <option className={selectClasses} value="30–40 hrs/week">30–40 hrs/week</option>
          <option className={selectClasses} value="40+ hrs/week">40+ hrs/week</option>
        </select>
        {errors.weeklyAvailability && <p className="mt-1.5 text-xs text-red-400">{errors.weeklyAvailability}</p>}
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide uppercase transition-all duration-300 rounded-full bg-[#ff1493] text-black hover:bg-[#ff1493]/90 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:hover:scale-100"
      >
        {submitting ? <><Loader2 className="w-5 h-5 animate-spin" strokeWidth={1.5} /> Submitting...</> : 'Apply Now'}
      </button>
    </form>
  );
}

export default function CaseStudy2() {
  const [currency, setCurrency] = useState<Currency>('GBP');

  const heroStats = getHeroStats(currency);
  const financialRows = getFinancialRows(currency);
  const growthRows = getGrowthRows(currency);

  return (
    <div className="min-h-screen bg-jet-black text-pure-white">
      <Navbar />
      <main className="pt-10 sm:pt-16">
        <div className="mx-auto max-w-6xl px-6">
          <section className="pb-20 sm:pb-32">
            <nav className="mb-10 flex items-center gap-2 text-xs tracking-wide text-white/35" aria-label="Breadcrumb">
              <a href="/" className="transition-colors hover:text-[#ff1493]">Home</a>
              <span>/</span>
              <span>Case Studies</span>
              <span>/</span>
              <span className="text-white/60">Amy</span>
            </nav>
            <h1
              className="max-w-5xl font-extrabold italic leading-[1.1] tracking-tight text-white"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              Most Agencies Show You Huge Numbers. Nobody Shows You What You Actually{' '}
              <span className="text-[#ff1493]">Take Home.</span>
            </h1>
            <p className="mt-8 max-w-4xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
              Most agencies brag about massive gross revenue screenshots while hiding their cuts and leaving you guessing what actually hits your bank account. At Mini Cookies, we believe in complete transparency. Here is the exact breakdown of how Amy went from a complete beginner with zero experience, zero followers, and zero setup to earning {fmt(10700, currency)}/mo net take-home in just 7 months — showing her Total Gross Revenue, Agency Earnings, and Exact Net Take-Home Pay across every single service.
            </p>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="bg-[#0d0d0d] p-6 sm:p-7">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/45">{stat.label}</p>
                  <p className="mt-5 text-2xl font-extrabold italic leading-tight text-[#ff1493] sm:text-3xl">{stat.value}</p>
                  <p className="mt-3 text-sm leading-6 text-white/55">{stat.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-[#ff1493]/30 bg-[#ff1493]/[0.03] px-6 py-8 sm:px-10 sm:py-10">
              <p className="text-lg font-bold italic leading-relaxed text-white/90 sm:text-xl">
                &ldquo;I started with absolutely zero experience. I&apos;d never streamed before, I had no followers, and honestly I was pretty skeptical. My team trained me on day one, and I earned money that same day. Seven months later I&apos;m taking home over {fmt(10700, currency)}/month working about 20 hours a week — and the off-platform and subscription income keeps growing even while I sleep. I wish I&apos;d started a year earlier.&rdquo;
              </p>
              <p className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-[#ff1493]">— Amy, 7 months with Mini Cookies</p>
            </div>
          </section>

          <div className="mb-12">
            <CurrencyBar currency={currency} onChange={setCurrency} />
          </div>

          <section className="border-t border-white/10 py-20 sm:py-32">
            <SectionDivider number="01" />
            <div className="mb-14 max-w-5xl">
              <h2 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                Before Mini Cookies. Starting From Scratch & <span className="text-[#ff1493]">Amy&apos;s Goals.</span>
              </h2>
              <p className="mt-6 max-w-4xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">Before partnering with Mini Cookies, Amy had zero experience in the industry, no social media following, no streaming equipment, and no privacy setup. She was skeptical but curious — wondering whether this could actually work for someone starting completely from zero. Within 7 months, she went from her very first broadcast to earning {fmt(10700, currency)}/month net take-home on roughly 20 hours a week.</p>
            </div>
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>Starting From <span className="text-[#ff1493]">Scratch</span></h3>
                <div className="mt-8">{bottlenecks.map((item) => <div key={item.title} className="border-t border-white/10 py-6 last:border-b last:border-white/10"><h4 className="text-lg font-bold italic text-white sm:text-xl">{item.title}</h4><p className="mt-3 text-sm leading-7 text-white/55 sm:text-base">{item.text}</p></div>)}</div>
              </div>
              <div>
                <h3 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>Amy&apos;s Core <span className="text-[#ff1493]">Goals When Joining</span></h3>
                <div className="mt-8">{goals.map((goal, index) => <div key={goal} className="flex items-start gap-5 border-t border-white/10 py-6 last:border-b last:border-white/10"><span className="shrink-0 text-xl font-extrabold italic text-[#ff1493] sm:text-2xl">{String(index + 1).padStart(2, '0')}</span><p className="text-sm leading-7 text-white/75 sm:text-base">{goal}</p></div>)}</div>
              </div>
            </div>
          </section>

          <section className="border-t border-white/10 py-20 sm:py-32">
            <SectionDivider number="02" />
            <div className="mb-14 max-w-5xl">
              <h2 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                How the Operation Runs. The Infrastructure & The System Behind <span className="text-[#ff1493]">Amy&apos;s Results</span>
              </h2>
              <p className="mt-6 max-w-4xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">When Amy joined Mini Cookies, we built a dedicated team around her from scratch and deployed our 10-source monetization ecosystem so her only job was showing up on camera with great energy — even on day one.</p>
            </div>
            <div>
              <OperationCard number="01" title="Multi-Platform Streaming & Enterprise Privacy Shielding" proofTitle="Verified Audience & Spender Proof — Top 3 Live Tippers (5 Platforms Combined, 7-Month Totals)" proofItems={[{ label: 'Total Combined Followers', value: '228,400+ followers across all 5 streaming platforms' }, { label: 'Top Tipper #1', value: `${fmt(3400, currency)} in live room tips & private shows` }, { label: 'Top Tipper #2', value: `${fmt(2650, currency)} in live room tips & private shows` }, { label: 'Top Tipper #3', value: `${fmt(1900, currency)} in live room tips & private shows` }]}>
                <p><strong className="font-semibold text-white">5-Platform Simultaneous Multi-Streaming:</strong> Our Tech Support team configured low-latency multi-streaming across 5 top platforms at once — multiplying Amy&apos;s live audience and room traffic for the exact same time spent on camera, even as a complete beginner.</p>
                <p><strong className="font-semibold text-white">Full Identity & Geo-Blocking Protection:</strong> Before going live, we set up a dedicated stage alias, municipal/regional/national geo-blocking so nobody in her area can find her, and automated DMCA content monitoring — all from scratch on day one.</p>
                <p><strong className="font-semibold text-white">Profile & Storefront Optimization:</strong> Dedicated Profile Operators built her bios, thumbnails, media folders, and tipping menus from the ground up to turn casual room visitors into paying buyers.</p>
              </OperationCard>
              <OperationCard number="02" title="Real-Time Stream-Platforms Sales Team (Live Ghost-Writers)" proofTitle="Live Room Sales & Conversion Support" proofItems={[]}>
                <p><strong className="font-semibold text-white">Live Room Domination:</strong> On every single broadcast, specialized stream ghost-writers operate Amy&apos;s chat in real time — greeting viewers the second they enter, spotting high-spending whales immediately, and driving tips and private invites while she focuses 100% on performing.</p>
                <p><strong className="font-semibold text-white">1-on-1 Coaching & Peak-Hour Strategy:</strong> Her Personal Coach and Account Manager track live metrics daily, guiding her on peak traffic hours, show psychology, and custom pricing mechanics — critical support for someone who had never streamed before.</p>
              </OperationCard>
              <OperationCard number="03" title="24/7 Off-Platform Earning Engine (Passive Round-the-Clock Sales)" proofTitle="Off-Platform Loyal VIP Audience & Top 3 Spenders (7-Month Totals)" proofItems={[{ label: 'Active VIP Funnel Size', value: '160 active off-platform contacts across WhatsApp, Telegram, Snapchat, Signal & Viber' }, { label: 'VIP Fan #1', value: `${fmt(5800, currency)} total spend (Custom content & daily relationship management)` }, { label: 'VIP Fan #2', value: `${fmt(4200, currency)} total spend (High-ticket monthly packages)` }, { label: 'VIP Fan #3', value: `${fmt(3100, currency)} total spend (Recurring off-stream tips & requests)` }]}>
                <p><strong className="font-semibold text-white">5 Done-For-You Messaging Channels:</strong> We set up and manage external accounts across WhatsApp, Telegram, Snapchat, Signal, and Viber. Fans on stream pay high direct tips to unlock access to these apps.</p>
                <p><strong className="font-semibold text-white">24/7 Relationship & High-Ticket Sales Team:</strong> Once fans land on messaging apps, our dedicated off-platform sales team takes over 24/7 in structured shifts — building genuine long-term connections in Amy&apos;s voice and closing high-ticket custom sales around the clock while she is offline or sleeping.</p>
              </OperationCard>
              <OperationCard number="04" title={'"Blue Page" Subscription Page'} proofTitle="OnlyFans Audience & Revenue Proof (Month 7)" proofItems={[{ label: 'Total Active Subscribers', value: '1,250 paying subscribers' }, { label: 'Monthly Subscription & PPV Revenue', value: fmt(8400, currency) }, { label: "Amy's Net Take-Home", value: fmt(4200, currency) }, { label: 'Agency Earned', value: fmt(4200, currency) }]}>
                <p><strong className="font-semibold text-white">Automated Traffic Forwarding:</strong> Across all 5 live streaming platforms, traffic is continuously funneled into her OnlyFans (&quot;blue page&quot;) and native platform subscription tiers.</p>
                <p><strong className="font-semibold text-white">24/7 Full Account Management:</strong> Our team handles content scheduling, DM sales, and subscriber retention 24/7, turning live stream viewers into predictable monthly recurring revenue.</p>
              </OperationCard>
            </div>
          </section>

          <section className="border-t border-white/10 py-20 sm:py-32">
            <SectionDivider number="03" />
            <div className="mb-14 max-w-5xl">
              <h2 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                Transparent Earnings Breakdown (Gross vs. <span className="text-[#ff1493]">Net Take-Home</span>)
              </h2>
              <p className="mt-6 max-w-4xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">Unlike agencies that hide behind inflated gross revenue numbers, here is the exact earnings breakdown matching Amy&apos;s current run rate (Month 7) of {fmt(26200, currency)} gross — showing every pound of revenue, Amy&apos;s net take-home, and the agency&apos;s earnings across each income engine.</p>
            </div>
            <div className="mt-12">
              {financialRows.map((row) => (
                <article key={row.engine} className="border-t border-white/10 py-8 last:border-b last:border-white/10 sm:py-10">
                  <h3 className="max-w-3xl text-xl font-bold italic leading-tight text-white sm:text-2xl">{row.engine}</h3>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Monthly Gross Revenue</p><p className="mt-2 text-2xl font-extrabold italic leading-tight text-white sm:text-3xl">{row.gross}</p></div>
                    <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Amy&apos;s Net Take-Home</p><p className="mt-2 text-2xl font-extrabold italic leading-tight text-[#ff1493] sm:text-3xl">{row.net}</p></div>
                    <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Agency Earned</p><p className="mt-2 text-xl font-bold leading-tight text-white sm:text-2xl">{row.agency}</p></div>
                    <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Creator Active Effort</p><p className="mt-2 text-sm leading-6 text-white/65 sm:text-base">{row.effort}</p></div>
                  </div>
                </article>
              ))}
              <div className="border-t border-white/10 pt-8 sm:pt-10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">Peak / Current Monthly Total</p>
                <div className="mt-4 grid gap-6 sm:grid-cols-3 sm:items-end lg:grid-cols-4 lg:gap-8">
                  <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Total Gross Revenue</p><p className="mt-2 text-2xl font-extrabold italic text-white sm:text-3xl">{fmt(26200, currency)}</p></div>
                  <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Amy&apos;s Net Take-Home</p><p className="mt-2 text-2xl font-extrabold italic text-[#ff1493] sm:text-3xl">{fmt(10700, currency)}</p></div>
                  <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Agency Earned</p><p className="mt-2 text-xl font-bold text-white sm:text-2xl">{fmt(15500, currency)}</p></div>
                  <p className="text-sm font-semibold leading-6 text-white">Weekly Payouts, Zero Lock-In</p>
                </div>
              </div>
              <div className="border-t border-white/10 pt-8 sm:pt-10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff1493]">7-Month Partnership Total</p>
                <div className="mt-4 grid gap-6 sm:grid-cols-3 sm:items-end lg:grid-cols-4 lg:gap-8">
                  <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Total Gross Revenue</p><p className="mt-2 text-2xl font-extrabold italic text-white sm:text-3xl">{fmt(126500, currency)}</p></div>
                  <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Amy&apos;s Net Take-Home</p><p className="mt-2 text-2xl font-extrabold italic text-[#ff1493] sm:text-3xl">{fmt(52900, currency)}</p></div>
                  <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Agency Earned</p><p className="mt-2 text-xl font-bold text-white sm:text-2xl">{fmt(73600, currency)}</p></div>
                  <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Hours Worked by Amy</p><p className="mt-2 text-sm font-semibold leading-6 text-white sm:text-base">560 hrs</p></div>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-white/10 py-20 sm:py-32">
            <SectionDivider number="04" />
            <div className="mb-14 max-w-5xl">
              <h2 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                Growth Trajectory &amp; <span className="text-[#ff1493]">Month-by-Month Breakdown</span>
              </h2>
            </div>

            <div>
              <h3 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>Month-by-Month Growth Timeline <span className="text-[#ff1493]">(Day 0 – Month 7)</span></h3>
              <div className="mt-8">
                {growthRows.map((row) => (
                  <article key={row.phase} className="border-t border-white/10 py-8 last:border-b last:border-white/10 sm:py-10">
                    <h4 className="max-w-3xl text-xl font-bold italic leading-tight text-white sm:text-2xl">{row.phase}</h4>
                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                      <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Gross Revenue</p><p className="mt-2 text-2xl font-extrabold italic leading-tight text-white sm:text-3xl whitespace-nowrap">{row.gross}</p></div>
                      <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Amy&apos;s Net Take-Home</p><p className="mt-2 text-2xl font-extrabold italic leading-tight text-[#ff1493] sm:text-3xl whitespace-nowrap">{row.net}</p></div>
                      <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Agency Earned</p><p className="mt-2 text-xl font-bold leading-tight text-white sm:text-2xl whitespace-nowrap">{row.agency}</p></div>
                      <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Hours Worked</p><p className="mt-2 text-sm font-semibold leading-6 text-white/65 sm:text-base">{row.hours ?? '—'}</p></div>
                    </div>
                    <div className="mt-6 max-w-4xl border-t border-white/10 pt-5"><p className="text-xs uppercase tracking-[0.16em] text-white/40">Key Milestones &amp; Operations</p><p className="mt-2 text-sm leading-7 text-white/60 sm:text-base">{row.milestones}</p></div>
                  </article>
                ))}
              </div>
              <div className="mt-10 rounded-2xl bg-[#ff1493]/[0.04] px-6 py-8 text-center sm:px-12 sm:py-10">
                <p className="text-lg font-extrabold italic leading-tight text-white sm:text-2xl">
                  {fmt(52900, currency)} net take-home in 7 months — <span className="text-[#ff1493]">starting from zero experience on day one.</span>
                </p>
              </div>
            </div>
          </section>

          <section id="case-study-application" className="scroll-mt-10 border-t border-white/10 py-20 sm:py-32">
            <SectionDivider number="05" />
            <div className="mb-12 text-center">
              <h2 className="font-extrabold italic leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}>
                Ready to Build <span className="text-[#ff1493]">Your Own Story?</span>
              </h2>
              <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
                Amy started with zero experience and earned on her very first day. We accept fewer than 3% of applicants because we build an entire dedicated team around every creator we partner with — with zero upfront costs, free studio equipment if needed, weekly payouts, and zero lock-in contracts.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <span className="inline-flex rounded-full bg-[#ff1493] px-4 py-2 text-xs font-bold uppercase tracking-wide text-black">Under 3% Accepted</span>
                <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white/60">Zero Upfront Cost</span>
                <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white/60">Free Equipment</span>
                <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white/60">Weekly Payouts</span>
                <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white/60">Zero Lock-In</span>
              </div>
            </div>
            <MiniApplicationForm />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
