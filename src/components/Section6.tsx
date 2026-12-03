import { type ReactNode } from 'react';
import CTAButton from './CTAButton';

type Row = {
  feature: string;
  solo: string;
  agency: string;
  mini: ReactNode;
};

const rows: Row[] = [
  {
    feature: 'Getting started',
    solo: 'Months of confusion, dealing with trial & error',
    agency: 'Takes weeks until you start',
    mini: 'Fully-guided complete setup, start immediately',
  },
  {
    feature: 'Privacy protection',
    solo: 'Manually dealing with content leaks',
    agency: 'Minimal, very slow',
    mini: 'Stage name & Stage location, geo-blocking, DMCA monitoring',
  },
  {
    feature: 'Platforms',
    solo: 'Limited to 1 platform',
    agency: 'Usually limited to 1-2 streaming platforms, not at the same time',
    mini: <>Multi-streaming&nbsp;across 5 platforms at once + up to <br />5 off-platform done-for-you income streams + subscription page.</>,
  },
  {
    feature: 'Earnings',
    solo: '60-70% of revenue goes uncaptured',
    agency: 'Overworked VA manages 7-8 pages at once',
    mini: 'A dedicated ghost writers handles only your inbox',
  },
  {
    feature: 'Accounts Management',
    solo: 'Doing everything alone, hard to catch up',
    agency: 'Handled by the same overworked VA',
    mini: '24/7 chatting covered for all income streams by your personal team',
  },
  {
    feature: 'Off-platform income',
    solo: 'Time consuming, missed opportunities, wasted energy',
    agency: 'Usually limited to the subscription page only',
    mini: 'Up to 5 message apps increasing your income while you sleep',
  },
  {
    feature: 'Support',
    solo: 'Absolutely no one, zero feedback, zero improvement',
    agency: 'Big promises in advance, hours of silence after you sign in',
    mini: <>The whole team is built just for you&nbsp;</>
  },
  {
    feature: 'Strategy',
    solo: 'Trial & error, usually most expensive way',
    agency: 'Same strategy applies for all models',
    mini: 'Strategy that fits only your persona',
  },
  {
    feature: 'Systems',
    solo: 'No proven systems, guess work',
    agency: '\u201cProven systems\u201d that simply doesn\u2019t work sometimes',
    mini: 'Personalized system built specifically for you',
  },
  {
    feature: 'Contracts',
    solo: 'None',
    agency: '1-year contracts, tied up with hidden exit fees',
    mini: 'Leave anytime, zero contracts, zero penalties, zero exit fees',
  },
];

export default function Section6() {
  return (
    <section className="py-10 sm:py-32 px-6 bg-jet-black border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-sm tracking-[0.3em] uppercase text-white/40 font-medium">05</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <h2
          className="font-extrabold tracking-tight leading-[1.1] mb-16"
          style={{ fontSize: 'clamp(2.125rem, 5vw, 3.5rem)', fontStyle: 'italic' }}
        >
          <span style={{ color: '#ff1493' }}>Why</span> mini cookies?
        </h2>

        {/* Desktop table */}
        <div className="hidden lg:block overflow-hidden rounded-2xl border border-[#ff1493]/30">
          {/* Header */}
          <div className="grid grid-cols-4 bg-white/[0.03] border-b border-[#ff1493]/30">
            <div className="p-5 text-xs tracking-[0.2em] uppercase text-white/40 font-medium border-r border-white/10">
              Features
            </div>
            <div className="p-5 text-sm font-bold text-center text-white/50 border-r border-white/10">
              Working Alone
            </div>
            <div className="p-5 text-sm font-bold text-center text-white/50 border-r border-white/10">
              Typical Agency
            </div>
            <div className="p-5 text-sm font-bold text-center text-[#ff1493] bg-[#ff1493]/[0.08] tracking-[0.16em] uppercase">
              mini cookies
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-4 border-t border-white/10 transition-colors hover:bg-white/[0.02] ${i % 2 === 1 ? 'bg-white/[0.01]' : ''}`}
            >
              <div className="p-5 text-sm font-semibold text-white border-r border-white/10 flex items-center">
                {row.feature}
              </div>
              <div className="p-5 text-sm text-white/45 font-light border-r border-white/10 flex items-center leading-relaxed">
                {row.solo}
              </div>
              <div className="p-5 text-sm text-white/45 font-light border-r border-white/10 flex items-center leading-relaxed">
                {row.agency}
              </div>
              <div className="p-5 text-sm font-medium border-l-2 border-l-[#ff1493] bg-[#ff1493]/[0.06] text-white flex items-center leading-relaxed">
                {row.mini}
              </div>
            </div>
          ))}

          {/* Table footer */}
          <div className="border-t border-[#ff1493]/30 bg-[#ff1493]/[0.06] px-5 py-4">
            <p className="text-sm font-bold italic text-white text-center">
              Everything above, included for every creator. <span className="text-[#ff1493]">No tiers, no exceptions.</span>
            </p>
          </div>
        </div>

        {/* Mobile cards */}
        <div className="lg:hidden space-y-6">
          {rows.map((row, i) => (
            <div key={i} className="border border-white/10 rounded-2xl bg-white/[0.02] p-5 transition-colors duration-300 hover:border-[#ff1493]/50">
              <h3 className="text-sm font-bold tracking-wide uppercase text-white mb-4 pb-3 border-b border-white/10">
                {row.feature}
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-xs text-white/40 font-medium mt-0.5 shrink-0 w-20">Solo</span>
                  <span className="text-sm text-white/50 font-light">{row.solo}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xs text-white/40 font-medium mt-0.5 shrink-0 w-20">Agency</span>
                  <span className="text-sm text-white/50 font-light">{row.agency}</span>
                </div>
                <div className="flex items-start gap-2 pt-3 mt-3 border-t border-[#ff1493]/30">
                  <span className="text-xs font-bold text-[#ff1493] mt-0.5 shrink-0 w-20">mini cookies</span>
                  <span className="text-sm font-medium text-white">{row.mini}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <CTAButton label="Apply Now" variant="solid" color="pink" href="#application" />
        </div>
      </div>
    </section>
  );
}
