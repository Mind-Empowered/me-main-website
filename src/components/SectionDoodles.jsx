import React from 'react';

/**
 * Subtle, hand-drawn SVG doodles tailored to each section's exact content.
 * Purely decorative (aria-hidden, pointer-events-none), mobile-friendly
 * (scaled down and tucked near edges on small screens), and automatically
 * muted/paused in high-contrast and reduced-motion accessibility modes.
 */

const DoodleWrap = ({ className = '', children }) => (
  <div
    aria-hidden="true"
    className={`me-doodles-layer pointer-events-none select-none absolute inset-0 overflow-hidden z-0 ${className}`}
  >
    {children}
  </div>
);

/* 1. About & Impact — Sunburst, Lotus, Mind-Wave Infinity, Sparkles & Sprout */
const AboutDoodles = () => (
  <DoodleWrap>
    <div className="absolute -top-24 -right-24 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-[#ffdb5b]/15 blur-3xl" />
    <div className="absolute bottom-0 -left-24 w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] rounded-full bg-[#ff7612]/10 blur-3xl" />

    {/* Top-right: Sunburst / Lighthouse Rays */}
    <svg
      className="me-doodle-float absolute top-6 right-2 sm:top-10 sm:right-14 w-24 h-24 sm:w-44 sm:h-44 text-[#ff7612]/[0.19]"
      viewBox="0 0 160 160"
      fill="none"
    >
      <circle cx="80" cy="80" r="24" fill="#ffdb5b" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 4" />
      <circle cx="80" cy="80" r="13" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M80 18v18M80 124v18M18 80h18M124 80h18M36 36l13 13M111 111l13 13M124 36l-13 13M49 111l-13 13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="32" cy="60" r="2.5" fill="currentColor" />
      <circle cx="132" cy="52" r="2" fill="currentColor" />
    </svg>

    {/* Mid-left: Mindful Lotus & Leaves */}
    <svg
      className="me-doodle-float-slow absolute top-[46%] -left-5 sm:left-4 w-24 h-24 sm:w-44 sm:h-44 text-[#461711]/[0.12]"
      viewBox="0 0 160 160"
      fill="none"
    >
      <path
        d="M80 34c12 18 14 38 0 56-14-18-12-38 0-56z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M80 90c-22-4-36-20-38-38 18 2 32 16 38 38zM80 90c22-4 36-20 38-38-18 2-32 16-38 38z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 108c24 8 52 8 76 0M54 120c17 5 35 5 52 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>

    {/* Top-center-right: Resilience Infinity Wave */}
    <svg
      className="me-doodle-float-slow hidden sm:block absolute top-[34%] right-12 w-32 h-20 text-[#d4a22a]/[0.2]"
      viewBox="0 0 140 80"
      fill="none"
    >
      <path
        d="M38 40c0-14 14-20 26-8l12 16c12 12 26 6 26-8s-14-20-26-8L64 48c-12 12-26 6-26-8z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>

    {/* Bottom-left: Twinkling Sparkles */}
    <svg
      className="me-doodle-float absolute bottom-8 left-4 sm:left-14 w-20 h-20 sm:w-24 sm:h-24 text-[#ff7612]/[0.18]"
      viewBox="0 0 100 100"
      fill="none"
    >
      <path d="M40 16l4 14 14 4-14 4-4 14-4-14-14-4 14-4 4-14z" fill="#ffdb5b" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M76 58l2.5 8.5 8.5 2.5-8.5 2.5-2.5 8.5-2.5-8.5-8.5-2.5 8.5-2.5 2.5-8.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>

    {/* Bottom-right: Gentle Sprout */}
    <svg
      className="me-doodle-float absolute bottom-6 right-4 sm:bottom-8 sm:right-10 w-20 h-20 sm:w-28 sm:h-28 text-[#d4a22a]/[0.24]"
      viewBox="0 0 120 120"
      fill="none"
    >
      <path
        d="M60 98V48M60 66c-16-2-26-14-26-26 14 0 24 10 26 26zM60 54c16-2 26-14 26-26-14 0-24 10-26 26z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M44 98h32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  </DoodleWrap>
);

/* 2. Our Programs — Paper Airplane, Starlet Constellation, Code Brackets, Yellow Tulip, Open Book */
const ProgramsDoodles = () => (
  <DoodleWrap>
    <div className="absolute top-12 -left-24 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-[#ff7612]/10 blur-3xl" />
    <div className="absolute bottom-10 -right-20 w-[300px] sm:w-[380px] h-[300px] sm:h-[380px] rounded-full bg-[#ffdb5b]/18 blur-3xl" />

    {/* Top-right: Paper Airplane with dotted flight trail */}
    <svg
      className="me-doodle-float absolute top-6 right-2 sm:top-10 sm:right-14 w-28 h-24 sm:w-44 sm:h-36 text-[#ff7612]/[0.22]"
      viewBox="0 0 180 140"
      fill="none"
    >
      <path
        d="M150 24L84 62l22 10 44-48zM150 24l-24 58-20-10M106 72v20l12-13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 116c24-18 42-6 58-24 10-11 16-22 28-26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
    </svg>

    {/* Mid-left: Starlet Constellation */}
    <svg
      className="me-doodle-float-slow absolute top-[40%] left-1 sm:left-8 w-24 h-24 sm:w-32 sm:h-32 text-[#d4a22a]/[0.26]"
      viewBox="0 0 130 130"
      fill="none"
    >
      <path
        d="M65 18l6 18 18 6-18 6-6 18-6-18-18-6 18-6 6-18z"
        fill="#ffdb5b"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M28 84l3.5 10 10 3.5-10 3.5-3.5 10-3.5-10-10-3.5 10-3.5 3.5-10zM102 74l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>

    {/* Mid-right: Hackathon Code Brackets & Spark (Starlet) */}
    <svg
      className="me-doodle-float hidden sm:block absolute top-[56%] right-10 w-28 h-24 text-[#ff7612]/[0.18]"
      viewBox="0 0 120 100"
      fill="none"
    >
      <path d="M36 26L18 50l18 24M84 26l18 24-18 24M66 22L54 78" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>

    {/* Bottom-left: Yellow Tulip (The Yellow Tulip Project) */}
    <svg
      className="me-doodle-float-slow absolute bottom-8 left-3 sm:left-12 w-20 h-24 sm:w-28 sm:h-32 text-[#d4a22a]/[0.25]"
      viewBox="0 0 110 130"
      fill="none"
    >
      <path d="M55 62v52M55 96c-14-2-22-12-22-22 12 0 20 8 22 22zM55 88c14-2 22-12 22-22-12 0-20 8-22 22z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 32c0 18 8 30 19 30s19-12 19-30l-9 8-10-12-10 12-9-8z" fill="#ffdb5b" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>

    {/* Bottom-right: Open Book (Education & Sponsor a Girl) */}
    <svg
      className="me-doodle-float absolute bottom-6 right-3 sm:bottom-8 sm:right-16 w-24 h-20 sm:w-36 sm:h-32 text-[#461711]/[0.13]"
      viewBox="0 0 150 120"
      fill="none"
    >
      <path
        d="M75 38c-16-10-34-10-50-4v62c16-6 34-6 50 4 16-10 34-10 50-4V34c-16-6-34-6-50 4zM75 38v62"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37 52c8-2 16-2 24 1M37 66c8-2 16-2 24 1M89 53c8-3 16-3 24-1M89 67c8-3 16-3 24-1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  </DoodleWrap>
);

/* 3. Our Story — Quotation Marks, Journal & Pen, Winding Journey Trail, Oct 10 Sunrise */
const StoryDoodles = () => (
  <DoodleWrap>
    <div className="absolute -top-20 right-1/4 w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] rounded-full bg-[#ffdb5b]/16 blur-3xl" />

    {/* Top-right: Editorial Quotation Marks */}
    <svg
      className="me-doodle-float-slow absolute top-6 right-4 sm:top-10 sm:right-16 w-20 h-18 sm:w-32 sm:h-28 text-[#ff7612]/[0.2]"
      viewBox="0 0 140 110"
      fill="none"
    >
      <path
        d="M54 34c-14 4-22 15-22 30v18h24V58H42c1-9 6-14 14-17l-2-7zM104 34c-14 4-22 15-22 30v18h24V58H92c1-9 6-14 14-17l-2-7z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>

    {/* Mid-right: Journal & Fountain Pen */}
    <svg
      className="me-doodle-float hidden sm:block absolute bottom-12 right-12 w-32 h-32 text-[#d4a22a]/[0.22]"
      viewBox="0 0 130 130"
      fill="none"
    >
      <rect x="26" y="24" width="60" height="78" rx="8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M40 44h32M40 58h32M40 72h20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M96 34l12 12-26 42-14 4 4-14 24-44z" fill="#ffdb5b" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>

    {/* Bottom-left: Winding Journey Path with Milestone Pins */}
    <svg
      className="me-doodle-float absolute bottom-6 left-2 sm:bottom-8 sm:left-12 w-32 h-24 sm:w-48 sm:h-32 text-[#461711]/[0.13]"
      viewBox="0 0 200 130"
      fill="none"
    >
      <path
        d="M16 104c28-30 56 10 86-22 28-30 50-6 78-44"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />
      <circle cx="16" cy="104" r="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="102" cy="82" r="5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M180 22c-6 0-11 5-11 11 0 8 11 18 11 18s11-10 11-18c0-6-5-11-11-11z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  </DoodleWrap>
);

/* 4. Community (Team, Testimonials, Photo Gallery) — Connected People, Heart Speech Bubble, Voices Soundwave, Camera */
const CommunityDoodles = () => (
  <DoodleWrap>
    <div className="absolute top-20 -right-24 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-[#ff7612]/10 blur-3xl" />
    <div className="absolute bottom-24 -left-24 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-[#ffdb5b]/16 blur-3xl" />

    {/* Top-right: Connected People / Community Circle */}
    <svg
      className="me-doodle-float-slow absolute top-8 right-2 sm:top-12 sm:right-14 w-28 h-28 sm:w-40 sm:h-40 text-[#ff7612]/[0.2]"
      viewBox="0 0 160 160"
      fill="none"
    >
      <circle cx="80" cy="42" r="10" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="42" cy="96" r="10" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="118" cy="96" r="10" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M64 68c4-6 10-9 16-9s12 3 16 9M28 122c3-6 9-9 14-9s11 3 14 9M104 122c3-6 9-9 14-9s11 3 14 9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M69 50L49 85M91 50l20 35M54 98h52"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
    </svg>

    {/* Mid-left: Speech Bubble with Heart (Testimonials) */}
    <svg
      className="me-doodle-float absolute top-[46%] left-2 sm:left-10 w-24 h-24 sm:w-36 sm:h-36 text-[#461711]/[0.13]"
      viewBox="0 0 140 140"
      fill="none"
    >
      <path
        d="M28 42c0-10 8-18 18-18h48c10 0 18 8 18 18v34c0 10-8 18-18 18H62l-20 16V94h-2c-6.6 0-12-5.4-12-12V42z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M70 72s-14-9-14-18a8 8 0 0114-5 8 8 0 0114 5c0 9-14 18-14 18z"
        fill="#ff7612"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>

    {/* Mid-right: Soundwave / Voices */}
    <svg
      className="me-doodle-float-slow hidden sm:block absolute top-[55%] right-10 w-32 h-24 text-[#ff7612]/[0.18]"
      viewBox="0 0 140 90"
      fill="none"
    >
      <path d="M22 45v0M34 32v26M46 22v46M58 34v22M70 16v58M82 30v30M94 38v14M106 45v0" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>

    {/* Bottom-left: Cheerful Sparkle Burst */}
    <svg
      className="me-doodle-float absolute bottom-12 left-4 sm:left-14 w-20 h-20 sm:w-28 sm:h-28 text-[#ff7612]/[0.18]"
      viewBox="0 0 110 110"
      fill="none"
    >
      <path d="M55 18v16M55 76v16M18 55h16M76 55h16M29 29l11 11M70 70l11 11M81 29L70 40M40 70L29 81" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="55" cy="55" r="8" fill="#ffdb5b" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.6" />
    </svg>

    {/* Bottom-right: Polaroid Camera Frame (Photo Gallery) */}
    <svg
      className="me-doodle-float-slow absolute bottom-8 right-3 sm:bottom-12 sm:right-14 w-24 h-24 sm:w-36 sm:h-36 text-[#d4a22a]/[0.24]"
      viewBox="0 0 140 140"
      fill="none"
    >
      <rect x="24" y="42" width="92" height="66" rx="12" stroke="currentColor" strokeWidth="1.7" />
      <path d="M48 42l8-12h28l8 12" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="70" cy="75" r="18" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="70" cy="75" r="8" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="98" cy="56" r="3" fill="currentColor" />
    </svg>
  </DoodleWrap>
);

/* 5. FAQ — Lightbulb, Question Spark, Compass & Chat Bubbles */
const FaqDoodles = () => (
  <DoodleWrap>
    <div className="absolute -bottom-24 left-1/3 w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] rounded-full bg-[#ffdb5b]/15 blur-3xl" />

    {/* Bottom-left: Lightbulb of Clarity */}
    <svg
      className="me-doodle-float-slow absolute bottom-6 left-3 sm:bottom-10 sm:left-14 w-22 h-24 sm:w-32 sm:h-36 text-[#ff7612]/[0.2]"
      viewBox="0 0 130 140"
      fill="none"
    >
      <path
        d="M65 28c-17 0-30 13-30 29 0 11 6 20 15 26 3 2 5 6 5 10v5h20v-5c0-4 2-8 5-10 9-6 15-15 15-26 0-16-13-29-30-29z"
        fill="#ffdb5b"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M55 108h20M58 116h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M65 10v8M24 56h8M98 56h8M36 27l6 6M94 27l-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>

    {/* Top-right: Gentle Question Spark */}
    <svg
      className="me-doodle-float absolute top-6 right-4 sm:top-10 sm:right-14 w-20 h-20 sm:w-28 sm:h-28 text-[#461711]/[0.12]"
      viewBox="0 0 120 120"
      fill="none"
    >
      <path
        d="M46 44c0-9 7-16 16-16s16 7 16 15c0 8-8 11-12 15-3 3-4 6-4 11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="62" cy="84" r="2.5" fill="currentColor" />
      <circle cx="62" cy="58" r="44" stroke="currentColor" strokeWidth="1.4" strokeDasharray="5 6" />
    </svg>

    {/* Bottom-right: Guidance Compass */}
    <svg
      className="me-doodle-float hidden sm:block absolute bottom-10 right-12 w-28 h-28 text-[#d4a22a]/[0.22]"
      viewBox="0 0 120 120"
      fill="none"
    >
      <circle cx="60" cy="60" r="40" stroke="currentColor" strokeWidth="1.7" />
      <path d="M74 46l-10 22-22 10 10-22 22-10z" fill="#ffdb5b" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  </DoodleWrap>
);

/* 6. Contact — Paper Envelope, Warm Horizon Rainbow, Location Pin & Paper Plane */
const ContactDoodles = () => (
  <DoodleWrap>
    <div className="absolute -top-24 -right-24 w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] rounded-full bg-[#ff7612]/10 blur-3xl" />

    {/* Top-right: Postcard / Envelope */}
    <svg
      className="me-doodle-float absolute top-6 right-3 sm:top-10 sm:right-16 w-24 h-20 sm:w-36 sm:h-28 text-[#ff7612]/[0.2]"
      viewBox="0 0 150 115"
      fill="none"
    >
      <rect x="20" y="28" width="110" height="72" rx="10" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M24 34l51 36 51-36M24 94l34-26M126 94L92 68"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>

    {/* Bottom-left: Warm Rainbow / Horizon Wave */}
    <svg
      className="me-doodle-float-slow absolute bottom-6 left-3 sm:bottom-8 sm:left-12 w-24 h-20 sm:w-36 sm:h-28 text-[#461711]/[0.12]"
      viewBox="0 0 150 110"
      fill="none"
    >
      <path d="M20 88a55 55 0 01110 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M36 88a39 39 0 0178 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M52 88a23 23 0 0146 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>

    {/* Bottom-right: Location Pin & Spark */}
    <svg
      className="me-doodle-float hidden sm:block absolute bottom-10 right-14 w-28 h-28 text-[#d4a22a]/[0.24]"
      viewBox="0 0 120 120"
      fill="none"
    >
      <path d="M60 22c-15 0-26 11-26 26 0 19 26 44 26 44s26-25 26-44c0-15-11-26-26-26z" fill="#ffdb5b" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="60" cy="48" r="9" stroke="currentColor" strokeWidth="1.7" />
      <ellipse cx="60" cy="98" rx="22" ry="5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 4" />
    </svg>
  </DoodleWrap>
);

const DOODLE_VARIANTS = {
  about: AboutDoodles,
  programs: ProgramsDoodles,
  story: StoryDoodles,
  community: CommunityDoodles,
  faq: FaqDoodles,
  contact: ContactDoodles,
};

const SectionDoodles = ({ variant }) => {
  const Component = DOODLE_VARIANTS[variant];
  return Component ? <Component /> : null;
};

export default SectionDoodles;
