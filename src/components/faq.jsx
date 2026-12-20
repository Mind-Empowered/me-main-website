import { useState, useMemo } from "react";
import { translations } from "../translations";
import Reveal from "./Reveal";

const FAQ = ({ language, onContactClick }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [query, setQuery] = useState("");
  const isMl = language === "ml";
  const headingClass = isMl ? "font-ml" : "font-display";

  const allItems = translations.accordions;
  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title[language]?.toLowerCase().includes(q) ||
        item.data[language]?.toLowerCase().includes(q)
    );
  }, [allItems, query, language]);

  const visibleItems = query.trim() || showAll ? filteredItems : filteredItems.slice(0, 4);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Left column: Sticky editorial header */}
      <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
        <p className="me-eyebrow mb-4">
          {isMl ? "സഹായ കേന്ദ്രം" : "Support Center"}
        </p>
        <h2 className={`${headingClass} text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#461711] tracking-[-0.02em] leading-[1.12]`}>
          {translations.faq.title[language]}
        </h2>
        <p className={`${isMl ? "font-ml" : ""} mt-4 text-base text-[#6f544b] leading-relaxed`}>
          {translations.faq.subtitle[language]}
        </p>

        {/* Quick FAQ Search */}
        <div className="mt-6 relative">
          <svg
            className="w-4 h-4 text-[#9c8279] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={isMl ? "ചോദ്യങ്ങൾ തിരയുക" : "Search questions"}
            placeholder={isMl ? "ചോദ്യങ്ങൾ തിരയുക..." : "Search questions..."}
            className={`w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#eadfce] rounded-xl text-[#461711] placeholder-[#9c8279] focus:ring-2 focus:ring-[#ff7612]/25 focus:border-[#ff7612] outline-none transition-all ${isMl ? "font-ml" : ""}`}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {!query.trim() && allItems.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className={`me-btn-outline px-5 py-2.5 text-sm ${isMl ? "font-ml" : ""}`}
            >
              {showAll
                ? (language === "en" ? "Show fewer" : "കുറച്ച് കാണിക്കുക")
                : (language === "en" ? `View all ${allItems.length}` : `എല്ലാ ${allItems.length} ചോദ്യങ്ങളും`)}
            </button>
          )}
          {onContactClick && (
            <button
              type="button"
              onClick={onContactClick}
              className={`text-sm font-semibold text-[#ff7612] hover:text-[#e45a00] underline-offset-4 hover:underline transition-colors ${isMl ? "font-ml" : ""}`}
            >
              {isMl ? "ഞങ്ങളോട് ചോദിക്കൂ →" : "Ask us directly →"}
            </button>
          )}
        </div>
      </Reveal>

      {/* Right column: Full-width hairline accordion card */}
      <Reveal delay={70} className="lg:col-span-8">
        <div className="me-card px-6 sm:px-8 divide-y divide-[#f0e7d8]">
          {visibleItems.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#6f544b]">
              {isMl ? "ചോദ്യങ്ങളൊന്നും കണ്ടെത്തിയില്ല." : "No matching questions found. Try another keyword or ask us directly."}
            </div>
          ) : (
            visibleItems.map((item) => {
            const isOpen = activeIndex === item.key;
            return (
              <div key={item.key}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : item.key)}
                  aria-expanded={isOpen}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 focus:outline-none group"
                >
                  <span
                    className={`font-semibold text-base sm:text-[17px] transition-colors duration-200 ${
                      isOpen ? "text-[#ff7612]" : "text-[#461711] group-hover:text-[#ff7612]"
                    } ${isMl ? "font-ml" : ""}`}
                  >
                    {item.title[language]}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-[#ff7612] text-white rotate-45"
                        : "bg-[#f5efe2] text-[#461711] group-hover:bg-[#ff7612]/15"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div className="me-accordion-panel" data-open={isOpen}>
                  <div className="me-accordion-inner">
                    <p className={`pb-6 pr-10 text-[#5a4038] text-sm sm:text-[15px] leading-[1.72] ${isMl ? "font-ml" : ""}`}>
                      {item.data[language]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
          )}
        </div>
      </Reveal>
    </div>
  );
};

export default FAQ;
