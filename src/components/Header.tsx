import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Github } from './GithubIcon';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import type { Theme } from '../types';

const sectionIds = ['projects', 'about', 'process', 'technologies', 'contact'];

export function Header({ theme, onToggleTheme, onOpenPalette }: { theme: Theme; onToggleTheme: () => void; onOpenPalette: () => void }) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      setActive(visible?.target.id ?? '');
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.15, 0.5] });

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const link = active ? nav.querySelector<HTMLAnchorElement>(`a[data-section="${active}"]`) : null;
    if (!link) {
      setIndicator(null);
      return;
    }

    const update = () => {
      setIndicator({ left: link.offsetLeft, width: link.offsetWidth });
    };
    update();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [active, language]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  const links = [
    { id: 'projects', label: t.nav.projects },
    { id: 'about', label: t.nav.about },
    { id: 'process', label: t.nav.process },
    { id: 'technologies', label: t.nav.stack },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#top" aria-label={`Felipe Veçoski @felipinhobxd · ${t.actions.top}`} onClick={() => setMenuOpen(false)}>
          <span className="brand__avatar"><img src={`${import.meta.env.BASE_URL}avatar.png`} width="44" height="44" alt="" /></span>
          <span className="brand__text"><strong>Felipe Veçoski</strong><small>@felipinhobxd</small></span>
        </a>

        <nav className="desktop-nav" aria-label={t.nav.mainLabel} ref={navRef}>
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-section={link.id}
              className={active === link.id ? 'is-active' : ''}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
          <span
            className="nav-indicator"
            aria-hidden="true"
            style={indicator ? { width: `${indicator.width}px`, transform: `translate(${indicator.left}px, -50%)`, opacity: 1 } : { opacity: 0 }}
          />
        </nav>

        <div className="header-actions">
          <button
            className="icon-button palette-trigger"
            type="button"
            onClick={onOpenPalette}
            aria-label={`${t.palette.openPalette} — ${shortcut}`}
            aria-keyshortcuts="Control+K Meta+K"
            title={`${t.palette.openPalette} (${shortcut})`}
          >
            <Search size={17} aria-hidden="true" /><kbd aria-hidden="true">{shortcut}</kbd>
          </button>
          <button className="icon-button" type="button" onClick={onToggleTheme} aria-label={t.actions.theme} title={t.actions.theme}>
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            className="language-button"
            type="button"
            onClick={() => setLanguage(language === 'pt-BR' ? 'en' : 'pt-BR')}
            aria-label={`${language === 'pt-BR' ? 'PT' : 'EN'} — ${t.actions.language}`}
          >
            {language === 'pt-BR' ? 'PT' : 'EN'}
          </button>
          <a className="icon-button header-github" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" aria-label={t.actions.github} title={t.actions.github}>
            <Github size={18} aria-hidden="true" />
          </a>
          <button
            className="icon-button mobile-menu-trigger"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label={t.nav.mobileLabel}>
          <div className="mobile-nav__links">
            {links.map((link, index) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setMenuOpen(false)} style={{ '--i': index } as CSSProperties}>
                <span className="mobile-nav__index">0{index + 1}</span>
                {link.label}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
            <a href="#terminal" onClick={() => setMenuOpen(false)} style={{ '--i': links.length } as CSSProperties}>
              <span className="mobile-nav__index">0{links.length + 1}</span>
              Terminal
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <a className="mobile-nav__github" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            <Github size={18} aria-hidden="true" />{t.actions.github}<ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
