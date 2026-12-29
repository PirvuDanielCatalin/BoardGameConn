import type { Metadata } from 'next';
import { DEFAULT_LOCALE } from '@/i18n';
import { getLegalDocument, LEGAL_SLUGS } from '@/lib/legal-content';
import { LegalDocumentView } from '@/components/legal/legal-document-view';

interface LegalPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const document = getLegalDocument(DEFAULT_LOCALE, slug);
  if (!document) return { title: 'Legal' };
  return {
    title: document.title,
    description: document.intro,
  };
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params;
  return <LegalDocumentView slug={slug} />;
}
