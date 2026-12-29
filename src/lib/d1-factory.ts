import { D1Database } from './db';
import { RemoteD1Database } from './remote-d1';

export function getDatabase(env: { DB?: D1Database } & Record<string, unknown>): D1Database {
  if (process.env.D1_ACCOUNT_ID && process.env.D1_DATABASE_ID && process.env.D1_API_TOKEN) {
    return new RemoteD1Database();
  }
  return env.DB as D1Database;
}
