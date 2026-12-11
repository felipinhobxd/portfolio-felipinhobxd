import type { ReactNode } from 'react';

export function ElectricianEffect({ children }: { children: ReactNode }) {
  return (
    <span className="electrician-energy">
      <span className="electrician-energy__text">{children}</span>
      <svg
        className="electrician-energy__arcs"
        viewBox="0 0 280 64"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path className="electrician-energy__arc electrician-energy__arc--violet" d="M8 27 20 20 30 23 42 8 51 13 65 4" />
        <path className="electrician-energy__arc electrician-energy__arc--blue" d="M25 57 37 47 34 39 48 32 58 37" />
        <path className="electrician-energy__arc electrician-energy__arc--gold" d="M211 57 222 45 218 37 234 29 244 34 257 19 269 22" />
        <path className="electrician-energy__arc electrician-energy__arc--violet" d="M228 8 239 14 246 8 258 17 271 12" />
        <circle className="electrician-energy__spark electrician-energy__spark--one" cx="75" cy="11" r="1.7" />
        <circle className="electrician-energy__spark electrician-energy__spark--two" cx="194" cy="51" r="1.5" />
        <circle className="electrician-energy__spark electrician-energy__spark--three" cx="267" cy="43" r="1.3" />
      </svg>
    </span>
  );
}
