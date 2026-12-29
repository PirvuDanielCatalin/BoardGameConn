import { D1Result, D1PreparedStatement, D1Database } from './db';

const env = {
  D1_ACCOUNT_ID: process.env.D1_ACCOUNT_ID,
  D1_DATABASE_ID: process.env.D1_DATABASE_ID,
  D1_API_TOKEN: process.env.D1_API_TOKEN,
};

function toSqlLiteral(value: unknown): string {
  if (value === null || value === undefined) return 'NULL';
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  if (typeof value === 'boolean') return value ? '1' : '0';
  const str = String(value);
  return `'${str.replace(/'/g, "''")}'`;
}

class RemoteD1PreparedStatement implements D1PreparedStatement {
  constructor(public sql: string, public params: unknown[] = []) {}
  bind(...values: unknown[]): D1PreparedStatement {
    return new RemoteD1PreparedStatement(this.sql, [...this.params, ...values]);
  }
  toLiteralSql(): string {
    let index = 0;
    return this.sql.replace(/\?/g, () => {
      const literal = toSqlLiteral(this.params[index]);
      index += 1;
      return literal;
    });
  }
  async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
    const res = await this.all<T>();
    const row = res.results?.[0] ?? null;
    if (colName && row) {
      return (row as any)[colName] as T;
    }
    return row;
  }
  async all<T = Record<string, unknown>>(): Promise<D1Result<T>> {
    if (!env.D1_ACCOUNT_ID || !env.D1_DATABASE_ID || !env.D1_API_TOKEN) {
      throw new Error('D1 remote credentials missing in environment');
    }
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.D1_ACCOUNT_ID}/d1/database/${env.D1_DATABASE_ID}/query`, {
      method: 'POST',
      headers: { authorization: `Bearer ${env.D1_API_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify({ sql: this.sql, params: this.params }),
    });
    const data: any = await res.json();
    if (!res.ok || !data.success) throw new Error(`D1 query failed: ${JSON.stringify(data.errors)}`);
    return data.result[0];
  }
  async run(): Promise<D1Result> {
    return this.all();
  }
}

export class RemoteD1Database implements D1Database {
  prepare(query: string): D1PreparedStatement {
    return new RemoteD1PreparedStatement(query);
  }
  async batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]> {
    if (!env.D1_ACCOUNT_ID || !env.D1_DATABASE_ID || !env.D1_API_TOKEN) {
      throw new Error('D1 remote credentials missing in environment');
    }
    const sql = statements.map((s) => (s as RemoteD1PreparedStatement).toLiteralSql()).join(';\n');
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.D1_ACCOUNT_ID}/d1/database/${env.D1_DATABASE_ID}/query/batch`, {
      method: 'POST',
      headers: { authorization: `Bearer ${env.D1_API_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify({ sql, batch: true }),
    });
    const data: any = await res.json();
    if (!res.ok || !data.success) throw new Error(`D1 batch failed: ${JSON.stringify(data.errors)}`);
    return data.result;
  }
}
