import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../../data/siteConfig';
import { seoPages } from '../../data/seo';

/**
 * Per-route head tags. Indexable pages take title and description from src/data/seo.js, which
 * scripts/build-pages.js also writes into each page's static HTML.
 */
export function Seo({ title: titleProp, description: descriptionProp, path = '/', noIndex = false }) {
  const meta = noIndex ? undefined : seoPages.find((page) => page.path === path);
  const description = meta?.description || descriptionProp;
  const title = titleProp;
  const fullTitle = meta?.title || (title
    ? `${title} | Webzo Tech Lab`
    : 'Webzo Tech Lab | Custom Software, Web & App Development, India');

  const domain = siteConfig.productionDomain?.replace(/\/+$/, '');
  const canonicalUrl = domain && !noIndex ? `${domain}${path}` : '';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:site_name" content="Webzo Tech Lab" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
    </Helmet>
  );
}
