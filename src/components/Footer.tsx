import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { Github } from './GithubIcon';
import { CopyEmailButton } from './CopyEmailButton';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { CONTACT_EMAIL } from '../lib/contact';
import { useReveal } from '../hooks/useReveal';

export function Footer() {
  const { t } = useLanguage();
  const ctaRef = useReveal<HTMLDivElement>(0);

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container">
        <div className="footer-cta" data-reveal ref={ctaRef}>
          <p className="eyebrow"><span className="eyebrow__index">08</span><span>{t.footer.eyebrow}</span></p>
          <h2>{t.footer.ctaTitle}</h2>
          <p className="footer-text">{t.footer.text}</p>

          <div className="footer-email">
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Mail size={18} aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <CopyEmailButton />
          </div>

          <div className="footer-links">
            <a className="footer-github-link" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
              <Github size={19} aria-hidden="true" />
              <span><small>{t.footer.githubLabel}</small>@felipinhobxd</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="footer-github-link" href="https://github.com/felipinhobxd/portfolio-felipinhobxd" target="_blank" rel="noreferrer">
              <span className="footer-links__code" aria-hidden="true">{'{ }'}</span>
              <span><small>{t.footer.source}</small>portfolio-felipinhobxd</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Felipe Veçoski</span>
          <span className="footer-bottom__built">{t.footer.builtWith}</span>
          <a href="https://github.com/felipinhobxd/portfolio-felipinhobxd" target="_blank" rel="noreferrer">{t.footer.source}<ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href="#top">{t.footer.backToTop}<ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
