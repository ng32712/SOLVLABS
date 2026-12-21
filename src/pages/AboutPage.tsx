import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ABOUT_OBJECTIVES,
  ABOUT_VALUES,
  COMPANY_INFO,
} from '../data/siteContent';
import {
  AsteriskBurst,
  OvalHighlight,
  SparkleStar,
} from '../components/HandDrawnAccents';
import { ScrollReveal } from '../components/ScrollReveal';

interface AboutPageProps {
  onNavigate: (to: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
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
        aria-labelledby="about-heading"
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
              className="hidden sm:block absolute bottom-2 -left-10 w-8 h-8 pointer-events-none opacity-80"
            />
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#0F7659] mb-5">
              {COMPANY_INFO.category}
            </p>
            <h1
              id="about-heading"
              className="font-display font-bold text-[#101A2C] text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.05] tracking-[-0.035em] mb-6"
            >
              About <OvalHighlight>SOLVLABS</OvalHighlight>
            </h1>
            <p className="text-[#475467] text-lg sm:text-[19px] leading-[1.65] max-w-[60ch] mx-auto">
              We are a software engineering and digital solutions company
              focused on helping organizations solve real operational problems.
              We bring business understanding, thoughtful design and reliable
              engineering together to make useful technology accessible and
              practical.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section
        aria-labelledby="who-we-are-heading"
        className="relative overflow-hidden py-16 sm:py-24 bg-white border-b border-[#E4E8F0]"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-3">
                Purpose
              </p>
              <h2
                id="who-we-are-heading"
                className="font-display font-bold text-[#101A2C] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.03em]"
              >
                Who we are
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6 text-[#475467] text-base sm:text-lg leading-[1.7] max-w-[65ch]">
              <p>
                SOLVLABS exists to help people and organizations move from
                manual, fragmented ways of working to effective digital systems.
                We work with customers to understand their processes, identify
                opportunities for improvement and deliver software that supports
                their goals. Our approach starts with the problem—not with a
                predetermined technology.
              </p>
              <div className="pt-4 border-t border-[#E4E8F0]">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#667085] mb-2">
                  Our purpose
                </p>
                <p className="font-display font-semibold text-[#101A2C] text-xl sm:text-2xl leading-[1.35] tracking-[-0.02em]">
                  {COMPANY_INFO.purpose}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section
        aria-labelledby="vision-mission-heading"
        className="py-16 sm:py-24 bg-[#E6F7F1]/65"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h2 id="vision-mission-heading" className="sr-only">
            Vision and Mission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-white rounded-3xl p-8 sm:p-10 border border-[#C8EADF]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-4">
                  Vision
                </p>
                <p className="font-display font-semibold text-[#101A2C] text-2xl sm:text-[26px] leading-[1.3] tracking-[-0.02em]">
                  {COMPANY_INFO.vision}
                </p>
              </div>
            </article>

            <article className="relative overflow-hidden bg-[#101A2C] text-white rounded-3xl p-8 sm:p-10">
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6EE7C4] mb-4">
                  Mission
                </p>
                <p className="font-display font-semibold text-white text-2xl sm:text-[26px] leading-[1.3] tracking-[-0.02em]">
                  {COMPANY_INFO.mission}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section
        aria-labelledby="objectives-heading"
        className="py-16 sm:py-24 bg-white border-y border-[#E4E8F0]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-3">
                Direction
              </p>
              <h2
                id="objectives-heading"
                className="font-display font-bold text-[#101A2C] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.03em] mb-4"
              >
                Objectives
              </h2>
              <p className="text-[#667085] text-base leading-[1.65] max-w-[40ch]">
                The practical priorities that guide every engagement and
                engineering decision at SOLVLABS.
              </p>
            </div>

            <ul className="lg:col-span-7 divide-y divide-[#E4E8F0] border-y border-[#E4E8F0]">
              {ABOUT_OBJECTIVES.map((objective, idx) => (
                <li
                  key={objective}
                  className="py-5 flex items-start gap-4 sm:gap-5"
                >
                  <span className="w-8 h-8 rounded-full bg-[#E6F7F1] text-[#0F7659] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-medium text-[#101A2C] text-base sm:text-lg">
                      {objective}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-[#98A2B3] font-medium tabular-nums shrink-0"
                    >
                      0{idx + 1}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        aria-labelledby="values-heading"
        className="relative overflow-hidden py-16 sm:py-24 bg-[#F8F9FC]"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-3">
              Principles
            </p>
            <h2
              id="values-heading"
              className="font-display font-bold text-[#101A2C] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.03em] mb-4"
            >
              Our values in practice
            </h2>
            <p className="text-[#667085] text-base leading-[1.65]">
              {COMPANY_INFO.valuesList}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ABOUT_VALUES.map((value, idx) => {
              const cardClass =
                idx === 1
                  ? 'studio-card-featured'
                  : idx === 2
                  ? 'studio-card-blue'
                  : idx === 3
                  ? 'studio-card-teal-soft'
                  : idx === 4
                  ? 'studio-card-navy'
                  : 'bg-white border-[1.75px] border-[#101A2C]';
              const isDarkCard = idx === 2 || idx === 4;
              return (
                <ScrollReveal key={value.title} variant="up" delayMs={idx * 65}>
                  <article className={`relative overflow-hidden h-full rounded-3xl p-7 ${cardClass}`}>
                    <span
                      aria-hidden="true"
                      className={`relative z-10 inline-block text-xs font-bold tabular-nums mb-4 pt-1 ${
                        isDarkCard ? 'text-white/90' : 'text-[#101A2C]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <h3
                      className={`font-display font-bold text-xl tracking-[-0.02em] mb-2.5 ${
                        isDarkCard ? 'text-white' : 'text-[#101A2C]'
                      }`}
                    >
                      {value.title}
                    </h3>
                    <p
                      className={`text-[15px] leading-[1.6] ${
                        isDarkCard ? 'text-white/90' : 'text-[#101A2C]/80'
                      }`}
                    >
                      {value.explanation}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* CTA Strip */}
          <div className="mt-16 rounded-3xl bg-white border border-[#E4E8F0] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-[#101A2C] text-2xl tracking-[-0.02em] mb-2">
                Want to explore how we can work together?
              </h3>
              <p className="text-[#667085] text-[15px]">
                Review our services or share a brief description of your
                operational challenge.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/services"
                onClick={(e) => go(e, '/services')}
                className="inline-flex items-center justify-center rounded-full bg-[#F8F9FC] hover:bg-[#E6F7F1] border border-[#D5DCE8] text-[#101A2C] text-sm font-semibold px-5 py-3 min-h-[44px] transition-colors whitespace-nowrap"
              >
                Explore Services
              </a>
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-6 py-3 min-h-[44px] transition-colors whitespace-nowrap"
              >
                Discuss a Project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
