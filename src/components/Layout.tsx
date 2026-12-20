import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  COMPANY_INFO,
  CONTACT_DETAILS,
  formatCopyrightYear,
  ROUTES,
  type RoutePath,
} from '../data/siteContent';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (to: string) => void;
  children: React.ReactNode;
}

const LEFT_NAV_PATHS: RoutePath[] = ['/', '/about', '/services', '/projects'];
const RIGHT_NAV_PATHS: RoutePath[] = ['/our-process', '/team'];

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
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

  const hasContactDetails =
    Boolean(CONTACT_DETAILS.email) ||
    Boolean(CONTACT_DETAILS.phone) ||
    Boolean(CONTACT_DETAILS.location) ||
    CONTACT_DETAILS.socialLinks.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-[#101A2C]">
      {/* Skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#101A2C] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Signature Centered-Wordmark Studio Header */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md' : 'bg-[#F8F9FC]/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="h-[74px] flex items-center justify-between lg:grid lg:grid-cols-12 gap-4 border-b border-[#D8DFEC]">
            {/* Left nav links (desktop) */}
            <nav
              aria-label="Primary navigation left"
              className="hidden lg:flex lg:col-span-5 items-center gap-6"
            >
              {leftRoutes.map((route) => {
                const isActive = currentPath === route.path;
                return (
                  <a
                    key={route.path}
                    href={route.path}
                    onClick={(e) => handleLinkClick(e, route.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-underline text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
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

            {/* Centered Brand Wordmark */}
            <div className="lg:col-span-2 flex lg:justify-center">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="font-display font-bold text-[22px] tracking-[-0.035em] text-[#101A2C] whitespace-nowrap shrink-0 hover:text-[#3568F5] transition-colors"
                aria-label="SOLVLABS home"
              >
                {COMPANY_INFO.name}
              </a>
            </div>

            {/* Right nav links + Outlined pill CTA */}
            <div className="lg:col-span-5 flex items-center justify-end gap-5">
              <nav
                aria-label="Primary navigation right"
                className="hidden lg:flex items-center gap-6"
              >
                {rightRoutes.map((route) => {
                  const isActive = currentPath === route.path;
                  return (
                    <a
                      key={route.path}
                      href={route.path}
                      onClick={(e) => handleLinkClick(e, route.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`nav-underline text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                        isActive
                          ? 'text-[#101A2C] font-semibold'
                          : 'text-[#667085] hover:text-[#101A2C]'
                      }`}
                    >
                      {route.label}
                    </a>
                  );
                })}
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  aria-current={currentPath === '/contact' ? 'page' : undefined}
                  className="hidden xl:inline-flex nav-underline text-sm font-medium whitespace-nowrap shrink-0 py-1 text-[#667085] hover:text-[#101A2C] transition-colors"
                >
                  Contact
                </a>
              </nav>

              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#3568F5] bg-white hover:bg-[#3568F5] text-[#101A2C] hover:text-white text-sm font-semibold px-4.5 py-2 min-h-[40px] whitespace-nowrap shrink-0 transition-colors"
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
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-[#101A2C] bg-white text-[#101A2C] hover:border-[#3568F5] hover:text-[#3568F5] transition-colors"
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

        {/* Accessible Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden fixed inset-x-0 top-[74px] bottom-0 z-40 bg-[#F8F9FC] border-t border-[#D8DFEC] overflow-y-auto"
          >
            <nav
              aria-label="Mobile navigation"
              className="px-5 py-6 flex flex-col gap-2"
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
                        ? 'bg-[#3568F5] border-[#3568F5] text-white'
                        : 'bg-white border-[#D8DFEC] text-[#101A2C] hover:border-[#101A2C]'
                    }`}
                  >
                    <span>{route.label}</span>
                    <ArrowUpRight
                      className={`w-4 h-4 ${
                        isActive ? 'text-white' : 'text-[#3568F5]'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}

              <div className="pt-4 mt-2">
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#101A2C] bg-[#101A2C] hover:bg-[#3568F5] hover:border-[#3568F5] text-white text-base font-semibold px-6 py-3.5 min-h-[50px] transition-colors"
                >
                  Discuss a Project
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Minimal, Clean Studio Footer */}
      <footer className="bg-[#101A2C] text-white mt-auto">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-5">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="font-display font-bold text-2xl tracking-[-0.03em] text-white inline-block mb-3"
              >
                {COMPANY_INFO.name}
              </a>
              <p className="text-[#CBD5E1] text-[15px] leading-relaxed max-w-md mb-6">
                {COMPANY_INFO.description}
              </p>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="inline-flex items-center gap-2 rounded-full bg-[#3568F5] hover:bg-[#2756DC] text-white text-sm font-semibold px-5 py-2.5 min-h-[42px] transition-colors"
              >
                Discuss a Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="md:col-span-3 md:col-start-7">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#94A3B8] mb-4">
                Pages
              </h2>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2.5">
                {ROUTES.map((route) => (
                  <li key={route.path}>
                    <a
                      href={route.path}
                      onClick={(e) => handleLinkClick(e, route.path)}
                      className="text-sm text-[#E2E8F0] hover:text-white transition-colors"
                    >
                      {route.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#94A3B8] mb-4">
                Contact &amp; Channels
              </h2>
              {hasContactDetails ? (
                <div className="space-y-2.5 text-sm text-[#E2E8F0]">
                  {CONTACT_DETAILS.email && <p>{CONTACT_DETAILS.email}</p>}
                  {CONTACT_DETAILS.phone && <p>{CONTACT_DETAILS.phone}</p>}
                  {CONTACT_DETAILS.location && <p>{CONTACT_DETAILS.location}</p>}
                  {CONTACT_DETAILS.socialLinks.length > 0 && (
                    <ul className="pt-1 space-y-2">
                      {CONTACT_DETAILS.socialLinks.map((social) => (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            className="hover:text-white underline underline-offset-4"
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
                  Approved contact and social details will appear here when
                  supplied. Visit the{' '}
                  <a
                    href="/contact"
                    onClick={(e) => handleLinkClick(e, '/contact')}
                    className="text-[#93B4FF] hover:text-white underline underline-offset-4"
                  >
                    Contact page
                  </a>{' '}
                  to preview the enquiry form.
                </p>
              )}
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[#94A3B8]">
            <p className="tabular-nums">
              &copy; {formatCopyrightYear(currentYear)} {COMPANY_INFO.name}. All
              rights reserved.
            </p>
            <p className="tabular-nums">
              {COMPANY_INFO.name} <span aria-hidden="true">·</span> {currentYear}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
