import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Configurația Capacitor (Android + iOS).
 *
 * - Fără `CAPACITOR_SERVER_URL`, aplicația folosește shell-ul local bilingv din
 *   `capacitor/www/index.html`, unde utilizatorul poate introduce adresa serverului.
 * - Cu `CAPACITOR_SERVER_URL=https://boardgameconn.example.com` la `cap sync`,
 *   WebView-ul încarcă direct aplicația Next.js găzduită.
 */
const serverUrl = process.env.CAPACITOR_SERVER_URL?.trim();
const isHttp = serverUrl?.startsWith('http://') ?? false;

const config: CapacitorConfig = {
  appId: 'ro.boardgameconn.app',
  appName: 'BoardGameConn',
  webDir: 'capacitor/www',
  backgroundColor: '#f5ead2',
  loggingBehavior: 'debug',
  ...(serverUrl
    ? {
        server: {
          url: serverUrl.replace(/\/+$/, ''),
          cleartext: isHttp,
        },
      }
    : {}),
  ios: {
    scheme: 'BoardGameConn',
    backgroundColor: '#f5ead2',
    contentInset: 'automatic',
    zoomEnabled: false,
    limitsNavigationsToAppBoundDomains: false,
  },
  android: {
    backgroundColor: '#f5ead2',
    allowMixedContent: false,
  },
};

export default config;
