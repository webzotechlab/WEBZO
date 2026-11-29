#!/usr/bin/env python3
"""Build the WEBZO static pages.

Each page = _build/layout.html (shared head, navbar, footer, floating button)
          + _build/pages/<page>.html (page content)
          + reusable blocks from _build/blocks/ referenced as {{blockname}}.
Run from anywhere:  python3 _build/build.py
Outputs index.html, services.html, ... into the website root. No dependencies.
"""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(ROOT, '_build')

PAGES = {  # key: (output file, canonical path, <title>, meta description)
    'index':    ('index.html', '', 'WEBZO | Custom Software, SaaS & Cloud Engineering',
                 'WEBZO is a fully remote software engineering studio from India. We design and build custom web platforms, SaaS products, mobile apps, AI automation and cloud infrastructure.'),
    'services': ('services.html', 'services', 'Services | WEBZO',
                 'Custom web and SaaS development, mobile apps, AI automation, cloud and DevOps, UI/UX design, and security and performance optimisation.'),
    'process':  ('process.html', 'process', 'Our Process | WEBZO',
                 'Discovery, prototyping, agile engineering and deployment: how WEBZO takes a product from idea to production with no surprises.'),
    'work':     ('work.html', 'work', 'Concept Projects | WEBZO',
                 'Concept projects showing how WEBZO approaches e-commerce, logistics SaaS and AI automation problems: plan, stack and design targets.'),
    'about':    ('about.html', 'about', 'About | WEBZO',
                 'WEBZO is the remote-first software studio of Webzo Tech Lab, India. Honest estimates, code you own and radical transparency.'),
    'contact':  ('contact.html', 'contact', 'Contact | WEBZO',
                 'Start a project with WEBZO. Email contact@webzo.co.in, call or WhatsApp +91 63530 02399. Replies within 2 business hours.'),
    'privacy':  ('privacy.html', 'privacy', 'Privacy Policy | WEBZO',
                 'How Webzo Tech Lab collects, uses and protects personal data submitted through webzo.co.in.'),
    '404':      ('404.html', '404', 'Page not found | WEBZO', 'This page could not be found.'),
}
NAV = [('services', 'services.html', 'Services'), ('process', 'process.html', 'Process'),
       ('work', 'work.html', 'Work'), ('about', 'about.html', 'About'), ('contact', 'contact.html', 'Contact')]

ORG_LD = '''<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"Organization","name":"WEBZO","legalName":"Webzo Tech Lab","url":"https://webzo.co.in","logo":"https://webzo.co.in/assets/img/webzo-logo-480.png","email":"contact@webzo.co.in","telephone":"+91-63530-02399","areaServed":"Worldwide","address":{"@type":"PostalAddress","addressCountry":"IN"}}
  </script>'''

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

layout = expand(read('layout.html'))
for key, (out, canon, title, desc) in PAGES.items():
    nav = '\n'.join(f'        <a href="{href}"' + (' class="is-active" aria-current="page"' if k == key else '') + f'>{label}</a>'
                    for k, href, label in NAV)
    html = layout.replace('{{NAV}}', nav).replace('{{CONTENT}}', expand(read('pages', key + '.html')))
    html = html.replace('{{CUR_home}}', ' class="is-active" aria-current="page"' if key == 'index' else '')
    html = (html.replace('{{TITLE}}', esc(title)).replace('{{DESC}}', esc(desc)).replace('{{CANON}}', canon)
                .replace('{{KEY}}', key).replace('{{SCENE_JS}}', '<script src="assets/js/scene.js" defer></script>' if key == 'index' else '').replace('{{HEAD_EXTRA}}', ORG_LD if key == 'index' else
                         ('<meta name="robots" content="noindex">' if key == '404' else '')))
    with open(os.path.join(ROOT, out), 'w', encoding='utf-8') as f:
        f.write(html)
    print('built', out)
