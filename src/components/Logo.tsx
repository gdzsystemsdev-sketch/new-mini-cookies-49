import type { CSSProperties } from 'react';

type LogoProps = {
  className?: string;
  taglineColor?: string;
  tagline?: string;
  taglineStyle?: CSSProperties;
};

export default function Logo({
  className = '',
  taglineColor = '#ff1493',
  tagline = 'become a model',
  taglineStyle,
}: LogoProps) {
  return (
    <a
      href="/"
      aria-label="Mini Cookies — back to home"
      className={`flex flex-col items-center no-underline ${className}`}
    >
      <span
        className="whitespace-nowrap font-extrabold tracking-tight leading-none text-[clamp(2.75rem,14vw,9rem)] sm:text-[clamp(3.5rem,12vw,9rem)]"
      >
        mini<span className="font-light italic">cookies</span>
      </span>
      <span
        className="mt-2 whitespace-nowrap text-[clamp(0.42rem,2.6vw,0.75rem)] tracking-[0.25em] uppercase font-medium sm:text-xs sm:tracking-[0.4em]"
        style={{ color: taglineColor, ...taglineStyle }}
      >
        {tagline}
      </span>
    </a>
  );
}
