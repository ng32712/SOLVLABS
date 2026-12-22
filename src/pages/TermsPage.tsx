import React from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

interface TermsPageProps {
  onNavigate: (to: string) => void;
}

const TERMS_SECTIONS = [
  {
    title: '1. Purpose of this website',
    body: [
      `This website introduces ${COMPANY_INFO.name}, its software engineering and digital transformation services, working process, and illustrative solution examples. Content is provided for general informational purposes only and does not create a binding service agreement.`,
    ],
  },
  {
    title: '2. Illustrative examples and draft status',
    body: [
      'Any interface mockups, workflow diagrams, or solution examples shown on this site are illustrative examples of systems that can be designed and built—they are not completed client case studies unless explicitly published as verified projects.',
      'Project scope, deliverables, pricing, timelines, and support commitments are governed solely by separate written agreements executed with clients.',
    ],
  },
  {
    title: '3. Contact enquiry submissions',
    body: [
      'Project enquiries submitted through the contact form are validated and stored securely for review by authorized SOLVLABS administrators. Submitting an enquiry starts a conversation and does not constitute a binding contract or guaranteed response window.',
    ],
  },
  {
    title: '4. Intellectual property',
    body: [
      `Unless otherwise noted, the ${COMPANY_INFO.name} name, original site text, layout, and custom graphics are presented as part of the ${COMPANY_INFO.name} website. Any third-party brand marks remain the property of their respective owners.`,
    ],
  },
  {
    title: '5. Acceptable use',
    body: [
      'Visitors agree to use this website lawfully and not to attempt to disrupt, reverse-engineer, scrape maliciously, or misuse the site or its forms.',
    ],
  },
  {
    title: '6. Disclaimers and limitation of liability',
    body: [
      'This preview website is provided on an “as is” basis without warranties of completeness, availability, or fitness for a particular purpose. Formal liability terms and governing law should be specified by legal counsel before commercial publication.',
    ],
  },
  {
    title: '7. Updates to these terms',
    body: [
      'These starter terms may be updated as services, legal entity details, and live platform features are finalized.',
    ],
  },
];

export function TermsPage({ onNavigate }: TermsPageProps) {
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
        aria-labelledby="terms-heading"
        className="relative overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#E4E8F0] bg-[#F8F9FC]"
      >
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F7659] hover:text-[#101A2C] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </a>
          <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#1D4ED8] mb-3">
            Legal · Starter Draft
          </p>
          <h1
            id="terms-heading"
            className="font-display font-bold text-[#101A2C] text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.08] tracking-[-0.03em] mb-4"
          >
            Terms of Use
          </h1>
          <p className="text-[#475467] text-base sm:text-lg leading-[1.65] max-w-[60ch]">
            Starter terms outlining general website usage for the{' '}
            {COMPANY_INFO.name} preview.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <div
            role="note"
            className="mb-10 rounded-2xl bg-[#EDF2FF] border border-[#C7D6FE] px-5 py-4 flex items-start gap-3.5"
          >
            <Info
              className="w-5 h-5 text-[#3568F5] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm leading-[1.6] text-[#101A2C]">
              <strong>Draft for review:</strong> These terms are a starter
              template and do not constitute legal advice. Have legal counsel
              add your registered entity details, governing jurisdiction, and
              approved commercial terms prior to official launch.
            </p>
          </div>

          <div className="space-y-8">
            {TERMS_SECTIONS.map((section) => (
              <article
                key={section.title}
                className="pb-8 border-b border-[#E4E8F0] last:border-b-0 last:pb-0"
              >
                <h2 className="font-display font-bold text-[#101A2C] text-xl sm:text-2xl tracking-[-0.02em] mb-3">
                  {section.title}
                </h2>
                <div className="space-y-3 text-[15px] sm:text-base text-[#475467] leading-[1.7] max-w-[68ch]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#E4E8F0] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#667085]">
              Want to learn more about our privacy practices?
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/privacy"
                onClick={(e) => go(e, '/privacy')}
                className="studio-pill-btn px-5 py-2.5 min-h-[42px] text-sm"
              >
                Read Privacy Policy
              </a>
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="inline-flex items-center justify-center rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-5 py-2.5 min-h-[42px] transition-colors"
              >
                Visit Contact Page
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
