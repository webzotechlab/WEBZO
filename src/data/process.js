export const processSteps = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    description:
      'We map your product goals, user flows, technical constraints, and integration points before writing production code.',
    duration: '1–2 weeks',
    durationTag: 'Weeks 1–2',
    deliverable: 'Scope document and fixed estimate.',
    receives: [
      'Product scope & technical architecture',
      'Milestone plan & fixed-scope estimate',
      'Risk register & integration map',
    ],
    draft: true,
  },
  {
    step: '02',
    title: 'UI/UX Prototyping',
    description:
      'We design key screens, component states, and responsive layouts so you can review and refine the experience early.',
    duration: '1–2 weeks',
    durationTag: 'Weeks 2–3',
    deliverable: 'Interactive prototype and design tokens.',
    receives: [
      'Interactive Figma prototype & user flows',
      'Design system tokens & component states',
      'Responsive desktop & mobile layouts',
    ],
    draft: true,
  },
  {
    step: '03',
    title: 'Agile Engineering',
    description:
      'We build in two-week sprints with staging previews, clean pull requests, and transparent progress updates.',
    duration: '3–8 weeks',
    durationTag: '2-week sprints',
    deliverable: 'Weekly staging builds and tested codebase.',
    receives: [
      'Live staging previews every sprint',
      'Clean, documented & tested codebase',
      'CI/CD pipeline & automated checks',
    ],
    draft: true,
  },
  {
    step: '04',
    title: 'Deployment & Scaling',
    description:
      'Launch with monitoring and backups in place, then tune as traffic grows.',
    duration: '1 week + 30 days support',
    durationTag: 'Launch week, then ongoing',
    deliverable: 'Live production release and full code handover.',
    receives: [
      'Production launch and handover docs',
      'Monitoring, alerts and backups',
      '30 days of free bug fixes',
    ],
    draft: true,
  },
];

export const sprintCadence = [
  {
    day: 'Day 1',
    title: 'Sprint planning',
    description: 'A short call to agree on what the next two weeks cover.',
  },
  {
    day: 'Daily',
    title: 'Async updates',
    description: 'Progress on a shared board. Same-day answers.',
  },
  {
    day: 'Friday',
    title: 'Written report',
    description: 'What shipped, what is next, any risks.',
  },
  {
    day: 'Day 10',
    title: 'Live demo',
    description: 'Working software on a preview link.',
  },
];

export const processFaqs = [
  {
    id: 'cost',
    question: 'How much does a project cost?',
    answer:
      'It depends on scope. You get a fixed estimate before work starts, or a transparent monthly retainer if you need a dedicated team.',
  },
  {
    id: 'timeline',
    question: 'How long does it take?',
    answer:
      'Most focused MVPs and marketing platforms take 4 to 8 weeks, while larger SaaS or AI platforms take 8 to 14 weeks depending on scope and integrations.',
  },
  {
    id: 'ownership',
    question: 'Who owns the code?',
    answer:
      'You own 100% of the source code, design files, and cloud accounts upon milestone completion, with clean repositories and documentation.',
  },
  {
    id: 'after-launch',
    question: 'What happens after launch?',
    answer:
      'We monitor the initial rollout, assist with handover, and stay available for future iterations. Every project includes 30 days of free bug fixes after launch.',
  },
  {
    id: 'existing-team',
    question: 'Can you work with our existing team or codebase?',
    answer:
      'Yes. We regularly join existing repositories, collaborate in your Slack or Linear workspace, and follow your pull request and deployment workflows.',
  },
  {
    id: 'nda',
    question: 'Do you sign an NDA?',
    answer:
      'Yes, we are happy to sign a mutual NDA before our first discovery call or before you share any proprietary specs and code.',
  },
];
