'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { INSTALL_DISMISSED_STORAGE, readFlag, writeFlag } from '@/lib/client-storage';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PwaContextValue {
  isOnline: boolean;
  canInstall: boolean;
  isInstalled: boolean;
  isIos: boolean;
  cardVisible: boolean;
  promptInstall: () => Promise<void>;
  dismissInstall: () => void;
  openInstall: () => void;
}

const PwaContext = createContext<PwaContextValue | null>(null);

export function usePwa(): PwaContextValue {
  const context = useContext(PwaContext);
  if (!context) throw new Error('usePwa trebuie folosit în interiorul <PwaProvider>.');
  return context;
}

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    // În aplicațiile native Capacitor (iOS/Android) nu afișăm promptul de instalare PWA.
    const capacitor = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
    if (capacitor?.isNativePlatform?.()) return true;
  } catch {
    // ignorăm
  }
  try {
    if (window.matchMedia('(display-mode: standalone)').matches) return true;
    if (window.matchMedia('(display-mode: minimal-ui)').matches) return true;
  } catch {
    // ignorăm
  }
  return Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
}

function detectIos(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const isAppleMobile = /iPad|iPhone|iPod/.test(ua);
  const isIpadDesktop = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  return isAppleMobile || isIpadDesktop;
}

export function PwaProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(true);
  const [canInstall, setCanInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [autoShow, setAutoShow] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const deferredRef = useRef<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    setIsOnline(typeof navigator === 'undefined' ? true : navigator.onLine);
    setIsInstalled(detectStandalone());
    setDismissed(readFlag(INSTALL_DISMISSED_STORAGE));

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onInstalled = () => {
      setIsInstalled(true);
      setCanInstall(false);
      setAutoShow(false);
      deferredRef.current = null;
    };
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      deferredRef.current = event as BeforeInstallPromptEvent;
      setCanInstall(true);
      window.setTimeout(() => setAutoShow(true), 2500);
    };

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('appinstalled', onInstalled);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('appinstalled', onInstalled);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    const event = deferredRef.current;
    if (!event) {
      setManualOpen(true);
      return;
    }
    try {
      await event.prompt();
      const choice = await event.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
      }
    } catch {
      // promptul poate fi respins de browser
    }
    deferredRef.current = null;
    setCanInstall(false);
    setAutoShow(false);
    setManualOpen(false);
  }, []);

  const dismissInstall = useCallback(() => {
    setDismissed(true);
    setAutoShow(false);
    setManualOpen(false);
    writeFlag(INSTALL_DISMISSED_STORAGE, true);
  }, []);

  const openInstall = useCallback(() => {
    if (deferredRef.current) {
      void promptInstall();
    } else {
      setManualOpen(true);
    }
  }, [promptInstall]);

  const cardVisible = !isInstalled && (manualOpen || (canInstall && autoShow && !dismissed));

  const value = useMemo<PwaContextValue>(
    () => ({
      isOnline,
      canInstall,
      isInstalled,
      isIos: detectIos(),
      cardVisible,
      promptInstall,
      dismissInstall,
      openInstall,
    }),
    [isOnline, canInstall, isInstalled, cardVisible, promptInstall, dismissInstall, openInstall],
  );

  return <PwaContext.Provider value={value}>{children}</PwaContext.Provider>;
}
