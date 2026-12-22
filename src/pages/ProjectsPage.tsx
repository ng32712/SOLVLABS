import React, { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import {
  SOLUTION_EXAMPLES,
  VERIFIED_PROJECTS,
} from '../data/siteContent';
import {
  AsteriskBurst,
  OvalHighlight,
  SparkleStar,
} from '../components/HandDrawnAccents';
import { SafeImage } from '../components/SafeImage';
import { PortalShowcaseDeck } from '../components/PortalShowcaseDeck';
import { ScrollReveal } from '../components/ScrollReveal';
import { useFirebase } from '../contexts/FirebaseContext';

interface ProjectsPageProps {
  onNavigate: (to: string) => void;
}

type ExampleFilter = 'all' | 'operations' | 'portals' | 'analytics';

const FILTER_OPTIONS: { id: ExampleFilter; label: string }[] = [
  { id: 'all', label: 'All examples' },
  { id: 'operations', label: 'Operations' },
  { id: 'portals', label: 'Portals' },
  { id: 'analytics', label: 'Analytics' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const { publishedProjects } = useFirebase();
  const activeProjects =
    publishedProjects.length > 0 ? publishedProjects : VERIFIED_PROJECTS;
  const [activeFilter, setActiveFilter] = useState<ExampleFilter>('all');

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

  const filteredExamples =
    activeFilter === 'all'
      ? SOLUTION_EXAMPLES
      : SOLUTION_EXAMPLES.filter((item) => item.category === activeFilter);

  return (
    <div className="page-enter">
      {/* Page Hero */}
      <section
        aria-labelledby="projects-heading"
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
              {activeProjects.length > 0 ? 'Projects' : 'Solution Examples'}
            </p>
            <h1
              id="projects-heading"
              className="font-display font-bold text-[#101A2C] text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.035em] mb-6"
            >
              {activeProjects.length > 0 ? (
                'Verified project work.'
              ) : (
                <>
                  What we can help you <OvalHighlight>build.</OvalHighlight>
                </>
              )}
            </h1>
            <p className="text-[#475467] text-lg sm:text-[19px] leading-[1.65] max-w-[58ch] mx-auto">
              {activeProjects.length > 0
                ? 'Explore approved case studies detailing the challenge, approach, solution, and outcomes.'
                : 'This portfolio is structured to present verified case studies once approved for publication. In the meantime, explore clearly labeled solution examples.'}
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Content */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {activeProjects.length > 0 ? (
            <div className="space-y-12">
              {activeProjects.map((project) => (
                <article
                  key={project.id}
                  className="editorial-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  {project.images[0] && (
                    <div className="lg:col-span-5 bg-[#E6F7F1]">
                      <SafeImage
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        fallbackTitle={project.name}
                        className="w-full h-full min-h-[260px] object-cover"
                      />
                    </div>
                  )}
                  <div
                    className={`p-8 sm:p-10 ${
                      project.images[0] ? 'lg:col-span-7' : 'lg:col-span-12'
                    }`}
                  >
                    {project.industry && (
                      <p className="text-xs font-medium text-[#667085] mb-2">
                        {project.industry}
                      </p>
                    )}
                    <h2 className="font-display font-bold text-[#101A2C] text-2xl sm:text-3xl tracking-[-0.025em] mb-6">
                      {project.name}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[15px] leading-[1.6] text-[#475467]">
                      <div>
                        <h3 className="font-display font-semibold text-[#101A2C] mb-1.5">
                          Challenge
                        </h3>
                        <p>{project.challenge}</p>
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-[#101A2C] mb-1.5">
                          Approach
                        </h3>
                        <p>{project.approach}</p>
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-[#101A2C] mb-1.5">
                          Solution
                        </h3>
                        <p>{project.solution}</p>
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-[#101A2C] mb-1.5">
                          Outcomes
                        </h3>
                        <p>{project.outcomes}</p>
                      </div>
                    </div>

                    {project.technologies.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-[#E4E8F0] text-xs text-[#667085]">
                        <span className="font-semibold text-[#101A2C] mr-2">
                          Technologies:
                        </span>
                        {project.technologies.join(' · ')}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <>
              {/* Transparency Notice */}
              <ScrollReveal variant="up">
                <div
                  role="note"
                  className="mb-10 rounded-2xl bg-[#E6F7F1] border border-[#B5E6D6] px-5 py-4 flex items-start gap-3.5 text-[#101A2C]"
                >
                  <Info
                    className="w-5 h-5 text-[#20B486] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-[15px] leading-[1.55] text-[#1E293B]">
                    <strong>Solution examples only:</strong> The items below are
                    illustrative examples of systems SOLVLABS can build. They are
                    not completed client case studies. Approved projects will be
                    published here when verified details are available.
                  </p>
                </div>
              </ScrollReveal>

              {/* Native Fanned Portal & Dashboard Deck */}
              <ScrollReveal variant="scale" className="mb-14">
                <PortalShowcaseDeck />
              </ScrollReveal>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter solution examples"
                className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[#F8F9FC] border border-[#E4E8F0] mb-10"
              >
                {FILTER_OPTIONS.map((option) => {
                  const selected = activeFilter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveFilter(option.id)}
                      className={`px-4 py-2 min-h-[40px] rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                        selected
                          ? 'bg-[#101A2C] text-white'
                          : 'text-[#667085] hover:text-[#101A2C]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              {/* Examples Grid */}
              <div className="space-y-8">
                {filteredExamples.map((example) => (
                  <article
                    key={example.id}
                    className="editorial-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#F8F9FC]"
                  >
                    <div className="lg:col-span-5 bg-[#E6F7F1] overflow-hidden">
                      <SafeImage
                        src={example.image}
                        alt={example.imageAlt}
                        fallbackTitle={example.title}
                        className="w-full h-full min-h-[240px] object-cover block"
                      />
                    </div>
                    <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
                      <p className="text-xs font-medium text-[#667085] mb-3">
                        <span>Illustrative Solution Example</span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span>{example.categoryLabel}</span>
                      </p>
                      <h2 className="font-display font-bold text-[#101A2C] text-2xl sm:text-3xl tracking-[-0.025em] mb-4">
                        {example.title}
                      </h2>
                      <p className="text-[#475467] text-base leading-[1.65] mb-6">
                        {example.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#E4E8F0]">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0F7659] mb-2">
                            Typical challenge
                          </h3>
                          <p className="text-sm text-[#667085] leading-[1.6]">
                            {example.typicalChallenge}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0F7659] mb-2">
                            Example capabilities
                          </h3>
                          <ul className="space-y-1.5 text-sm text-[#475467]">
                            {example.exampleCapabilities.map((cap) => (
                              <li key={cap} className="flex items-start gap-2">
                                <span aria-hidden="true" className="text-[#20B486]">
                                  ·
                                </span>
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* CTA */}
          <div className="relative overflow-hidden mt-16 rounded-3xl bg-[#101A2C] text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="relative z-10">
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-[-0.025em] mb-2">
                Have a similar challenge in mind?
              </h2>
              <p className="text-[#CBD5E1] text-[15px] sm:text-base max-w-[52ch]">
                Tell us what your team is managing today and we will explore
                practical options together.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-7 py-3.5 min-h-[48px] transition-colors whitespace-nowrap shrink-0"
            >
              Discuss a Project
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
