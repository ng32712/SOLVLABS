/**
 * SOLVLABS structured site content.
 *
 * Content is kept separate from presentation so approved projects, team profiles,
 * contact details, budget options, and services can be added or updated cleanly
 * without modifying page layouts.
 */

export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/projects'
  | '/our-process'
  | '/team'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/admin';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  overview: string;
  helpsWith: string[];
  deliverables: string[];
  suitedFor: string[];
  enquiryOption: string;
}

export interface ProcessStep {
  number: string;
  name: string;
  summary: string;
  detail: string;
}

export interface SolutionExample {
  id: string;
  category: 'operations' | 'portals' | 'analytics';
  categoryLabel: string;
  title: string;
  summary: string;
  typicalChallenge: string;
  exampleCapabilities: string[];
  image: string;
  imageAlt: string;
}

/**
 * Schema ready for approved, verified case studies.
 * Add real project records here once client approval and details are confirmed.
 */
export interface VerifiedProject {
  id: string;
  name: string;
  industry?: string;
  challenge: string;
  approach: string;
  solution: string;
  outcomes: string;
  technologies: string[];
  images: { src: string; alt: string }[];
}

/**
 * Schema ready for approved real team member profiles.
 * Add records here only once names, roles, bios, and portraits are approved.
 */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  imageAlt?: string;
}

export const COMPANY_INFO = {
  name: 'SOLVLABS',
  category: 'Software Engineering & Digital Transformation',
  tagline: 'Turning Problems Into Digital Solutions.',
  description:
    'SOLVLABS helps businesses and organizations solve operational problems through thoughtfully designed software, digital systems and technology services.',
  vision:
    'To become a globally trusted technology company that empowers businesses and organizations through innovative digital solutions.',
  mission:
    'To identify real-world business challenges and transform them into practical, secure, reliable and scalable technology solutions.',
  purpose:
    'Help people and organizations move from inefficient manual processes to effective digital systems.',
  valuesList:
    'Problem-solving; integrity; quality; security and privacy; customer success; continuous learning.',
  heroBody:
    'We help businesses and organizations replace inefficient manual processes with practical digital systems—designed around the way they work.',
  launchYear: 2026,
};

/**
 * Automatically returns the current calendar year or a range (e.g. "2026–2027")
 * once the system clock moves past the launch year.
 */
export function formatCopyrightYear(currentYear: number): string {
  return currentYear > COMPANY_INFO.launchYear
    ? `${COMPANY_INFO.launchYear}–${currentYear}`
    : String(currentYear);
}

export const LEGAL_ROUTES: RouteMeta[] = [
  {
    path: '/privacy',
    label: 'Privacy',
    title: 'Privacy Policy (Starter Draft) — SOLVLABS',
    description:
      'Starter draft privacy policy for the SOLVLABS website preview explaining how information is handled before a production backend is connected.',
  },
  {
    path: '/terms',
    label: 'Terms',
    title: 'Terms of Use (Starter Draft) — SOLVLABS',
    description:
      'Starter draft terms of use for the SOLVLABS website preview covering general usage, illustrative examples, and intellectual property.',
  },
];

export const ADMIN_ROUTE: RouteMeta = {
  path: '/admin',
  label: 'Admin',
  title: 'Admin Console — SOLVLABS',
  description:
    'Protected SOLVLABS management console for enquiries, verified projects, team profiles, and public contact settings.',
};

export const LEGAL_LINKS: { label: string; href: RoutePath }[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'SOLVLABS — Turning Problems Into Digital Solutions',
    description:
      'SOLVLABS helps businesses and organizations solve operational problems through thoughtfully designed software, digital systems and technology services.',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About SOLVLABS — Software Engineering & Digital Transformation',
    description:
      'Learn about SOLVLABS, our vision, mission, objectives, and practical values for building dependable digital systems.',
  },
  {
    path: '/services',
    label: 'Services',
    title: 'Services — SOLVLABS',
    description:
      'Explore Custom Software Development, Digital Transformation, AI & Data Solutions, and Technology Consultancy & Support.',
  },
  {
    path: '/projects',
    label: 'Projects',
    title: 'Projects & Solution Examples — SOLVLABS',
    description:
      'Explore examples of operational software, customer portals, and reporting tools SOLVLABS can help organizations build.',
  },
  {
    path: '/our-process',
    label: 'Our Process',
    title: 'Our Process — SOLVLABS',
    description:
      'See how SOLVLABS works through Discover, Define, Design, Build, Verify, Deploy, and Support.',
  },
  {
    path: '/team',
    label: 'Team',
    title: 'Team — SOLVLABS',
    description:
      'Meet the people behind SOLVLABS. Approved team profiles will be published here when ready.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact SOLVLABS — Discuss a Project',
    description:
      'Share the operational problem you want to solve and explore how SOLVLABS can help.',
  },
];

export const HERO_VISUAL = {
  src: '/src/assets/images/hero_workflow_visual_1797781322767.jpg',
  alt: 'Abstract illustration of connected white interface panels linked by blue workflow pathways and dark navy foundation blocks',
};

export const CAPABILITY_LABELS = [
  'Custom Software',
  'Process Automation',
  'System Integration',
  'Technology Support',
];

export const PROBLEM_VALUE_CARDS = [
  {
    number: '01',
    title: 'Reduce repetitive work',
    description:
      'Replace error-prone manual entry and back-and-forth spreadsheets with clear, structured digital workflows.',
  },
  {
    number: '02',
    title: 'Connect information',
    description:
      'Bring disconnected tools, records, and teams together so essential information stays accurate and accessible.',
  },
  {
    number: '03',
    title: 'Improve visibility',
    description:
      'Give decision-makers a clearer view of day-to-day progress, bottlenecks, and operational status.',
  },
  {
    number: '04',
    title: 'Support growth',
    description:
      'Build reliable, maintainable foundations that can adapt as your organization and workload evolve.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    number: '01',
    title: 'Custom Software Development',
    shortDescription:
      'Purpose-built web applications, internal tools, and customer portals shaped around how your organization operates.',
    overview:
      'When off-the-shelf software forces your team into awkward workarounds, custom engineering creates a calmer, better-fitting alternative built directly around your real workflow.',
    helpsWith: [
      'Replacing fragmented spreadsheets, paper forms, and disconnected tools',
      'Building internal operational applications tailored to specific teams',
      'Creating secure portals for customers, partners, or field staff',
      'Modernizing existing software that is difficult to maintain or extend',
    ],
    deliverables: [
      'Requirements summary and system architecture plan',
      'Responsive web application interface and working prototype',
      'Tested, maintainable application codebase and documentation',
      'Deployment support and handover guidance for your team',
    ],
    suitedFor: [
      'Organizations outgrowing manual spreadsheets or generic tools',
      'Teams with unique operational steps that off-the-shelf products miss',
      'Businesses needing a dependable long-term foundation for core processes',
    ],
    enquiryOption: 'Custom software',
  },
  {
    id: 'digital-transformation',
    number: '02',
    title: 'Digital Transformation',
    shortDescription:
      'Practical digitization of manual processes, system integration, and phased transitions to modern digital workflows.',
    overview:
      'Digital transformation works best when it is grounded in daily reality. We help map where time is lost, prioritize practical improvements, and transition teams smoothly without unnecessary disruption.',
    helpsWith: [
      'Documenting and simplifying slow manual approval or tracking processes',
      'Connecting separate software tools so data moves reliably between them',
      'Moving records and workflows from ad-hoc files into organized systems',
      'Planning realistic, step-by-step rollouts that teams can adopt comfortably',
    ],
    deliverables: [
      'Current-state workflow review and improvement roadmap',
      'Process automation specifications and integration plans',
      'Phased implementation milestones aligned to operational priorities',
      'User onboarding materials and adoption support',
    ],
    suitedFor: [
      'Established organizations relying heavily on paper or manual handoffs',
      'Teams managing duplicate data across multiple disconnected systems',
      'Leaders looking for clear, manageable digital modernization steps',
    ],
    enquiryOption: 'Digital transformation',
  },
  {
    id: 'ai-data',
    number: '03',
    title: 'AI & Data Solutions',
    shortDescription:
      'Clear reporting, structured data workflows, and practical automation that help teams work from dependable information.',
    overview:
      'Good decisions depend on trustworthy, well-organized information. We focus on practical data organization, reporting clarity, and targeted automation where it genuinely reduces effort.',
    helpsWith: [
      'Consolidating scattered operational data into consistent structures',
      'Designing clear reporting views for routine management review',
      'Identifying practical, safe opportunities for intelligent automation',
      'Improving data quality, validation, and reliability across workflows',
    ],
    deliverables: [
      'Data flow assessment and structuring recommendations',
      'Reporting dashboards and repeatable summary workflows',
      'Evaluated automation prototypes scoped to clear business tasks',
      'Data privacy and governance considerations for practical use',
    ],
    suitedFor: [
      'Teams spending significant time manually assembling routine reports',
      'Organizations seeking clearer visibility across operational records',
      'Businesses wanting to explore AI and automation responsibly and practically',
    ],
    enquiryOption: 'AI/data',
  },
  {
    id: 'consultancy-support',
    number: '04',
    title: 'Technology Consultancy & Support',
    shortDescription:
      'Clear technical guidance, thoughtful planning, and ongoing maintenance to keep your systems reliable after launch.',
    overview:
      'Technology decisions carry long-term consequences. We work alongside your organization to clarify options in plain language, avoid unnecessary complexity, and support systems after they go live.',
    helpsWith: [
      'Evaluating build-versus-buy choices with honest trade-offs',
      'Reviewing existing software reliability, maintainability, and usability',
      'Scoping technical projects before committing major budget or time',
      'Maintaining, updating, and refining digital systems post-launch',
    ],
    deliverables: [
      'Plain-language technical assessment and option comparison',
      'Scoped project plan covering phases, risks, and dependencies',
      'Ongoing maintenance, bug resolution, and minor enhancement support',
      'Clear documentation for internal stakeholders and future maintainers',
    ],
    suitedFor: [
      'Organizations planning a software initiative without an in-house technical lead',
      'Teams seeking an independent review of current systems or proposals',
      'Businesses needing steady, dependable support after software delivery',
    ],
    enquiryOption: 'Consultancy/support',
  },
];

export const WHY_SOLVLABS_POINTS = [
  {
    title: 'Understand before building',
    description:
      'We start by listening and mapping how work actually happens today—never rushing straight to a predetermined tool.',
  },
  {
    title: 'Design around your workflow',
    description:
      'Software should fit the people who use it every day, reducing friction instead of introducing new layers of complexity.',
  },
  {
    title: 'Build for security and maintainability',
    description:
      'We prioritize clean structure, careful data handling, testing, and clear documentation so systems stay dependable.',
  },
  {
    title: 'Support after launch',
    description:
      'Delivery is only the beginning. We help teams adopt new tools smoothly and remain available as needs evolve.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    name: 'Discover',
    summary: 'Understand the real operational challenge and context.',
    detail:
      'We listen to stakeholders and the people doing the daily work to uncover bottlenecks, constraints, manual handoffs, and what a better way of working looks like.',
  },
  {
    number: '02',
    name: 'Define',
    summary: 'Clarify scope, priorities, and practical requirements.',
    detail:
      'Together we translate findings into a clear, realistic plan—agreeing on core needs, boundaries, technical direction, and sensible milestones before engineering begins.',
  },
  {
    number: '03',
    name: 'Design',
    summary: 'Shape intuitive interfaces and dependable workflows.',
    detail:
      'We design clear user journeys, screen layouts, and system structures so you can review how the solution will work before full development effort is invested.',
  },
  {
    number: '04',
    name: 'Build',
    summary: 'Engineer clean, secure, and maintainable software.',
    detail:
      'Using modern engineering practices, we build the solution incrementally—keeping progress visible and prioritizing reliability, security, and readable code.',
  },
  {
    number: '05',
    name: 'Verify',
    summary: 'Test thoroughly against real-world scenarios.',
    detail:
      'Before launch, we check usability, core workflows, data integrity, edge cases, and accessibility to make sure the system performs as expected for everyday users.',
  },
  {
    number: '06',
    name: 'Deploy',
    summary: 'Release smoothly with clear guidance and handover.',
    detail:
      'We prepare the live environment carefully, plan a calm transition from existing processes, and provide concise documentation so your team feels ready.',
  },
  {
    number: '07',
    name: 'Support',
    summary: 'Keep systems healthy, useful, and ready to evolve.',
    detail:
      'After launch, we support adoption, address issues promptly, maintain reliability, and help plan measured improvements as your organization grows.',
  },
];

/**
 * Clearly labeled illustrative SOLUTION EXAMPLES (not completed client case studies).
 */
export const SOLUTION_EXAMPLES: SolutionExample[] = [
  {
    id: 'workflow-management',
    category: 'operations',
    categoryLabel: 'Operations',
    title: 'Workflow Management Systems',
    summary:
      'Centralized tools for tracking requests, multi-step approvals, task assignments, and status updates without scattered emails or spreadsheets.',
    typicalChallenge:
      'Important tasks get delayed or duplicated when handoffs live across email threads, chat messages, and manual tracking sheets.',
    exampleCapabilities: [
      'Structured request intake and routing',
      'Clear approval stages and ownership',
      'Audit-ready status history and reminders',
    ],
    image: '/assets/aistudio/image_45343d4c.png',
    imageAlt: 'Diagram illustrating connected software workflow windows linked to a data store, sign-in step, and confirmation screen',
  },
  {
    id: 'customer-portals',
    category: 'portals',
    categoryLabel: 'Portals',
    title: 'Customer & Partner Portals',
    summary:
      'Secure self-service portals where customers or partners can submit information, review documents, and check progress at any time.',
    typicalChallenge:
      'Staff spend hours answering repetitive status emails and manually collecting forms or supporting documents from external contacts.',
    exampleCapabilities: [
      'Role-based access for external users',
      'Organized document submission and tracking',
      'Clear self-service request history',
    ],
    image: '/assets/aistudio/image_ba7f2339.png',
    imageAlt: 'Fanned showcase of partner portal web interfaces and software platform examples',
  },
  {
    id: 'reporting-tools',
    category: 'analytics',
    categoryLabel: 'Analytics',
    title: 'Operational Reporting Tools',
    summary:
      'Clean reporting dashboards and summary views that consolidate routine operational data into clear, repeatable snapshots.',
    typicalChallenge:
      'Preparing weekly or monthly management updates takes hours of manual copying and reconciling across disconnected files.',
    exampleCapabilities: [
      'Unified views of key operational records',
      'Repeatable reporting without manual formatting',
      'Clear filtering by period, team, or category',
    ],
    image: '/assets/aistudio/image_6ce0916d.png',
    imageAlt: 'Custom web portal dashboard layout featuring activity overview chart, booking calendar, and multi-tenant app card',
  },
];

/**
 * Verified client case studies will appear here once approved.
 * Intentionally empty so no fabricated project work is ever presented.
 */
export const VERIFIED_PROJECTS: VerifiedProject[] = [];

/**
 * Approved real team member profiles will appear here once supplied.
 * Intentionally empty so no fabricated staff, roles, or portraits are ever shown.
 */
export const TEAM_MEMBERS: TeamMember[] = [];

export const ABOUT_OBJECTIVES = [
  'Digitize inefficient processes',
  'Deliver secure, reliable and maintainable software',
  'Align technology decisions with business goals',
  'Build customer relationships through transparent delivery and support',
  'Continuously improve engineering practices',
];

export const ABOUT_VALUES = [
  {
    title: 'Problem-solving',
    explanation: 'Investigate the real challenge before proposing a solution.',
  },
  {
    title: 'Integrity',
    explanation: 'Communicate clearly and protect customer interests.',
  },
  {
    title: 'Quality',
    explanation: 'Value maintainability, testing and documentation.',
  },
  {
    title: 'Security and privacy',
    explanation: 'Handle customer data responsibly.',
  },
  {
    title: 'Customer success',
    explanation: 'Focus on useful adoption.',
  },
  {
    title: 'Continuous learning',
    explanation: 'Keep learning and improving.',
  },
];

export const CONTACT_FORM_OPTIONS = {
  helpTopics: [
    'Custom software',
    'Digital transformation',
    'AI/data',
    'Integration/cloud',
    'Consultancy/support',
    'Not sure',
  ],
  // Easy to configure later when commercial bands are approved
  budgetRanges: [
    'Not yet defined',
    'Under discussion after discovery',
    'Small focused engagement',
    'Medium multi-phase project',
    'Larger transformation initiative',
  ],
  timelines: [
    'Flexible / exploring options',
    'Within the next 1–2 months',
    'Within the next 3–6 months',
    'Longer-term planning',
  ],
};

/**
 * Placeholder config for future approved contact & social details.
 * Empty values are intentionally omitted from public UI rather than invented.
 */
export const CONTACT_DETAILS: {
  email?: string;
  phone?: string;
  location?: string;
  socialLinks: { label: string; href: string }[];
} = {
  email: undefined,
  phone: undefined,
  location: undefined,
  socialLinks: [],
};
