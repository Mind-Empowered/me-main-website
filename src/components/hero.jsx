import { translations } from "../translations";

const Hero = ({ language, openDonateModal, openVolunteerModal, onExplore }) => {
    const isMl = language === 'ml';

    return (
        <div className="relative h-full w-full flex flex-col items-center justify-center px-6 text-center overflow-hidden">
            {/* Soft warm luminous aura + pulsing sunbeams behind hero copy */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(253,251,245,0.58)_0%,rgba(253,251,245,0.22)_48%,transparent_76%)]"
            />
            <div
                aria-hidden="true"
                className="me-sun-pulse pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(255,219,91,0.32)_0%,rgba(255,118,18,0.1)_45%,transparent_70%)] blur-2xl"
            />

            <div className="relative z-10 max-w-4xl mx-auto pt-12">
                <p
                    className="me-hero-enter inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#461711]/80 border border-[#ffdb5b]/55 text-[#ffdb5b] text-[11px] font-semibold tracking-[0.2em] uppercase mb-7 backdrop-blur-sm shadow-sm"
                    style={{ animationDelay: '60ms' }}
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff7612] animate-pulse" />
                    {isMl
                        ? 'യുവജന മാനസികാരോഗ്യ സംഘടന · 2020 മുതൽ'
                        : 'Youth Mental Health Non-Profit · Since 2020'}
                </p>

                <h1
                    className={`${isMl ? 'font-ml' : 'font-display'} me-hero-enter text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-bold tracking-[-0.025em] leading-[1.04] text-[#461711]`}
                    style={{
                        animationDelay: '160ms',
                        textShadow: '0 2px 24px rgba(255, 255, 255, 0.8), 0 1px 2px rgba(255, 255, 255, 0.95)',
                    }}
                >
                    {translations.hero.title[language]}
                </h1>

                <p
                    className={`${isMl ? 'font-ml' : ''} me-hero-enter mt-5 text-lg sm:text-xl md:text-[22px] text-[#461711] font-semibold max-w-xl mx-auto leading-relaxed`}
                    style={{
                        animationDelay: '260ms',
                        textShadow: '0 1px 16px rgba(255, 255, 255, 0.9)',
                    }}
                >
                    {translations.hero.subtitle[language]}
                </p>

                <div
                    className="me-hero-enter mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5"
                    style={{ animationDelay: '360ms' }}
                >
                    <button
                        type="button"
                        onClick={openDonateModal}
                        className={`me-btn-primary w-full sm:w-auto px-8 py-3.5 text-sm tracking-wide ${isMl ? 'font-ml' : ''}`}
                    >
                        <svg className="w-4 h-4 text-[#ffdb5b]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                        {isMl ? 'സംഭാവന നൽകുക' : 'Donate Now'}
                    </button>

                    <button
                        type="button"
                        onClick={openVolunteerModal}
                        className={`me-btn-dark w-full sm:w-auto px-8 py-3.5 text-sm tracking-wide ${isMl ? 'font-ml' : ''}`}
                    >
                        {isMl ? 'സന്നദ്ധസേവകനാകുക' : 'Join as Volunteer'}
                    </button>
                </div>

                {/* Friendly quick-trust pills */}
                <div
                    className="me-hero-enter mt-8 flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold text-[#461711]"
                    style={{ animationDelay: '440ms' }}
                >
                    {(isMl
                        ? ['1,000+ യുവാക്കൾ', '49 പരിശീലകർ', 'സൗജന്യ ബോധവൽക്കരണം']
                        : ['1,000+ Youth Reached', '49 Empowerment Coaches', 'Youth-Led & Safe Space']
                    ).map((pill) => (
                        <span
                            key={pill}
                            className="px-3.5 py-1.5 rounded-full bg-[#fdfbf5]/88 backdrop-blur-sm border border-[#eadfce] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff7612]/50 hover:shadow-md"
                        >
                            {pill}
                        </span>
                    ))}
                </div>
            </div>

            {onExplore && (
                <button
                    type="button"
                    onClick={onExplore}
                    aria-label="Scroll to About section"
                    className="me-hero-enter absolute bottom-8 z-10 flex flex-col items-center gap-1.5 text-[#fdfbf5] hover:text-[#ffdb5b] transition-colors drop-shadow"
                    style={{ animationDelay: '520ms' }}
                >
                    <span className="text-[10px] font-semibold tracking-[0.24em] uppercase">
                        {isMl ? 'കാണുക' : 'Explore'}
                    </span>
                    <svg className="w-5 h-5 me-float-cue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            )}
        </div>
    );
};

export default Hero;
