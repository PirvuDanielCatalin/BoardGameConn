'use client';

import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useI18n } from '@/i18n/client';

/** YouTube facade: loads the iframe only after the Play button is pressed. */
export function YouTubeFacade({
  id,
  title,
  channel,
  accent = '#1f4b3f',
}: {
  id: string;
  title: string;
  channel: string;
  accent?: string;
}) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border-[3px] border-ink bg-cream shadow-hard">
      <div className="relative aspect-video w-full bg-ink">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`}
            title={t('gameDetail.videoCaption', { title, channel })}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={t('gameDetail.videoFacadeAria', { title })}
            className="group absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-mustard"
          >
            {!thumbError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                onError={() => setThumbError(true)}
                className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
              />
            ) : (
              <span className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${accent}, #1d1a16)` }} />
            )}
            <span className="absolute inset-0 bg-ink/25 transition group-hover:bg-ink/10" aria-hidden="true" />
            <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-ink bg-terra text-paper shadow-hard transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
            </span>
            <span className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink">
              {t('gameDetail.videoPlay')}
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t-[3px] border-ink bg-paper px-4 py-3">
        <p className="min-w-0 text-xs font-semibold leading-snug text-muted">
          {t('gameDetail.videoCaption', { title, channel })}
        </p>
        <a
          href={`https://www.youtube.com/watch?v=${encodeURIComponent(id)}`}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg text-xs font-extrabold text-forest underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          {t('gameDetail.youtubeLink', { title: channel })}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
