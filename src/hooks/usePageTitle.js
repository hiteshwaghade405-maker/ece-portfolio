import { useEffect } from 'react';
import { profile } from '../data/profile';

/**
 * Sets document <title> and meta description cleanly per route.
 */
export function usePageTitle(title, description) {
  useEffect(() => {
    const baseName = profile.isNamePlaceholder ? 'ECE Portfolio' : profile.fullName;
    document.title = title ? `${title} | ${baseName}` : `${baseName} — ${profile.title}`;

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }
  }, [title, description]);
}
