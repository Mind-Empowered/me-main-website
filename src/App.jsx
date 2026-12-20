import "./App.css";
import { lazy, Suspense, useRef, useState, useEffect } from "react";
import { FaWheelchair, FaArrowUp } from 'react-icons/fa';
import Navbar from "./Navbar";
import {
  Hero,
  VisionMission,
  ProgramsSection,
  Story,
  Team,
  Testimonials,
  Photogallery,
  FAQ,
  Contact,
  DonateModal,
  SponsorModal,
} from "./components";
import SectionDoodles from "./components/SectionDoodles";
import NextSessionBanner from "./components/NextSessionBanner";
import { translations } from "./translations";
import { useLanguage } from "./contexts/LanguageContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProctectedRoute";
import { supabase } from "./services/supabase-client";
import { Toaster } from 'react-hot-toast';
import { VolunteerProfileSkeleton } from "./components/profile/ProfileSkeletons";
import { checkAndSendReminders } from "./services/reminderService";

// Route-level code splitting so the homepage doesn't download admin/auth/calendar bundles
const Register = lazy(() => import("./pages/auth/Registration/Register"));
const Signin = lazy(() => import("./pages/auth/Signin/Signin"));
const ResetPass = lazy(() => import("./pages/auth/ResetPassword/ResetPass"));
const ResetPass_S2 = lazy(() => import("./pages/auth/ResetPassword_S2/ResetPass_S2"));
const VolunteerProfile = lazy(() => import("./pages/VolunteerProfile"));
const AdminLayout = lazy(() => import("./components/adminDashboard/layout/AdminLayout"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const Volunteers = lazy(() => import("./pages/admin/Volunteers"));
const AdminEvents = lazy(() => import("./pages/admin/AdminEvents"));
const AdminProjects = lazy(() => import("./pages/admin/AdminProjects"));
const EventVolunteers = lazy(() => import("./pages/admin/EventVolunteers"));
const NewsLetter = lazy(() => import("./pages/admin/NewsLetter"));
const PhotoGallery = lazy(() => import("./pages/admin/PhtotoGallery"));
const NewEvent = lazy(() => import("./pages/admin/Newevent"));
const NewProject = lazy(() => import("./pages/admin/Newproject"));
const Calendar = lazy(() => import("./pages/admin/Calendar"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));
const ActivityLog = lazy(() => import("./pages/admin/ActivityLog"));
const AdminNotifications = lazy(() => import("./pages/admin/AdminNotifications"));
const NotificationsPage = lazy(() => import("./pages/NotificationsPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const EventDetailsPage = lazy(() => import("./pages/EventDetailsPage"));
const ProjectDetailsPage = lazy(() => import("./pages/ProjectDetailsPage"));

const RouteFallback = () => (
  <div className="flex items-center justify-center min-h-screen bg-[#fdfbf5]">
    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#ff7612]" />
  </div>
);

const FONT_SIZE_KEYS = ['small', 'normal', 'large', 'xlarge'];
const FONT_SIZE_CLASSES = {
  small: 'font-size-small',
  normal: 'font-size-normal',
  large: 'font-size-large',
  xlarge: 'font-size-xlarge',
};

function HomePage() {
  const aboutRef = useRef(null);
  const programsRef = useRef(null);
  const storyRef = useRef(null);
  const teamRef = useRef(null);
  const contactRef = useRef(null);

  const { language, setLanguage } = useLanguage();

  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [isSponsorModalOpen, setIsSponsorModalOpen] = useState(false);
  const [showAccessibilityMenu, setShowAccessibilityMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bgSrc, setBgSrc] = useState('/landing-bg-poster.webp');
  const [siteSettings, setSiteSettings] = useState(null);

  // Complete accessibility settings (persisted)
  const [fontSize, setFontSize] = useState(() => localStorage.getItem('fontSize') || 'normal');
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('highContrast') === 'true');
  const [reducedMotion, setReducedMotion] = useState(() => localStorage.getItem('reducedMotion') === 'true');
  const [readableFont, setReadableFont] = useState(() => localStorage.getItem('readableFont') === 'true');
  const [highlightLinks, setHighlightLinks] = useState(() => localStorage.getItem('highlightLinks') === 'true');
  const [contentScale, setContentScale] = useState(() => parseInt(localStorage.getItem('contentScale'), 10) || 100);
  const [lineHeight, setLineHeight] = useState(() => parseFloat(localStorage.getItem('lineHeight')) || 1.6);
  const [letterSpacing, setLetterSpacing] = useState(() => parseFloat(localStorage.getItem('letterSpacing')) || 0);
  const [wordSpacing, setWordSpacing] = useState(() => parseFloat(localStorage.getItem('wordSpacing')) || 0);
  const [hideImages, setHideImages] = useState(() => localStorage.getItem('hideImages') === 'true');
  const [bigCursor, setBigCursor] = useState(() => localStorage.getItem('bigCursor') === 'true');
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('bgMusicEnabled');
    return saved === null ? true : saved === 'true';
  });

  useEffect(() => {
    const handleCustomChange = (e) => setSoundEnabled(e.detail);
    window.addEventListener('bgMusicChanged', handleCustomChange);
    return () => window.removeEventListener('bgMusicChanged', handleCustomChange);
  }, []);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase
        .schema("me_dataspace")
        .from("site_settings")
        .select("*")
        .eq("id", 1)
        .single();

      if (data) setSiteSettings(data);
    };
    fetchSettings();
  }, []);

  useEffect(() => {
    localStorage.setItem('fontSize', fontSize);
    localStorage.setItem('highContrast', highContrast);
    localStorage.setItem('reducedMotion', reducedMotion);
    localStorage.setItem('readableFont', readableFont);
    localStorage.setItem('highlightLinks', highlightLinks);
    localStorage.setItem('contentScale', contentScale);
    localStorage.setItem('lineHeight', lineHeight);
    localStorage.setItem('letterSpacing', letterSpacing);
    localStorage.setItem('wordSpacing', wordSpacing);
    localStorage.setItem('hideImages', hideImages);
    localStorage.setItem('bigCursor', bigCursor);
    localStorage.setItem('bgMusicEnabled', soundEnabled);
    window.dispatchEvent(new CustomEvent('bgMusicChanged', { detail: soundEnabled }));

    const root = document.documentElement;
    Object.values(FONT_SIZE_CLASSES).forEach((c) => root.classList.remove(c));
    root.classList.add(FONT_SIZE_CLASSES[fontSize]);
    root.classList.toggle('high-contrast', highContrast);
    root.classList.toggle('reduced-motion', reducedMotion);
    root.classList.toggle('readable-font', readableFont);
    root.classList.toggle('highlight-links', highlightLinks);
    root.classList.toggle('hide-images', hideImages);
    root.classList.toggle('big-cursor', bigCursor);

    root.classList.toggle('a11y-line-height', Math.abs(lineHeight - 1.6) > 0.01);
    root.classList.toggle('a11y-letter-spacing', letterSpacing > 0);
    root.classList.toggle('a11y-word-spacing', wordSpacing > 0);
    root.style.setProperty('--line-height', String(lineHeight));
    root.style.setProperty('--letter-spacing', `${letterSpacing}em`);
    root.style.setProperty('--word-spacing', `${wordSpacing}em`);
  }, [fontSize, highContrast, reducedMotion, readableFont, highlightLinks, contentScale, lineHeight, letterSpacing, wordSpacing, hideImages, bigCursor, soundEnabled]);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 24;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Progressively upgrade 84KB poster to animated WebP (skipped for reduced motion)
  useEffect(() => {
    if (reducedMotion) {
      setBgSrc('/landing-bg-poster.webp');
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.src = '/landing-bg.webp';
    img.onload = () => {
      if (!cancelled) setBgSrc('/landing-bg.webp');
    };
    return () => { cancelled = true; };
  }, [reducedMotion]);

  const scrollToSection = (ref) => {
    if (!ref?.current) return;
    const y = ref.current.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const increaseFontSize = () => {
    const idx = FONT_SIZE_KEYS.indexOf(fontSize);
    if (idx < FONT_SIZE_KEYS.length - 1) setFontSize(FONT_SIZE_KEYS[idx + 1]);
  };

  const decreaseFontSize = () => {
    const idx = FONT_SIZE_KEYS.indexOf(fontSize);
    if (idx > 0) setFontSize(FONT_SIZE_KEYS[idx - 1]);
  };

  const increaseContentScale = () => setContentScale((s) => Math.min(s + 10, 150));
  const decreaseContentScale = () => setContentScale((s) => Math.max(s - 10, 80));

  const resetAccessibility = () => {
    setFontSize('normal');
    setHighContrast(false);
    setReducedMotion(false);
    setReadableFont(false);
    setHighlightLinks(false);
    setContentScale(100);
    setLineHeight(1.6);
    setLetterSpacing(0);
    setWordSpacing(0);
    setHideImages(false);
    setBigCursor(false);
    setSoundEnabled(true);
  };

  const navItems = [
    { name: language === 'ml' ? 'ഞങ്ങളെക്കുറിച്ച്' : 'About', ref: aboutRef, key: 'about' },
    { name: language === 'ml' ? 'പദ്ധതികൾ' : 'Programs', ref: programsRef, key: 'programs' },
    { name: translations?.nav?.story?.[language] || 'Story', ref: storyRef, key: 'story' },
    { name: translations?.nav?.team?.[language] || 'Team', ref: teamRef, key: 'team' },
    { name: language === 'ml' ? 'ബന്ധപ്പെടുക' : 'Contact', ref: contactRef, key: 'contact' },
  ];

  const socialLinks = [
    {
      href: siteSettings?.instagram_url || "https://www.instagram.com/mind.empowered/",
      label: "Instagram",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.525c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.25-9.75a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      href: siteSettings?.linkedin_url || "https://www.linkedin.com/company/mind-empowered/",
      label: "LinkedIn",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      href: `mailto:${siteSettings?.email || "Mindempowered2020@gmail.com"}`,
      label: "Email",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M1.75 3h20.5c.966 0 1.75.784 1.75 1.75v14.5A1.75 1.75 0 0122.25 21H1.75A1.75 1.75 0 010 19.25V4.75C0 3.784.784 3 1.75 3zM2.5 4.5v.815l9.5 6.333 9.5-6.333V4.5a.25.25 0 00-.25-.25H2.75a.25.25 0 00-.25.25zM2.5 19.5h19v-12.03l-9.532 6.355a.75.75 0 01-.936 0L2.5 7.47V19.5z" />
        </svg>
      ),
    },
  ];

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setIsLanguageModalOpen(false);
  };

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { borderRadius: '10px', background: '#461711', color: '#fdfbf5' },
        }}
      />

      <div className="min-h-screen bg-[#fdfbf5] isolate text-[#461711]">
        {/* Fixed Hero Background (warm fallback gradient + sunset WebP) */}
        <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#fff3d6] via-[#fde1b0] to-[#f5efe2]">
          <img
            src={bgSrc}
            alt="Mind Empowered sunset meditation background"
            className="w-full h-screen object-cover"
            decoding="async"
            fetchPriority="high"
          />
        </div>

        {/* Clean Navbar */}
        <Navbar
          navItems={navItems}
          scrollToSection={scrollToSection}
          scrolled={scrolled}
          language={language}
          openLanguageModal={() => setIsLanguageModalOpen(true)}
        />

        {/* 1. Hero */}
        <header className="relative h-screen min-h-[580px] max-h-[960px] overflow-hidden">
          <Hero
            language={language}
            openDonateModal={() => setIsDonateModalOpen(true)}
            openVolunteerModal={() => setIsVolunteerModalOpen(true)}
            onExplore={() => scrollToSection(aboutRef)}
          />
        </header>

        {/* Main Content — Warm Alternating Bands with Joyful Affirmation Ribbon & Wave Transitions */}
        <main
          className="relative transition-transform duration-300"
          style={contentScale !== 100 ? { transform: `scale(${contentScale / 100})`, transformOrigin: 'top center' } : undefined}
        >
          {/* Uplifting Marquee Ribbon */}
          <div
            aria-hidden="true"
            className="me-marquee-wrap overflow-hidden bg-[#461711] text-[#fdfbf5] border-y border-[#ffdb5b]/25 py-3 select-none"
          >
            <div className="me-marquee-track text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8 pr-8">
                  <span className="text-[#ffdb5b]">✦</span>
                  <span>{language === 'ml' ? 'മനസ്സുകളെ പ്രകാശിപ്പിക്കുന്നു, ജീവിതങ്ങളെ മാറ്റുന്നു' : 'Illuminating Minds, Transforming Lives'}</span>
                  <span className="text-[#ff7612]">✦</span>
                  <span>{language === 'ml' ? 'ധൃതി മാനസികാരോഗ്യ ഉത്സവം' : 'Dhriti Mental Health Festival'}</span>
                  <span className="text-[#ffdb5b]">✦</span>
                  <span>{language === 'ml' ? 'സ്റ്റാർലെറ്റ് ഹാക്കത്തോൺ' : 'Starlet All-Girls Hackathon'}</span>
                  <span className="text-[#ff7612]">✦</span>
                  <span>{language === 'ml' ? '49 എംപവർമെന്റ് പരിശീലകർ' : '49 Empowerment Coaches'}</span>
                  <span className="text-[#ffdb5b]">✦</span>
                  <span>#MEforYouth</span>
                  <span className="text-[#ff7612]">✦</span>
                  <span>{language === 'ml' ? 'സുരക്ഷിതവും യുവജന നേതൃത്വത്തിലുള്ളതുമായ ഇടം' : 'Safe & Youth-Led Space'}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Next Event / Weekly Session Banner */}
          <NextSessionBanner
            language={language}
            onContactClick={() => scrollToSection(contactRef)}
          />

          {/* 2. About & Impact */}
          <section ref={aboutRef} className="me-section-band bg-gradient-to-b from-[#fdfbf5] to-[#fbf6ea] py-20 lg:py-24 px-5 sm:px-8 lg:px-12 xl:px-16">
            <SectionDoodles variant="about" />
            <div className="relative z-10">
              <VisionMission language={language} />
            </div>
          </section>

          {/* Soft organic wave into Programs */}
          <div aria-hidden="true" className="bg-[#fbf6ea] leading-none">
            <svg className="w-full h-7 sm:h-10 text-[#f5efe2] block" viewBox="0 0 1440 48" preserveAspectRatio="none">
              <path fill="currentColor" d="M0,24 C360,52 1080,-4 1440,24 L1440,48 L0,48 Z" />
            </svg>
          </div>

          {/* 3. Our Programs (Unified: Dhriti + Starlet + Sponsor a Girl + Who Am I + YTP) */}
          <section ref={programsRef} className="me-section-band bg-[#f5efe2] py-20 lg:py-24 px-5 sm:px-8 lg:px-12 xl:px-16">
            <SectionDoodles variant="programs" />
            <div className="relative z-10">
              <ProgramsSection
                language={language}
                onSponsorClick={() => setIsSponsorModalOpen(true)}
              />
            </div>
          </section>

          {/* Soft organic wave into Story */}
          <div aria-hidden="true" className="bg-[#f5efe2] leading-none">
            <svg className="w-full h-7 sm:h-10 text-[#fdfbf5] block" viewBox="0 0 1440 48" preserveAspectRatio="none">
              <path fill="currentColor" d="M0,28 C420,0 1020,54 1440,20 L1440,48 L0,48 Z" />
            </svg>
          </div>

          {/* 4. Our Story */}
          <section ref={storyRef} className="me-section-band bg-gradient-to-b from-[#fdfbf5] to-[#fbf6ea] py-20 lg:py-24 px-5 sm:px-8 lg:px-12 xl:px-16">
            <SectionDoodles variant="story" />
            <div className="relative z-10">
              <Story language={language} />
            </div>
          </section>

          {/* Soft organic wave into Community */}
          <div aria-hidden="true" className="bg-[#fbf6ea] leading-none">
            <svg className="w-full h-7 sm:h-10 text-[#f5efe2] block" viewBox="0 0 1440 48" preserveAspectRatio="none">
              <path fill="currentColor" d="M0,20 C480,52 960,-2 1440,26 L1440,48 L0,48 Z" />
            </svg>
          </div>

          {/* 5. People, Voices & Moments */}
          <section ref={teamRef} className="me-section-band bg-[#f5efe2] py-20 lg:py-24 px-5 sm:px-8 lg:px-12 xl:px-16">
            <SectionDoodles variant="community" />
            <div className="relative z-10 space-y-20 lg:space-y-24">
              <Team language={language} />
              <div className="w-full border-t border-[#eadfce] pt-16 lg:pt-20">
                <Testimonials language={language} />
              </div>
              <div className="w-full border-t border-[#eadfce] pt-16 lg:pt-20">
                <Photogallery language={language} />
              </div>
            </div>
          </section>

          {/* Soft organic wave into FAQ */}
          <div aria-hidden="true" className="bg-[#f5efe2] leading-none">
            <svg className="w-full h-7 sm:h-10 text-[#fdfbf5] block" viewBox="0 0 1440 48" preserveAspectRatio="none">
              <path fill="currentColor" d="M0,26 C380,-4 1060,52 1440,22 L1440,48 L0,48 Z" />
            </svg>
          </div>

          {/* 6. FAQ & Contact */}
          <section className="me-section-band bg-gradient-to-b from-[#fdfbf5] to-[#fbf6ea] py-20 lg:py-24 px-5 sm:px-8 lg:px-12 xl:px-16">
            <SectionDoodles variant="faq" />
            <div className="relative z-10">
              <FAQ language={language} onContactClick={() => scrollToSection(contactRef)} />
            </div>
          </section>

          {/* Soft organic wave into Contact */}
          <div aria-hidden="true" className="bg-[#fbf6ea] leading-none">
            <svg className="w-full h-7 sm:h-10 text-[#f5efe2] block" viewBox="0 0 1440 48" preserveAspectRatio="none">
              <path fill="currentColor" d="M0,22 C440,50 1000,-4 1440,26 L1440,48 L0,48 Z" />
            </svg>
          </div>

          <section ref={contactRef} className="me-section-band bg-[#f5efe2] py-20 lg:py-24 px-5 sm:px-8 lg:px-12 xl:px-16">
            <SectionDoodles variant="contact" />
            <div className="relative z-10">
              <Contact language={language} siteSettings={siteSettings} />
            </div>
          </section>
        </main>

        {/* Grounded Espresso Footer */}
        <footer className="bg-[#461711] text-[#fdfbf5]">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 bg-white rounded-full p-0.5 overflow-hidden flex-shrink-0">
                  <img
                    src="/brand/logo.jpeg"
                    alt="Mind Empowered Logo"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold leading-tight">Mind Empowered</h3>
                  <p className="text-xs text-[#ffdb5b] font-medium tracking-wide">#MEforYouth</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => scrollToSection(item.ref)}
                    className="text-sm text-[#fdfbf5]/75 hover:text-[#ffdb5b] transition-colors"
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === 'Email' ? undefined : '_blank'}
                    rel={social.label === 'Email' ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-[#fdfbf5]/10 text-[#fdfbf5] hover:bg-[#ff7612] flex items-center justify-center transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#fdfbf5]/12 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#fdfbf5]/55">
              <p>
                {language === 'ml'
                  ? `© ${new Date().getFullYear()} മൈൻഡ് എംപവേർഡ്. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.`
                  : `© ${new Date().getFullYear()} Mind Empowered. All rights reserved.`}
              </p>
              <p className={language === 'ml' ? 'font-ml' : ''}>
                {language === 'ml'
                  ? 'മനസ്സുകളെ പ്രകാശിപ്പിക്കുന്നു, ജീവിതങ്ങളെ മാറ്റുന്നു.'
                  : 'Illuminating minds, transforming lives.'}
              </p>
            </div>
          </div>
        </footer>

        {/* Floating Accessibility Control (all options 100% functional) */}
        {showAccessibilityMenu && (
          <div className="me-modal-panel fixed left-4 bottom-20 w-[calc(100vw-2rem)] max-w-[320px] max-h-[75vh] overflow-y-auto bg-white rounded-[20px] shadow-2xl border border-[#eadfce] p-4 z-40">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#f0e7d8]">
              <h3 className={`text-sm font-bold text-[#461711] ${language === 'ml' ? 'font-ml' : ''}`}>
                {translations.accessibility.title[language]}
              </h3>
              <button
                type="button"
                onClick={() => setShowAccessibilityMenu(false)}
                aria-label="Close accessibility menu"
                className="text-[#6f544b] hover:text-[#461711] p-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className={`space-y-2.5 text-sm ${language === 'ml' ? 'font-ml' : ''}`}>
              {/* Font Size */}
              <div className="flex items-center justify-between">
                <span className="text-[#5a4038]">{translations.accessibility.fontSize[language]}</span>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={decreaseFontSize} aria-label="Decrease font size" className="px-2 py-0.5 text-xs bg-[#f5efe2] rounded font-bold hover:bg-[#eadfce]">A-</button>
                  <span className="text-[11px] font-semibold w-12 text-center capitalize text-[#6f544b]">{fontSize}</span>
                  <button type="button" onClick={increaseFontSize} aria-label="Increase font size" className="px-2 py-0.5 text-xs bg-[#f5efe2] rounded font-bold hover:bg-[#eadfce]">A+</button>
                </div>
              </div>

              {/* Boolean Toggles */}
              {[
                { label: translations.accessibility.highContrast[language], value: highContrast, toggle: () => setHighContrast((v) => !v) },
                { label: translations.accessibility.reducedMotion[language], value: reducedMotion, toggle: () => setReducedMotion((v) => !v) },
                { label: translations.accessibility.dyslexiaFriendly[language], value: readableFont, toggle: () => setReadableFont((v) => !v) },
                { label: translations.accessibility.highlightLinks[language], value: highlightLinks, toggle: () => setHighlightLinks((v) => !v) },
                { label: translations.accessibility.backgroundMusic[language], value: soundEnabled, toggle: () => setSoundEnabled((v) => !v) },
                { label: translations.accessibility.hideImages[language], value: hideImages, toggle: () => setHideImages((v) => !v) },
                { label: translations.accessibility.bigCursor[language], value: bigCursor, toggle: () => setBigCursor((v) => !v) },
              ].map((opt) => (
                <div key={opt.label} className="flex items-center justify-between">
                  <span className="text-[#5a4038]">{opt.label}</span>
                  <button
                    type="button"
                    aria-pressed={opt.value}
                    onClick={opt.toggle}
                    className={`px-2.5 py-1 text-[11px] rounded-md font-bold w-12 text-center transition-colors ${
                      opt.value ? 'bg-[#ff7612] text-white' : 'bg-[#f5efe2] text-[#461711]'
                    }`}
                  >
                    {opt.value ? translations.nav.on[language] : translations.nav.off[language]}
                  </button>
                </div>
              ))}

              {/* Spacing Sliders */}
              <div className="pt-1 border-t border-[#f0e7d8] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="a11y-lineHeight" className="text-xs text-[#5a4038]">{translations.accessibility.lineHeight[language]}</label>
                  <div className="flex items-center gap-2">
                    <input
                      id="a11y-lineHeight"
                      type="range"
                      min="1.2"
                      max="2.5"
                      step="0.1"
                      value={lineHeight}
                      onChange={(e) => setLineHeight(parseFloat(e.target.value))}
                      className="w-20 accent-[#ff7612]"
                    />
                    <span className="text-[11px] font-semibold text-[#6f544b] w-8 text-right tabular-nums">{lineHeight.toFixed(1)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="a11y-letterSpacing" className="text-xs text-[#5a4038]">{translations.accessibility.letterSpacing[language]}</label>
                  <div className="flex items-center gap-2">
                    <input
                      id="a11y-letterSpacing"
                      type="range"
                      min="0"
                      max="0.2"
                      step="0.01"
                      value={letterSpacing}
                      onChange={(e) => setLetterSpacing(parseFloat(e.target.value))}
                      className="w-20 accent-[#ff7612]"
                    />
                    <span className="text-[11px] font-semibold text-[#6f544b] w-8 text-right tabular-nums">{letterSpacing.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="a11y-wordSpacing" className="text-xs text-[#5a4038]">{translations.accessibility.wordSpacing[language]}</label>
                  <div className="flex items-center gap-2">
                    <input
                      id="a11y-wordSpacing"
                      type="range"
                      min="0"
                      max="0.5"
                      step="0.05"
                      value={wordSpacing}
                      onChange={(e) => setWordSpacing(parseFloat(e.target.value))}
                      className="w-20 accent-[#ff7612]"
                    />
                    <span className="text-[11px] font-semibold text-[#6f544b] w-8 text-right tabular-nums">{wordSpacing.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Content Scale */}
              <div className="flex items-center justify-between pt-1 border-t border-[#f0e7d8]">
                <span className="text-[#5a4038]">{translations.accessibility.contentScale[language]}</span>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={decreaseContentScale} aria-label="Decrease content scale" className="px-2 py-0.5 text-xs bg-[#f5efe2] rounded font-bold hover:bg-[#eadfce]">-</button>
                  <span className="text-[11px] font-semibold w-12 text-center text-[#6f544b] tabular-nums">{contentScale}%</span>
                  <button type="button" onClick={increaseContentScale} aria-label="Increase content scale" className="px-2 py-0.5 text-xs bg-[#f5efe2] rounded font-bold hover:bg-[#eadfce]">+</button>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAccessibility}
                className="w-full mt-2 py-1.5 text-xs font-semibold text-[#461711] bg-[#f5efe2] hover:bg-[#eadfce] rounded-lg transition-colors"
              >
                {translations.accessibility.resetAll[language]}
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowAccessibilityMenu((v) => !v)}
          aria-label="Open Accessibility Menu"
          aria-expanded={showAccessibilityMenu}
          className="fixed bottom-4 left-4 z-40 w-11 h-11 rounded-full bg-white text-[#461711] border border-[#eadfce] shadow-md hover:border-[#ff7612] hover:text-[#ff7612] flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[#ff7612]"
        >
          <FaWheelchair className="w-5 h-5" />
        </button>

        {scrolled && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
            aria-label="Back to Top"
            className="fixed bottom-4 right-4 z-40 w-11 h-11 rounded-full bg-[#461711] text-white shadow-md hover:bg-[#ff7612] flex items-center justify-center transition-colors"
          >
            <FaArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Language Selection Modal */}
        {isLanguageModalOpen && (
          <div
            className="me-modal-backdrop fixed inset-0 bg-[#2f0f0b]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsLanguageModalOpen(false)}
          >
            <div
              className="me-modal-panel bg-[#fdfbf5] rounded-[20px] shadow-2xl border border-[#eadfce] overflow-hidden w-full max-w-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-[3px] w-full bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612]" />
              <div className="p-6">
              <h3 className={`${language === 'ml' ? 'font-ml' : 'font-display'} text-xl font-bold text-[#461711] mb-4 text-center`}>
                {language === 'ml' ? 'ഭാഷ തിരഞ്ഞെടുക്കുക' : 'Choose a Language'}
              </h3>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handleLanguageSelect('en')}
                  className={`w-full text-left px-4 py-3 rounded-xl font-semibold border transition-colors ${
                    language === 'en'
                      ? 'bg-[#ff7612] text-white border-[#ff7612]'
                      : 'bg-white text-[#461711] border-[#eadfce] hover:border-[#ff7612]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageSelect('ml')}
                  className={`w-full text-left px-4 py-3 rounded-xl font-semibold border transition-colors ${
                    language === 'ml'
                      ? 'bg-[#ff7612] text-white border-[#ff7612]'
                      : 'bg-white text-[#461711] border-[#eadfce] hover:border-[#ff7612]'
                  }`}
                  style={{ fontFamily: 'Manjari, sans-serif' }}
                >
                  മലയാളം
                </button>
              </div>
              </div>
            </div>
          </div>
        )}

        <DonateModal
          isOpen={isDonateModalOpen}
          onClose={() => setIsDonateModalOpen(false)}
          language={language}
        />

        <SponsorModal
          isOpen={isSponsorModalOpen}
          onClose={() => setIsSponsorModalOpen(false)}
          language={language}
        />

        {/* Volunteer Modal */}
        {isVolunteerModalOpen && (
          <div
            className="me-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#2f0f0b]/70 backdrop-blur-sm"
            onClick={() => setIsVolunteerModalOpen(false)}
          >
            <div
              className="me-modal-panel relative w-full max-w-4xl h-[90vh] bg-white rounded-[20px] shadow-2xl overflow-hidden border border-[#eadfce] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-[3px] w-full bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612] flex-shrink-0" />
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#eadfce] bg-[#fdfbf5]">
                <div>
                  <h3 className={`${language === 'ml' ? 'font-ml' : 'font-display'} text-xl font-bold text-[#461711]`}>
                    {language === 'ml' ? 'ME-യോടൊപ്പം സന്നദ്ധസേവനം ചെയ്യൂ' : 'Volunteer with ME'}
                  </h3>
                  <p className={`text-xs text-[#ff7612] font-medium ${language === 'ml' ? 'font-ml' : ''}`}>
                    {language === 'ml' ? 'യുവാക്കളെ ശാക്തീകരിക്കാനുള്ള ഞങ്ങളുടെ ദൗത്യത്തിൽ പങ്കുചേരൂ' : 'Join our mission to empower youth'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVolunteerModalOpen(false)}
                  aria-label="Close volunteer form"
                  className="p-2 text-[#6f544b] hover:text-[#461711] hover:bg-[#f5efe2] rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="flex-1 bg-[#fdfbf5]">
                <iframe
                  src="https://docs.google.com/forms/d/e/1FAIpQLSd8lofeaLC0XkkXRCC_fFbKYBL4F1uxhptyyUsa1tIUBEVQMQ/viewform?embedded=true"
                  className="w-full h-full border-none"
                  title="Volunteer Form"
                >
                  Loading…
                </iframe>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function GlobalAudio() {
  const audioRef = useRef(null);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('bgMusicEnabled');
    return saved === null ? true : saved === 'true';
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('bgMusicEnabled');
      setSoundEnabled(saved === null ? true : saved === 'true');
    };
    const handleCustomChange = (e) => setSoundEnabled(e.detail);

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('bgMusicChanged', handleCustomChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('bgMusicChanged', handleCustomChange);
    };
  }, []);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    audioEl.muted = !soundEnabled;

    const handleFirstInteraction = () => {
      audioEl.play().catch(() => {});
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
    };

    if (soundEnabled) {
      audioEl.play().catch(() => {});
      window.addEventListener('click', handleFirstInteraction, true);
      window.addEventListener('keydown', handleFirstInteraction, true);
      window.addEventListener('touchstart', handleFirstInteraction, true);
    }

    return () => {
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
    };
  }, [soundEnabled]);

  useEffect(() => {
    const handleMediaPlay = (e) => {
      if (e.target.tagName === 'VIDEO' && audioRef.current) {
        audioRef.current.pause();
      }
    };
    const handleMediaPause = (e) => {
      if (e.target.tagName === 'VIDEO' && audioRef.current && soundEnabled) {
        audioRef.current.play().catch(() => {});
      }
    };
    document.addEventListener('play', handleMediaPlay, true);
    document.addEventListener('pause', handleMediaPause, true);
    document.addEventListener('ended', handleMediaPause, true);
    return () => {
      document.removeEventListener('play', handleMediaPlay, true);
      document.removeEventListener('pause', handleMediaPause, true);
      document.removeEventListener('ended', handleMediaPause, true);
    };
  }, [soundEnabled]);

  return (
    <audio
      ref={audioRef}
      src="/MeSong.mpeg"
      autoPlay
      loop
      muted={!soundEnabled}
      preload="auto"
    />
  );
}

function App() {
  useEffect(() => {
    checkAndSendReminders();
  }, []);

  return (
    <BrowserRouter>
      <GlobalAudio />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/reset-password" element={<ResetPass />} />
          <Route path="/reset-password-step2" element={<ResetPass_S2 />} />
          <Route path="/volunteer-profile" element={<ProtectedRoute allowedRoles={["VOLUNTEER"]} fallback={<VolunteerProfileSkeleton />}><VolunteerProfile /></ProtectedRoute>} />
          <Route path="/event/:id" element={<ProtectedRoute allowedRoles={["VOLUNTEER"]} fallback={<RouteFallback />}><EventDetailsPage /></ProtectedRoute>} />
          <Route path="/project/:id" element={<ProtectedRoute allowedRoles={["VOLUNTEER"]} fallback={<RouteFallback />}><ProjectDetailsPage /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute allowedRoles={["VOLUNTEER"]} fallback={<RouteFallback />}><NotificationsPage /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="volunteers" element={<Volunteers />} />
            <Route path="events" element={<AdminEvents />} />
            <Route path="events/:id/volunteers" element={<EventVolunteers />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="newsletter" element={<NewsLetter />} />
            <Route path="photogallery" element={<PhotoGallery />} />
            <Route path="newevent" element={<NewEvent />} />
            <Route path="newproject" element={<NewProject />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="activity" element={<ActivityLog />} />
            <Route path="notifications" element={<AdminNotifications />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
