import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Capacitor configuration (Android + iOS).
 *
 * - Without `CAPACITOR_SERVER_URL`, the application uses the local bilingual shell in
 *   `capacitor/www/index.html`, where the user can enter the server address.
 * - With `CAPACITOR_SERVER_URL=https://boardgameconn.example.com` at `cap sync`,
 *   the WebView loads the hosted Next.js application directly.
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
