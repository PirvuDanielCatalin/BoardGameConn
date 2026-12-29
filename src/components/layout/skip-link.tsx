'use client';

import { useT } from '@/i18n/client';

export function SkipLink() {
  const t = useT();
  return (
    <a href="#main" className="skip-link">
      {t('nav.skipToContent')}
    </a>
  );
}
