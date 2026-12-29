'use client';

import type { ReactNode } from 'react';
import { ClerkProvider } from '@clerk/react';
import { enUS, roRO } from '@clerk/localizations';
import { neobrutalism } from '@clerk/themes';
import { I18nProvider, useI18n } from '@/i18n/client';
import type { Locale } from '@/i18n/config';
import type { FeatureFlags } from '@/lib/config';
import { FeatureFlagsProvider, useClerkPublishableKey, useFeatures } from './features';
import { PwaProvider } from './pwa';
import { ClerkAuthProvider, DemoAuthProvider } from './auth';
import { ClerkCollectionsLayer, DemoCollectionsLayer } from './collections';

export interface AppProvidersProps {
  initialLocale: Locale;
  publishableKey?: string;
  features: FeatureFlags;
  children: ReactNode;
}

export function AppProviders({
  initialLocale,
  publishableKey,
  features,
  children,
}: AppProvidersProps) {
  return (
    <I18nProvider initialLocale={initialLocale}>
      <FeatureFlagsProvider features={features} clerkPublishableKey={publishableKey}>
        <PwaProvider>
          <AuthLayer>{children}</AuthLayer>
        </PwaProvider>
      </FeatureFlagsProvider>
    </I18nProvider>
  );
}

function AuthLayer({ children }: { children: ReactNode }) {
  const { locale } = useI18n();
  const features = useFeatures();
  const publishableKey = useClerkPublishableKey();
  if (features.clerk && publishableKey) {
    return (
      <ClerkProvider
        publishableKey={publishableKey}
        localization={locale === 'en' ? enUS : roRO}
        appearance={{
          theme: neobrutalism,
          variables: {
            colorPrimary: '#1f4b3f',
            fontFamily: 'var(--font-body), system-ui, sans-serif',
            borderRadius: '0.75rem',
          },
        }}
      >
        <ClerkAuthProvider>
          <ClerkCollectionsLayer>{children}</ClerkCollectionsLayer>
        </ClerkAuthProvider>
      </ClerkProvider>
    );
  }
  return (
    <DemoAuthProvider>
      <DemoCollectionsLayer>{children}</DemoCollectionsLayer>
    </DemoAuthProvider>
  );
}
