import { ArrowUpRight, MessagesSquare } from 'lucide-react';
import { useLanguage } from '../i18n';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './SectionHeading';
import { BrandIcon, BrandIconGroup } from './BrandIcon';

const TWITCH_URL = 'https://www.twitch.tv/felipinhobxd';
const YOUTUBE_URL = 'https://www.youtube.com/@felipinhobxd';
const CHATPLAYS_URL = 'https://github.com/felipinhobxd/ChatPlays';

export function ContentStreaming() {
  const { t } = useLanguage();
  const cardsRef = useReveal<HTMLDivElement>(60);
  const integrationRef = useReveal<HTMLDivElement>(140);

  return (
    <section className="section content-section" id="content" aria-labelledby="content-title">
      <div className="container">
        <SectionHeading id="content-title" eyebrow={t.content.eyebrow} index="07" title={t.content.title} intro={t.content.intro} />

        <div className="stream-grid" data-reveal ref={cardsRef}>
          <a className="stream-card stream-card--twitch" href={TWITCH_URL} target="_blank" rel="noreferrer">
            <span className="stream-card__top">
              <span className="stream-card__logo"><BrandIcon name="twitch" size={30} /></span>
              <ArrowUpRight size={18} className="stream-card__arrow" aria-hidden="true" />
            </span>
            <span className="stream-card__name">{t.content.twitch.name}</span>
            <span className="stream-card__handle">{t.content.twitch.handle}</span>
            <span className="stream-card__description">{t.content.twitch.description}</span>
            <span className="stream-card__cta">{t.content.twitch.cta}</span>
          </a>

          <a className="stream-card stream-card--youtube" href={YOUTUBE_URL} target="_blank" rel="noreferrer">
            <span className="stream-card__top">
              <span className="stream-card__logo"><BrandIcon name="youtube" size={30} /></span>
              <ArrowUpRight size={18} className="stream-card__arrow" aria-hidden="true" />
            </span>
            <span className="stream-card__name">{t.content.youtube.name}</span>
            <span className="stream-card__handle">{t.content.youtube.handle}</span>
            <span className="stream-card__description">{t.content.youtube.description}</span>
            <span className="stream-card__cta">{t.content.youtube.cta}</span>
          </a>
        </div>

        <div className="stream-integration" data-reveal ref={integrationRef}>
          <span className="stream-integration__logos" aria-hidden="true">
            <BrandIconGroup names={['twitch', 'youtube']} size={24} />
          </span>
          <div className="stream-integration__copy">
            <span className="stream-integration__label"><MessagesSquare size={14} aria-hidden="true" />{t.content.integrationNote}</span>
            <h3>{t.content.integrationTitle}</h3>
            <p>{t.content.integrationText}</p>
          </div>
          <a className="button button-ghost stream-integration__cta" href={CHATPLAYS_URL} target="_blank" rel="noreferrer">
            {t.content.integrationCta}<ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
