import { useLanguage } from "../../i18n/context";
export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="hero">
      <div className="stripes stripes-left" aria-hidden="true" />
      <div className="stripes stripes-right" aria-hidden="true" />

      <div className="hero-top">
        <svg className="orb" viewBox="0 0 400 400" aria-hidden="true">
          <defs>
            <clipPath id="orb-clip">
              <circle cx="200" cy="200" r="200" />
            </clipPath>
            <filter id="orb-blotch">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="5" seed="7" />
              <feColorMatrix values="0 0 0 0 0.62  0 0 0 0 0.64  0 0 0 0 0.42  1.6 0 0 0 -0.55" />
            </filter>
            <filter id="orb-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="3" />
              <feColorMatrix values="0 0 0 0 0.84  0 0 0 0 0.89  0 0 0 0 0.78  2.2 0 0 0 -0.95" />
            </filter>
          </defs>
          <g clipPath="url(#orb-clip)">
            <rect width="400" height="400" fill="#7d9769" />
            <rect width="400" height="400" filter="url(#orb-blotch)" />
            <rect width="400" height="400" filter="url(#orb-grain)" />
          </g>
        </svg>

        <h1 className="hero-name">
          <span>Nguyen Do</span>
          <span>Yen Chi</span>
        </h1>
      </div>

      <div className="hero-dome">
        <p className="hero-tagline">
          {t.hero.before}
          <em className="wavy">{t.hero.wavy}</em>
          {t.hero.middle}
          <em className="underlined">{t.hero.underlined}</em>.
        </p>
      </div>
    </section>
  );
}
