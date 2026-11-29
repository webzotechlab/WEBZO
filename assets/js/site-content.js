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
    { value: 6, decimals: 0, suffix: '', label: 'Core engineering services' },
    { value: 2, decimals: 0, suffix: ' hrs', label: 'Reply time on business days' },
    { value: 30, decimals: 0, suffix: ' days', label: 'Free bug fixes after launch' }
  ],

  /* ---- Development process (real content, edit freely) ------------ */
  process: [
    {
      title: 'Discovery & Architecture',
      desc: 'Workshops with your team to pin down goals, users and constraints. We map features, choose the stack and design the system before anyone writes code.',
      deliverables: ['Scope document and feature map', 'Architecture and data model', 'Fixed estimate and sprint plan'],
      time: 'Typically 1 to 2 weeks'
    },
    {
      title: 'UI/UX Prototyping',
      desc: 'User flows, wireframes and a high-fidelity clickable prototype in Figma. You test it with real users and sign off before development starts.',
      deliverables: ['Clickable Figma prototype', 'Design system and components', 'Usability notes and revisions'],
      time: 'Typically 2 to 3 weeks'
    },
    {
      title: 'Agile Engineering',
      desc: 'Two-week sprints with a live demo after each one. Every change is reviewed and tested in a shared repository you can follow, and preview links update automatically.',
      deliverables: ['Working software every sprint', 'Automated tests and code reviews', 'Weekly written progress updates'],
      time: 'Sprint by sprint, 4 to 16 weeks'
    },
    {
      title: 'Deployment & Scaling',
      desc: 'We launch on infrastructure as code with monitoring, backups and alerts in place, then tune performance and cost as real traffic arrives.',
      deliverables: ['Production launch and handover docs', 'Monitoring, alerts and backups', '30-day bug-fix period, then optional maintenance plan'],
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
      summary: 'Replacing a slow theme-based store with a fast headless storefront and a UPI-first checkout.',
      problem: 'Theme-based stores often load in 5 seconds or more on mobile data, and every extra second costs sales. Heavy apps and plugins pile up, and checkout takes too many steps.',
      solution: 'A headless Next.js storefront on an edge CDN, connected to the existing commerce backend. Optimised image pipeline, instant search, and a single-page checkout with UPI, cards and cash on delivery.',
      results: [['< 1.5s', 'Mobile load (LCP) on 4G'], ['95+', 'Lighthouse performance'], ['3 steps', 'Cart to order']],
      stack: ['Next.js', 'TypeScript', 'Shopify API', 'Razorpay', 'Vercel']
    },
    {
      concept: true,
      title: 'Real-time shipment tracking SaaS',
      sector: 'Logistics SaaS',
      metric: '< 2s', metricLabel: 'Target status update delay',
      summary: 'A multi-tenant tracking platform for logistics operators, with live maps and customer notifications.',
      problem: 'Operators juggle carrier portals, spreadsheets and phone calls to answer "where is my shipment?". Customers get no live updates, and support teams spend hours on status questions.',
      solution: 'Event-driven Node.js services that ingest carrier webhooks and GPS pings, a PostgreSQL core with per-tenant isolation, a React dashboard with live maps, and automatic WhatsApp and email updates for end customers.',
      results: [['< 2s', 'Event to dashboard'], ['99.9%', 'Availability design target'], ['Multi-tenant', 'Isolated data per client']],
      stack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS']
    },
    {
      concept: true,
      title: 'AI invoice processing assistant',
      sector: 'AI automation',
      metric: '80%+', metricLabel: 'Target fields auto-filled',
      summary: 'Invoices read, checked and queued for the ledger automatically, with a person approving anything uncertain.',
      problem: 'Finance teams key hundreds of supplier invoices and statements into their accounting system by hand every month. It is slow, error-prone and piles up at month-end.',
      solution: 'A Python pipeline that reads PDFs and scans, uses an LLM to extract and classify line items, checks totals and GST fields with rules, and sends low-confidence items to an approval queue before anything is posted.',
      results: [['80%+', 'Fields auto-filled'], ['100%', 'Exceptions reviewed by a person'], ['Same day', 'Invoice to ledger']],
      stack: ['Python', 'FastAPI', 'Claude API', 'PostgreSQL', 'Docker']
    }
  ]
};
