'use client';

import Link from 'next/link';
import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/i18n/client';
import { getLegalDocument, LEGAL_UI } from '@/lib/legal-content';

export function LegalDocumentView({ slug }: { slug: string }) {
  const { locale } = useI18n();
  const document = getLegalDocument(locale, slug);
  if (!document) return null;
  const ui = LEGAL_UI[locale];

  return (
    <section className="container-page py-10 md:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-terra"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {ui.back}
      </Link>

      <div className="neo-card mt-5 bg-cream p-6 md:p-10">
        <p className="section-eyebrow inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Legal · BoardGameConn
        </p>
        <h1 className="section-title mt-2 text-3xl md:text-5xl">{document.title}</h1>
        <p className="mt-3 text-sm font-semibold text-muted">
          {ui.updated}: {document.updated}
        </p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">{document.intro}</p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label={ui.toc} className="neo-card bg-mustard p-5">
            <h2 className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[0.12em] text-ink">
              <FileText className="h-4 w-4" aria-hidden="true" />
              {ui.toc}
            </h2>
            <ol className="mt-3 space-y-2 text-sm font-bold">
              {document.sections.map((section, index) => (
                <li key={section.heading}>
                  <a
                    href={`#section-${index + 1}`}
                    className="block rounded-lg px-2 py-1 text-ink/80 transition hover:bg-ink hover:text-paper"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="space-y-5">
          {document.sections.map((section, index) => (
            <section key={section.heading} id={`section-${index + 1}`} className="neo-card bg-cream p-6 md:p-7">
              <h2 className="font-display text-xl font-extrabold leading-snug text-ink md:text-2xl">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-soft marker:text-terra">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Link href="/" className="neo-btn neo-btn-secondary inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {ui.home}
            </Link>
            <span className="text-xs font-semibold text-muted">
              {ui.updated}: {document.updated}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
