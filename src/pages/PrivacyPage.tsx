import React from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

interface PrivacyPageProps {
  onNavigate: (to: string) => void;
}

const PRIVACY_SECTIONS = [
  {
    title: '1. Current website preview status',
    body: [
      `This website is currently operating as a frontend-only preview for ${COMPANY_INFO.name}. Information typed into the contact form stays strictly inside your browser session and is not transmitted to a server, email inbox, or external database.`,
      'Before this site accepts live enquiries in production, this starter draft should be reviewed by qualified legal counsel and updated with approved contact details, retention periods, and applicable regional disclosures.',
    ],
  },
  {
    title: '2. Information you choose to share',
    body: [
      'When a secure backend is connected in the future, enquiry submissions may include your name, work email address, organization, role, service area of interest, project description, and optional budget or timeline preferences.',
      'Please avoid submitting confidential, sensitive personal, or regulated data through any general website enquiry form.',
    ],
  },
  {
    title: '3. How submitted information would be used',
    body: [
      'Enquiry details are intended solely to understand your operational challenge, respond to your message, and prepare follow-up discussions regarding potential software engineering or digital transformation services.',
      `${COMPANY_INFO.name} does not state any intent to sell personal information to third parties.`,
    ],
  },
  {
    title: '4. Cookies and analytics',
    body: [
      'This frontend preview does not configure third-party advertising trackers or marketing analytics cookies. Your browser may store standard local preferences if you choose to interact with browser features.',
    ],
  },
  {
    title: '5. Security and privacy commitment',
    body: [
      'Security and privacy are core company values. When production hosting and backend enquiry handling are introduced, appropriate transport encryption, access controls, and data minimization practices should be documented here.',
    ],
  },
  {
    title: '6. Your privacy choices and updates',
    body: [
      'Once live contact channels are published, this section should explain how visitors can request access to, correction of, or deletion of submitted enquiry records. This policy draft may be updated as the website evolves.',
    ],
  },
];

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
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
        aria-labelledby="privacy-heading"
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
            id="privacy-heading"
            className="font-display font-bold text-[#101A2C] text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.08] tracking-[-0.03em] mb-4"
          >
            Privacy Policy
          </h1>
          <p className="text-[#475467] text-base sm:text-lg leading-[1.65] max-w-[60ch]">
            A clear, plain-language starter privacy policy drafted for the{' '}
            {COMPANY_INFO.name} website preview.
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
              <strong>Draft for review:</strong> This page is a starter template
              to support website readiness and does not constitute legal advice.
              Replace placeholder sections with counsel-approved wording, official
              contact details, and applicable data-protection disclosures before
              collecting live user data.
            </p>
          </div>

          <div className="space-y-8">
            {PRIVACY_SECTIONS.map((section) => (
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
              Have questions about how this preview works?
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/terms"
                onClick={(e) => go(e, '/terms')}
                className="studio-pill-btn px-5 py-2.5 min-h-[42px] text-sm"
              >
                Read Terms of Use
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
