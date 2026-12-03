import CTAButton from './CTAButton';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-start justify-center overflow-x-hidden bg-jet-black md:items-center">
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)',
        }}
      />

      {/* Grid lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="h-full w-full" style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 pb-10 pt-20 text-center animate-fade-in md:px-6 md:pb-8 md:pt-16">
        <h1
          className="max-w-3xl font-extrabold italic leading-[1.05] tracking-tight"
          style={{
            fontSize: 'clamp(1.6rem, 7.5vw, 3.75rem)',
            overflowWrap: 'break-word',
          }}
        >
          <span className="block">Built To Give Creators What</span>
          <span className="block" style={{ color: 'rgb(255, 20, 147)' }}>Every Other Agency Couldn't.</span>
        </h1>
        <div className="mx-auto mt-4 max-w-[720px] sm:mt-5">
          <p className="text-sm font-light leading-relaxed text-white/75 sm:text-base">
            <span className="text-white">
              <span style={{ fontSize: '17px' }}>
                <span style={{ fontWeight: 700 }}>You always thought there had to be a better way—and you were right.</span>
              </span>
            </span>
          </p>
          <p className="mt-2 text-sm font-light leading-relaxed text-white/75 sm:text-base">
            <span className="font-bold text-[#ff1493]">
              <span style={{ fontSize: '24px' }}><span style={{ fontStyle: 'italic' }}>11</span></span>
              <span style={{ fontSize: '20px' }}>
                &nbsp;<br />
                <span style={{ fontSize: '18px' }}>Earning Platforms at the Same Time — <span style={{ color: 'rgb(255, 255, 255)' }}>Not </span><span style={{ color: 'rgb(255, 255, 255)' }}>Just One Like</span></span>
                <br />
                <span style={{ fontSize: '18px' }}><span style={{ color: 'rgb(255, 255, 255)' }}>Every Other Agency &amp; Creator</span></span>
              </span>
            </span>
            <br />
            <span className="text-white">
              <span style={{ color: 'rgb(255, 20, 147)' }}>
                <span style={{ fontWeight: 700 }}>
                  <span style={{ fontStyle: 'italic' }}>
                    <span style={{ fontSize: '17px' }}>5 streaming platforms, 5 off-platform messaging apps, and a subscription page.</span>
                  </span>
                </span>
              </span>
            </span>
          </p>
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 md:flex-row md:justify-center">
          <CTAButton label="Apply Now" href="#application" color="pink" className="px-6 py-3 text-xs" />
          <CTAButton
            label="Calculate My Earnings"
            href="#earnings"
            variant="outline"
            className="border-[#ff1493]/60 px-6 py-3 text-xs text-[#ff1493] hover:border-[#ff1493] hover:bg-[#ff1493]/10"
          />
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 flex flex-col items-center gap-2">
          <span className="text-lg font-bold text-white">Scroll down</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
