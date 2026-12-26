'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { FeatureFlags } from '@/lib/config';

const FeatureFlagsContext = createContext<FeatureFlags | null>(null);

export function FeatureFlagsProvider({
  features,
  children,
}: {
  features: FeatureFlags;
  children: ReactNode;
}) {
  return <FeatureFlagsContext.Provider value={features}>{children}</FeatureFlagsContext.Provider>;
}

const DEFAULT_FLAGS: FeatureFlags = { clerk: false, googleCalendar: false, email: false, sms: false };

export function useFeatures(): FeatureFlags {
  return useContext(FeatureFlagsContext) ?? DEFAULT_FLAGS;
}
