import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from './services/supabase-client';
import { ROLE_HOME_PATHS, resolveUserRole } from './services/authRoles';
import CalendarPopup from './components/CalendarPopup';
import NewsletterPopup from './components/NewsletterPopup';
import {
  fetchUnreadCount,
  subscribeToNotifications,
  unsubscribeFromNotifications,
} from './services/notificationService';

const NavLink = ({ item, scrollToSection, scrolled, isMobile = false }) => {
  const desktopClasses = `me-nav-link relative font-semibold text-[13px] tracking-wide transition-colors duration-200 py-2 px-3 rounded-lg ${
    scrolled
      ? 'text-[#461711]/80 hover:text-[#461711]'
      : 'text-white/90 hover:text-white'
  }`;

  const mobileClasses =
    'block w-full text-left px-4 py-3 text-[#461711] rounded-xl font-semibold text-base transition-colors hover:bg-[#f5efe2] hover:text-[#ff7612]';

  return (
    <button
      onClick={() => (item.onClick ? item.onClick() : scrollToSection(item.ref))}
      className={isMobile ? mobileClasses : desktopClasses}
    >
      {item.name}
    </button>
  );
};

const Navbar = ({
  navItems,
  scrollToSection,
  scrolled,
  language,
  openLanguageModal,
}) => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [dashboardPath, setDashboardPath] = React.useState(null);
  const [profileUser, setProfileUser] = React.useState(null);
  const [profileRole, setProfileRole] = React.useState(null);
  const [isProfilePopupOpen, setIsProfilePopupOpen] = React.useState(false);
  const [unreadCount, setUnreadCount] = React.useState(0);
  const [authLoading, setAuthLoading] = React.useState(true);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const profilePopupRef = React.useRef(null);
  const profileButtonRef = React.useRef(null);
  const notificationChannelRef = React.useRef(null);

  const handleScrollToSection = (ref) => {
    scrollToSection(ref);
    setIsMobileMenuOpen(false);
  };

  React.useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  React.useEffect(() => {
    let mounted = true;
    let currentCheckId = 0;

    const applySession = async (session) => {
      currentCheckId++;
      const checkId = currentCheckId;

      try {
        if (!session?.user) {
          if (mounted && checkId === currentCheckId) {
            setDashboardPath(null);
            setProfileUser(null);
            setProfileRole(null);
            setIsProfilePopupOpen(false);
            setUnreadCount(0);
          }
          return;
        }

        const role = await resolveUserRole(session.user);
        const nextPath = ROLE_HOME_PATHS[role] || '/signin';

        if (mounted && checkId === currentCheckId) {
          setDashboardPath(nextPath);
          setProfileUser(session.user);
          setProfileRole(role);

          if (role === 'VOLUNTEER' && session.user.email) {
            fetchUnreadCount(session.user.email)
              .then((count) => {
                if (mounted && checkId === currentCheckId) setUnreadCount(count);
              })
              .catch((err) => console.error('Error fetching unread count:', err));

            if (notificationChannelRef.current) {
              unsubscribeFromNotifications(notificationChannelRef.current);
            }

            try {
              notificationChannelRef.current = subscribeToNotifications((newNotification) => {
                if (
                  newNotification.target === 'all' ||
                  newNotification.target === session.user.email
                ) {
                  setUnreadCount((prev) => prev + 1);
                }
              });
            } catch (realtimeErr) {
              console.error('Realtime subscription failed:', realtimeErr);
            }
          } else {
            setUnreadCount(0);
          }
        }
      } catch (err) {
        console.error('Error in applySession:', err);
      } finally {
        if (mounted && checkId === currentCheckId) {
          setAuthLoading(false);
        }
      }
    };

    const initializeAuthState = async () => {
      const { data } = await supabase.auth.getSession();
      await applySession(data?.session || null);
    };

    initializeAuthState();

    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'INITIAL_SESSION') return;
      await applySession(session);
    });

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
      if (notificationChannelRef.current) {
        unsubscribeFromNotifications(notificationChannelRef.current);
        notificationChannelRef.current = null;
      }
    };
  }, []);

  React.useEffect(() => {
    if (!isProfilePopupOpen) return;

    const handlePointerDown = (event) => {
      if (
        profilePopupRef.current?.contains(event.target) ||
        profileButtonRef.current?.contains(event.target)
      ) {
        return;
      }
      setIsProfilePopupOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isProfilePopupOpen]);

  const handleLogout = async () => {
    setIsProfilePopupOpen(false);
    setIsMobileMenuOpen(false);
    await supabase.auth.signOut();
    setDashboardPath(null);
    setProfileUser(null);
    setProfileRole(null);
    navigate('/', { replace: true });
  };

  const profileName =
    profileUser?.user_metadata?.full_name ||
    profileUser?.user_metadata?.name ||
    profileUser?.user_metadata?.display_name ||
    profileUser?.email?.split('@')[0] ||
    'Member';
  const profileEmail = profileUser?.email || '';
  const profileInitials =
    profileName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || 'ME';
  const profileRoleLabel = profileRole ? profileRole.toLowerCase() : 'member';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#fdfbf5]/95 backdrop-blur-md border-b border-[#eadfce] shadow-[0_6px_24px_-12px_rgba(70,23,17,0.14)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="w-full flex items-center justify-between h-[72px] px-5 sm:px-8 lg:px-12 xl:px-16 gap-4">
        {/* Brand */}
        <button
          type="button"
          className="flex items-center gap-3 flex-shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612] rounded-xl pr-2"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="h-10 w-10 bg-white rounded-full p-0.5 shadow-sm overflow-hidden ring-1 ring-[#ff7612]/25 flex-shrink-0">
            <img
              src="/brand/logo.jpeg"
              alt="Mind Empowered Logo"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="leading-tight">
            <span
              className={`font-display block text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                scrolled ? 'text-[#461711]' : 'text-white'
              }`}
            >
              Mind Empowered
            </span>
            <span
              className={`block text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                scrolled ? 'text-[#ff7612]' : 'text-[#ffdb5b]'
              }`}
            >
              #MEforYouth
            </span>
          </div>
        </button>

        {/* Center nav links */}
        <div
          className={`hidden lg:flex items-center gap-1 transition-all duration-300 ${
            scrolled
              ? ''
              : 'bg-[#461711]/55 backdrop-blur-sm px-2 py-1 rounded-full border border-[#fdfbf5]/15'
          }`}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              item={item}
              scrollToSection={handleScrollToSection}
              scrolled={scrolled}
            />
          ))}
        </div>

        {/* Right utility & auth actions */}
        <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
          <div
            className={`flex items-center gap-1 pr-2 mr-1 border-r ${
              scrolled ? 'border-[#eadfce]' : 'border-white/20'
            }`}
          >
            <CalendarPopup language={language} scrolled={scrolled} />
            <NewsletterPopup scrolled={scrolled} />
            {openLanguageModal && (
              <button
                type="button"
                onClick={openLanguageModal}
                aria-label="Change language"
                className={`h-9 px-2.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  scrolled
                    ? 'text-[#461711]/80 hover:text-[#ff7612] hover:bg-[#ff7612]/8'
                    : 'text-white/90 hover:text-[#ffdb5b] hover:bg-white/10'
                }`}
              >
                {language === 'en' ? 'ML' : 'EN'}
              </button>
            )}
          </div>

          {profileUser && profileRole === 'VOLUNTEER' && (
            <button
              onClick={() => navigate('/notifications')}
              aria-label="View notifications"
              className={`relative flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                scrolled
                  ? 'text-[#461711] hover:bg-[#ff7612]/10 hover:text-[#ff7612]'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff7612] text-white text-[10px] font-bold">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </button>
          )}

          {authLoading ? (
            <div className="w-[132px] h-9" />
          ) : profileUser ? (
            <div
              className="relative"
              onMouseEnter={() => setIsProfilePopupOpen(true)}
              onMouseLeave={() => setIsProfilePopupOpen(false)}
            >
              <button
                ref={profileButtonRef}
                onClick={() => navigate(dashboardPath || '/signin')}
                aria-label="Open profile menu"
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  scrolled
                    ? 'bg-[#461711] text-white hover:bg-[#ff7612]'
                    : 'bg-[#ffdb5b] text-[#461711] hover:bg-white'
                }`}
              >
                {profileInitials}
              </button>

              {isProfilePopupOpen && (
                <div
                  ref={profilePopupRef}
                  className="absolute right-0 top-full z-[80] mt-2 w-72 overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-[0_24px_60px_-16px_rgba(70,23,17,0.28)]"
                >
                  <div className="bg-[#461711] px-5 py-4 text-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff7612] text-sm font-bold text-white">
                        {profileInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold">{profileName}</p>
                        <p className="truncate text-[11px] uppercase tracking-wider text-[#ffdb5b]">
                          {profileRoleLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 px-5 py-4 text-[#461711]">
                    <p className="break-all text-xs text-[#6f544b]">{profileEmail}</p>
                    <div className="flex flex-col gap-2 pt-1">
                      <button
                        onClick={() => {
                          navigate(dashboardPath || '/signin');
                          setIsProfilePopupOpen(false);
                        }}
                        className="w-full px-4 py-2 text-xs font-semibold rounded-lg bg-[#f5efe2] text-[#461711] hover:bg-[#ff7612] hover:text-white transition-colors"
                      >
                        Go to Dashboard
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-xs font-semibold rounded-lg text-[#b33224] hover:bg-[#b33224]/10 transition-colors"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/signin"
                className={`px-3.5 py-2 rounded-lg font-semibold text-[13px] transition-colors ${
                  scrolled
                    ? 'text-[#461711] hover:text-[#ff7612]'
                    : 'text-white hover:text-[#ffdb5b]'
                }`}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="me-btn-primary px-4 py-2 text-[13px]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-1">
          {openLanguageModal && (
            <button
              type="button"
              onClick={openLanguageModal}
              aria-label="Change language"
              className={`h-9 px-2.5 rounded-lg text-xs font-semibold ${
                scrolled ? 'text-[#461711]' : 'text-white'
              }`}
            >
              {language === 'en' ? 'ML' : 'EN'}
            </button>
          )}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`inline-flex items-center justify-center p-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612] ${
              scrolled ? 'text-[#461711] hover:bg-[#f5efe2]' : 'text-white hover:bg-white/10'
            }`}
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Subtle warm scroll progress indicator */}
      {scrolled && (
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#eadfce]/40">
          <div
            className="h-full bg-gradient-to-r from-[#ff7612] to-[#ffdb5b] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      )}

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden mx-4 mb-4 bg-[#fdfbf5] border border-[#eadfce] rounded-2xl shadow-[0_24px_50px_-12px_rgba(70,23,17,0.22)] overflow-hidden"
        >
          <div className="p-4 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                item={{
                  ...item,
                  onClick: item.onClick
                    ? () => {
                        item.onClick();
                        setIsMobileMenuOpen(false);
                      }
                    : undefined,
                }}
                scrollToSection={handleScrollToSection}
                scrolled={scrolled}
                isMobile
              />
            ))}

            <div className="border-t border-[#eadfce] pt-3 mt-3 space-y-1">
              <button
                onClick={() => document.querySelector('[aria-label="Event Calendar"]')?.click()}
                className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-[#461711] rounded-xl font-medium text-sm hover:bg-[#f5efe2]"
              >
                <svg className="w-5 h-5 text-[#ff7612]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>{language === 'en' ? 'Event Calendar' : 'ഇവന്റ് കലണ്ടർ'}</span>
              </button>

              <button
                onClick={() => document.querySelector('[aria-label="Newsletter updates"]')?.click()}
                className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-[#461711] rounded-xl font-medium text-sm hover:bg-[#f5efe2]"
              >
                <svg className="w-5 h-5 text-[#ff7612]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 5h-14a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2zm0 0l-7 5-7-5"
                  />
                </svg>
                <span>{language === 'en' ? 'Newsletter' : 'വാർത്താക്കുറിപ്പ്'}</span>
              </button>

              {profileUser && profileRole === 'VOLUNTEER' && (
                <button
                  onClick={() => {
                    navigate('/notifications');
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-[#461711] rounded-xl font-medium text-sm hover:bg-[#f5efe2]"
                >
                  <span>Notifications</span>
                  {unreadCount > 0 && (
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-[#ff7612] text-white font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>
              )}
            </div>

            <div className="pt-3 mt-2 border-t border-[#eadfce]">
              {profileUser ? (
                <div className="flex items-center justify-between gap-3">
                  <Link
                    to={dashboardPath || '/signin'}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex-1 text-center px-4 py-2.5 rounded-xl bg-[#461711] text-white text-sm font-semibold"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2.5 rounded-xl border border-[#eadfce] text-[#461711] text-sm font-semibold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/signin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-center px-4 py-2.5 rounded-xl border border-[#461711]/20 text-[#461711] text-sm font-semibold"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-center px-4 py-2.5 rounded-xl bg-[#ff7612] text-white text-sm font-semibold"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
