import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/siteContent';
import {
  AsteriskBurst,
  OvalHighlight,
  SparkleStar,
} from '../components/HandDrawnAccents';
import { ScrollReveal } from '../components/ScrollReveal';

interface ServicesPageProps {
  onNavigate: (to: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const go = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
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
    onNavigate(to);
  };

  return (
    <div className="page-enter">
      {/* Page Hero */}
      <section
        aria-labelledby="services-heading"
        className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E4E8F0] bg-[#F8F9FC]"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative max-w-3xl mx-auto text-center">
            <SparkleStar
              color="#20B486"
              className="hidden sm:block absolute -top-4 -right-6 w-11 h-11 pointer-events-none opacity-85"
            />
            <AsteriskBurst
              color="#20B486"
              className="hidden sm:block absolute bottom-10 -left-10 w-8 h-8 pointer-events-none opacity-80"
            />
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#0F7659] mb-5">
              Services
            </p>
            <h1
              id="services-heading"
              className="font-display font-bold text-[#101A2C] text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.035em] mb-6"
            >
              Thoughtful services for{' '}
              <OvalHighlight>real</OvalHighlight> operations.
            </h1>
            <p className="text-[#475467] text-lg sm:text-[19px] leading-[1.65] max-w-[58ch] mx-auto">
              Each engagement starts with understanding your workflow and goals.
              Below is what our four core service areas cover, possible
              deliverables, and who they may suit.
            </p>

            {/* Quick Jump Links */}
            <nav
              aria-label="Jump to service"
              className="mt-9 flex flex-wrap justify-center gap-2.5"
            >
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(service.id);
                    if (el) {
                      const reduce = window.matchMedia(
                        '(prefers-reduced-motion: reduce)'
                      ).matches;
                      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
                    }
                  }}
                  className="inline-flex items-center rounded-full bg-white hover:bg-[#20B486] hover:text-[#101A2C] hover:border-[#101A2C] border-[1.5px] border-[#101A2C] text-[#101A2C] text-sm font-semibold px-4 py-2 min-h-[40px] transition-colors whitespace-nowrap"
                >
                  {service.title}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="bg-white">
        {SERVICES.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={`heading-${service.id}`}
            className={`relative overflow-hidden scroll-mt-24 py-16 sm:py-24 border-b border-[#E4E8F0] ${
              index % 2 === 1 ? 'bg-[#F8F9FC]' : 'bg-white'
            }`}
          >
            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
              <ScrollReveal variant="up">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Service Summary */}
                  <div className="lg:col-span-5">
                    <span
                      className={`inline-flex items-center rounded-full text-xs font-bold tabular-nums px-3.5 py-1 mb-4 ${
                        index === 0
                          ? 'bg-[#E6F7F1] text-[#0F7659]'
                          : index === 1
                          ? 'bg-[#EDF2FF] text-[#1D4ED8]'
                          : index === 2
                          ? 'bg-[#101A2C] text-white'
                          : 'bg-[#20B486] text-[#101A2C]'
                      }`}
                    >
                      Service {service.number}
                    </span>
                  <h2
                    id={`heading-${service.id}`}
                    className="font-display font-bold text-[#101A2C] text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.1] tracking-[-0.03em] mb-5"
                  >
                    {service.title}
                  </h2>
                  <p className="text-[#475467] text-base sm:text-[17px] leading-[1.68] mb-8">
                    {service.overview}
                  </p>

                  <a
                    href={`/contact?service=${encodeURIComponent(service.enquiryOption)}`}
                    onClick={(e) =>
                      go(
                        e,
                        `/contact?service=${encodeURIComponent(service.enquiryOption)}`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-6 py-3.5 min-h-[46px] transition-colors whitespace-nowrap"
                  >
                    Request a proposal
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Structured Details */}
                <div className="lg:col-span-7 grid grid-cols-1 gap-6">
                  <div className="editorial-card rounded-3xl p-7 sm:p-8 bg-white">
                    <h3 className="font-display font-semibold text-[#101A2C] text-lg tracking-[-0.015em] mb-4">
                      What this service helps with
                    </h3>
                    <ul className="space-y-3">
                      {service.helpsWith.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[#475467] text-[15px] leading-[1.55]"
                        >
                          <Check
                            className="w-4 h-4 text-[#20B486] shrink-0 mt-1 stroke-[2.5]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="rounded-3xl p-7 bg-[#E6F7F1]/60 border border-[#C8EADF]">
                      <h3 className="font-display font-semibold text-[#101A2C] text-lg tracking-[-0.015em] mb-4">
                        Possible deliverables
                      </h3>
                      <ul className="space-y-2.5 text-[#475467] text-[15px] leading-[1.55]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#20B486] font-bold leading-5"
                            >
                              ·
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-3xl p-7 bg-white border border-[#E4E8F0]">
                      <h3 className="font-display font-semibold text-[#101A2C] text-lg tracking-[-0.015em] mb-4">
                        Who it may suit
                      </h3>
                      <ul className="space-y-2.5 text-[#475467] text-[15px] leading-[1.55]">
                        {service.suitedFor.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#20B486] font-bold leading-5"
                            >
                              ·
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden py-20 bg-[#101A2C] text-white">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <h2 className="font-display font-bold text-white text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1] tracking-[-0.03em] mb-4">
            Not sure which service fits best?
          </h2>
          <p className="text-[#CBD5E1] text-base sm:text-lg max-w-[50ch] mx-auto mb-8 leading-[1.65]">
            You do not need a full technical specification before reaching out.
            Start by describing the challenge you want to solve.
          </p>
          <a
            href="/contact"
            onClick={(e) => go(e, '/contact')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-[15px] font-semibold px-7 py-3.5 min-h-[48px] transition-colors"
          >
            Request a proposal
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
