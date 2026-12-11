import type { CSSProperties } from 'react';
import { brandIcons } from '../data/brand-icons';
import type { BrandIconData, BrandIconName } from '../data/brand-icons';
import { technologyIcons } from '../data/technology-icons';

const monochromeBrands = new Set(['000000', '181717', '0A0A0A', '1A1A1A']);

function tileStyle(size: number) {
  return { '--brand-size': `${size}px` } as CSSProperties;
}

export function BrandIcon({ name, size = 20 }: { name: BrandIconName; size?: number }) {
  const icon: BrandIconData = brandIcons[name];
  const monochrome = monochromeBrands.has(icon.hex.toUpperCase());
  const color = monochrome ? 'currentColor' : `#${icon.hex}`;

  return (
    <span className="brand-icon" style={tileStyle(size)} aria-hidden="true">
      <svg viewBox={icon.viewBox ?? '0 0 24 24'} width={size} height={size} focusable="false">
        {icon.paths.map((path, index) => (
          <path key={index} d={path.d} fill={path.fill ?? color} />
        ))}
      </svg>
    </span>
  );
}

export function BrandIconGroup({ names, size = 20 }: { names: BrandIconName[]; size?: number }) {
  if (names.length === 1) return <BrandIcon name={names[0]} size={size} />;
  return (
    <span className="brand-icon-group" aria-hidden="true">
      {names.map((name) => <BrandIcon key={name} name={name} size={size} />)}
    </span>
  );
}

/** Falls back to a neutral icon only for technologies without an official brand mark. */
export function TechnologyLogo({ name, size = 20 }: { name: string; size?: number }) {
  const logos = technologyIcons[name];
  if (logos?.length) return <BrandIconGroup names={logos} size={size} />;

  if (name === 'Java' || name === 'Windows API') {
    const file = name === 'Java' ? 'java.svg' : 'windows.svg';
    return <span className="brand-icon" style={tileStyle(size)} aria-hidden="true"><img src={`${import.meta.env.BASE_URL}icons/${file}`} width={size} height={size} alt="" /></span>;
  }

  if (name === 'SQL') {
    return (
      <span className="brand-icon brand-icon--neutral" style={tileStyle(size)} aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}icons/sql-database.svg`} width={size} height={size} alt="" />
      </span>
    );
  }

  return null;
}
