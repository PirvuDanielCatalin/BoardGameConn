import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/app-providers';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { SkipLink } from '@/components/layout/skip-link';
import { DemoBanner } from '@/components/layout/demo-banner';
import { InstallCard } from '@/components/pwa/install-card';
import { OfflineBanner } from '@/components/pwa/offline-banner';
import { ServiceWorkerRegister } from '@/components/pwa/service-worker-register';
import { DEFAULT_LOCALE, formatTemplate, getDictionary, type DictionaryKey } from '@/i18n';
import { getClerkPublishableKey, getConfiguredAppUrl, getFeatureFlags } from '@/lib/config';
import { IOS_SPLASH_SCREENS } from '@/lib/ios-splash';

const displayFont = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-bricolage',
  display: 'swap',
});

const bodyFont = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-dm-sans',
  display: 'swap',
});

function resolveMetadataBase(): URL {
  const configured = getConfiguredAppUrl();
  if (configured) {
    try {
      return new URL(configured);
    } catch {
      // Invalid URL in configuration — we use the local fallback.
    }
  }
  return new URL('http://localhost:3000');
}

export function generateMetadata(): Metadata {
  const locale = DEFAULT_LOCALE;
  const dictionary = getDictionary(locale);
  const t = (key: DictionaryKey, vars?: Record<string, string | number>) => formatTemplate(dictionary[key], vars);
  return {
    metadataBase: resolveMetadataBase(),
    title: {
      default: t('meta.title'),
      template: '%s · BoardGameConn',
    },
    description: t('meta.description'),
    applicationName: 'BoardGameConn',
    manifest: '/manifest.webmanifest',
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: 'BoardGameConn',
      startupImage: IOS_SPLASH_SCREENS,
    },
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      icon: [
        { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { url: '/icons/icon.svg', type: 'image/svg+xml' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
      shortcut: '/favicon.ico',
    },
    other: {
      'apple-mobile-web-app-capable': 'yes',
      'msapplication-TileColor': '#1f4b3f',
    },
    openGraph: {
      title: 'BoardGameConn',
      description: t('meta.description'),
      type: 'website',
      siteName: 'BoardGameConn',
      locale: locale === 'en' ? 'en_GB' : 'ro_RO',
      images: [{ url: '/icons/icon-512.png', width: 512, height: 512, alt: 'BoardGameConn' }],
    },
    twitter: {
      card: 'summary',
      title: 'BoardGameConn',
      description: t('meta.description'),
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#1d1a16',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = DEFAULT_LOCALE;
  const features = getFeatureFlags();
  const publishableKey = getClerkPublishableKey();

  return (
    <html lang={locale} data-locale={locale} className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-screen bg-paper font-body text-ink antialiased">
        <AppProviders
          initialLocale={locale}
          publishableKey={publishableKey}
          features={features}
        >
          <SkipLink />
          <OfflineBanner />
          <DemoBanner />
          <Header />
          <main id="main" className="min-h-[60vh]">
            {children}
          </main>
          <Footer />
          <InstallCard />
          <ServiceWorkerRegister />
        </AppProviders>
      </body>
    </html>
  );
}
