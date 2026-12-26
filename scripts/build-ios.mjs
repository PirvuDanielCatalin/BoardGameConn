import { spawnSync } from 'node:child_process';
import { runPrepare, projectPath } from './prepare-capacitor.mjs';

if (process.platform !== 'darwin') {
  console.error('[BoardGameConn] Build-ul nativ iOS necesită macOS + Xcode (xcodebuild).');
  console.error('[BoardGameConn] Pe Linux/Windows poți rula doar pregătirea și sync-ul: npm run ios:prepare && npm run ios:sync.');
  console.error('[BoardGameConn] Alternativ, aplicația web funcționează pe iOS ca PWA instalabilă din Safari (Partajează → Adaugă la ecranul principal).');
  process.exit(1);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', cwd: projectPath(), ...options });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

await runPrepare('ios');

if (!process.env.CAPACITOR_SERVER_URL?.trim()) {
  console.warn('[BoardGameConn] Atenție: CAPACITOR_SERVER_URL nu este setat; build-ul va folosi shell-ul local (introdu adresa serverului în app).');
}

run('npx', ['cap', 'sync', 'ios']);

const destination = process.env.IOS_DESTINATION || 'generic/platform=iOS Simulator';
run('xcodebuild', [
  '-workspace',
  'App.xcworkspace',
  '-scheme',
  'App',
  '-configuration',
  'Debug',
  '-sdk',
  'iphonesimulator',
  '-destination',
  destination,
  '-derivedDataPath',
  'build',
  'CODE_SIGNING_ALLOWED=NO',
  'build',
], { cwd: projectPath('ios', 'App') });

console.log('[BoardGameConn] Build iOS gata. Pentru dispozitiv fizic deschide Xcode: npm run ios:open');
