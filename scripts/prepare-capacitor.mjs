import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templateDir = path.join(projectRoot, 'capacitor', 'template');
const webDir = path.join(projectRoot, 'capacitor', 'www');

async function exists(target) {
  try {
    await readFile(target);
    return true;
  } catch {
    return false;
  }
}

/** Copies the local web shell into `capacitor/www` (used as a fallback without CAPACITOR_SERVER_URL). */
export async function prepareCapacitorWebDir() {
  await rm(webDir, { recursive: true, force: true });
  await mkdir(webDir, { recursive: true });
  await cp(templateDir, webDir, { recursive: true });
  return webDir;
}

/** Prepares the shell and prints the next steps for the platform. */
export async function runPrepare(platform) {
  const webDirPath = await prepareCapacitorWebDir();
  const hasServerUrl = Boolean(process.env.CAPACITOR_SERVER_URL?.trim());
  const name = platform === 'ios' ? 'iOS' : 'Android';
  const nativeDir = path.join(projectRoot, platform);
  const nativeExists = await exists(path.join(nativeDir, 'capacitor.settings.gradle')) ||
    (platform === 'ios' && (await exists(path.join(nativeDir, 'App', 'App.xcodeproj', 'project.pbxproj'))));

  console.log(`[BoardGameConn] ${name}: shell web pregătit în ${path.relative(projectRoot, webDirPath)}`);
  if (hasServerUrl) {
    console.log(`[BoardGameConn] CAPACITOR_SERVER_URL=${process.env.CAPACITOR_SERVER_URL} — WebView-ul va încărca direct serverul.`);
  } else {
    console.log('[BoardGameConn] CAPACITOR_SERVER_URL nu este setat: aplicația nativă va afișa shell-ul local unde poți introduce adresa serverului.');
  }

  if (!nativeExists) {
    console.log(`[BoardGameConn] Proiectul nativ ${platform}/ lipsește. Rulează: npx cap add ${platform}`);
    return;
  }

  if (platform === 'ios') {
    console.log('[BoardGameConn] Pași iOS: npm run ios:sync, apoi npm run ios:open (necesită macOS + Xcode pentru build/run).');
  } else {
    console.log('[BoardGameConn] Pași Android: npm run android:sync, apoi npm run android:open sau npm run android:build (necesită Android Studio / SDK).');
  }
}

export function projectPath(...parts) {
  return path.join(projectRoot, ...parts);
}

export { writeFile };
