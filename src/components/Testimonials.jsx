import { useState } from "react";
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { translations } from "../translations";
import Reveal from "./Reveal";

const testimonialItems = Array.from({ length: 7 }, (_, i) => ({
  id: i + 1,
  src: `https://me-website-assets.s3.ap-south-1.amazonaws.com/testimonials/2024/ME_testimonials+(${i + 1}).jpg`,
  alt: `Student testimonial ${i + 1} for Mind Empowered`,
}));

const Testimonials = ({ language }) => {
  const [showAll, setShowAll] = useState(false);
  const isMl = language === 'ml';
  const headingClass = isMl ? 'font-ml' : 'font-display';
  const visibleItems = showAll ? testimonialItems : testimonialItems.slice(0, 3);

  return (
    <div className="w-full">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <p className="me-eyebrow mb-3.5">
            {isMl ? 'ശബ്ദങ്ങൾ' : 'Community Voices'}
          </p>
          <h2 className={`${headingClass} text-3xl sm:text-4xl font-bold text-[#461711] tracking-[-0.02em] leading-tight`}>
            {translations.testimonials.title[language]}
          </h2>
          <p className={`${isMl ? 'font-ml' : ''} mt-2.5 text-base text-[#6f544b] leading-relaxed`}>
            {translations.testimonials.subtitle[language]}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="me-btn-outline self-start sm:self-auto px-5 py-2.5 text-sm whitespace-nowrap"
        >
          {showAll
            ? (isMl ? 'കുറച്ചു കാണിക്കുക' : 'Show fewer')
            : (isMl ? `എല്ലാ ${testimonialItems.length} സാക്ഷ്യപത്രങ്ങളും` : `View all ${testimonialItems.length}`)}
        </button>
      </Reveal>

      <PhotoProvider maskOpacity={0.92}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 70}>
              <PhotoView src={item.src}>
                <button
                  type="button"
                  className="group me-card-interactive overflow-hidden w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5efe2]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#461711]/80 text-[#fdfbf5] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16zM11 8v6M8 11h6" />
                      </svg>
                    </span>
                  </div>
                </button>
              </PhotoView>
            </Reveal>
          ))}
        </div>
      </PhotoProvider>
    </div>
  );
};

export default Testimonials;
