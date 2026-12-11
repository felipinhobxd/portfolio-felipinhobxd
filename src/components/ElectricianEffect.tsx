import type { ReactNode } from 'react';

type ElectricianEffectProps = {
  children: ReactNode;
  variant?: 'profile' | 'badge';
};

export function ElectricianEffect({ children, variant = 'profile' }: ElectricianEffectProps) {
  return (
    <span className={`electrician-energy electrician-energy--${variant}`}>
      <span className="electrician-energy__text">{children}</span>
      <svg
        className="electrician-energy__arcs"
        viewBox="0 0 280 64"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path className="electrician-energy__arc electrician-energy__arc--violet" d="M7 30 16 22 23 26 32 9 40 17 53 7 63 11" />
        <path className="electrician-energy__arc electrician-energy__arc--blue" d="M5 47 16 39 26 43 34 29 43 35 56 22 68 25" />
        <path className="electrician-energy__arc electrician-energy__arc--gold" d="M213 40 224 31 231 36 241 18 251 24 265 7 274 12" />
        <path className="electrician-energy__arc electrician-energy__arc--violet" d="M209 55 220 46 228 50 239 36 248 40 263 26 274 29" />
        <path className="electrician-energy__arc electrician-energy__arc--blue electrician-energy__arc--fork" d="M49 10 58 17 65 12 72 19 82 13 M65 12 69 4 79 7" />
        <path className="electrician-energy__arc electrician-energy__arc--gold electrician-energy__arc--fork" d="M198 55 207 47 214 51 221 42 231 45 M214 51 217 59 227 57" />
        <circle className="electrician-energy__spark electrician-energy__spark--one" cx="75" cy="11" r="1.8" />
        <circle className="electrician-energy__spark electrician-energy__spark--two" cx="194" cy="51" r="1.6" />
        <circle className="electrician-energy__spark electrician-energy__spark--three" cx="267" cy="43" r="1.4" />
        <circle className="electrician-energy__spark electrician-energy__spark--four" cx="35" cy="55" r="1.3" />
      </svg>
    </span>
  );
}
