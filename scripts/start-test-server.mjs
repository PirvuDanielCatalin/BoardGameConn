import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = process.env.BGC_E2E_PORT || '3123';
const host = '127.0.0.1';
const baseUrl = `http://${host}:${port}`;
const stateDir =
  process.env.BGC_E2E_STATE || path.join('/tmp/opencode/boardgameconn-e2e-state');
const nextBin = path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next');

// Local Pages development state must start clean on every run.
rmSync(stateDir, { recursive: true, force: true });
mkdirSync(stateDir, { recursive: true });

// The integrations are explicitly disabled in the test environment (demo mode, no external calls).
const SANITIZED_KEYS = [
  'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
  'CLERK_SECRET_KEY',
  'CALCOM_BASE_URL',
  'CALCOM_API_KEY',
  'CALCOM_EVENT_TYPE_ID',
  'RESEND_API_KEY',
  'RESEND_FROM_EMAIL',
  'RESEND_FROM_NAME',
  'NEXT_PUBLIC_SENTRY_DSN',
  'SENTRY_DSN',
  'SENTRY_AUTH_TOKEN',
  'SENTRY_ORG',
  'SENTRY_PROJECT',
];

const sanitizedEnv = {
  ...process.env,
  APP_URL: baseUrl,
  NEXT_TELEMETRY_DISABLED: '1',
  // Prevent Wrangler from loading local `.env` / `.dev.vars` secrets during tests.
  CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'false',
};
for (const key of SANITIZED_KEYS) sanitizedEnv[key] = '';

function wranglerBin() {
  const local = path.join(projectRoot, 'node_modules', '.bin', 'wrangler');
  if (existsSync(local)) return { command: local, prefix: [] };
  return { command: 'npx', prefix: ['--yes', 'wrangler'] };
}

function run(command, args, env) {
  const result = spawnSync(command, args, { cwd: projectRoot, env, stdio: 'inherit' });
  if (result.status !== 0) {
    console.error(`[BoardGameConn test] Comanda a eșuat: ${command} ${args.join(' ')}`);
    process.exit(result.status ?? 1);
  }
}

console.log('[BoardGameConn test] Construiesc exportul static Next.js…');
run(process.execPath, [nextBin, 'build'], sanitizedEnv);

const wrangler = wranglerBin();
console.log('[BoardGameConn test] Aplic migrațiile D1 locale…');
run(
  wrangler.command,
  [...wrangler.prefix, 'd1', 'migrations', 'apply', 'boardgameconn', '--local', '--persist-to', stateDir],
  sanitizedEnv,
);

console.log(`[BoardGameConn test] Pornesc Cloudflare Pages dev pe ${baseUrl} (D1 local: ${stateDir})`);

const child = spawn(
  wrangler.command,
  [
    ...wrangler.prefix,
    'pages',
    'dev',
    'out',
    '--port',
    String(port),
    '--ip',
    host,
    '--persist-to',
    stateDir,
    '--binding',
    `APP_URL=${baseUrl}`,
  ],
  {
    cwd: projectRoot,
    env: sanitizedEnv,
    stdio: 'inherit',
  },
);

function shutdown(signal) {
  if (child.exitCode === null) child.kill(signal);
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('exit', () => {
  if (child.exitCode === null) child.kill('SIGKILL');
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
