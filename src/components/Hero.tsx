import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Braces, Check, Play, RotateCcw, Sparkles } from 'lucide-react';
import { Github } from './GithubIcon';
import { useLanguage } from '../i18n';
import { GITHUB_PROFILE_URL } from '../lib/github';

export function Hero() {
  const { t } = useLanguage();
  const [runState, setRunState] = useState<'idle' | 'running' | 'done'>('idle');
  const [avatarFailed, setAvatarFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const runCode = () => {
    if (timer.current) clearTimeout(timer.current);
    setRunState('running');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer.current = setTimeout(() => setRunState('done'), reduced ? 0 : 850);
  };

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <svg className="hero-orbits" viewBox="0 0 900 900" aria-hidden="true">
        <circle cx="450" cy="450" r="315" />
        <circle cx="450" cy="450" r="235" />
        <path d="M135 450h630M450 135v630" />
        <circle className="orbit-node" cx="698" cy="249" r="5" />
        <circle className="orbit-node orbit-node--two" cx="253" cy="698" r="4" />
      </svg>
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-role"><span className="status-dot" aria-hidden="true" />{t.hero.availability}</p>
          <p className="hero-greeting">{t.hero.greeting}</p>
          <h1 id="hero-title">Felipe<br /><span>Veçoski</span><i aria-hidden="true">.</i></h1>
          <div className="hero-statement">
            <span className="statement-line" aria-hidden="true" />
            <p>{t.hero.headlineA}<br /><strong>{t.hero.headlineB}</strong></p>
          </div>
          <p className="hero-description">{t.hero.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">{t.hero.primary}<ArrowDown size={17} aria-hidden="true" /></a>
            <a className="button button-secondary" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" />{t.actions.github}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="hero-visual" aria-label={t.hero.visualLabel}>
          <div className="visual-coordinate visual-coordinate--top" aria-hidden="true">SYSTEMS / 01</div>
          <div className="visual-coordinate visual-coordinate--side" aria-hidden="true">BR — 2026</div>
          <a className="profile-chip" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
            <div className="profile-avatar">
              <span aria-hidden="true">FV</span>
              {!avatarFailed && <img src="/avatar.png" alt={t.hero.portraitAlt} width="56" height="56" onError={() => setAvatarFailed(true)} />}
            </div>
            <div><strong>@felipinhobxd</strong><span>github / profile</span></div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <div className="code-window">
            <div className="window-bar">
              <div className="window-dots" aria-hidden="true"><span /><span /><span /></div>
              <span className="window-title"><Braces size={14} aria-hidden="true" />{t.hero.windowTitle}</span>
              <span className={`window-status ${runState === 'done' ? 'is-done' : ''}`}><span aria-hidden="true" />{runState === 'done' ? 'ok' : t.hero.windowStatus}</span>
            </div>
            <div className="code-content" aria-label={t.hero.windowTitle}>
              <div className="code-line"><span className="line-number">01</span><code className="code-comment">{t.hero.codeComment}</code></div>
              <div className="code-line"><span className="line-number">02</span><code><b>{t.hero.codeConst}</b> {t.hero.codeVariable} = {'{'}</code></div>
              <div className="code-line"><span className="line-number">03</span><code>&nbsp;&nbsp;{t.hero.codeFocus}: <em>“{t.hero.codeValue}”</em>,</code></div>
              <div className="code-line"><span className="line-number">04</span><code>&nbsp;&nbsp;{t.hero.codeBuild}: <strong>({t.hero.codeWith}) =&gt; {t.hero.codeIterate}({t.hero.codeWith})</strong>,</code></div>
              <div className="code-line"><span className="line-number">05</span><code>{'}'};</code></div>
              <div className="code-line"><span className="line-number">06</span><code>&nbsp;</code></div>
              <div className="code-line"><span className="line-number">07</span><code><b>export default</b> {t.hero.codeVariable}<span className="code-caret" aria-hidden="true" />;</code></div>
            </div>
            <div className="code-output" aria-live="polite">
              <span className="output-prompt" aria-hidden="true">›</span>
              <span className={runState === 'done' ? 'output-success' : ''}>
                {runState === 'idle' && t.hero.outputIdle}
                {runState === 'running' && t.hero.outputRunning}
                {runState === 'done' && <><Check size={14} aria-hidden="true" />{t.hero.outputDone}</>}
              </span>
            </div>
            <button className="run-button" type="button" onClick={runCode} disabled={runState === 'running'}>
              {runState === 'done' ? <RotateCcw size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              {runState === 'done' ? t.hero.rerun : t.hero.run}
            </button>
          </div>
          <div className="floating-chip floating-chip--web"><Sparkles size={14} aria-hidden="true" />{t.hero.chipWeb}</div>
          <div className="floating-chip floating-chip--tools"><span aria-hidden="true">⌘</span>{t.hero.chipTools}</div>
          <div className="floating-chip floating-chip--logic"><span aria-hidden="true">ƒ</span>{t.hero.chipLogic}</div>
        </div>
      </div>
      <a className="hero-scroll" href="#about"><span>{t.hero.scroll}</span><ArrowDown size={15} aria-hidden="true" /></a>
      <div className="hero-index" aria-hidden="true">PORTFÓLIO <span>/</span> 2026</div>
    </section>
  );
}
