import { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { Github } from './GithubIcon';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import type { Theme } from '../types';

const sectionIds = ['about', 'projects', 'technologies', 'activity', 'terminal'];

export function Header({ theme, onToggleTheme, onOpenPalette }: { theme: Theme; onToggleTheme: () => void; onOpenPalette: () => void }) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.6] });
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  const links = [
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'technologies', label: t.nav.stack },
    { id: 'activity', label: t.nav.activity },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">FV<span /></span>
          <span className="brand-copy"><strong>Felipe Veçoski</strong><small>DEV / SYSTEMS</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={active === link.id ? 'is-active' : ''} aria-current={active === link.id ? 'location' : undefined}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button palette-trigger" type="button" onClick={onOpenPalette} aria-label={`${t.palette.openPalette} — ⌘K`} aria-keyshortcuts="Control+K Meta+K" title={`${t.palette.openPalette} (Ctrl/⌘ K)`}>
            <Command size={17} aria-hidden="true" /><kbd aria-hidden="true">⌘K</kbd>
          </button>
          <button className="icon-button" type="button" onClick={onToggleTheme} aria-label={t.actions.theme} title={t.actions.theme}>
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button className="language-button" type="button" onClick={() => setLanguage(language === 'pt-BR' ? 'en' : 'pt-BR')} aria-label={`${language === 'pt-BR' ? 'PT' : 'EN'} — ${t.actions.language}`}>
            {language === 'pt-BR' ? 'PT' : 'EN'}
          </button>
          <a className="icon-button header-github" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" aria-label={t.actions.github} title={t.actions.github}>
            <Github size={18} aria-hidden="true" />
          </a>
          <button className="icon-button mobile-menu-trigger" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação móvel" hidden={!menuOpen}>
        {links.map((link, index) => (
          <a key={link.id} href={`#${link.id}`} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{link.label}</a>
        ))}
        <a href="#terminal" onClick={() => setMenuOpen(false)}><span>05</span>Terminal</a>
        <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}><Github size={17} aria-hidden="true" />{t.actions.github}</a>
      </nav>
    </header>
  );
}
