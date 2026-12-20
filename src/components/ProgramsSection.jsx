import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { translations } from '../translations';
import Reveal from './Reveal';

const ProgramModal = ({ program, language, onClose, onSponsorClick }) => {
  const isMl = language === 'ml';
  const headingClass = isMl ? 'font-ml' : 'font-display';

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!program) return null;

  return createPortal(
    <div
      className="me-modal-backdrop fixed inset-0 z-[9999] bg-[#2f0f0b]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={program.title}
    >
      <div
        className="me-modal-panel relative bg-[#fdfbf5] rounded-[20px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#eadfce]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[3px] w-full bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612]" />
        <div className="flex items-start justify-between gap-4 p-6 border-b border-[#eadfce]">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#ff7612]">
              {program.tag}
            </span>
            <h3 className={`${headingClass} text-2xl font-bold text-[#461711] mt-1`}>
              {program.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-[#6f544b] hover:text-[#461711] hover:bg-[#f5efe2] transition-colors flex-shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-5">
          {program.video ? (
            <div className="rounded-xl overflow-hidden bg-[#f5efe2] aspect-video border border-[#eadfce]">
              <video
                src={program.video}
                poster={program.poster || program.image}
                controls
                playsInline
                preload="none"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="rounded-xl overflow-hidden bg-[#f5efe2] aspect-video border border-[#eadfce]">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {program.subtitle && (
            <p className={`${isMl ? 'font-ml' : ''} text-sm font-semibold text-[#ff7612]`}>
              {program.subtitle}
            </p>
          )}

          <p className={`${isMl ? 'font-ml' : ''} text-[#5a4038] text-base leading-relaxed`}>
            {program.description}
          </p>

          {program.note && (
            <p className={`${isMl ? 'font-ml' : ''} text-xs font-semibold text-[#461711] bg-[#f5efe2] border border-[#eadfce] rounded-xl px-4 py-3`}>
              {program.note}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            {program.id === 'sponsor' && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSponsorClick?.();
                }}
                className={`me-btn-primary px-6 py-2.5 text-sm ${isMl ? 'font-ml' : ''}`}
              >
                {translations.sponsor.button[language]}
              </button>
            )}
            {program.href && (
              <a
                href={program.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  program.id === 'sponsor'
                    ? 'me-btn-outline px-6 py-2.5 text-sm'
                    : 'me-btn-dark px-6 py-2.5 text-sm'
                }
              >
                {program.ctaLabel}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

const ProgramsSection = ({ language, onSponsorClick }) => {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const isMl = language === 'ml';
  const headingClass = isMl ? 'font-ml' : 'font-display';

  const dhritiStats = [
    { value: translations.dhritiHighlight.stats.attendees[language], label: isMl ? 'സമൂഹം' : 'Community' },
    { value: translations.dhritiHighlight.stats.impact[language], label: isMl ? 'പ്രവർത്തനങ്ങൾ' : 'Activities' },
    { value: translations.dhritiHighlight.stats.energy[language], label: isMl ? 'നിലവാരം' : 'Format' },
  ];

  const programs = [
    {
      id: 'starlet',
      tag: isMl ? 'പെൺകുട്ടികളുടെ ഹാക്കത്തോൺ' : 'All-Girls Hackathon',
      title: translations.starletHighlight.title[language],
      subtitle: translations.starletHighlight.subtitle[language],
      summary: translations.starletHighlight.description[language],
      description: translations.starletHighlight.description[language],
      image: '/starlet/starlet-poster.webp',
      video: '/starlet/Starlet.mp4',
      poster: '/starlet/starlet-poster.webp',
      href: 'https://starlet.mind-empowered.org',
      ctaLabel: isMl ? 'സ്റ്റാർലെറ്റ് സന്ദർശിക്കുക' : 'Visit Starlet',
      meta: `${translations.starletHighlight.stats.participants[language]} · ${translations.starletHighlight.stats.projects[language]}`,
    },
    {
      id: 'sponsor',
      tag: isMl ? 'സംഭാവന' : '₹1,000 / Student',
      title: translations.sponsor.title[language],
      subtitle: translations.sponsor.subtitle[language],
      summary: isMl
        ? 'സ്റ്റാർലെറ്റ് ഹാക്കത്തോണിൽ പങ്കെടുക്കുന്ന പെൺകുട്ടികളുടെ ഫീസ് 100% സ്പോൺസർ ചെയ്യൂ.'
        : '100% of your contribution directly supports a student’s participation fees at the Starlet hackathon.',
      description: translations.sponsor.description[language],
      image: '/sponsor.webp',
      href: 'https://m-lp.co/mindempo?utm_medium=campaign_page_share&utm_source=copy',
      ctaLabel: translations.sponsor.campaignButton[language],
      note: isMl
        ? '* നിങ്ങളുടെ സംഭാവനയുടെ 100% വിദ്യാർത്ഥികളുടെ ഫീസിലേക്ക് നേരിട്ട് പോകുന്നു.'
        : '* 100% of your donation goes directly towards the student’s participation fees.',
      meta: isMl ? 'നേരിട്ടുള്ള പിന്തുണ' : 'Direct Student Support',
    },
    {
      id: 'whoami',
      tag: isMl ? 'സ്വയം കണ്ടെത്തൽ' : 'Self-Discovery Series',
      title: translations.whoAmI.title[language],
      subtitle: translations.whoAmI.subtitle[language],
      summary: translations.whoAmI.description[language],
      description: translations.whoAmI.description[language],
      image: '/who-am-i.webp',
      meta: '#DiscoverSelf',
    },
    {
      id: 'ytp',
      tag: isMl ? 'അന്താരാഷ്ട്ര പങ്കാളിത്തം' : 'Global Partnership',
      title: isMl ? 'ദി യെല്ലോ ടുലിപ് പ്രോജക്റ്റ് (YTP)' : 'The Yellow Tulip Project',
      subtitle: translations.team.collabSubtitle[language],
      summary: isMl
        ? 'യുവാക്കളെ ശാക്തീകരിക്കാനും മാനസികാരോഗ്യ കളങ്കം കുറയ്ക്കാനുമുള്ള ആഗോള പങ്കാളിത്തം.'
        : 'Partnering globally to empower youth, smash mental health stigma, and bring international perspective to India.',
      description: isMl
        ? 'യുവാക്കളെ ശാക്തീകരിക്കാനും മാനസികാരോഗ്യത്തോടുള്ള കളങ്കം കുറയ്ക്കാനും ലക്ഷ്യമിട്ടുള്ള ഒരു ആഗോള മാനസികാരോഗ്യ സംരംഭമാണ് ദി യെല്ലോ ടുലിപ് പ്രോജക്റ്റ് (YTP). ഇന്ത്യയിലെ യുവാക്കൾക്ക് ഈ ആഗോള കാഴ്ചപ്പാട് എത്തിക്കുന്നതിനുള്ള പാലമായി മൈൻഡ് എംപവേർഡ് പ്രവർത്തിക്കുന്നു.'
        : 'The Yellow Tulip Project (YTP) is a global mental health initiative dedicated to empowering young people and reducing stigma. Mind Empowered is the bridge bringing this global perspective to the youth of India — combining local heart with international expertise.',
      image: 'https://me-website-assets.s3.ap-south-1.amazonaws.com/ytp_collab/ytp.jpeg',
      href: 'https://www.theyellowtulipproject.org/',
      ctaLabel: isMl ? 'YTP ഗ്ലോബൽ കാണുക' : 'Explore YTP Global',
      meta: isMl ? '3 ഭൂഖണ്ഡങ്ങൾ · Gen-Z നേതൃത്വം' : '3 Continents · Gen-Z Led',
    },
  ];

  return (
    <div className="w-full">
      {/* Section Header */}
      <Reveal className="max-w-2xl mb-14">
        <p className="me-eyebrow mb-4">
          {isMl ? 'ഞങ്ങളുടെ പദ്ധതികൾ' : 'Our Programs'}
        </p>
        <h2 className={`${headingClass} text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#461711] tracking-[-0.02em] leading-[1.1]`}>
          {isMl ? 'സംരംഭങ്ങളും പരിപാടികളും' : 'Flagship Initiatives & Programs'}
        </h2>
        <p className={`${isMl ? 'font-ml' : ''} mt-4 text-base sm:text-lg text-[#6f544b] leading-relaxed`}>
          {isMl
            ? 'ബോധവൽക്കരണം, സർഗ്ഗാത്മകത, പങ്കാളിത്തം എന്നിവയിലൂടെ യുവാക്കൾക്കായി ഞങ്ങൾ നടത്തുന്ന പ്രധാന പരിപാടികൾ.'
            : 'Every festival, hackathon, workshop, and global alliance working together to support Gen-Z mental wellness.'}
        </p>
      </Reveal>

      {/* Featured Flagship Card: Dhriti */}
      <Reveal>
        <div className="me-card overflow-hidden mb-8">
          <div className="h-[3px] w-full bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612]" />
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 bg-[#fdfbf5]">
              <div className="aspect-video w-full overflow-hidden">
                <video
                  className="w-full h-full object-cover"
                  src="/events/Dhriti.mp4"
                  poster="/events/dhriti-poster.webp"
                  controls
                  playsInline
                  preload="none"
                  title="Dhriti Mental Health Festival Highlights"
                />
              </div>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col justify-center">
              <span className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-[#ff7612] mb-3 ${isMl ? 'font-ml' : ''}`}>
                <span className="w-2 h-2 rounded-full bg-[#ff7612]" />
                {isMl ? 'പ്രധാന പരിപാടി' : 'Flagship Event'}
              </span>
              <h3 className={`${headingClass} text-2xl sm:text-3xl font-bold text-[#461711] leading-tight`}>
                {translations.dhritiHighlight.title[language]}
              </h3>
              <p className={`${isMl ? 'font-ml' : ''} mt-2 text-sm font-semibold text-[#ff7612]`}>
                {translations.dhritiHighlight.subtitle[language]}
              </p>
              <p className={`${isMl ? 'font-ml' : ''} mt-4 text-sm sm:text-base text-[#5a4038] leading-relaxed`}>
                {translations.dhritiHighlight.description[language]}
              </p>

              <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-[#f0e7d8]">
                {dhritiStats.map((s) => (
                  <div key={s.label}>
                    <div className="text-sm sm:text-base font-bold text-[#461711] leading-tight">{s.value}</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#6f544b] mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="https://dhriti.mind-empowered.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="me-btn-dark group px-6 py-2.5 text-sm"
                >
                  {isMl ? 'ധൃതി സന്ദർശിക്കുക' : 'Explore Dhriti'}
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Unified 2x2 Programs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {programs.map((program, idx) => (
          <Reveal key={program.id} delay={idx * 70} className="h-full">
            <article className="group me-card-interactive overflow-hidden flex flex-col h-full">
              <button
                type="button"
                onClick={() => setSelectedProgram(program)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#f5efe2] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612]"
              >
                <img
                  src={program.image}
                  alt={program.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {program.video && (
                  <span className="absolute inset-0 flex items-center justify-center bg-[#2f0f0b]/22 group-hover:bg-[#2f0f0b]/35 transition-colors duration-300">
                    <span className="w-14 h-14 rounded-full bg-[#fdfbf5]/95 text-[#461711] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                )}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#461711]/88 backdrop-blur-sm text-[#ffdb5b] text-[11px] font-semibold tracking-wide">
                  {program.tag}
                </span>
              </button>

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <h3 className={`${headingClass} text-[22px] font-bold text-[#461711] leading-snug`}>
                  {program.title}
                </h3>
                <p className={`${isMl ? 'font-ml' : ''} mt-2.5 text-sm text-[#5a4038] leading-relaxed line-clamp-3`}>
                  {program.summary}
                </p>

                <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0e7d8]">
                  <span className="text-xs font-medium text-[#6f544b]">{program.meta}</span>
                  <div className="flex items-center gap-3">
                    {program.id === 'sponsor' && (
                      <button
                        type="button"
                        onClick={onSponsorClick}
                        className={`me-btn-primary px-4 py-1.5 text-xs ${isMl ? 'font-ml' : ''}`}
                      >
                        {translations.sponsor.button[language]}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(program)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#461711] group-hover:text-[#ff7612] transition-colors"
                    >
                      {program.video
                        ? (isMl ? 'വീഡിയോ കാണുക' : 'Watch & learn')
                        : (isMl ? 'കൂടുതലറിയുക' : 'Learn more')}
                      <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {selectedProgram && (
        <ProgramModal
          program={selectedProgram}
          language={language}
          onClose={() => setSelectedProgram(null)}
          onSponsorClick={onSponsorClick}
        />
      )}
    </div>
  );
};

export default ProgramsSection;
