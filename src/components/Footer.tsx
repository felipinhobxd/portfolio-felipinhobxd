import { ArrowUpRight, Mail } from 'lucide-react';
import { Github } from './GithubIcon';
import { CopyEmailButton } from './CopyEmailButton';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';
import { CONTACT_EMAIL } from '../lib/contact';

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <div><span>READY / NEXT</span><h2>{t.footer.title}</h2><p>{t.footer.text}</p></div>
          <div className="footer-contact">
            <a className="footer-github-link" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer"><span><Github size={26} aria-hidden="true" /></span><div><small>{t.footer.contact}</small><strong>@felipinhobxd</strong></div><ArrowUpRight size={22} aria-hidden="true" /></a>
            <div className="footer-email"><a href={`mailto:${CONTACT_EMAIL}`}><Mail size={16} aria-hidden="true" /><span>{CONTACT_EMAIL}</span></a><CopyEmailButton /></div>
          </div>
        </div>
        <div className="footer-bottom"><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">FV<span /></span><span className="brand-copy"><strong>Felipe Veçoski</strong><small>DEV / SYSTEMS</small></span></a><p>{t.footer.built}</p><span>© {new Date().getFullYear()} / BR</span></div>
        <p className="footer-note">{t.footer.note}</p>
      </div>
    </footer>
  );
}
