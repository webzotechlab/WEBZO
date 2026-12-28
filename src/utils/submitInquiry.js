import { siteConfig } from '../data/siteConfig';

/**
 * Submits a project/contact inquiry to the configured endpoint.
 * To connect a real backend or form service (Formspree, Web3Forms, custom API),
 * set siteConfig.formEndpoint or VITE_FORM_ENDPOINT.
 *
 * @param {Object} payload
 * @returns {Promise<{ok: boolean, status: 'sent'|'not_configured'|'error', message: string}>}
 */
export async function submitInquiry(payload) {
  const endpoint = (siteConfig.formEndpoint || import.meta.env.VITE_FORM_ENDPOINT || '').trim();

  if (!endpoint) {
    return {
      ok: false,
      status: 'not_configured',
      message:
        'Form not connected yet. No form endpoint is configured in siteConfig.js, so your message was not sent. Your details are still here if you want to copy them.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...(siteConfig.formAccessKey
          ? {
              access_key: siteConfig.formAccessKey,
              subject: 'New project inquiry from webzo.co.in',
              from_name: 'WEBZO website',
            }
          : {}),
        ...payload,
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 'error',
        message: 'We could not send your inquiry right now. Please try again in a moment.',
      };
    }

    return {
      ok: true,
      status: 'sent',
      message: 'Thank you. Your inquiry has been received and we will reply within 2 business hours.',
    };
  } catch {
    return {
      ok: false,
      status: 'error',
      message: 'Network error while sending your inquiry. Please check your connection and try again.',
    };
  }
}
