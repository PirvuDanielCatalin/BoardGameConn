import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = process.env.BGC_E2E_PORT || '3123';
const host = '127.0.0.1';
const dbPath = process.env.BGC_E2E_DB || path.join('/tmp/opencode/boardgameconn-e2e.db');
const nextBin = path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next');

mkdirSync(path.dirname(dbPath), { recursive: true });
for (const suffix of ['', '-wal', '-shm', '-journal']) {
  rmSync(`${dbPath}${suffix}`, { force: true });
}

// The integrations are explicitly disabled in the test environment (demo mode, no external calls).
const SANITIZED_KEYS = [
  'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
  'CLERK_SECRET_KEY',
  'GOOGLE_CALENDAR_ID',
  'GOOGLE_CLIENT_ID',
  'GOOGLE_CLIENT_SECRET',
  'GOOGLE_REFRESH_TOKEN',
  'GOOGLE_SERVICE_ACCOUNT_EMAIL',
  'GOOGLE_PRIVATE_KEY',
  'GOOGLE_IMPERSONATE_EMAIL',
  'RESEND_API_KEY',
  'RESEND_FROM_EMAIL',
  'RESEND_FROM_NAME',
  'TWILIO_ACCOUNT_SID',
  'TWILIO_AUTH_TOKEN',
  'TWILIO_FROM_NUMBER',
];

const testEnv = {
  ...process.env,
  NEXT_TELEMETRY_DISABLED: '1',
  DATABASE_PATH: dbPath,
  PORT: port,
  HOSTNAME: host,
  APP_URL: `http://${host}:${port}`,
};
for (const key of SANITIZED_KEYS) testEnv[key] = '';

function run(command, args, env) {
  const result = spawnSync(command, args, { cwd: projectRoot, env, stdio: 'inherit' });
  if (result.status !== 0) {
    console.error(`[BoardGameConn test] Comanda a eșuat: ${command} ${args.join(' ')}`);
    process.exit(result.status ?? 1);
  }
}

if (!existsSync(path.join(projectRoot, '.next', 'BUILD_ID'))) {
  console.log('[BoardGameConn test] Nu există build de producție — rulez `next build`…');
  run(process.execPath, [nextBin, 'build'], testEnv);
}

console.log(`[BoardGameConn test] Pornesc serverul pe ${testEnv.APP_URL} (DB: ${dbPath})`);

const child = spawn(process.execPath, [nextBin, 'start', '-p', port, '-H', host], {
  cwd: projectRoot,
  env: testEnv,
  stdio: 'inherit',
});

function shutdown(signal) {
  if (child.exitCode === null) child.kill(signal);
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('exit', () => {
  if (child.exitCode === null) child.kill('SIGKILL');
});

child.on('exit', (code) => {
  for (const suffix of ['', '-wal', '-shm', '-journal']) {
    rmSync(`${dbPath}${suffix}`, { force: true });
  }
  process.exit(code ?? 0);
});
