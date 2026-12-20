import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../services/supabase-client";

const NextSessionBanner = ({ language, onContactClick }) => {
  const [nextEvent, setNextEvent] = useState(null);
  const isMl = language === "ml";
  const headingClass = isMl ? "font-ml" : "font-display";

  useEffect(() => {
    let cancelled = false;
    const fetchNextEvent = async () => {
      try {
        const nowIso = new Date().toISOString();
        const { data, error } = await supabase
          .schema("me_dataspace")
          .from("events")
          .select("eventID, title, fromDateTime, toDateTime, status")
          .eq("status", "published")
          .or("is_project.eq.false,is_project.is.null")
          .gte("fromDateTime", nowIso)
          .order("fromDateTime", { ascending: true })
          .limit(1);

        if (!cancelled && !error && data && data.length > 0) {
          setNextEvent(data[0]);
        }
      } catch {
        // Gracefully fall back to the weekly Saturday session
      }
    };

    fetchNextEvent();
    return () => {
      cancelled = true;
    };
  }, []);

  const formattedDate = nextEvent?.fromDateTime
    ? new Date(nextEvent.fromDateTime).toLocaleDateString(
        isMl ? "ml-IN" : "en-IN",
        { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }
      )
    : null;

  return (
    <div className="bg-[#fdfbf5] px-5 sm:px-8 lg:px-12 xl:px-16 pt-8">
      <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#f5efe2] via-[#fdfbf5] to-[#f5efe2] border border-[#eadfce] shadow-[0_10px_28px_-18px_rgba(70,23,17,0.18)] p-5 sm:p-6">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612]" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#461711] text-[#ffdb5b] flex items-center justify-center flex-shrink-0 shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ff7612]/12 text-[#e45a00] text-[10px] font-bold uppercase tracking-[0.16em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff7612] animate-pulse" />
                  {nextEvent
                    ? (isMl ? "അടുത്ത പരിപാടി" : "Upcoming Event")
                    : (isMl ? "അടുത്ത സെഷൻ" : "Next Live Session")}
                </span>
                <span className={`text-xs font-semibold text-[#6f544b] ${isMl ? "font-ml" : ""}`}>
                  {formattedDate ||
                    (isMl
                      ? "എല്ലാ ശനിയാഴ്ചയും · വൈകിട്ട് 4:00 – 5:00 IST"
                      : "Every Saturday · 4:00 PM – 5:00 PM IST · Free & Anonymous")}
                </span>
              </div>

              <h3 className={`${headingClass} text-lg sm:text-xl font-bold text-[#461711] leading-snug`}>
                {nextEvent
                  ? nextEvent.title
                  : (isMl
                      ? "പ്രതിവാര മാനസികാരോഗ്യ വെബിനാർ — വിദഗ്ദ്ധരുമായി സംവദിക്കൂ"
                      : "Weekly Youth Mental Health Webinar with Experts")}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            {nextEvent ? (
              <Link
                to={`/event/${nextEvent.eventID}`}
                className={`me-btn-primary px-5 py-2.5 text-xs sm:text-sm ${isMl ? "font-ml" : ""}`}
              >
                {isMl ? "വിവരങ്ങൾ കാണുക" : "View Event"}
              </Link>
            ) : (
              <button
                type="button"
                onClick={onContactClick}
                className={`me-btn-primary px-5 py-2.5 text-xs sm:text-sm ${isMl ? "font-ml" : ""}`}
              >
                {isMl ? "പങ്കെടുക്കാൻ ബന്ധപ്പെടുക" : "Join Next Session"}
              </button>
            )}
            <Link
              to="/register"
              className={`me-btn-outline px-4 py-2.5 text-xs sm:text-sm ${isMl ? "font-ml" : ""}`}
            >
              {isMl ? "രജിസ്റ്റർ ചെയ്യുക" : "Volunteer Sign Up"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NextSessionBanner;
