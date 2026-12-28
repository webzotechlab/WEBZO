/**
 * Runs after `vite build`. GitHub Pages only serves files that exist, so this writes one HTML file
 * per route (dist/services.html is served at /services) with that page's own title, description,
 * canonical URL, social tags and structured data, plus 404.html and sitemap.xml.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { seoPages } from '../src/data/seo.js';
import { services } from '../src/data/services.js';
import { processFaqs } from '../src/data/process.js';

const SITE = 'https://webzo.co.in';
const NAME = 'Webzo Tech Lab';
const OG_IMAGE = `${SITE}/assets/img/og-image.jpg`;
const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;
const DIST = new URL('../dist/', import.meta.url);

const esc = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: NAME,
  alternateName: 'WEBZO',
  legalName: NAME,
  url: `${SITE}/`,
  email: 'contact@webzo.co.in',
  telephone: '+91-63530-02399',
  logo: { '@type': 'ImageObject', url: `${SITE}/assets/img/icon-512.png`, width: 512, height: 512 },
  description:
    'Software engineering studio from India building custom web platforms, SaaS, mobile apps, AI automation and cloud infrastructure.',
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+91-63530-02399',
      email: 'contact@webzo.co.in',
      availableLanguage: ['English'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    },
  ],
  sameAs: [
    'https://www.linkedin.com/company/webzo-tech-lab',
    'https://www.instagram.com/webzo.co.in',
    'https://x.com/WebzoTechLab',
    'https://github.com/webzotechlab',
  ],
};

const website = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${SITE}/`,
  name: NAME,
  alternateName: ['WEBZO', 'webzo.co.in'],
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
};

function structuredData(page) {
  const url = SITE + page.path;
  const graph = [
    organization,
    website,
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': SITE_ID },
      inLanguage: 'en-IN',
    },
  ];
  if (page.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: page.label, item: url },
      ],
    });
  }
  if (page.path === '/services') {
    for (const service of services) {
      graph.push({
        '@type': 'Service',
        name: service.title,
        description: service.shortDescription,
        url: `${url}#${service.id}`,
        provider: { '@id': ORG_ID },
      });
    }
  }
  if (page.path === '/process') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: processFaqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

// data-rh marks tags that react-helmet-async owns, so it replaces them on navigation
// instead of adding duplicates.
function head(page) {
  const title = esc(page.title);
  const description = esc(page.description);
  const url = SITE + page.path;
  return `<title>${title}</title>
    <meta data-rh="true" name="description" content="${description}" />
    <link data-rh="true" rel="canonical" href="${url}" />
    <meta data-rh="true" property="og:type" content="website" />
    <meta data-rh="true" property="og:title" content="${title}" />
    <meta data-rh="true" property="og:description" content="${description}" />
    <meta data-rh="true" property="og:url" content="${url}" />
    <meta data-rh="true" property="og:site_name" content="${NAME}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Webzo Tech Lab logo" />
    <meta data-rh="true" name="twitter:card" content="summary_large_image" />
    <meta data-rh="true" name="twitter:title" content="${title}" />
    <meta data-rh="true" name="twitter:description" content="${description}" />
    <meta name="twitter:site" content="@WebzoTechLab" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <script type="application/ld+json">${structuredData(page)}</script>`;
}

const template = await readFile(new URL('index.html', DIST), 'utf8');
if (!template.includes('<!--seo-->')) throw new Error('index.html is missing the <!--seo--> marker');
const render = (content) => template.replace('<!--seo-->', () => content);

for (const page of seoPages) {
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`;
  await writeFile(new URL(file, DIST), render(head(page)));
}

await writeFile(
  new URL('404.html', DIST),
  render(
    `<title>Page not found | ${NAME}</title>\n    <meta data-rh="true" name="robots" content="noindex, nofollow" />`
  )
);

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  new URL('sitemap.xml', DIST),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seoPages
  .map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
  .join('\n')}
</urlset>
`
);

console.log(`Wrote ${seoPages.length} pages, 404.html and sitemap.xml`);
