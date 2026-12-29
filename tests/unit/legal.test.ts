import { describe, expect, it } from 'vitest';
import { getLegalDocument, isLegalSlug, LEGAL_SLUGS, listLegalDocuments } from '@/lib/legal-content';

describe('legal documents', () => {
  it('provides all required legal documents in both languages', () => {
    expect(LEGAL_SLUGS).toEqual(['privacy', 'gdpr', 'terms', 'cookies']);
    for (const locale of ['ro', 'en'] as const) {
      const documents = listLegalDocuments(locale);
      expect(documents).toHaveLength(LEGAL_SLUGS.length);
      for (const document of documents) {
        expect(document.title.length).toBeGreaterThan(2);
        expect(document.intro.length).toBeGreaterThan(20);
        expect(document.sections.length).toBeGreaterThan(2);
        for (const section of document.sections) {
          expect(section.heading.length).toBeGreaterThan(2);
          expect(Boolean(section.paragraphs?.length || section.bullets?.length)).toBe(true);
        }
      }
    }
  });

  it('rejects unknown slugs and returns null for them', () => {
    expect(isLegalSlug('privacy')).toBe(true);
    expect(isLegalSlug('unknown')).toBe(false);
    expect(getLegalDocument('ro', 'unknown')).toBeNull();
    expect(getLegalDocument('en', '../privacy')).toBeNull();
  });
});
