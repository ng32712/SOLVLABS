import React from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  CAPABILITY_LABELS,
  COMPANY_INFO,
  PROBLEM_VALUE_CARDS,
  PROCESS_STEPS,
  SERVICES,
  SOLUTION_EXAMPLES,
  TEAM_MEMBERS,
  VERIFIED_PROJECTS,
  WHY_SOLVLABS_POINTS,
} from '../data/siteContent';
import {
  AsteriskBurst,
  InlineArrowPill,
  OvalHighlight,
  SparkleStar,
} from '../components/HandDrawnAccents';
import { HeroShowcasePanels } from '../components/HeroShowcasePanels';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { CardPatternOverlay } from '../components/GeometricPattern';
import { useFirebase } from '../contexts/FirebaseContext';

interface HomePageProps {
  onNavigate: (to: string) => void;
}

const ACCENT_CYCLE = [
  { bg: 'bg-[#20B486]', text: 'text-[#101A2C]', soft: 'bg-[#E6F7F1]', border: 'border-[#20B486]' },
  { bg: 'bg-[#3568F5]', text: 'text-white', soft: 'bg-[#EDF2FF]', border: 'border-[#3568F5]' },
  { bg: 'bg-[#101A2C]', text: 'text-white', soft: 'bg-[#F8F9FC]', border: 'border-[#101A2C]' },
  { bg: 'bg-[#E6F7F1]', text: 'text-[#0F7659]', soft: 'bg-[#E6F7F1]', border: 'border-[#20B486]' },
];

const SERVICE_CARD_STYLES = [
  {
    card: 'studio-card-outline',
    badge: 'bg-[#20B486] text-[#101A2C]',
    num: 'text-[#0F7659]',
    title: 'text-[#101A2C]',
    body: 'text-[#667085]',
    divider: 'border-[#E4E8F0] text-[#101A2C] group-hover:text-[#0F7659]',
  },
  {
    card: 'studio-card-featured',
    badge: 'bg-[#101A2C] text-white',
    num: 'text-[#101A2C]',
    title: 'text-[#101A2C]',
    body: 'text-[#101A2C]/85',
    divider: 'border-[#101A2C]/20 text-[#101A2C]',
  },
  {
    card: 'studio-card-blue',
    badge: 'bg-white text-[#101A2C]',
    num: 'text-white/90',
    title: 'text-white',
    body: 'text-white/90',
    divider: 'border-white/25 text-white',
  },
  {
    card: 'studio-card-teal-soft',
    badge: 'bg-[#101A2C] text-white',
    num: 'text-[#0F7659]',
    title: 'text-[#101A2C]',
    body: 'text-[#101A2C]/80',
    divider: 'border-[#101A2C]/20 text-[#101A2C]',
  },
];

const PROCESS_COLORS = [
  'bg-[#E6F7F1] text-[#0F7659]',
  'bg-[#20B486] text-[#101A2C]',
  'bg-[#3568F5] text-white',
  'bg-[#EDF2FF] text-[#1D4ED8]',
  'bg-[#20B486] text-[#101A2C]',
  'bg-[#3568F5] text-white',
  'bg-[#E6F7F1] text-[#0F7659]',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { publishedProjects, publishedTeam } = useFirebase();
  const activeProjects =
    publishedProjects.length > 0 ? publishedProjects : VERIFIED_PROJECTS;
  const activeTeam = publishedTeam.length > 0 ? publishedTeam : TEAM_MEMBERS;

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
      {/* 1. Centered Playful Studio Hero */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          {/* Eyebrow */}
          <div className="text-center mb-6">
            <p className="inline-block text-xs font-semibold uppercase tracking-[0.1em] text-[#0F7659]">
              {COMPANY_INFO.category}
            </p>
          </div>

          {/* Centered Oversized Headline with Flanking Colorful Sparks */}
          <div className="relative max-w-4xl mx-auto text-center mb-10 sm:mb-12">
            <SparkleStar
              color="#3568F5"
              className="hidden sm:block absolute -top-6 right-2 lg:right-8 w-12 h-12 lg:w-16 lg:h-16 pointer-events-none accent-float"
            />
            <AsteriskBurst
              color="#20B486"
              className="hidden sm:block absolute bottom-1 left-2 lg:left-10 w-8 h-8 lg:w-10 lg:h-10 pointer-events-none accent-spin-slow"
            />

            <h1
              id="hero-heading"
              className="font-display font-bold text-[#101A2C] text-[clamp(2.5rem,6vw,4.9rem)] leading-[1.03] tracking-[-0.04em]"
            >
              <span className="block">Turning Problems</span>
              <span className="block">
                <InlineArrowPill />
                Into Digital
              </span>
              <span className="block">Solutions.</span>
            </h1>
          </div>

          {/* Split Sub-Row */}
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-end justify-between gap-7 mb-12 sm:mb-14">
            <p className="text-[#475467] text-base sm:text-[17px] leading-[1.6] max-w-[44ch] text-center md:text-left">
              {COMPANY_INFO.heroBody}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 shrink-0">
              <a
                href="/services"
                onClick={(e) => go(e, '/services')}
                className="text-sm font-semibold text-[#667085] hover:text-[#101A2C] underline underline-offset-4 px-2 py-2 transition-colors whitespace-nowrap"
              >
                Explore Our Services
              </a>
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="group inline-flex items-center gap-2 focus-visible:outline-offset-4"
              >
                <span className="inline-flex items-center justify-center rounded-full border-[1.75px] border-[#101A2C] bg-white group-hover:bg-[#E6F7F1] group-hover:border-[#101A2C] text-[#101A2C] text-[15px] font-semibold px-6 py-2.5 min-h-[46px] transition-colors whitespace-nowrap">
                  Discuss a Project
                </span>
                <span className="inline-flex items-center justify-center w-[46px] h-[46px] rounded-full bg-[#20B486] group-hover:bg-[#3568F5] text-[#101A2C] group-hover:text-white transition-colors shrink-0">
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* Signature 5-Panel Staggered Showcase */}
          <ScrollReveal variant="scale" delayMs={80}>
            <HeroShowcasePanels />
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Capability Strip */}
      <section
        aria-label="Core capabilities"
        className="border-y border-[#D8DFEC] bg-white"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6">
          <ScrollReveal variant="up">
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-center">
              {CAPABILITY_LABELS.map((label, index) => {
                const accent = ACCENT_CYCLE[index % ACCENT_CYCLE.length];
                return (
                  <li
                    key={label}
                    className="flex items-center justify-center md:justify-start gap-3 text-sm sm:text-[15px] font-semibold text-[#101A2C]"
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${accent.bg} ${accent.text} text-[11px] font-bold tabular-nums shrink-0`}
                    >
                      {index + 1}
                    </span>
                    <span>{label}</span>
                  </li>
                );
              })}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Problem / Value Section */}
      <section
        aria-labelledby="problem-value-heading"
        className="relative overflow-hidden py-16 sm:py-24 bg-[#F8F9FC]"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <ScrollReveal variant="up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-3">
                  Why it matters
                </p>
                <h2
                  id="problem-value-heading"
                  className="font-display font-bold text-[#101A2C] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.03em]"
                >
                  Better ways to get work done.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[#667085] text-base sm:text-[17px] leading-[1.65]">
                  Manual tasks, disconnected tools and limited visibility can
                  slow an organization down. SOLVLABS helps identify the
                  friction and design a better digital way of working.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROBLEM_VALUE_CARDS.map((card, idx) => {
              const accent = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];
              return (
                <ScrollReveal
                  key={card.title}
                  variant="up"
                  delayMs={idx * 70}
                  className="h-full"
                >
                  <article className="h-full bg-white border-[1.5px] border-[#D8DFEC] hover:border-[#101A2C] rounded-3xl p-7 flex flex-col justify-between min-h-[220px] transition-all duration-200 hover:-translate-y-1">
                    <div>
                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center justify-center rounded-full ${accent.bg} ${accent.text} text-xs font-bold tabular-nums px-3 py-1 mb-5`}
                      >
                        {card.number}
                      </span>
                      <h3 className="font-display font-bold text-[#101A2C] text-xl tracking-[-0.02em] mb-3">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-[#475467] text-[15px] leading-[1.6]">
                      {card.description}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Services Preview (Signature Framed Container + Vibrant Palette Cards) */}
      <section
        aria-labelledby="services-preview-heading"
        className="py-10 sm:py-16 bg-[#F8F9FC]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <ScrollReveal variant="scale">
            <div className="relative overflow-hidden studio-frame p-6 sm:p-10 lg:p-14">
              <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10 sm:mb-12">
                <h2
                  id="services-preview-heading"
                  className="font-display font-bold text-[#101A2C] text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.03em]"
                >
                  Our Services
                </h2>
                <p className="text-[#667085] text-[15px] sm:text-base leading-[1.6] max-w-[44ch] lg:text-right">
                  Practical software engineering and digital services shaped
                  around the challenges your organization faces every day.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {SERVICES.map((service, index) => {
                  const style =
                    SERVICE_CARD_STYLES[index % SERVICE_CARD_STYLES.length];
                  return (
                    <ScrollReveal
                      key={service.id}
                      variant="up"
                      delayMs={index * 75}
                      className="h-full"
                    >
                      <a
                        href={`/services#${service.id}`}
                        onClick={(e) => go(e, `/services#${service.id}`)}
                        className={`relative overflow-hidden group h-full p-6 sm:p-7 flex flex-col justify-between min-h-[290px] ${style.card}`}
                      >
                        {(index === 1 || index === 2) && (
                          <CardPatternOverlay opacity={0.1} />
                        )}
                        <div className="relative z-10">
                          <div className="flex items-start justify-between gap-3 mb-7">
                            <span
                              aria-hidden="true"
                              className={`text-xs font-bold tabular-nums pt-1.5 ${style.num}`}
                            >
                              {service.number}
                            </span>
                            <span
                              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 ${style.badge}`}
                            >
                              <ArrowUpRight
                                className="w-4 h-4"
                                aria-hidden="true"
                              />
                            </span>
                          </div>

                          <h3
                            className={`font-display font-bold text-[22px] leading-[1.18] tracking-[-0.025em] mb-3.5 ${style.title}`}
                          >
                            {service.title}
                          </h3>
                          <p
                            className={`text-sm sm:text-[15px] leading-[1.6] ${style.body}`}
                          >
                            {service.shortDescription}
                          </p>
                        </div>

                        <div
                          className={`relative z-10 mt-7 pt-4 border-t text-xs font-semibold flex items-center gap-1.5 ${style.divider}`}
                        >
                          <span>Learn more</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                      </a>
                    </ScrollReveal>
                  );
                })}
              </div>

              {/* Editorial Statement inside Frame */}
              <div className="relative mt-14 sm:mt-16 pt-10 border-t border-[#E4E8F0] text-center">
                <AsteriskBurst
                  color="#3568F5"
                  className="hidden sm:block absolute left-4 lg:left-14 top-1/2 -translate-y-1/2 w-9 h-9 pointer-events-none accent-spin-slow"
                />
                <SparkleStar
                  color="#20B486"
                  className="hidden sm:block absolute right-4 lg:right-14 top-1/2 -translate-y-1/2 w-11 h-11 pointer-events-none accent-float"
                />
                <p className="font-display font-bold text-[#101A2C] text-[clamp(1.45rem,2.6vw,2.2rem)] leading-[1.28] tracking-[-0.03em] max-w-2xl mx-auto">
                  Build{' '}
                  <OvalHighlight className="border-[#20B486] bg-[#E6F7F1]">
                    useful
                  </OvalHighlight>{' '}
                  digital systems that fit how your{' '}
                  <span className="text-[#0F7659]">team actually works.</span>
                </p>
                <p className="mt-4 text-xs sm:text-sm font-medium text-[#667085]">
                  {COMPANY_INFO.name} <span aria-hidden="true">·</span> Software
                  Engineering &amp; Digital Transformation
                </p>
              </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Why SOLVLABS */}
      <section
        aria-labelledby="why-solvlabs-heading"
        className="relative overflow-hidden py-16 sm:py-24 bg-[#F8F9FC]"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-3">
                Why SOLVLABS
              </p>
              <h2
                id="why-solvlabs-heading"
                className="font-display font-bold text-[#101A2C] text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] tracking-[-0.03em] mb-5"
              >
                Technology should solve a real problem.
              </h2>
              <p className="text-[#667085] text-base sm:text-[17px] leading-[1.65] max-w-[42ch]">
                We focus on clarity, dependable engineering, and systems that
                people actually want to use day after day.
              </p>
            </ScrollReveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_SOLVLABS_POINTS.map((point, idx) => {
                const accent = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];
                return (
                  <ScrollReveal
                    key={point.title}
                    variant="up"
                    delayMs={idx * 75}
                    className="h-full"
                  >
                    <div className="h-full bg-white rounded-3xl p-7 border-[1.5px] border-[#D8DFEC] hover:border-[#101A2C] transition-all duration-200 hover:-translate-y-1">
                      <div
                        className={`w-10 h-10 rounded-full ${accent.bg} ${accent.text} flex items-center justify-center mb-5`}
                      >
                        <Check
                          className="w-4 h-4 stroke-[2.75]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display font-bold text-[#101A2C] text-lg tracking-[-0.02em] mb-2">
                        {point.title}
                      </h3>
                      <p className="text-[#667085] text-[15px] leading-[1.6]">
                        {point.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. How We Work (Vibrant Colorful Steps inside Deep Navy Studio Frame) */}
      <section
        aria-labelledby="how-we-work-heading"
        className="py-8 sm:py-12 bg-[#F8F9FC]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <ScrollReveal variant="scale">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#101A2C] text-white p-7 sm:p-11 lg:p-14">
              <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6EE7C4] mb-3">
                    How we work
                  </p>
                  <h2
                    id="how-we-work-heading"
                    className="font-display font-bold text-white text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.03em]"
                  >
                    A clear, structured delivery lifecycle.
                  </h2>
                </div>
                <a
                  href="/our-process"
                  onClick={(e) => go(e, '/our-process')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-white/25 hover:border-[#3568F5] bg-white/10 hover:bg-[#3568F5] hover:text-white text-white text-sm font-semibold px-6 py-3 min-h-[44px] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Our Process
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <ol className="relative z-10 grid grid-cols-1 md:grid-cols-7 gap-3 md:gap-0">
                {PROCESS_STEPS.map((step, index) => (
                  <li
                    key={step.name}
                    className="flex md:flex-col items-start md:items-stretch gap-4 md:gap-0 p-4 md:p-3.5 rounded-2xl md:rounded-none bg-white/[0.04] md:bg-transparent border border-white/10 md:border-0 md:border-t md:border-white/20 transition-colors hover:bg-white/[0.07]"
                  >
                    <div className="flex items-center justify-between md:mb-5 shrink-0">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold tabular-nums ${
                          PROCESS_COLORS[index % PROCESS_COLORS.length]
                        }`}
                      >
                        {step.number}
                      </span>
                      {index < PROCESS_STEPS.length - 1 && (
                        <ArrowRight
                          className="hidden md:block w-4 h-4 text-[#6EE7C4]/70 mr-1"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-lg tracking-[-0.015em] mb-1">
                        {step.name}
                      </h3>
                      <p className="text-[#CBD5E1] text-sm leading-[1.5]">
                        {step.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Featured Projects / Solution Examples */}
      <section
        aria-labelledby="featured-projects-heading"
        className="py-16 sm:py-24 bg-[#F8F9FC]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <ScrollReveal variant="up">
            <div className="relative overflow-hidden studio-frame p-6 sm:p-10 lg:p-14">
              <div className="relative z-10">
              {activeProjects.length > 0 ? (
                <>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-2">
                        Featured Work
                      </p>
                      <h2
                        id="featured-projects-heading"
                        className="font-display font-bold text-[#101A2C] text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.03em]"
                      >
                        Verified projects
                      </h2>
                    </div>
                    <a
                      href="/projects"
                      onClick={(e) => go(e, '/projects')}
                      className="studio-pill-btn px-5 py-2.5 min-h-[42px] text-sm gap-1.5"
                    >
                      View all projects
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {activeProjects.slice(0, 3).map((project) => (
                      <article
                        key={project.id}
                        className="studio-card-outline overflow-hidden flex flex-col"
                      >
                        {project.images[0] && (
                          <SafeImage
                            src={project.images[0].src}
                            alt={project.images[0].alt}
                            fallbackTitle={project.name}
                            className="w-full aspect-[4/3] object-cover"
                          />
                        )}
                        <div className="p-6 flex-1 flex flex-col">
                          {project.industry && (
                            <p className="text-xs font-medium text-[#667085] mb-2">
                              {project.industry}
                            </p>
                          )}
                          <h3 className="font-display font-bold text-[#101A2C] text-xl mb-2.5">
                            {project.name}
                          </h3>
                          <p className="text-[#667085] text-sm leading-[1.6]">
                            {project.solution}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
                    <div className="max-w-2xl">
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-2.5">
                        Solution examples · Not completed client projects
                      </p>
                      <h2
                        id="featured-projects-heading"
                        className="font-display font-bold text-[#101A2C] text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.03em]"
                      >
                        What we can help you build
                      </h2>
                    </div>
                    <a
                      href="/projects"
                      onClick={(e) => go(e, '/projects')}
                      className="studio-pill-btn px-5 py-2.5 min-h-[42px] text-sm gap-1.5 self-start lg:self-auto whitespace-nowrap shrink-0"
                    >
                      Explore examples
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {SOLUTION_EXAMPLES.map((example, idx) => {
                      const cardClass =
                        idx === 0
                          ? 'studio-card-outline'
                          : idx === 1
                          ? 'studio-card-featured'
                          : 'studio-card-blue';
                      const isFeatured = idx === 1;
                      const isBlue = idx === 2;
                      return (
                        <ScrollReveal
                          key={example.id}
                          variant="up"
                          delayMs={idx * 90}
                          className="h-full"
                        >
                          <a
                            href="/projects"
                            onClick={(e) => go(e, '/projects')}
                            className={`relative overflow-hidden group h-full p-5 sm:p-6 flex flex-col justify-between ${cardClass}`}
                          >
                            {(isFeatured || isBlue) && (
                              <CardPatternOverlay opacity={0.1} />
                            )}
                            <div className="relative z-10 mb-5">
                              <div className="flex items-start justify-between gap-3 mb-5">
                                <p
                                  className={`text-xs font-semibold pt-2 ${
                                    isFeatured
                                      ? 'text-[#101A2C]'
                                      : isBlue
                                      ? 'text-white/90'
                                      : 'text-[#667085]'
                                  }`}
                                >
                                  Example <span aria-hidden="true">·</span>{' '}
                                  {example.categoryLabel}
                                </p>
                                <span
                                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 ${
                                    isFeatured
                                      ? 'bg-[#101A2C] text-white'
                                      : isBlue
                                      ? 'bg-white text-[#101A2C]'
                                      : 'bg-[#20B486] text-[#101A2C]'
                                  }`}
                                >
                                  <ArrowUpRight
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                  />
                                </span>
                              </div>
                              <h3
                                className={`font-display font-bold text-2xl leading-[1.15] tracking-[-0.025em] mb-2.5 ${
                                  isBlue ? 'text-white' : 'text-[#101A2C]'
                                }`}
                              >
                                {example.title}
                              </h3>
                              <p
                                className={`text-sm leading-[1.6] ${
                                  isFeatured
                                    ? 'text-[#101A2C]/85'
                                    : isBlue
                                    ? 'text-white/90'
                                    : 'text-[#667085]'
                                }`}
                              >
                                {example.summary}
                              </p>
                            </div>

                            <div
                              className={`relative z-10 rounded-2xl overflow-hidden border ${
                                isFeatured
                                  ? 'border-[#101A2C]/20 bg-white/10'
                                  : isBlue
                                  ? 'border-white/25 bg-white'
                                  : 'border-[#E4E8F0] bg-[#E6F7F1]'
                              }`}
                            >
                              <SafeImage
                                src={example.image}
                                alt={example.imageAlt}
                                fallbackTitle={example.title}
                                className="w-full h-auto aspect-[4/3] object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                          </a>
                        </ScrollReveal>
                      );
                    })}
                  </div>
                </>
              )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. About Teaser & 9. Team Preview */}
      <section
        aria-labelledby="about-teaser-heading"
        className="py-12 sm:py-16 bg-[#F8F9FC]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <ScrollReveal variant="left" className="lg:col-span-7">
              <div className="relative overflow-hidden h-full bg-white border-[1.5px] border-[#D8DFEC] rounded-[2rem] p-8 sm:p-11 flex flex-col justify-between">
                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0F7659] mb-3">
                    About SOLVLABS
                  </p>
                  <h2
                    id="about-teaser-heading"
                    className="font-display font-bold text-[#101A2C] text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.1] tracking-[-0.03em] mb-4"
                  >
                    A practical partner for digital progress.
                  </h2>
                  <p className="text-[#667085] text-base sm:text-[17px] leading-[1.65] max-w-[54ch] mb-8">
                    SOLVLABS brings business understanding and software
                    engineering together to turn operational challenges into
                    useful, dependable systems.
                  </p>
                </div>
                <div className="relative z-10">
                  <a
                    href="/about"
                    onClick={(e) => go(e, '/about')}
                    className="group inline-flex items-center gap-2"
                  >
                    <span className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#101A2C] bg-white group-hover:bg-[#E6F7F1] text-[#101A2C] text-sm font-semibold px-6 py-2.5 min-h-[44px] transition-colors">
                      Learn About SOLVLABS
                    </span>
                    <span className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-[#20B486] group-hover:bg-[#101A2C] text-[#101A2C] group-hover:text-white transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delayMs={80} className="lg:col-span-5">
              <div className="relative overflow-hidden h-full bg-[#EDF2FF] border-[1.75px] border-[#101A2C] rounded-[2rem] p-8 sm:p-11 flex flex-col justify-between">
                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1D4ED8] mb-3">
                    Team
                  </p>
                  {activeTeam.length > 0 ? (
                    <>
                      <h3 className="font-display font-bold text-[#101A2C] text-2xl sm:text-[26px] leading-[1.15] tracking-[-0.025em] mb-3">
                        Meet the people behind SOLVLABS.
                      </h3>
                      <p className="text-[#475467] text-[15px] leading-[1.65] mb-8">
                        Explore approved profiles across our engineering and
                        delivery team.
                      </p>
                    </>
                  ) : (
                    <>
                      <h3 className="font-display font-bold text-[#101A2C] text-2xl sm:text-[26px] leading-[1.15] tracking-[-0.025em] mb-3">
                        Team profiles coming soon.
                      </h3>
                      <p className="text-[#101A2C]/80 text-[15px] leading-[1.65] mb-8">
                        We will introduce the people behind SOLVLABS once
                        approved names, roles, bios, and portraits are ready to
                        publish.
                      </p>
                    </>
                  )}
                </div>
                <div className="relative z-10">
                  <a
                    href="/team"
                    onClick={(e) => go(e, '/team')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101A2C] hover:text-[#20B486] transition-colors"
                  >
                    Visit Team page
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 10. Final Call to Action */}
      <section
        aria-labelledby="final-cta-heading"
        className="pt-8 pb-20 sm:pb-28 bg-[#F8F9FC]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <ScrollReveal variant="scale">
            <div className="relative studio-frame p-10 sm:p-16 lg:p-20 text-center overflow-hidden">
              <AsteriskBurst
                color="#3568F5"
                className="hidden md:block absolute left-10 lg:left-16 bottom-12 w-11 h-11 pointer-events-none accent-spin-slow"
              />
              <SparkleStar
                color="#20B486"
                className="hidden md:block absolute right-10 lg:right-16 top-12 w-14 h-14 pointer-events-none accent-float"
              />

              <div className="max-w-2xl mx-auto relative z-10">
                <h2
                  id="final-cta-heading"
                  className="font-display font-bold text-[#101A2C] text-[clamp(2rem,4vw,3.35rem)] leading-[1.1] tracking-[-0.035em] mb-5"
                >
                  Have a{' '}
                  <OvalHighlight className="border-[#3568F5] bg-[#EDF2FF]">
                    process
                  </OvalHighlight>{' '}
                  you want to improve?
                </h2>
                <p className="text-[#667085] text-base sm:text-lg leading-[1.65] max-w-[46ch] mx-auto mb-9">
                  Tell us what is slowing your organization down. We’ll start by
                  understanding the challenge.
                </p>
                <a
                  href="/contact"
                  onClick={(e) => go(e, '/contact')}
                  className="group inline-flex items-center gap-2.5"
                >
                  <span className="inline-flex items-center justify-center rounded-full border-[1.75px] border-[#101A2C] bg-white group-hover:bg-[#101A2C] group-hover:text-white text-[#101A2C] text-[15px] font-semibold px-7 py-3.5 min-h-[50px] transition-colors">
                    Discuss Your Project
                  </span>
                  <span className="inline-flex items-center justify-center w-[50px] h-[50px] rounded-full bg-[#20B486] group-hover:bg-[#3568F5] text-[#101A2C] group-hover:text-white transition-colors shrink-0">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
