import { useMemo, useState } from 'react';
import CTAButton from './CTAButton';
import CurrencyBar from './CurrencyBar';
import { useCurrency, type Currency } from '../lib/useCurrency';

type Level = {
  id: 1 | 2 | 3;
  name: string;
  tokensPerHour: number;
  hourly: number;
  subtitle: string;
};

const TOKEN_VALUE = 0.019;
const WEEKS_PER_YEAR = 52;

const levels: Level[] = [
  {
    id: 1,
    name: 'Level 1',
    tokensPerHour: 2000,
    hourly: 2000 * TOKEN_VALUE,
    subtitle:
      "Even if you only put in our bare minimum of 20 hours a week, you'll outperform 40 hours working alone—or with another agency.",
  },
  {
    id: 2,
    name: 'Level 2',
    tokensPerHour: 3000,
    hourly: 3000 * TOKEN_VALUE,
    subtitle:
      '60 to 90 days of sticking to the schedule puts you right here.',
  },
  {
    id: 3,
    name: 'Level 3',
    tokensPerHour: 4000,
    hourly: 4000 * TOKEN_VALUE,
    subtitle:
      'Nobody starts here. Implementing all 5 streaming platforms and building your loyal audience is how you reach this level—without working extra hours.',
  },
];

const benchmarkHours = [10, 20, 30, 40];

const ratesFromGbp: Record<Currency, number> = {
  GBP: 1,
  USD: 1 / 0.79,
  EUR: (1 / 0.79) * 0.92,
};

const currencySymbols: Record<Currency, string> = { GBP: '£', USD: '$', EUR: '€' };

function activeBracket(sliderHours: number): number {
  if (sliderHours <= 15) return 10;
  if (sliderHours <= 25) return 20;
  if (sliderHours <= 35) return 30;
  return 40;
}

type EarningsCalculatorProps = {
  currency?: Currency;
  onCurrencyChange?: (c: Currency) => void;
};

function EarningsCalculator({ currency: currencyProp, onCurrencyChange }: EarningsCalculatorProps = {}) {
  const [sharedCurrency, setSharedCurrency] = useCurrency();
  const currency = currencyProp ?? sharedCurrency;
  const handleCurrencyChange = onCurrencyChange ?? setSharedCurrency;
  const [activeLevel, setActiveLevel] = useState<1 | 2 | 3>(2);
  const [hours, setHours] = useState(20);

  const money = useMemo(() => {
    const symbol = currencySymbols[currency];
    return (gbpValue: number) =>
      symbol + (gbpValue * ratesFromGbp[currency]).toLocaleString('en-US', {
        maximumFractionDigits: 0,
      });
  }, [currency]);

  const tokenValue = useMemo(
    () =>
      currencySymbols[currency] +
      (TOKEN_VALUE * ratesFromGbp[currency]).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 3,
      }),
    [currency]
  );

  const level = useMemo(
    () => levels.find((l) => l.id === activeLevel)!,
    [activeLevel]
  );

  const bracket = activeBracket(hours);

  const weekly = level.hourly * hours;
  const annual = weekly * WEEKS_PER_YEAR;
  const monthly = annual / 12;

  const benchmarks = benchmarkHours.map((h) => ({
    hours: h,
    weekly: level.hourly * h,
    annual: level.hourly * h * WEEKS_PER_YEAR,
    monthly: (level.hourly * h * WEEKS_PER_YEAR) / 12,
  }));

  return (
    <section id="earnings" className="py-10 sm:py-32 px-6 bg-jet-black border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-sm tracking-[0.3em] uppercase text-white/40 font-medium">
            00
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <h2
          className="font-extrabold tracking-tight leading-[1.1] mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontStyle: 'italic' }}
        >
          Your <span style={{ color: '#ff1493' }}>Earnings</span> Calculator
        </h2>
        <p className="text-base sm:text-lg text-white/50 font-light mb-12 max-w-2xl leading-relaxed">
          Your earnings come down to two things: how many hours{' '}
          <span style={{ fontWeight: 700 }}>you’re live</span>, and the{' '}
          <span style={{ fontWeight: 700 }}>back-end strength of your account</span>.
          Choose your level and set your hours — every figure below is{' '}
          <span style={{ fontWeight: 700 }}>your take-home profit</span>
          &nbsp;/&nbsp;what you keep.
        </p>

        {/* Level tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {levels.map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => setActiveLevel(lvl.id)}
              className={`px-5 py-2.5 text-sm font-medium rounded-full border transition-all duration-300 ${
                activeLevel === lvl.id
                  ? 'bg-white text-black border-white'
                  : 'border-white/20 text-white/60 hover:border-white/40 hover:text-white'
              }`}
            >
              {lvl.name}
              <span className="ml-2 text-xs opacity-60 normal-case font-normal">
                {lvl.tokensPerHour.toLocaleString()} tok/hr
              </span>
            </button>
          ))}
        </div>

        {/* Currency disclaimer + selector */}
        <CurrencyBar currency={currency} onChange={handleCurrencyChange} />

        {/* Active level subtitle banner */}
        <div className="mb-12 border border-white/10 rounded-2xl bg-white/[0.02] p-6 sm:p-8">
          <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed text-center">
            {level.subtitle}
          </p>
        </div>

        {/* Interactive slider card */}
        <div className="mb-10 border border-white/10 rounded-2xl p-8 sm:p-10 bg-white/[0.01]">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs tracking-[0.3em] uppercase text-white/40">
              Hours per week
            </span>
            <span className="text-2xl font-bold tabular-nums">
              {hours}
              <span className="text-sm font-normal text-white/40 ml-1">hrs</span>
            </span>
          </div>

          <input
            type="range"
            min={5}
            max={40}
            step={1}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            aria-label="Hours per week"
            className="w-full appearance-none h-1 rounded-full cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-webkit-slider-thumb]:transition-transform
              [&::-webkit-slider-thumb]:hover:scale-110
              [&::-moz-range-thumb]:w-5
              [&::-moz-range-thumb]:h-5
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white
              [&::-moz-range-thumb]:border-0
              [&::-moz-range-thumb]:cursor-pointer"
            style={{
              background: `linear-gradient(to right, #ff1493 ${(hours - 5) / 35 * 100}%, rgba(255,255,255,0.15) ${(hours - 5) / 35 * 100}%)`,
            }}
          />

          <div className="flex justify-between mt-2 text-xs text-white/30 tabular-nums">
            <span>5 hrs</span>
            <span>40 hrs</span>
          </div>
        </div>

        {/* Metric cards — strict order: Hourly, Weekly, Monthly, Yearly */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {/* 1. Hourly Take-Home (static per level) */}
          <div className="border border-white/20 rounded-2xl p-6 bg-white/[0.03] flex flex-col">
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 mb-3">
              Hourly Take-Home
            </span>
            <span
              className="font-extrabold tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: '#ff1493' }}
            >
              {money(level.hourly)}
            </span>
            <span className="mt-2 text-sm text-white/50 font-light">per hour</span>
            <p className="mt-4 text-xs text-white/40 font-light leading-relaxed">
              {level.tokensPerHour.toLocaleString()} tokens / hr at {tokenValue} each.
            </p>
          </div>

          {/* 2. Weekly Take-Home */}
          <div className="border border-white/10 rounded-2xl p-6 bg-white/[0.02] flex flex-col">
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 mb-3">
              Weekly Take-Home
            </span>
            <span
              className="font-extrabold tracking-tight tabular-nums"
              style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
            >
              {money(weekly)}
            </span>
            <span className="mt-2 text-sm text-white/50 font-light">
              {hours} hrs / week
            </span>
            <p className="mt-4 text-xs text-white/40 font-light leading-relaxed">
              Hourly × hours per week.
            </p>
          </div>

          {/* 3. Monthly Take-Home */}
          <div className="border border-white/10 rounded-2xl p-6 bg-white/[0.02] flex flex-col">
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 mb-3">
              Monthly Take-Home
            </span>
            <span
              className="font-extrabold tracking-tight tabular-nums"
              style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
            >
              {money(monthly)}
            </span>
            <span className="mt-2 text-sm text-white/50 font-light">per month</span>
            <p className="mt-4 text-xs text-white/40 font-light leading-relaxed">
              Yearly ÷ 12 (averaged).
            </p>
          </div>

          {/* 4. Yearly Take-Home */}
          <div className="border border-white/20 rounded-2xl p-6 bg-white/[0.03] flex flex-col">
            <span className="text-xs tracking-[0.3em] uppercase text-white/40 mb-3">
              Yearly Take-Home
            </span>
            <span
              className="font-extrabold tracking-tight tabular-nums"
              style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: '#ff1493' }}
            >
              {money(annual)}
            </span>
            <span className="mt-2 text-sm text-white/50 font-light">per year</span>
            <p className="mt-4 text-xs text-white/40 font-light leading-relaxed">
              Weekly × 52 weeks.
            </p>
          </div>
        </div>

        {/* Benchmark table */}
        <div className="hidden border border-white/10 rounded-lg overflow-hidden lg:block">
          <div className="grid grid-cols-4 bg-white/[0.03]">
            <div className="p-5 text-xs tracking-[0.2em] uppercase text-white/40 font-medium border-r border-white/10">
              Hours / week
            </div>
            <div className="p-5 text-xs tracking-[0.2em] uppercase text-white/40 font-medium border-r border-white/10 text-center">
              Weekly
            </div>
            <div className="p-5 text-xs tracking-[0.2em] uppercase text-white/40 font-medium border-r border-white/10 text-center">
              Monthly
            </div>
            <div className="p-5 text-xs tracking-[0.2em] uppercase text-white/40 font-medium text-center">
              Yearly
            </div>
          </div>
          {benchmarks.map((b) => {
            const isActive = b.hours === bracket;
            return (
              <div
                key={b.hours}
                className={`grid grid-cols-4 border-t border-white/10 transition-colors ${
                  isActive ? 'bg-white/[0.05]' : 'hover:bg-white/[0.01]'
                }`}
              >
                <div className="p-5 text-sm font-semibold text-white border-r border-white/10 flex items-center">
                  {b.hours} hrs
                  {isActive && (
                    <span className="ml-2 text-[0.6rem] tracking-[0.2em] uppercase text-[#ff1493]">
                      you
                    </span>
                  )}
                </div>
                <div className="p-5 text-sm text-white/80 font-light border-r border-white/10 flex items-center justify-center tabular-nums">
                  {money(b.weekly)}
                </div>
                <div className="p-5 text-sm text-white/80 font-light border-r border-white/10 flex items-center justify-center tabular-nums">
                  {money(b.monthly)}
                </div>
                <div className="p-5 text-sm text-white font-light flex items-center justify-center tabular-nums">
                  {money(b.annual)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile benchmark cards */}
        <div className="lg:hidden space-y-3 mt-6">
          {benchmarks.map((b) => {
            const isActive = b.hours === bracket;
            return (
              <div
                key={b.hours}
                className={`border rounded-lg p-4 ${
                  isActive ? 'border-white/30 bg-white/[0.05]' : 'border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-white">{b.hours} hrs/week</span>
                  {isActive && (
                    <span className="text-[0.6rem] tracking-[0.2em] uppercase text-[#ff1493]">
                      you
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <div className="text-[0.6rem] tracking-[0.2em] uppercase text-white/40">Wk</div>
                    <div className="text-white/50 font-light">{money(b.weekly)}</div>
                  </div>
                  <div>
                    <div className="text-[0.6rem] tracking-[0.2em] uppercase text-white/40">Mo</div>
                    <div className="text-white/50 font-light">{money(b.monthly)}</div>
                  </div>
                  <div>
                    <div className="text-[0.6rem] tracking-[0.2em] uppercase text-white/40">Yr</div>
                    <div className="text-white font-light">{money(b.annual)}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <CTAButton label="Apply Now" variant="solid" color="pink" href={window.location.pathname === '/' ? '#application' : '/#application'} />
        </div>
      </div>
    </section>
  );
}

export default EarningsCalculator;
