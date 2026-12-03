#!/usr/bin/env python3
"""Build the WEBZO static pages.

Each page = _build/layout.html (shared head, navbar, footer, floating button)
          + _build/pages/<page>.html (page content)
          + reusable blocks from _build/blocks/ referenced as {{blockname}}.
Run from anywhere:  python3 _build/build.py
Outputs index.html, services.html, ... into the website root. No dependencies.
"""
import datetime, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(ROOT, '_build')

SITE = 'https://webzo.co.in'
SITE_NAME = 'Webzo Tech Lab'          # what Google should show as the site name
BRAND = 'WEBZO'                       # short brand, used as alternateName
LASTMOD = datetime.date.today().isoformat()
# Official profiles; they go into the Organization "sameAs". Keep in step with blocks/socials.html.
# Add the Google Business Profile (maps) link here once it is verified.
SAME_AS = ['https://www.linkedin.com/company/webzo-tech-lab', 'https://www.instagram.com/webzo.co.in',
           'https://x.com/WebzoTechLab', 'https://github.com/webzotechlab']

PAGES = {  # key: (output file, canonical path, <title>, meta description, breadcrumb label, schema.org page type)
    'index':    ('index.html', '', 'Webzo Tech Lab | Custom Software, Web & App Development, India',
                 'Webzo Tech Lab (WEBZO) is a remote software studio in India building custom websites, SaaS platforms, mobile apps, AI automation and cloud systems.',
                 'Home', 'WebPage'),
    'services': ('services.html', 'services', 'Web, App, AI & Cloud Development Services | Webzo Tech Lab',
                 'Custom web and SaaS development, iOS and Android apps, AI automation, cloud and DevOps, UI/UX design, and security and performance work by Webzo Tech Lab.',
                 'Services', 'CollectionPage'),
    'process':  ('process.html', 'process', 'Our Software Development Process | Webzo Tech Lab',
                 'Discovery, prototype, two-week agile sprints and launch: how Webzo Tech Lab takes a product from idea to production, with fixed estimates and weekly demos.',
                 'Process', 'WebPage'),
    'work':     ('work.html', 'work', 'Concept Projects & Approach | Webzo Tech Lab',
                 'Concept projects showing how Webzo Tech Lab approaches e-commerce, logistics SaaS and AI automation: the plan, the stack and the design targets.',
                 'Work', 'CollectionPage'),
    'about':    ('about.html', 'about', 'About Us | Webzo Tech Lab, Remote Software Studio in India',
                 'Webzo Tech Lab is a fully remote software engineering studio from India. Honest estimates, code you own and weekly transparency on every project.',
                 'About', 'AboutPage'),
    'contact':  ('contact.html', 'contact', 'Contact Webzo Tech Lab | Get a Free Consultation',
                 'Start a project with Webzo Tech Lab. Email contact@webzo.co.in or call / WhatsApp +91 63530 02399. Replies within 2 business hours, Mon to Sat.',
                 'Contact', 'ContactPage'),
    'privacy':  ('privacy.html', 'privacy', 'Privacy Policy | Webzo Tech Lab',
                 'How Webzo Tech Lab collects, uses and protects personal data submitted through webzo.co.in, under India\'s DPDP Act 2023.',
                 'Privacy policy', 'WebPage'),
    '404':      ('404.html', '404', 'Page not found | Webzo Tech Lab', 'This page could not be found.', 'Not found', None),
}
SITEMAP = {'index': '1.0', 'services': '0.9', 'contact': '0.8', 'process': '0.7', 'about': '0.7', 'work': '0.6', 'privacy': '0.3'}
NAV = [('services', 'services.html', 'Services'), ('process', 'process.html', 'Process'),
       ('work', 'work.html', 'Work'), ('about', 'about.html', 'About'), ('contact', 'contact.html', 'Contact')]

SERVICES = [  # (anchor on services.html, name, description) – keep in step with blocks/service_details.html
    ('web-saas', 'Web & SaaS Development', 'Custom websites, web applications and SaaS platforms on a maintainable, modern codebase.'),
    ('mobile', 'Mobile App Development (iOS & Android)', 'Cross-platform mobile apps from one codebase that feel native and work offline.'),
    ('ai', 'AI Automation', 'Practical AI agents and workflow automation connected to your documents and tools.'),
    ('cloud', 'Cloud & DevOps', 'Cloud infrastructure, CI/CD pipelines and monitoring so deploys are routine and costs make sense.'),
    ('design', 'UI/UX Design', 'User research, prototypes and design systems tested before they are built.'),
    ('security', 'Security & Performance Optimisation', 'Audits and fixes for slow or exposed live products, prioritised by impact.'),
]
FAQ = [  # keep in step with the FAQ on pages/process.html
    ('How much does a project cost?', 'It depends on scope. You get a fixed estimate before work starts.'),
    ('How long does it take?', 'A website takes 3 to 6 weeks. An app MVP takes 8 to 16 weeks.'),
    ('Who owns the code?', 'You do, once the project is paid in full.'),
    ('What happens after launch?', '30 days of free bug fixes, then an optional maintenance plan.'),
    ('Can you work with our existing team or codebase?', 'Yes. We follow your conventions and tools.'),
    ('Do you sign an NDA?', 'Yes, happily, before you share any details.'),
]

ORG_ID, SITE_ID = SITE + '/#organization', SITE + '/#website'

def url(canon):
    return f'{SITE}/{canon}'

def organization():
    org = {
        '@type': 'Organization', '@id': ORG_ID, 'name': SITE_NAME, 'alternateName': BRAND, 'legalName': SITE_NAME,
        'url': SITE + '/', 'email': 'contact@webzo.co.in', 'telephone': '+91-63530-02399',
        'logo': {'@type': 'ImageObject', '@id': SITE + '/#logo', 'url': SITE + '/assets/img/icon-512.png',
                 'contentUrl': SITE + '/assets/img/icon-512.png', 'width': 512, 'height': 512, 'caption': SITE_NAME},
        'image': {'@id': SITE + '/#logo'},
        'description': 'Fully remote software engineering studio from India building custom web platforms, SaaS, mobile apps, AI automation and cloud infrastructure.',
        'address': {'@type': 'PostalAddress', 'addressCountry': 'IN'},
        'areaServed': [{'@type': 'Country', 'name': 'India'}, 'Worldwide'],
        'knowsAbout': ['Custom software development', 'Web development', 'SaaS development', 'Mobile app development',
                       'AI automation', 'Cloud computing', 'DevOps', 'UI/UX design', 'Web performance', 'Application security'],
        'contactPoint': [{'@type': 'ContactPoint', 'contactType': 'sales', 'telephone': '+91-63530-02399',
                          'email': 'contact@webzo.co.in', 'areaServed': ['IN', 'Worldwide'], 'availableLanguage': ['English'],
                          'hoursAvailable': {'@type': 'OpeningHoursSpecification',
                                             'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                                             'opens': '09:00', 'closes': '18:00'}}],
    }
    if SAME_AS:
        org['sameAs'] = SAME_AS
    return org

def website():
    return {'@type': 'WebSite', '@id': SITE_ID, 'url': SITE + '/', 'name': SITE_NAME, 'alternateName': [BRAND, 'webzo.co.in'],
            'description': 'Custom software, web, app, AI and cloud engineering from a fully remote team in India.',
            'inLanguage': 'en-IN', 'publisher': {'@id': ORG_ID}}

def breadcrumb(key):
    _, canon, _, _, label, _ = PAGES[key]
    items = [('Home', url(''))] + ([] if key == 'index' else [(label, url(canon))])
    return {'@type': 'BreadcrumbList', '@id': url(canon) + '#breadcrumb',
            'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(items)]}

def structured_data(key):
    out, canon, title, desc, label, ptype = PAGES[key]
    if ptype is None:
        return ''
    page = {'@type': ptype, '@id': url(canon) + '#webpage', 'url': url(canon), 'name': title, 'description': desc,
            'isPartOf': {'@id': SITE_ID}, 'inLanguage': 'en-IN', 'dateModified': LASTMOD,
            'primaryImageOfPage': {'@type': 'ImageObject', 'url': SITE + '/assets/img/og-image.jpg', 'width': 1200, 'height': 630}}
    graph = [organization(), website(), page]
    if key == 'index':
        page['about'] = {'@id': ORG_ID}
    else:
        page['breadcrumb'] = {'@id': url(canon) + '#breadcrumb'}
        graph.append(breadcrumb(key))
    if key in ('index', 'services'):
        services = [{'@type': 'Service', '@id': f'{SITE}/services#{a}', 'name': n, 'description': d, 'serviceType': n,
                     'url': f'{SITE}/services#{a}', 'provider': {'@id': ORG_ID},
                     'areaServed': [{'@type': 'Country', 'name': 'India'}, 'Worldwide']} for a, n, d in SERVICES]
        if key == 'services':
            graph.extend(services)
            page['mainEntity'] = {'@type': 'ItemList', 'itemListElement':
                                  [{'@type': 'ListItem', 'position': i + 1, 'item': {'@id': s['@id']}} for i, s in enumerate(services)]}
        else:
            graph[0]['hasOfferCatalog'] = {'@type': 'OfferCatalog', 'name': 'Software engineering services',
                                           'itemListElement': [{'@type': 'Offer', 'itemOffered': {'@type': 'Service', 'name': n, 'url': f'{SITE}/services#{a}'}}
                                                               for a, n, _ in SERVICES]}
    if key == 'process':
        graph.append({'@type': 'FAQPage', '@id': url(canon) + '#faq', 'isPartOf': {'@id': url(canon) + '#webpage'},
                      'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ]})
    if key == 'contact':
        page['mainEntity'] = {'@id': ORG_ID}
    data = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, separators=(',', ':'))
    return '<script type="application/ld+json">' + data.replace('</', '<\\/') + '</script>'

def crumbs_html(key):
    label = PAGES[key][4]
    return ('<nav class="crumbs" aria-label="Breadcrumb"><ol>'
            '<li><a href="index.html">Home</a></li>'
            f'<li><span aria-current="page">{label}</span></li></ol></nav>')

def read(*p):
    with open(os.path.join(B, *p), encoding='utf-8') as f:
        return f.read()

def esc(s):
    return s.replace('&', '&amp;').replace('"', '&quot;')

def expand(text):
    blocks_dir = os.path.join(B, 'blocks')
    for _ in range(3):  # blocks may contain blocks
        text = re.sub(r'\{\{([a-z_]+)\}\}', lambda m: read('blocks', m.group(1) + '.html')
                      if os.path.exists(os.path.join(blocks_dir, m.group(1) + '.html')) else m.group(0), text)
    return text

PAGE_FILES = {v[0]: v[1] for k, v in PAGES.items() if k != '404'}

def clean_links(html):
    # Link to the same clean URLs as the canonical tags and sitemap (/about, not about.html), so Google
    # does not crawl .html duplicates and report them as "Alternate page with proper canonical tag".
    def sub(m):
        path = PAGE_FILES.get(m.group(2))
        return m.group(0) if path is None else f'{m.group(1)}"/{path}{m.group(3) or ""}"'
    return re.sub(r'(href=)"([a-z0-9-]+\.html)(#[^"]*)?"', sub, html)

layout = expand(read('layout.html'))
for key, (out, canon, title, desc, label, ptype) in PAGES.items():
    nav = '\n'.join(f'        <a href="{href}"' + (' class="is-active" aria-current="page"' if k == key else '') + f'>{label}</a>'
                    for k, href, label in NAV)
    html = layout.replace('{{NAV}}', nav).replace('{{CONTENT}}', expand(read('pages', key + '.html')))
    html = html.replace('{{CUR_home}}', ' class="is-active" aria-current="page"' if key == 'index' else '')
    head = [structured_data(key)]
    if key == 'index':  # LCP: the hero still is a CSS background, so tell the browser about it early
        head.append('<link rel="preload" as="image" href="assets/img/scene-hero.webp" type="image/webp" media="(min-width: 701px)" fetchpriority="high">')
        head.append('<link rel="preload" as="image" href="assets/img/scene-hero-m.webp" type="image/webp" media="(max-width: 700px)" fetchpriority="high">')
    if key == '404':  # served at any missing URL, so resolve relative links from the site root
        head = ['<base href="/">', '<meta name="robots" content="noindex, follow">']
        # no canonical / og:url here: a canonical would invite Google to crawl /404 as if it were a real page
        html = re.sub(r'\n\s*<link rel="canonical"[^>]*>', '', html)
        html = re.sub(r'\n\s*<meta property="og:url"[^>]*>', '', html)
    else:
        head.append('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">')
    html = (html.replace('{{TITLE}}', esc(title)).replace('{{DESC}}', esc(desc)).replace('{{CANON}}', canon)
                .replace('{{CRUMBS}}', crumbs_html(key)).replace('{{SITE_NAME}}', SITE_NAME)
                .replace('{{KEY}}', key).replace('{{SCENE_JS}}', '<script src="assets/js/scene.js" defer></script>' if key == 'index' else '')
                .replace('{{HEAD_EXTRA}}', '\n  '.join(h for h in head if h)))
    html = clean_links(html)
    with open(os.path.join(ROOT, out), 'w', encoding='utf-8') as f:
        f.write(html)
    print('built', out)

with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
            'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n')
    for key, prio in SITEMAP.items():
        u = url(PAGES[key][1])
        f.write(f'  <url><loc>{u}</loc><xhtml:link rel="alternate" hreflang="en-IN" href="{u}"/>'
                f'<xhtml:link rel="alternate" hreflang="x-default" href="{u}"/>'
                f'<lastmod>{LASTMOD}</lastmod><changefreq>monthly</changefreq><priority>{prio}</priority></url>\n')
    f.write('</urlset>\n')
print('built sitemap.xml')
