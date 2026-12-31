import { useEffect } from 'react';
import { FaqItem } from '../types/toneframe';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  faqs?: FaqItem[];
}

export function SeoHead({ title, description, path, faqs }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://your-domain.vercel.app';
    const canonicalUrl = `${origin}${path === '/' ? '/' : path}`;

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // JSON-LD WebApplication
    const webAppSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'ToneFrame',
      url: canonicalUrl,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'All',
      description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    };

    upsertJsonLd('toneframe-webapp-jsonld', webAppSchema);

    if (faqs && faqs.length > 0) {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      };
      upsertJsonLd('toneframe-faq-jsonld', faqSchema);
    } else {
      const existingFaq = document.getElementById('toneframe-faq-jsonld');
      if (existingFaq) existingFaq.remove();
    }
  }, [title, description, path, faqs]);

  return null;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertJsonLd(id: string, payload: unknown) {
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}
