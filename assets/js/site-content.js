/* =====================================================================
   WEBZO — editable site content
   ---------------------------------------------------------------------
   Hero figures, process steps and concept projects live here so they can
   be edited in one place. Everything below is TRUE as written:
   - metrics are commitments WEBZO controls (services offered, reply time,
     the 30-day bug-fix period from the Master Service Agreement);
   - caseStudies are CONCEPT projects: how we would approach a problem,
     with design TARGETS, clearly labelled as concepts on the site.
   When you have real client work (with written permission to show it),
   add it with concept: false and real, verifiable results.
   ===================================================================== */

window.WEBZO_CONTENT = {
  /* ---- Hero figures -------------------------------------------------
     value counts up; prefix / suffix wrap it; label sits underneath.   */
  metrics: [
    { value: 6, decimals: 0, suffix: '', label: 'Services' },
    { value: 2, decimals: 0, suffix: ' hrs', label: 'Reply time' },
    { value: 30, decimals: 0, suffix: ' days', label: 'Free bug fixes' }
  ],

  /* ---- Development process (real content, edit freely) ------------ */
  process: [
    {
      title: 'Discovery & Architecture',
      desc: 'We pin down goals, users and scope, then design the system before any code.',
      deliverables: ['Scope document and feature map', 'Architecture and data model', 'Fixed estimate and sprint plan'],
      time: 'Typically 1 to 2 weeks'
    },
    {
      title: 'UI/UX Prototyping',
      desc: 'A clickable Figma prototype you test and approve before development.',
      deliverables: ['Clickable Figma prototype', 'Design system and components', 'Usability notes and revisions'],
      time: 'Typically 2 to 3 weeks'
    },
    {
      title: 'Agile Engineering',
      desc: 'Two-week sprints with a live demo after each one.',
      deliverables: ['Working software every sprint', 'Automated tests and code reviews', 'Weekly written progress updates'],
      time: 'Sprint by sprint, 4 to 16 weeks'
    },
    {
      title: 'Deployment & Scaling',
      desc: 'Launch with monitoring and backups in place, then tune as traffic grows.',
      deliverables: ['Production launch and handover docs', 'Monitoring, alerts and backups', '30 days of free bug fixes'],
      time: 'Launch week, then ongoing'
    }
  ],

  /* ---- Concept projects ---------------------------------------------
     concept: true shows a "Concept project" label. Figures are targets.  */
  caseStudies: [
    {
      concept: true,
      title: 'Headless storefront for a D2C fashion brand',
      sector: 'E-commerce',
      metric: '< 1.5s', metricLabel: 'Target mobile load (LCP)',
      summary: 'A fast headless store with UPI-first checkout.',
      problem: 'Theme stores load slowly on mobile and checkout takes too many steps.',
      solution: 'A headless Next.js store on the edge with a one-page UPI checkout.',
      results: [['< 1.5s', 'Mobile load (LCP) on 4G'], ['95+', 'Lighthouse performance'], ['3 steps', 'Cart to order']],
      stack: ['Next.js', 'TypeScript', 'Shopify API', 'Razorpay', 'Vercel']
    },
    {
      concept: true,
      title: 'Real-time shipment tracking SaaS',
      sector: 'Logistics SaaS',
      metric: '< 2s', metricLabel: 'Target status update delay',
      summary: 'Live maps and automatic customer updates.',
      problem: 'Status lives in portals and spreadsheets, so support answers the same question all day.',
      solution: 'Event-driven services, a live map dashboard and automatic WhatsApp updates.',
      results: [['< 2s', 'Event to dashboard'], ['99.9%', 'Availability design target'], ['Multi-tenant', 'Isolated data per client']],
      stack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS']
    },
    {
      concept: true,
      title: 'AI invoice processing assistant',
      sector: 'AI automation',
      metric: '80%+', metricLabel: 'Target fields auto-filled',
      summary: 'Invoices read and checked automatically, with a person approving edge cases.',
      problem: 'Hundreds of invoices are typed in by hand every month.',
      solution: 'An AI pipeline that extracts and checks line items, with a review queue for anything uncertain.',
      results: [['80%+', 'Fields auto-filled'], ['100%', 'Exceptions reviewed by a person'], ['Same day', 'Invoice to ledger']],
      stack: ['Python', 'FastAPI', 'Claude API', 'PostgreSQL', 'Docker']
    }
  ]
};
