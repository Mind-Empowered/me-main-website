import { useState, useEffect, useRef } from "react";
import { translations } from "../translations";
import Reveal from "./Reveal";

const AnimatedStat = ({ target, suffix = "", formatComma = false }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReduced =
      document.documentElement.classList.contains("reduced-motion") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setCount(target);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasAnimated(true);
        observer.disconnect();

        const duration = 1200;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  const formatted = formatComma ? count.toLocaleString() : String(count);
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

const VisionMission = ({ language }) => {
  const isMl = language === 'ml';
  const headingClass = isMl ? 'font-ml' : 'font-display';

  const pillars = [
    {
      num: '01',
      icon: '/obj1.webp',
      title: translations.story.obj1_title[language],
      text: translations.story.obj1_text[language],
      items: [
        translations.story.obj1_li1[language],
        translations.story.obj1_li2[language],
        translations.story.obj1_li3[language],
      ],
    },
    {
      num: '02',
      icon: '/obj2.webp',
      title: translations.story.obj2_title[language],
      text: translations.story.obj2_text[language],
      items: [
        translations.story.obj2_li1[language],
        translations.story.obj2_li2[language],
        translations.story.obj2_li3[language],
      ],
    },
    {
      num: '03',
      icon: '/obj3.webp',
      title: translations.story.obj3_title[language],
      text: translations.story.obj3_text[language],
      items: [
        translations.story.obj3_li1[language],
        translations.story.obj3_li2[language],
        translations.story.obj3_li3[language],
      ],
    },
  ];

  const impactStats = [
    { target: 1000, suffix: '+', formatComma: true, label: isMl ? 'ധൃതിയിൽ എത്തിയവർ' : 'Reached at Dhriti' },
    { target: 200, suffix: '', formatComma: false, label: isMl ? 'സ്റ്റാർലെറ്റ് വിദ്യാർത്ഥിനികൾ' : 'Girls in Starlet 4th Ed.' },
    { target: 49, suffix: '', formatComma: false, label: isMl ? 'എംപവർമെന്റ് പരിശീലകർ' : 'Empowerment Coaches' },
    { target: 2020, suffix: '', formatComma: false, label: isMl ? 'സ്ഥാപിതമായ വർഷം' : 'Founded Oct 10' },
  ];

  return (
    <div className="w-full">
      {/* Section Header */}
      <Reveal className="max-w-2xl mb-14">
        <p className="me-eyebrow mb-4">
          {isMl ? 'ഞങ്ങളെക്കുറിച്ച്' : 'About & Impact'}
        </p>
        <h2 className={`${headingClass} text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#461711] tracking-[-0.02em] leading-[1.1]`}>
          {translations.visionMission.title[language]}
        </h2>
        <p className={`${isMl ? 'font-ml' : ''} mt-4 text-base sm:text-lg text-[#6f544b] leading-relaxed`}>
          {translations.visionMission.subtitle[language]}
        </p>
      </Reveal>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        {[
          {
            icon: '/vision.webp',
            accent: 'from-[#ff7612] to-[#ffdb5b]',
            title: translations.visionMission.visionTitle[language],
            text: translations.visionMission.visionText[language],
            delay: 0,
          },
          {
            icon: '/mission.webp',
            accent: 'from-[#ffdb5b] to-[#ff7612]',
            title: translations.visionMission.missionTitle[language],
            text: translations.visionMission.missionText[language],
            delay: 80,
          },
        ].map((card) => (
          <Reveal key={card.title} delay={card.delay}>
            <div className="me-card-interactive h-full overflow-hidden">
              <div className={`h-[3px] w-full bg-gradient-to-r ${card.accent}`} />
              <div className="p-8 sm:p-10">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#f5efe2] border border-[#eadfce] flex items-center justify-center flex-shrink-0">
                    <img
                      src={card.icon}
                      alt=""
                      className="w-7 h-7 object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3 className={`${headingClass} text-2xl font-bold text-[#461711]`}>
                    {card.title}
                  </h3>
                </div>
                <p className={`${isMl ? 'font-ml' : ''} text-[#5a4038] text-base sm:text-[17px] leading-relaxed`}>
                  {card.text}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Three Core Pillars */}
      <div className="mb-14">
        <Reveal>
          <div className="flex items-center justify-between border-b border-[#eadfce] pb-4 mb-8">
            <h3 className={`text-xs font-bold tracking-[0.2em] uppercase text-[#461711]/70 ${isMl ? 'font-ml' : ''}`}>
              {translations.story.objectivesTitle[language]}
            </h3>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.num} delay={i * 70} className="h-full">
              <div className="me-card-interactive p-7 flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#f5efe2] border border-[#eadfce] flex items-center justify-center">
                    <img
                      src={pillar.icon}
                      alt=""
                      className="w-7 h-7 object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="font-display text-lg font-semibold text-[#ff7612]/65 tabular-nums">
                    {pillar.num}
                  </span>
                </div>
                <h4 className={`${headingClass} text-xl font-bold text-[#461711] mb-2`}>
                  {pillar.title}
                </h4>
                <p className={`${isMl ? 'font-ml' : ''} text-sm text-[#6f544b] mb-6 leading-relaxed`}>
                  {pillar.text}
                </p>
                <ul className={`mt-auto space-y-2.5 pt-4 border-t border-[#f0e7d8] ${isMl ? 'font-ml' : ''}`}>
                  {pillar.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm text-[#5a4038]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff7612] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Grounded Espresso Impact Strip */}
      <Reveal delay={80}>
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#461711] via-[#4f1b14] to-[#3a120d] text-[#fdfbf5] px-6 py-10 sm:px-10 sm:py-12 shadow-[0_24px_48px_-24px_rgba(70,23,17,0.55)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,219,91,0.16),transparent_55%)]" />
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612]" />
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {impactStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx > 0 ? 'lg:border-l lg:border-[#fdfbf5]/15' : ''}
              >
                <div className="font-display text-3xl sm:text-[42px] font-bold text-[#ffdb5b] tracking-tight tabular-nums leading-none">
                  <AnimatedStat target={stat.target} suffix={stat.suffix} formatComma={stat.formatComma} />
                </div>
                <div className={`mt-2.5 text-xs sm:text-sm text-[#fdfbf5]/78 font-medium ${isMl ? 'font-ml' : ''}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default VisionMission;
