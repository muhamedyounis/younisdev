import { useEffect } from 'react';
import { seo } from '../../data/profile.js';

function PageTitle({ title, description = seo.description }) {
  useEffect(() => {
    const pageTitle = title ? `${title} | ${seo.title}` : seo.title;
    document.title = pageTitle;
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute('content', pageTitle);
    }
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}

export default PageTitle;
