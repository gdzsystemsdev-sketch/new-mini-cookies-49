import { useState, type ReactNode } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import CTAButton from './CTAButton';

type Currency = 'GBP' | 'USD' | 'EUR';
type FinancialRow = { engine: string; gross: number; net: number; agency: number; effort: string };
type GrowthRow = { phase: string; gross: number; net: number; agency: number; milestones: string; peak?: boolean; total?: boolean };
type OperationCardProps = { number: string; title: string; children: ReactNode };

const currencySymbols: Record<Currency, string> = { GBP: '£', USD: '$', EUR: '€' };
const currencyLabels: Record<Currency, string> = { GBP: 'GBP (£)', USD: 'USD ($)', EUR: 'EUR (€)' };
const gbpRates: Record<Currency, number> = { GBP: 1, USD: 1 / 0.79, EUR: 0.92 / 0.79 };

function fmt(gbp: number, currency: Currency): string {
  return currencySymbols[currency] + (gbp * gbpRates[currency]).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function convertText(text: string, currency: Currency): string {
  return text.replace(/£([\d,]+(?:\.\d{2})?)(k)?/g, (_, value: string, suffix?: string) => fmt(Number(value.replace(/,/g, '')) * (suffix ? 1000 : 1), currency));
}

function CurrencyBar({ currency, onChange }: { currency: Currency; onChange: (value: Currency) => void }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:p-4">
      <span className="mr-2 text-xs font-medium uppercase tracking-[0.2em] text-white/40">Currency</span>
      {(['GBP', 'USD', 'EUR'] as Currency[]).map((option) => (
        <button key={option} type="button" onClick={() => onChange(option)} aria-pressed={currency === option} className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${currency === option ? 'bg-[#ff1493] text-black' : 'border border-white/20 text-white/60 hover:border-white/40 hover:text-white'}`}>
          {currencyLabels[option]}
        </button>
      ))}
    </div>
  );
}

function SectionDivider({ number }: { number: string }) {
  return <div className="mb-10 flex items-center gap-4"><span className="text-sm font-medium uppercase tracking-[0.3em] text-white/40">{number}</span><div className="h-px flex-1 bg-white/10" /></div>;
}

function OperationCard({ number, title, children }: OperationCardProps) {
  return (
    <article className="border-t border-white/10 py-10 first:border-t-0 sm:py-14">
      <div className="grid gap-6 lg:grid-cols-[5rem_minmax(0,1fr)] lg:gap-10">
        <div className="flex items-start gap-4 lg:block"><span className="text-2xl font-extrabold italic leading-none text-[#ff1493] sm:text-3xl">{number}</span><div className="mt-2 hidden h-px w-10 bg-white/20 lg:block" /></div>
        <div className="min-w-0"><h3 className="max-w-4xl font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>{title}</h3><div className="mt-7 space-y-6 text-sm leading-7 text-white/70 sm:text-base">{children}</div></div>
      </div>
    </article>
  );
}

const bottlenecks = [
  ['Single-Channel Grind', 'Streaming and promoting on her own without simultaneous multi-platform reach or a dedicated team behind the scenes.'],
  ['Late-Night DMs & Manual Admin', 'Replying to messages at all hours, managing profile updates, and handling technical tasks while trying to keep up with her broadcast.'],
  ['Capped Off-Stream Conversion', 'Trying to entertain live viewers while managing messages and follow-ups alone left high-value off-platform potential untapped.'],
];

const goals = [
  'Break past her £3,000.00/month solo income ceiling into consistent scaling growth.',
  'Keep her focus on streaming 35–45 hours/week while handing off off-camera operations.',
  'Expand across 5 live streaming platforms, 5 off-platform messaging channels, and her subscription page.',
  'Turn off-platform messaging and subscription funnels into compounding income streams alongside live broadcasts.',
];

const financialRows: FinancialRow[] = [
  { engine: 'Off-Platform Messaging Apps (5 Channels)', gross: 27880, net: 6970, agency: 20910, effort: '0 hrs (100% 24/7 team)' },
  { engine: 'Live Streaming (5 Platforms)', gross: 21080, net: 10160, agency: 10920, effort: 'Live on camera only' },
  { engine: 'Subscription Page', gross: 19040, net: 9520, agency: 9520, effort: '0 hrs (Fully managed 24/7)' },
];

const growthRows: GrowthRow[] = [
  { phase: 'Solo Phase (8 Months Prior)', gross: 24000, net: 24000, agency: 0, milestones: 'Doing everything solo—streaming, posts, DMs, and admin—capped around £3,000/mo take-home.' },
  { phase: 'Month 1', gross: 4600, net: 2150, agency: 2450, milestones: 'Onboarding & initial multi-platform launch across 5 live streaming sites.' },
  { phase: 'Month 2', gross: 5500, net: 2550, agency: 2950, milestones: 'Early streaming and off-platform traction building.' },
  { phase: 'Month 3', gross: 5100, net: 2350, agency: 2750, milestones: 'Multi-stream expansion and channel setup.' },
  { phase: 'Month 4', gross: 4900, net: 2100, agency: 2800, milestones: 'Off-platform messaging funnel foundation established across 5 apps.' },
  { phase: 'Month 5', gross: 6700, net: 2750, agency: 3950, milestones: 'Off-platform messaging apps begin scaling alongside live streams.' },
  { phase: 'Month 6', gross: 5000, net: 2050, agency: 2950, milestones: 'Steady VIP and room retention base established.' },
  { phase: 'Month 7', gross: 9200, net: 3700, agency: 5500, milestones: 'Crossing £9k/month across 11 active channels.' },
  { phase: 'Month 8', gross: 17000, net: 6900, agency: 10100, milestones: 'Breakout jump (Streaming > Messaging Apps > Subscription Page).' },
  { phase: 'Month 9', gross: 27000, net: 10450, agency: 16550, milestones: 'Messaging apps overtake streaming (Messaging Apps > Streaming > Subscription Page).' },
  { phase: 'Month 10', gross: 26000, net: 10700, agency: 15300, milestones: 'Subscription page leads monthly mix (Subscription Page > Streaming > Messaging Apps).' },
  { phase: 'Month 11', gross: 38000, net: 14750, agency: 23250, milestones: 'Strong multi-channel scaling (Messaging Apps > Streaming > Subscription Page).' },
  { phase: 'Month 12', gross: 32000, net: 12450, agency: 19550, milestones: 'Consistent five-figure net take-home run (Messaging Apps > Streaming > Subscription Page).' },
  { phase: 'Month 13', gross: 48000, net: 19400, agency: 28600, milestones: 'Live broadcast surge (Streaming > Messaging Apps > Subscription Page).' },
  { phase: 'Month 14', gross: 66000, net: 25750, agency: 40250, milestones: 'High-volume off-platform & subscription page expansion (Messaging Apps > Subscription Page > Streaming).' },
  { phase: 'Month 15 (Peak)', gross: 68000, net: 26650, agency: 41350, milestones: 'Peak month across all 11 platforms (Messaging Apps > Subscription Page > Streaming).', peak: true },
  { phase: 'Month 16', gross: 62000, net: 24100, agency: 37900, milestones: 'Sustained high-volume run (Messaging Apps > Subscription Page > Streaming).' },
  { phase: '16-Month Total', gross: 437000, net: 172800, agency: 264200, milestones: '£172,800.00 total net take-home across 11 platforms.', total: true },
];

const totalComparison = [
  ['Monthly Take-Home', '~£3,000.00/mo', '£10,800.00/mo avg (£26,650.00 peak in Month 15)'],
  ['Cumulative Net Take-Home', '£24,000.00', '£172,800.00'],
  ['Cumulative Gross Revenue', '£24,000.00+ solo take-home', '£437,000.00'],
  ['Agency Earned', '£0.00', '£264,200.00'],
  ['Weekly Schedule', 'Solo streaming + manual promo & DMs', '35–45 hrs/wk streaming only'],
  ['Time Period', '8 months', '16 months'],
];

export default function CaseStudy3() {
  const [currency, setCurrency] = useState<Currency>('GBP');
  const heroStats = [
    { label: 'Peak Monthly Net Take-Home', value: `${fmt(26650, currency)} / mo`, detail: `(Peak Gross Revenue: ${fmt(68000, currency)} / mo)` },
    { label: 'Partnership Timeline', value: '16 Months Active', detail: `${fmt(437000, currency)} total | ${fmt(172800, currency)} net | ${fmt(264200, currency)} agency` },
    { label: 'Active Income Streams', value: '11 Total', detail: '(5 Live Streaming Platforms + 5 Off-Platform & Subscription Channels)' },
    { label: 'Weekly Streaming Schedule', value: '35–45 hrs / weekly', detail: '(Zero off-stream DMs or admin)' },
  ];

  return (
    <div className="min-h-screen bg-jet-black text-pure-white">
      <Navbar />
      <main className="pt-10 sm:pt-16"><div className="mx-auto max-w-6xl px-6">
        <section className="pb-20 sm:pb-32">
          <nav className="mb-10 flex items-center gap-2 text-xs tracking-wide text-white/35" aria-label="Breadcrumb"><a href="/" className="transition-colors hover:text-[#ff1493]">Home</a><span>/</span><span>Case Studies</span><span>/</span><span className="text-white/60">Jaquinne</span></nav>
          <h1 className="max-w-5xl font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Most Agencies Show You Huge Numbers. Nobody Shows You What You Actually <span className="text-[#ff1493]">Take Home.</span></h1>
          <p className="mt-8 max-w-4xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">Most agencies brag about massive gross revenue screenshots while hiding their cuts and leaving you guessing what actually hits your bank account. At Mini Cookies, we believe in complete transparency. Here is the exact breakdown of how Jaquinne went from a capped solo creator doing everything manually to scaling across 11 income streams — showing her Total Gross Revenue, Agency Earnings, and Exact Net Take-Home Pay across every single service.</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">{heroStats.map((stat) => <div key={stat.label} className="bg-[#0d0d0d] p-6 sm:p-7"><p className="text-xs font-medium uppercase tracking-[0.16em] text-white/45">{stat.label}</p><p className="mt-5 text-2xl font-extrabold italic leading-tight text-[#ff1493] sm:text-3xl">{stat.value}</p><p className="mt-3 text-sm leading-6 text-white/55">{stat.detail}</p></div>)}</div>
          <div className="mt-10 rounded-2xl border border-[#ff1493]/30 bg-[#ff1493]/[0.03] px-6 py-8 sm:px-10 sm:py-10"><p className="text-lg font-bold italic leading-relaxed text-white/90 sm:text-xl">&ldquo;Before Mini Cookies, I spent eight months doing everything on my own—posts, DMs, all of it—and barely averaged three thousand pounds a month. Once we partnered and I focused on streaming thirty-five to forty-five hours a week across five live platforms while their team ran five off-platform messaging apps and my subscription page, my take-home reached one hundred and seventy-two thousand eight hundred pounds across sixteen months—peaking at twenty-six thousand six hundred fifty pounds net in month fifteen.&rdquo;</p><p className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-[#ff1493]">— Jaquinne, 16 months with Mini Cookies</p></div>
        </section>
        <div className="mb-12"><CurrencyBar currency={currency} onChange={setCurrency} /></div>

        <section className="border-t border-white/10 py-20 sm:py-32"><SectionDivider number="01" /><div className="mb-14 max-w-5xl"><h2 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Before Mini Cookies. The Solo Bottleneck & <span className="text-[#ff1493]">Jaquinne&apos;s Goals.</span></h2><p className="mt-6 max-w-4xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">Before partnering with Mini Cookies, Jaquinne spent 8 months working completely solo as a content creator, averaging roughly {fmt(3000, currency)}/month in take-home pay ({fmt(24000, currency)} cumulative take-home across 8 months). Handling every promotion, live chat, and off-stream message alone meant hitting a ceiling she couldn&apos;t break by herself.</p></div><div className="grid gap-14 lg:grid-cols-2 lg:gap-16"><div><h3 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>The Solo <span className="text-[#ff1493]">Bottlenecks</span></h3><div className="mt-8">{bottlenecks.map(([title, text]) => <div key={title} className="border-t border-white/10 py-6 last:border-b last:border-white/10"><h4 className="text-lg font-bold italic text-white sm:text-xl">{title}</h4><p className="mt-3 text-sm leading-7 text-white/55 sm:text-base">{text}</p></div>)}</div></div><div><h3 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>Jaquinne&apos;s Core <span className="text-[#ff1493]">Goals When Joining</span></h3><div className="mt-8">{goals.map((goal, index) => <div key={goal} className="flex items-start gap-5 border-t border-white/10 py-6 last:border-b last:border-white/10"><span className="shrink-0 text-xl font-extrabold italic text-[#ff1493] sm:text-2xl">{String(index + 1).padStart(2, '0')}</span><p className="text-sm leading-7 text-white/75 sm:text-base">{convertText(goal, currency)}</p></div>)}</div></div></div></section>

        <section className="border-t border-white/10 py-20 sm:py-32"><SectionDivider number="02" /><div className="mb-14 max-w-5xl"><h2 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>How the Operation Runs. The Infrastructure & The System Behind <span className="text-[#ff1493]">Jaquinne&apos;s Results</span></h2><p className="mt-6 max-w-4xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">When Jaquinne joined Mini Cookies, we built a dedicated team around her and deployed our 11-platform ecosystem so she could focus on streaming 35–45 hours a week while live chat, off-platform messaging, and her subscription page ran around the clock.</p></div><div><OperationCard number="01" title="5 Live Streaming Platforms & Setup"><p><strong className="font-semibold text-white">5-Platform Live Coverage:</strong> Jaquinne broadcasts 35–45 hours/week across 5 live streaming platforms while our team supports room engagement, profile presentation, and peak-hour execution.</p><p><strong className="font-semibold text-white">Dedicated Camera Focus:</strong> Because off-camera promotion, messaging, and account management are handled for her, her weekly hours go straight into live streaming rather than manual admin.</p><p><strong className="font-semibold text-white">16-Month Live Streaming Contribution:</strong> {fmt(135470, currency)} combined gross revenue across all 5 live streaming platforms (leading early months and driving Month 8 and Month 13 streaming-led pushes).</p></OperationCard><OperationCard number="02" title="Real-Time Stream-Platforms Sales Team (Live Ghost-Writers)"><p><strong className="font-semibold text-white">Live Room Engagement:</strong> On every broadcast, live chatters work the room in real time—greeting viewers, keeping energy high, and driving tips and private shows while Jaquinne performs.</p><p><strong className="font-semibold text-white">Funneling Live Viewers Off-Platform:</strong> Viewers from her 5 live rooms are guided into her off-platform messaging channels and subscription page for ongoing follow-up.</p></OperationCard><OperationCard number="03" title="24/7 Off-Platform Earning Engine (5 Messaging Channels)"><p><strong className="font-semibold text-white">5 Managed Messaging Channels:</strong> Dedicated accounts across WhatsApp, Telegram, Snapchat, Signal, and Viber operated 24/7 while Jaquinne is offline or sleeping.</p><p><strong className="font-semibold text-white">Primary Driver After Month 4:</strong> After Month 4, off-platform messaging apps became her largest overall income source—generating {fmt(179170, currency)} in 16-month gross revenue and leading months such as Month 9 ({fmt(27000, currency)}), Month 11 ({fmt(38000, currency)}), Month 12 ({fmt(32000, currency)}), Month 14 ({fmt(66000, currency)}), Month 15 ({fmt(68000, currency)}), and Month 16 ({fmt(62000, currency)}).</p></OperationCard><OperationCard number="04" title="Subscription Page Engine"><p><strong className="font-semibold text-white">Continuous Traffic Routing:</strong> Viewers across her live streaming rooms funnel directly into her subscription page channel.</p><p><strong className="font-semibold text-white">{fmt(122360, currency)} 16-Month Gross:</strong> Managed continuously with content and subscriber follow-through—taking the #1 spot in Month 10 ({fmt(26000, currency)} gross) and contributing strongly across Months 14–16.</p></OperationCard></div></section>

        <section className="border-t border-white/10 py-20 sm:py-32"><SectionDivider number="03" /><div className="mb-14 max-w-5xl"><h2 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Transparent Earnings Breakdown (Gross vs. <span className="text-[#ff1493]">Net Take-Home</span>)</h2><p className="mt-6 max-w-4xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">Unlike agencies that hide behind inflated gross revenue numbers, here is the exact earnings breakdown matching Jaquinne&apos;s peak month (Month 15) of {fmt(68000, currency)} gross—showing every pound of revenue, Jaquinne&apos;s net take-home, and the agency&apos;s earnings across each income engine.</p></div><div className="mt-12">{financialRows.map((row) => <article key={row.engine} className="border-t border-white/10 py-8 last:border-b last:border-white/10 sm:py-10"><h3 className="max-w-3xl text-xl font-bold italic leading-tight text-white sm:text-2xl">{row.engine}</h3><div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Monthly Gross Revenue</p><p className="mt-2 text-2xl font-extrabold italic leading-tight text-white sm:text-3xl">{fmt(row.gross, currency)}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Jaquinne&apos;s Net Take-Home</p><p className="mt-2 text-2xl font-extrabold italic leading-tight text-[#ff1493] sm:text-3xl">{fmt(row.net, currency)}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Agency Earned</p><p className="mt-2 text-xl font-bold leading-tight text-white sm:text-2xl">{fmt(row.agency, currency)}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Creator Active Effort</p><p className="mt-2 text-sm leading-6 text-white/65 sm:text-base">{row.effort}</p></div></div></article>)}<div className="border-t border-white/10 pt-8 sm:pt-10"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">Peak Month Total (Month 15)</p><div className="mt-4 grid gap-6 sm:grid-cols-3 sm:items-end lg:grid-cols-4 lg:gap-8"><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Total Gross Revenue</p><p className="mt-2 text-2xl font-extrabold italic text-white sm:text-3xl">{fmt(68000, currency)}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Jaquinne&apos;s Net Take-Home</p><p className="mt-2 text-2xl font-extrabold italic text-[#ff1493] sm:text-3xl">{fmt(26650, currency)}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Agency Earned</p><p className="mt-2 text-xl font-bold text-white sm:text-2xl">{fmt(41350, currency)}</p></div><p className="text-sm font-semibold leading-6 text-white">Weekly Payouts, Zero Lock-In</p></div></div></div></section>

        <section className="border-t border-white/10 py-20 sm:py-32"><SectionDivider number="04" /><div className="mb-14 max-w-5xl"><h2 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Growth Trajectory &amp; <span className="text-[#ff1493]">Month-by-Month Breakdown</span></h2></div><div className="mb-20"><h3 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>Direct Total Comparison: Solo (8 Months) vs. Mini Cookies <span className="text-[#ff1493]">(16 Months)</span></h3><div className="mt-8">{totalComparison.map(([metric, solo, miniCookies]) => <article key={metric} className="border-t border-white/10 py-8 last:border-b last:border-white/10 sm:py-10"><h4 className="text-xl font-bold italic text-white sm:text-2xl">{metric}</h4><div className="mt-6 grid gap-6 sm:grid-cols-2 lg:gap-10"><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Solo (8 Months)</p><p className="mt-2 text-lg font-bold leading-7 text-white/55 sm:text-xl">{convertText(solo, currency)}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Mini Cookies (16 Months)</p><p className="mt-2 text-xl font-extrabold italic leading-7 text-[#ff1493] sm:text-2xl">{convertText(miniCookies, currency)}</p></div></div></article>)}</div><div className="mt-10 rounded-2xl bg-[#ff1493]/[0.04] px-6 py-8 text-center sm:px-12 sm:py-10"><p className="text-lg font-extrabold italic leading-tight text-white sm:text-2xl">{fmt(172800, currency)} total net take-home across 16 months—<span className="text-[#ff1493]">peaking at {fmt(26650, currency)} net in Month 15</span>—while streaming 35–45 hours/week with zero off-camera admin.</p></div></div><div><h3 className="font-extrabold italic leading-[1.1] tracking-tight text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>Month-by-Month Growth Timeline <span className="text-[#ff1493]">(Months 1–16)</span></h3><div className="mt-8">{growthRows.map((row) => <article key={row.phase} className={`border-t border-white/10 py-8 last:border-b last:border-white/10 sm:py-10 ${row.peak ? 'bg-[#ff1493]/[0.03]' : ''}`}><h4 className="max-w-3xl text-xl font-bold italic leading-tight text-white sm:text-2xl">{row.phase}</h4><div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Gross Revenue</p><p className="mt-2 text-2xl font-extrabold italic leading-tight text-white sm:text-3xl whitespace-nowrap">{fmt(row.gross, currency)}{row.phase.includes('Solo') ? ' total' : ''}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Jaquinne&apos;s Net Take-Home</p><p className="mt-2 text-2xl font-extrabold italic leading-tight text-[#ff1493] sm:text-3xl whitespace-nowrap">{fmt(row.net, currency)}{row.phase.includes('Solo') ? ' total' : ''}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Agency Earned</p><p className="mt-2 text-xl font-bold leading-tight text-white sm:text-2xl whitespace-nowrap">{fmt(row.agency, currency)}</p></div><div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Hours Worked</p><p className="mt-2 text-sm font-semibold leading-6 text-white/65 sm:text-base">{row.phase.includes('Solo') ? 'Solo streaming + manual admin' : '35–45 hrs/wk streaming only'}</p></div></div><div className="mt-6 max-w-4xl border-t border-white/10 pt-5"><p className="text-xs uppercase tracking-[0.16em] text-white/40">Key Milestones &amp; Operations</p><p className="mt-2 text-sm leading-7 text-white/60 sm:text-base">{convertText(row.milestones, currency)}</p></div></article>)}</div></div></section>

        <section id="case-study-application" className="border-t border-white/10 py-20 sm:py-32"><SectionDivider number="05" /><div className="mb-12 text-center"><h2 className="font-extrabold italic leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}>Ready to Build <span className="text-[#ff1493]">Your Own Story?</span></h2><p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">Jaquinne moved from a {fmt(3000, currency)}/month solo grind to {fmt(172800, currency)} in total net take-home pay across 16 months while streaming 35–45 hours/week. We accept fewer than 3% of applicants because we build an entire dedicated team around every creator we partner with—with zero upfront costs, free studio equipment if needed, weekly payouts, and zero lock-in contracts.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><span className="inline-flex rounded-full bg-[#ff1493] px-4 py-2 text-xs font-bold uppercase tracking-wide text-black">Under 3% Accepted</span><span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white/60">Zero Upfront Cost</span><span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white/60">Free Equipment</span><span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white/60">Weekly Payouts</span><span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white/60">Zero Lock-In</span></div></div><div className="flex justify-center"><CTAButton label="Apply Now" href="/#application" color="pink" /></div></section>
      </div></main>
      <Footer />
    </div>
  );
}
