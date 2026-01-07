import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
}

export default function SEO({
  title = 'Thrive Agency - Social Media & Digitala Lösningar för Svenska Företag',
  description = 'Vi skapar engagerande innehåll och strategier som driver affärsresultat. Specialister på TikTok, Instagram och digital marknadsföring för svenska B2B- och B2C-företag.',
  keywords = 'social media byrå, digital marknadsföring, TikTok marknadsföring, Instagram strategi, innehållsproduktion, videoproduktion, svenska företag, digital strategi',
  ogImage = 'https://thriveagency.se/og-image.jpg',
  canonical = 'https://thriveagency.se/'
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const metaTags = [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: ogImage },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage }
    ];

    metaTags.forEach(({ name, property, content }) => {
      const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
      let element = document.querySelector(selector);

      if (element) {
        element.setAttribute('content', content);
      } else {
        element = document.createElement('meta');
        if (name) element.setAttribute('name', name);
        if (property) element.setAttribute('property', property);
        element.setAttribute('content', content);
        document.head.appendChild(element);
      }
    });

    let linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (linkCanonical) {
      linkCanonical.href = canonical;
    } else {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      linkCanonical.href = canonical;
      document.head.appendChild(linkCanonical);
    }
  }, [title, description, keywords, ogImage, canonical]);

  return null;
}
