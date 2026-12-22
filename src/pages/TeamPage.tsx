import React from 'react';
import { ArrowRight, Users } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/siteContent';
import {
  AsteriskBurst,
  OvalHighlight,
  SparkleStar,
} from '../components/HandDrawnAccents';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { useFirebase } from '../contexts/FirebaseContext';

interface TeamPageProps {
  onNavigate: (to: string) => void;
}

export function TeamPage({ onNavigate }: TeamPageProps) {
  const { publishedTeam } = useFirebase();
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
      {/* Page Hero */}
      <section
        aria-labelledby="team-heading"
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
              Team
            </p>
            <h1
              id="team-heading"
              className="font-display font-bold text-[#101A2C] text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.035em] mb-6"
            >
              The people behind <OvalHighlight>SOLVLABS.</OvalHighlight>
            </h1>
            <p className="text-[#475467] text-lg sm:text-[19px] leading-[1.65] max-w-[58ch] mx-auto">
              This page is ready to feature approved profiles, roles, and
              backgrounds for the people building and supporting SOLVLABS
              solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Team Profiles or Neutral Empty State */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {activeTeam.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {activeTeam.map((member) => (
                <article
                  key={member.id}
                  className="editorial-card rounded-3xl overflow-hidden flex flex-col"
                >
                  {member.image && (
                    <div className="bg-[#E6F7F1]">
                      <SafeImage
                        src={member.image}
                        alt={member.imageAlt || member.name}
                        fallbackTitle={member.name}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                  )}
                  <div className="p-7 flex-1 flex flex-col">
                    <h2 className="font-display font-bold text-[#101A2C] text-xl mb-1">
                      {member.name}
                    </h2>
                    <p className="text-sm font-medium text-[#20B486] mb-4">
                      {member.role}
                    </p>
                    <p className="text-[#667085] text-[15px] leading-[1.6]">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <ScrollReveal variant="scale">
              <div className="max-w-2xl mx-auto rounded-3xl bg-[#EDF2FF] border-[1.75px] border-[#101A2C] p-10 sm:p-14 text-center">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#101A2C] text-[#6EE7C4] flex items-center justify-center mx-auto mb-6">
                    <Users className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-bold text-[#101A2C] text-2xl sm:text-3xl tracking-[-0.025em] mb-4">
                    Team details will be published when approved.
                  </h2>
                  <p className="text-[#101A2C]/80 text-base leading-[1.65] max-w-[46ch] mx-auto mb-8">
                    We do not display placeholder profiles or invented biographies.
                    Once approved names, roles, bios, and portraits are supplied,
                    they will appear here.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href="/about"
                      onClick={(e) => go(e, '/about')}
                      className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#E6F7F1] border-[1.5px] border-[#101A2C] text-[#101A2C] text-sm font-semibold px-6 py-3 min-h-[44px] transition-colors"
                    >
                      Learn About SOLVLABS
                    </a>
                    <a
                      href="/contact"
                      onClick={(e) => go(e, '/contact')}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#101A2C] text-[#101A2C] hover:text-white text-sm font-semibold px-6 py-3 min-h-[44px] transition-colors"
                    >
                      Discuss a Project
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </div>
  );
}
