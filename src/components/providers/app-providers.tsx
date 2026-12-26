'use client';

import type { ReactNode } from 'react';
import { ClerkProvider } from '@clerk/nextjs';
import { enUS, roRO } from '@clerk/localizations';
import { neobrutalism } from '@clerk/themes';
import { I18nProvider, useI18n } from '@/i18n/client';
import type { Locale } from '@/i18n/config';
import type { FeatureFlags } from '@/lib/config';
import { FeatureFlagsProvider } from './features';
import { PwaProvider } from './pwa';
import { ClerkAuthProvider, DemoAuthProvider } from './auth';
import { ClerkCollectionsLayer, DemoCollectionsLayer } from './collections';

export interface AppProvidersProps {
  initialLocale: Locale;
  clerkEnabled: boolean;
  publishableKey?: string;
  features: FeatureFlags;
  children: ReactNode;
}

export function AppProviders({
  initialLocale,
  clerkEnabled,
  publishableKey,
  features,
  children,
}: AppProvidersProps) {
  return (
    <I18nProvider initialLocale={initialLocale}>
      <FeatureFlagsProvider features={features}>
        <PwaProvider>
          <AuthLayer clerkEnabled={clerkEnabled} publishableKey={publishableKey}>
            {children}
          </AuthLayer>
        </PwaProvider>
      </FeatureFlagsProvider>
    </I18nProvider>
  );
}

function AuthLayer({
  clerkEnabled,
  publishableKey,
  children,
}: {
  clerkEnabled: boolean;
  publishableKey?: string;
  children: ReactNode;
}) {
  const { locale } = useI18n();
  if (clerkEnabled && publishableKey) {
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
