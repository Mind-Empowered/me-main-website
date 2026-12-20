import { translations } from "../translations";
import Reveal from "./Reveal";

const Story = ({ language }) => {
    const isMl = language === 'ml';
    const headingClass = isMl ? 'font-ml' : 'font-display';

    return (
        <div className="w-full">
            <Reveal className="max-w-2xl mb-14">
                <p className="me-eyebrow mb-4">
                    {isMl ? 'ഞങ്ങളുടെ യാത്ര' : 'Our Origin'}
                </p>
                <h2 className={`${headingClass} text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#461711] tracking-[-0.02em] leading-[1.1]`}>
                    {translations.story.title[language]}
                </h2>
                <p className={`${isMl ? 'font-ml' : ''} mt-4 text-base sm:text-lg text-[#6f544b] leading-relaxed`}>
                    {translations.story.subtitle[language]}
                </p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Left: Video + Founding card */}
                <Reveal className="lg:col-span-6 space-y-5">
                    <div className="me-card overflow-hidden bg-[#f5efe2]">
                        <video
                            className="w-full h-auto aspect-video object-cover block"
                            poster="/story-poster.webp"
                            controls
                            playsInline
                            preload="none"
                            title="Mind Empowered Journey 2025"
                        >
                            <source src="/story.mp4" type="video/mp4" />
                        </video>
                    </div>

                    <div className="me-card flex items-center gap-4 p-5">
                        <div className="w-11 h-11 rounded-xl bg-[#461711] text-[#ffdb5b] flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <p className={`${isMl ? 'font-ml' : ''} text-sm sm:text-base font-bold text-[#461711]`}>
                                {translations.story.p4_date[language]}
                            </p>
                            <p className="text-xs text-[#6f544b] mt-0.5">
                                {isMl ? 'ഒരു പ്രസ്ഥാനം പിറന്നു' : 'Founded on World Mental Health Day'}
                            </p>
                        </div>
                    </div>
                </Reveal>

                {/* Right: Narrative + editorial pull-quote */}
                <Reveal delay={90} className={`lg:col-span-6 space-y-6 text-[#5a4038] text-base sm:text-[17px] leading-[1.78] ${isMl ? 'font-ml' : ''}`}>
                    <p>
                        <strong className="text-[#461711] font-bold">Mind Empowered (ME)</strong>{' '}
                        {translations.story.p1[language]}{' '}
                        <strong className="text-[#ff7612] font-semibold">
                            {translations.story.p1_author[language]}
                        </strong>
                        {translations.story.p1_cont[language]}
                    </p>

                    <p>{translations.story.p2[language]}</p>

                    <p>{translations.story.p3[language]}</p>

                    <blockquote className="mt-8 me-card border-l-4 border-l-[#ff7612] bg-[#f5efe2] px-7 py-7 sm:px-8 sm:py-8">
                        <p className={`${headingClass} text-xl sm:text-[26px] font-semibold text-[#461711] italic leading-[1.3]`}>
                            {translations.story.quote[language]}
                        </p>
                        <footer className="mt-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff7612]">
                            <span className="w-6 h-[2px] bg-[#ff7612] rounded-full" />
                            {isMl ? 'ഞങ്ങളുടെ തത്വം' : 'Core Philosophy'}
                        </footer>
                    </blockquote>
                </Reveal>
            </div>
        </div>
    );
};

export default Story;
