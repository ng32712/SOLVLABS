import React from 'react';
import {
  ArrowRight,
  Compass,
  Eye,
  GitBranch,
  Layers,
  Rocket,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteContent';
import {
  AsteriskBurst,
  OvalHighlight,
  SparkleStar,
} from '../components/HandDrawnAccents';
import { ScrollReveal } from '../components/ScrollReveal';

interface ProcessPageProps {
  onNavigate: (to: string) => void;
}

const STEP_THEMES = [
  {
    bg: 'bg-[#E6F7F1]',
    text: 'text-[#101A2C]',
    subtext: 'text-[#101A2C]/80',
    iconBg: 'bg-white',
    iconColor: 'text-[#0F7659]',
    connector: 'bg-[#E6F7F1]',
    Icon: Compass,
  },
  {
    bg: 'bg-[#20B486]',
    text: 'text-[#101A2C]',
    subtext: 'text-[#101A2C]/85',
    iconBg: 'bg-white',
    iconColor: 'text-[#101A2C]',
    connector: 'bg-[#20B486]',
    Icon: Search,
  },
  {
    bg: 'bg-[#EDF2FF]',
    text: 'text-[#101A2C]',
    subtext: 'text-[#101A2C]/80',
    iconBg: 'bg-white',
    iconColor: 'text-[#1D4ED8]',
    connector: 'bg-[#EDF2FF]',
    Icon: GitBranch,
  },
  {
    bg: 'bg-[#3568F5]',
    text: 'text-white',
    subtext: 'text-white/90',
    iconBg: 'bg-white',
    iconColor: 'text-[#3568F5]',
    connector: 'bg-[#3568F5]',
    Icon: Layers,
  },
  {
    bg: 'bg-[#E6F7F1]',
    text: 'text-[#101A2C]',
    subtext: 'text-[#101A2C]/80',
    iconBg: 'bg-white',
    iconColor: 'text-[#0F7659]',
    connector: 'bg-[#E6F7F1]',
    Icon: ShieldCheck,
  },
  {
    bg: 'bg-[#20B486]',
    text: 'text-[#101A2C]',
    subtext: 'text-[#101A2C]/85',
    iconBg: 'bg-white',
    iconColor: 'text-[#101A2C]',
    connector: 'bg-[#20B486]',
    Icon: Rocket,
  },
  {
    bg: 'bg-[#101A2C]',
    text: 'text-white',
    subtext: 'text-[#CBD5E1]',
    iconBg: 'bg-[#E6F7F1]',
    iconColor: 'text-[#101A2C]',
    connector: 'bg-[#101A2C]',
    Icon: Eye,
  },
];

export function ProcessPage({ onNavigate }: ProcessPageProps) {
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
        aria-labelledby="process-heading"
        className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E4E8F0] bg-[#F8F9FC]"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative max-w-3xl mx-auto text-center">
            <SparkleStar
              color="#3568F5"
              className="hidden sm:block absolute -top-4 -right-6 w-12 h-12 pointer-events-none accent-float"
            />
            <AsteriskBurst
              color="#20B486"
              className="hidden sm:block absolute bottom-2 -left-10 w-8 h-8 pointer-events-none accent-spin-slow"
            />
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#0F7659] mb-5">
              Our Process
            </p>
            <h1
              id="process-heading"
              className="font-display font-bold text-[#101A2C] text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.035em] mb-6"
            >
              From problem to{' '}
              <OvalHighlight className="border-[#20B486] bg-[#E6F7F1]">
                software.
              </OvalHighlight>
            </h1>
            <p className="text-[#475467] text-lg sm:text-[19px] leading-[1.65] max-w-[58ch] mx-auto">
              Our seven-stage delivery lifecycle keeps goals clear, risks
              visible, and teams supported from the earliest conversation
              through long-term operation.
            </p>
          </div>
        </div>
      </section>

      {/* Sequence Jump Chips */}
      <section
        aria-label="Process sequence overview"
        className="py-7 bg-white border-b border-[#E4E8F0]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <ol className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2.5 text-sm font-semibold text-[#101A2C]">
            {PROCESS_STEPS.map((step, idx) => {
              const theme = STEP_THEMES[idx % STEP_THEMES.length];
              return (
                <li
                  key={step.name}
                  className="inline-flex items-center gap-2"
                >
                  <a
                    href={`#step-${step.name.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(
                        `step-${step.name.toLowerCase()}`
                      );
                      if (el) {
                        const reduce = window.matchMedia(
                          '(prefers-reduced-motion: reduce)'
                        ).matches;
                        el.scrollIntoView({
                          behavior: reduce ? 'auto' : 'smooth',
                        });
                      }
                    }}
                    className={`inline-flex items-center gap-2 rounded-full ${theme.bg} ${theme.text} border-[1.5px] border-[#101A2C] px-3.5 py-1.5 min-h-[36px] transition-transform duration-150 hover:-translate-y-0.5`}
                  >
                    <span className="text-xs font-bold tabular-nums opacity-85">
                      {step.number}
                    </span>
                    <span>{step.name}</span>
                  </a>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#98A2B3] hidden sm:inline"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Stacked Colorful Workflow Blocks (adapted natively from reference style) */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
          <ol className="flex flex-col items-center">
            {PROCESS_STEPS.map((step, idx) => {
              const theme = STEP_THEMES[idx % STEP_THEMES.length];
              const Icon = theme.Icon;
              const isIconLeft = idx % 2 === 0;

              return (
                <li
                  key={step.name}
                  id={`step-${step.name.toLowerCase()}`}
                  className="scroll-mt-24 w-full flex flex-col items-center"
                >
                  <ScrollReveal
                    variant={isIconLeft ? 'left' : 'right'}
                    delayMs={idx * 40}
                    className="w-full"
                  >
                    <div
                      className={`relative flex flex-col ${
                        isIconLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                      } items-center gap-5 sm:gap-0`}
                    >
                      {/* Floating Outlined Line-Art Emblem */}
                      <div
                        aria-hidden="true"
                        className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full ${theme.iconBg} border-[2px] border-[#101A2C] flex items-center justify-center shrink-0 shadow-[0_12px_28px_-14px_rgba(16,26,44,0.28)] z-10 ${
                          isIconLeft ? 'sm:-mr-8' : 'sm:-ml-8'
                        }`}
                      >
                        <Icon
                          className={`w-9 h-9 ${theme.iconColor} stroke-[2]`}
                        />
                      </div>

                      {/* Bold Rounded Colored Stage Block */}
                      <div
                        className={`relative overflow-hidden w-full rounded-[2rem] ${theme.bg} ${theme.text} border-[2px] border-[#101A2C] p-7 sm:py-8 ${
                          isIconLeft
                            ? 'sm:pl-14 sm:pr-9'
                            : 'sm:pr-14 sm:pl-9'
                        } shadow-[0_16px_36px_-22px_rgba(16,26,44,0.3)] transition-transform duration-200 hover:-translate-y-1`}
                      >
                        <div className="relative z-10 flex items-baseline gap-3 mb-2 pt-1">
                          <span className="font-display font-bold text-3xl sm:text-4xl tabular-nums leading-none">
                            {idx + 1}.
                          </span>
                          <h2 className="font-display font-bold text-2xl sm:text-[28px] tracking-[-0.025em]">
                            {step.name}
                          </h2>
                        </div>
                        <p className="font-display font-semibold text-base sm:text-lg leading-[1.35] mb-2">
                          {step.summary}
                        </p>
                        <p
                          className={`text-[15px] leading-[1.62] ${theme.subtext}`}
                        >
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  {/* Vertical Connector Bar */}
                  {idx < PROCESS_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className={`w-2 h-8 sm:h-10 ${theme.connector} border-x-[1.5px] border-[#101A2C]`}
                    />
                  )}
                </li>
              );
            })}
          </ol>

          {/* CTA */}
          <ScrollReveal variant="scale" className="mt-16">
            <div className="relative overflow-hidden rounded-3xl bg-[#101A2C] text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="relative z-10">
                <h2 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-[-0.025em] mb-2">
                  Ready to start with Discover?
                </h2>
                <p className="text-[#CBD5E1] text-[15px] sm:text-base max-w-[50ch]">
                  Share what is slowing your organization down and we’ll take it
                  step by step from there.
                </p>
              </div>
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#3568F5] text-[#101A2C] hover:text-white text-sm font-semibold px-7 py-3.5 min-h-[48px] transition-colors whitespace-nowrap shrink-0"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
