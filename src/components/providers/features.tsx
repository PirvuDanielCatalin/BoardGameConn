'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { FeatureFlags } from '@/lib/config';

interface RuntimeConfig {
  features: FeatureFlags;
  clerkPublishableKey?: string;
}

const RuntimeConfigContext = createContext<RuntimeConfig | null>(null);

export function FeatureFlagsProvider({
  features,
  clerkPublishableKey,
  children,
}: {
  features: FeatureFlags;
  clerkPublishableKey?: string;
  children: ReactNode;
}) {
  const [flags, setFlags] = useState(features);
  const [publishableKey, setPublishableKey] = useState(clerkPublishableKey);

  useEffect(() => {
    setFlags(features);
    setPublishableKey(clerkPublishableKey);
  }, [features, clerkPublishableKey]);

  // Static export cannot know runtime secrets at build time; refresh the flags from the Pages Function.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch('/api/health', { cache: 'no-store' });
        if (!response.ok) return;
        const data = (await response.json()) as {
          features?: Partial<FeatureFlags>;
          clerkPublishableKey?: string | null;
        };
        if (cancelled) return;
        if (data.features) {
          setFlags((current) => ({ ...current, ...data.features }));
        }
        if (typeof data.clerkPublishableKey === 'string' && data.clerkPublishableKey.length > 0) {
          setPublishableKey(data.clerkPublishableKey);
        }
      } catch {
        // Keep the build-time flags if the health endpoint is temporarily unreachable.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({ features: flags, clerkPublishableKey: publishableKey }),
    [flags, publishableKey],
  );

  return <RuntimeConfigContext.Provider value={value}>{children}</RuntimeConfigContext.Provider>;
}

const DEFAULT_FLAGS: FeatureFlags = {
  clerk: false,
  calcom: false,
  email: false,
  whatsapp: true,
  sentry: false,
};

export function useFeatures(): FeatureFlags {
  return useContext(RuntimeConfigContext)?.features ?? DEFAULT_FLAGS;
}

export function useClerkPublishableKey(): string | undefined {
  return useContext(RuntimeConfigContext)?.clerkPublishableKey;
}
