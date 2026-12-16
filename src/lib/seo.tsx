import { useEffect } from 'react';

export const SITE_URL = 'https://smartscaletech.vercel.app';

type JsonLd = Record<string, unknown>;

interface SEOProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  jsonLd?: JsonLd[];
  image?: { src: string; alt: string; width?: number; height?: number };
}

const defaultImage = {
  src: '/og-image.png',
  alt: 'Smart Scale Tech Digital Studio and Career Solutions',
  width: 1200,
  height: 630,
};

const DEFAULT_KEYWORDS =
  'sst, sst smart scale tech, sst hyderabad, smart scale tech, smartscaletech, smart scale tech official website, free ats resume checker, ats resume writing hyderabad, linkedin profile optimization hyderabad, web development hyderabad, final year projects hyderabad';

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Held across mounts so it can be re-attached when returning to the homepage. */
let homeFaqSchema: HTMLScriptElement | null = null;

/**
 * The homepage FAQPage ships in index.html so it is present before hydration.
 * It must not appear on service routes, which inject their own FAQPage —
 * two competing FAQPage entities on one page is invalid structured data.
 */
function syncHomeFaqSchema(isHome: boolean): void {
  if (!homeFaqSchema) {
    homeFaqSchema = document.head.querySelector<HTMLScriptElement>('script[data-home-faq]');
  }
  if (!homeFaqSchema) return;

  if (isHome) {
    if (!homeFaqSchema.isConnected) document.head.appendChild(homeFaqSchema);
  } else if (homeFaqSchema.isConnected) {
    homeFaqSchema.remove();
  }
}

/**
 * Per-route head manager. Googlebot renders client-side JS, so it reads the
 * title, description, keywords, canonical and JSON-LD this injects on mount.
 */
export const SEO = ({ title, description, path, keywords, jsonLd = [], image = defaultImage }: SEOProps) => {
  const jsonLdString = JSON.stringify(jsonLd);
  const { src, alt, width, height } = image;

  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    document.title = title;

    syncHomeFaqSchema(path === '/');

    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywords || DEFAULT_KEYWORDS);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    const imageUrl = new URL(src, SITE_URL).href;
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:alt', alt);
    setMeta('name', 'twitter:image', imageUrl);
    setMeta('name', 'twitter:image:alt', alt);
    for (const [key, dimension] of [['og:image:width', width], ['og:image:height', height]] as const) {
      if (dimension) setMeta('property', key, String(dimension));
      else document.head.querySelector(`meta[property="${key}"]`)?.remove();
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    const blocks: JsonLd[] = JSON.parse(jsonLdString);
    const created = blocks.map((block) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', 'true');
      script.textContent = JSON.stringify(block);
      document.head.appendChild(script);
      return script;
    });

    return () => created.forEach((script) => script.remove());
  }, [title, description, path, keywords, jsonLdString, src, alt, width, height]);

  return null;
};
