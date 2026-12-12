import { useEffect } from 'react';

const SITE = 'Marvel Green Energy';

interface PageMetaOptions {
  /** Use `title` as the whole tab title instead of "<title> — Marvel Green Energy". */
  exact?: boolean;
  /** Page-specific meta description; the site default is restored on leaving the page. */
  description?: string;
}

/** Sets the browser tab title (and optionally the meta description) for a page. */
export function useDocumentTitle(title?: string, { exact = false, description }: PageMetaOptions = {}) {
  useEffect(() => {
    if (!title) document.title = `${SITE} — Solar power, produced, stored and supplied`;
    else document.title = exact ? title : `${title} — ${SITE}`;
  }, [title, exact]);

  useEffect(() => {
    if (!description) return;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) return;
    const previous = meta.content;
    meta.content = description;
    return () => {
      meta.content = previous;
    };
  }, [description]);
}
