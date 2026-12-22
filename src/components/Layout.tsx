import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  COMPANY_INFO,
  CONTACT_DETAILS,
  formatCopyrightYear,
  LEGAL_LINKS,
  ROUTES,
  SERVICES,
  type RoutePath,
} from '../data/siteContent';
import { PageBackgroundPattern } from './GeometricPattern';
import { useFirebase } from '../contexts/FirebaseContext';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (to: string) => void;
  children: React.ReactNode;
}

const LEFT_NAV_PATHS: RoutePath[] = ['/', '/about', '/services', '/projects'];
const RIGHT_NAV_PATHS: RoutePath[] = ['/our-process', '/team'];

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const { contactSettings } = useFirebase();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentYear, setCurrentYear] = useState<number>(() =>
    new Date().getFullYear()
  );
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Automatic year-changing system: checks immediately on tab focus and schedules a midnight rollover update
  useEffect(() => {
    const syncYear = () => {
      const nowYear = new Date().getFullYear();
      setCurrentYear((prev) => (prev === nowYear ? prev : nowYear));
    };

    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      1
    );
    const msUntilMidnight = nextMidnight.getTime() - now.getTime();
    const midnightTimer = window.setTimeout(syncYear, msUntilMidnight);
    window.addEventListener('focus', syncYear);
    document.addEventListener('visibilitychange', syncYear);

    return () => {
      window.clearTimeout(midnightTimer);
      window.removeEventListener('focus', syncYear);
      document.removeEventListener('visibilitychange', syncYear);
    };
  }, [currentYear]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  // Close mobile menu automatically when viewport grows to desktop width
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };
    if (mediaQuery.matches && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
    mediaQuery.addEventListener('change', handleResize);
    return () => mediaQuery.removeEventListener('change', handleResize);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    to: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(to);
  };

  const leftRoutes = ROUTES.filter((r) => LEFT_NAV_PATHS.includes(r.path));
  const rightRoutes = ROUTES.filter((r) => RIGHT_NAV_PATHS.includes(r.path));

  const liveEmail = contactSettings?.email || CONTACT_DETAILS.email || '';
  const livePhone = contactSettings?.phone || CONTACT_DETAILS.phone || '';
  const liveLocation =
    contactSettings?.location || CONTACT_DETAILS.location || '';
  const liveSocials: { label: string; href: string }[] = [
    ...(contactSettings?.linkedinUrl
      ? [{ label: 'LinkedIn', href: contactSettings.linkedinUrl }]
      : []),
    ...(contactSettings?.githubUrl
      ? [{ label: 'GitHub', href: contactSettings.githubUrl }]
      : []),
    ...(contactSettings?.xUrl
      ? [{ label: 'X (Twitter)', href: contactSettings.xUrl }]
      : []),
  ];
  const socialLinks =
    liveSocials.length > 0 ? liveSocials : CONTACT_DETAILS.socialLinks;

  const hasContactDetails =
    Boolean(liveEmail) ||
    Boolean(livePhone) ||
    Boolean(liveLocation) ||
    socialLinks.length > 0;

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip bg-[#F8F9FC] text-[#101A2C]">
      {/* Skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#101A2C] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Signature Centered-Wordmark Studio Header (no fixed children inside backdrop-blur!) */}
      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-white/95 backdrop-blur-md'
            : 'bg-[#F8F9FC]/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="h-[74px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4 border-b border-[#D8DFEC]">
            {/* Left nav links (desktop) */}
            <nav
              aria-label="Primary navigation left"
              className="hidden lg:flex items-center gap-5 xl:gap-6 min-w-0"
            >
              {leftRoutes.map((route) => {
                const isActive = currentPath === route.path;
                return (
                  <a
                    key={route.path}
                    href={route.path}
                    onClick={(e) => handleLinkClick(e, route.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-underline text-[13.5px] xl:text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                      isActive
                        ? 'text-[#101A2C] font-semibold'
                        : 'text-[#667085] hover:text-[#101A2C]'
                    }`}
                  >
                    {route.label}
                  </a>
                );
              })}
            </nav>

            {/* Brand Wordmark (left on mobile/tablet, centered on desktop) */}
            <div className="flex lg:justify-center shrink-0">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="font-display font-bold text-[21px] sm:text-[22px] tracking-[-0.035em] text-[#101A2C] whitespace-nowrap shrink-0 hover:text-[#20B486] transition-colors py-1"
                aria-label="SOLVLABS home"
              >
                {COMPANY_INFO.name}
              </a>
            </div>

            {/* Right nav links + Outlined pill CTA + Mobile Menu Trigger */}
            <div className="flex items-center justify-end gap-3 lg:gap-4 xl:gap-5 shrink-0">
              <nav
                aria-label="Primary navigation right"
                className="hidden lg:flex items-center gap-5 xl:gap-6"
              >
                {rightRoutes.map((route) => {
                  const isActive = currentPath === route.path;
                  return (
                    <a
                      key={route.path}
                      href={route.path}
                      onClick={(e) => handleLinkClick(e, route.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`nav-underline text-[13.5px] xl:text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                        isActive
                          ? 'text-[#101A2C] font-semibold'
                          : 'text-[#667085] hover:text-[#101A2C]'
                      }`}
                    >
                      {route.label}
                    </a>
                  );
                })}
              </nav>

              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                aria-current={currentPath === '/contact' ? 'page' : undefined}
                className={`hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] text-[13.5px] xl:text-sm font-semibold px-4 xl:px-4.5 py-2 min-h-[40px] whitespace-nowrap shrink-0 transition-colors ${
                  currentPath === '/contact'
                    ? 'border-[#20B486] bg-[#20B486] text-[#101A2C]'
                    : 'border-[#20B486] bg-white hover:bg-[#20B486] text-[#101A2C] hover:border-[#101A2C]'
                }`}
              >
                Discuss a Project
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden relative z-50 inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-[#101A2C] bg-white text-[#101A2C] hover:border-[#20B486] hover:text-[#20B486] active:scale-95 transition-all cursor-pointer touch-manipulation shrink-0"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Menu Drawer (rendered OUTSIDE header to avoid backdrop-blur fixed-positioning bug) */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-x-0 top-[74px] bottom-0 z-40 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          {/* Tap-to-close backdrop */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => {
              setMobileMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
            className="fixed inset-0 top-[74px] bg-[#101A2C]/35 backdrop-blur-[2px] cursor-default"
          />

          <div
            id="mobile-navigation"
            className="relative z-10 w-full max-h-[calc(100dvh-74px)] bg-[#F8F9FC] border-b border-[#D8DFEC] overflow-y-auto overflow-x-hidden shadow-2xl"
          >
            <nav
              aria-label="Mobile navigation"
              className="relative z-10 px-4 sm:px-8 py-5 flex flex-col gap-2"
            >
              {ROUTES.map((route) => {
                const isActive = currentPath === route.path;
                return (
                  <a
                    key={route.path}
                    href={route.path}
                    onClick={(e) => handleLinkClick(e, route.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between px-5 py-3.5 min-h-[50px] rounded-2xl border-[1.5px] text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#20B486] border-[#101A2C] text-[#101A2C]'
                        : 'bg-white border-[#D8DFEC] text-[#101A2C] hover:border-[#101A2C] active:bg-[#E6F7F1]'
                    }`}
                  >
                    <span>{route.label}</span>
                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#101A2C]' : 'text-[#0F7659]'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}

              <div className="pt-3 mt-1">
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#101A2C] bg-[#101A2C] hover:bg-[#20B486] hover:border-[#101A2C] hover:text-[#101A2C] text-white text-base font-semibold px-6 py-3.5 min-h-[50px] transition-colors"
                >
                  Discuss a Project
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main id="main-content" className="relative flex-1">
        {children}
      </main>

      {/* Full-Width Deep Navy Footer */}
      <footer className="relative overflow-hidden bg-[#101A2C] text-white mt-auto">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 pb-10 sm:pt-14 sm:pb-12">
          {/* Brighter electric-blue accent CTA strip inside the footer */}
          <div className="relative overflow-hidden rounded-2xl bg-[#3568F5] text-white px-6 py-6 sm:px-8 sm:py-7 mb-12 sm:mb-14 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="relative z-10">
              <p className="font-display font-bold text-lg sm:text-xl tracking-[-0.02em] text-white">
                Ready to simplify an operational workflow?
              </p>
              <p className="text-sm text-white/90 mt-1">
                Tell us what is slowing your team down and explore practical digital options.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="relative z-10 group inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#E6F7F1] text-[#101A2C] text-sm font-semibold px-5 py-3 min-h-[44px] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#0F7659] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Balanced 4-column layout (stacks cleanly on mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/12">
            {/* Column 1: Wordmark + Description */}
            <div className="sm:col-span-2 lg:col-span-4">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-2.5 mb-4 group"
                aria-label="SOLVLABS home"
              >
                <svg
                  width="24"
                  height="26"
                  viewBox="0 0 36 38"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M9.5 24.5H26.5L29.1 29.3C29.4 29.9 29 30.6 28.3 30.6H7.7C7 30.6 6.6 29.9 6.9 29.3L9.5 24.5Z"
                    fill="#20B486"
                  />
                  <path
                    d="M12.5 5.5H23.5M14.5 5.5V14.2L5.6 29.2C4.7 30.7 5.8 32.6 7.5 32.6H28.5C30.2 32.6 31.3 30.7 30.4 29.2L21.5 14.2V5.5"
                    stroke="#F8F9FC"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.6 19.5H17.8L20.8 24.5"
                    stroke="#F8F9FC"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-wordmark font-semibold text-xl tracking-[0.06em] text-[#F8F9FC] group-hover:text-[#6EE7C4] transition-colors">
                  {COMPANY_INFO.name}
                </span>
              </a>
              <p className="text-[#CBD5E1] text-[15px] leading-relaxed max-w-sm">
                {COMPANY_INFO.description}
              </p>
            </div>

            {/* Column 2: Pages */}
            <div className="lg:col-span-2">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#6EE7C4] mb-4">
                Pages
              </h2>
              <ul className="space-y-2">
                {ROUTES.filter((r) => r.path !== '/').map((route) => (
                  <li key={route.path}>
                    <a
                      href={route.path}
                      onClick={(e) => handleLinkClick(e, route.path)}
                      className="inline-flex items-center min-h-[32px] text-sm text-[#E2E8F0] hover:text-white transition-colors"
                    >
                      {route.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Four Service Areas */}
            <div className="lg:col-span-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#6EE7C4] mb-4">
                Services
              </h2>
              <ul className="space-y-2">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={`/services#${service.id}`}
                      onClick={(e) =>
                        handleLinkClick(e, `/services#${service.id}`)
                      }
                      className="inline-flex items-center min-h-[32px] text-sm text-[#E2E8F0] hover:text-white transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Verified Contact / Channels */}
            <div className="sm:col-span-2 lg:col-span-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#6EE7C4] mb-4">
                Contact &amp; Channels
              </h2>
              {hasContactDetails ? (
                <div className="space-y-2.5 text-sm text-[#E2E8F0]">
                  {liveEmail && (
                    <p>
                      <a
                        href={`mailto:${liveEmail}`}
                        className="hover:text-white underline underline-offset-4 transition-colors"
                      >
                        {liveEmail}
                      </a>
                    </p>
                  )}
                  {livePhone && (
                    <p>
                      <a
                        href={`tel:${livePhone.replace(/\s+/g, '')}`}
                        className="hover:text-white transition-colors"
                      >
                        {livePhone}
                      </a>
                    </p>
                  )}
                  {liveLocation && <p>{liveLocation}</p>}
                  {socialLinks.length > 0 && (
                    <ul className="pt-1 flex flex-wrap gap-x-4 gap-y-2">
                      {socialLinks.map((social) => (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center min-h-[32px] text-[#6EE7C4] hover:text-white underline underline-offset-4 transition-colors"
                          >
                            {social.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Verified contact and social details will appear here once
                  published. Visit the{' '}
                  <a
                    href="/contact"
                    onClick={(e) => handleLinkClick(e, '/contact')}
                    className="text-[#6EE7C4] hover:text-white underline underline-offset-4 transition-colors"
                  >
                    Contact page
                  </a>{' '}
                  to send a project enquiry.
                </p>
              )}
            </div>
          </div>

          {/* Bottom Copyright & Conditional Legal Links */}
          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#94A3B8]">
            <p className="tabular-nums">
              &copy; {formatCopyrightYear(currentYear)} {COMPANY_INFO.name}. All
              rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {LEGAL_LINKS.length > 0 &&
                LEGAL_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="text-[#CBD5E1] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              <a
                href="/admin"
                onClick={(e) => handleLinkClick(e, '/admin')}
                className="text-[#CBD5E1] hover:text-[#6EE7C4] transition-colors"
              >
                Admin
              </a>
              <p className="tabular-nums">
                {COMPANY_INFO.name} <span aria-hidden="true">·</span>{' '}
                {currentYear}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Image 1: Page background pattern touching the very top (0px) and very bottom at 6% visibility */}
      <PageBackgroundPattern opacity={0.06} className="z-[55]" />
    </div>
  );
}
