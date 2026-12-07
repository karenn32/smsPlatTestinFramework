import { readFile } from 'node:fs/promises';
import * as net from 'node:net';
import * as path from 'node:path';
import { Client, type ClientChannel, type ConnectConfig } from 'ssh2';
import * as mysql from 'mysql2/promise';
import type { Connection, ConnectionOptions, QueryOptions, RowDataPacket } from 'mysql2/promise';
import { mysqlUser, mysqlPassword, mysqlDatabase } from '../../config';

export type MySqlEnvConfig = {
  host: string;
  port: number;
  database: string;
  user: string;
  password: string;
  ssh?: {
    host: string;
    port: number;
    username: string;
    privateKeyPath?: string;
    privateKey?: string;
    privateKeyPassphrase?: string;
  };
};

function readRequiredEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

function readOptionalIntEnv(name: string, defaultValue: number): number {
  const raw = process.env[name];
  if (!raw) return defaultValue;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) {
    throw new Error(`Env var ${name} must be a number, got: ${raw}`);
  }
  return parsed;
}

export function readMySqlEnv(): MySqlEnvConfig {
  const host = readRequiredEnv('MYSQL_SERVER_HOST');
  const port = readOptionalIntEnv('MYSQL_PORT', 3306);
  const database = mysqlDatabase;
  const user = mysqlUser;
  const password = mysqlPassword;

  const sshHost = process.env.MYSQL_SSH_HOST;
  const sshUsername = process.env.MYSQL_SSH_USERNAME;
  const sshKeyPath = process.env.MYSQL_SSH_KEY_PATH;
  const sshPrivateKey = process.env.MYSQL_SSH_PRIVATE_KEY;
  const sshPrivateKeyB64 = process.env.MYSQL_SSH_PRIVATE_KEY_B64;
  const sshPassphrase = process.env.MYSQL_SSH_KEY_PASSPHRASE;

  const hasAnyKeySource = Boolean(sshKeyPath || sshPrivateKey || sshPrivateKeyB64);
  const sshEnabled = Boolean(sshHost && sshUsername && hasAnyKeySource);

  return {
    host,
    port,
    database,
    user,
    password,
    ssh: sshEnabled
      ? {
          host: sshHost!,
          port: readOptionalIntEnv('MYSQL_SSH_PORT', 22),
          username: sshUsername!,
          privateKeyPath: sshKeyPath,
          privateKey: sshPrivateKeyB64
            ? Buffer.from(sshPrivateKeyB64, 'base64').toString('utf8')
            : sshPrivateKey
            ? sshPrivateKey.replace(/\\n/g, '\n')
            : undefined,
          privateKeyPassphrase: sshPassphrase,
        }
      : undefined,
  };
}

type SshTunnel = {
  client: Client;
  stream: net.Socket;
};

async function openSshTunnel(config: MySqlEnvConfig): Promise<SshTunnel> {
  if (!config.ssh) throw new Error('SSH config is missing');

  let privateKey: string | undefined = config.ssh.privateKey;
  if (!privateKey) {
    const keyPath = config.ssh.privateKeyPath;
    if (!keyPath) {
      throw new Error(
        'SSH is enabled but no private key provided. Set MYSQL_SSH_KEY_PATH, or MYSQL_SSH_PRIVATE_KEY / MYSQL_SSH_PRIVATE_KEY_B64.'
      );
    }

    const resolvedPath = path.isAbsolute(keyPath) ? keyPath : path.resolve(process.cwd(), keyPath);
    try {
      privateKey = await readFile(resolvedPath, 'utf8');
    } catch (e: any) {
      const msg = e?.message ? String(e.message) : String(e);
      throw new Error(
        [
          `Failed to read SSH private key file: ${resolvedPath}`,
          msg,
          'Fix one of the following:',
          '- Update MYSQL_SSH_KEY_PATH to an existing .pem path',
          '- Or set MYSQL_SSH_PRIVATE_KEY (supports \\n for newlines)',
          '- Or set MYSQL_SSH_PRIVATE_KEY_B64 (base64 of the pem file)',
        ].join('\n')
      );
    }
  }

  const sshConfig: ConnectConfig = {
    host: config.ssh.host,
    port: config.ssh.port,
    username: config.ssh.username,
    privateKey,
    passphrase: config.ssh.privateKeyPassphrase,
    readyTimeout: readOptionalIntEnv('MYSQL_SSH_READY_TIMEOUT_MS', 15_000),
  };

  const client = new Client();

  await new Promise<void>((resolve, reject) => {
    client
      .once('ready', () => resolve())
      .once('error', (err: Error) => reject(err))
      .connect(sshConfig);
  });

  const stream = await new Promise<net.Socket>((resolve, reject) => {
    client.forwardOut(
      '127.0.0.1',
      0,
      config.host,
      config.port,
      (err: Error | undefined, channel: ClientChannel) => {
        if (err) return reject(err);
        // ssh2 Channel implements NodeJS.ReadWriteStream; mysql2 expects a net.Socket-ish.
        resolve(channel as unknown as net.Socket);
      }
    );
  });

  return { client, stream };
}

export type WithMySqlOptions = {
  /** If omitted, uses MYSQL_* env. */
  config?: MySqlEnvConfig;
  /** Override to force/disable SSH tunneling. Default: env-based. */
  useSsh?: boolean;
  /** Extra mysql2 connection options (timeouts, etc.). */
  connectionOptions?: Omit<
    ConnectionOptions,
    'host' | 'port' | 'user' | 'password' | 'database' | 'stream'
  >;
};

/**
 * Runs a function with an opened MySQL connection.
 * - If SSH vars are provided (MYSQL_SSH_*), uses an SSH tunnel.
 * - Otherwise connects directly to MYSQL_SERVER_HOST.
 */
export async function withMySqlConnection<T>(
  fn: (conn: Connection) => Promise<T>,
  options: WithMySqlOptions = {}
): Promise<T> {
  const config = options.config ?? readMySqlEnv();
  const useSsh = options.useSsh ?? Boolean(config.ssh);

  let tunnel: SshTunnel | undefined;
  let conn: Connection | undefined;

  try {
    const baseOptions: ConnectionOptions = {
      user: config.user,
      password: config.password,
      database: config.database,
      ...options.connectionOptions,
    };

    if (useSsh) {
      tunnel = await openSshTunnel(config);
      conn = await mysql.createConnection({
        ...baseOptions,
        stream: tunnel.stream,
      });
    } else {
      conn = await mysql.createConnection({
        ...baseOptions,
        host: config.host,
        port: config.port,
      });
    }

    if (!conn) throw new Error('MySQL connection was not created');
    return await fn(conn);
  } finally {
    if (conn) await conn.end().catch(() => undefined);
    if (tunnel?.stream) tunnel.stream.destroy();
    if (tunnel?.client) tunnel.client.end();
  }
}

export async function mysqlQuery<
  T extends RowDataPacket[] | RowDataPacket[][] | mysql.OkPacket | mysql.OkPacket[]
>(sql: string | QueryOptions, params?: unknown[], options: WithMySqlOptions = {}): Promise<T> {
  return withMySqlConnection(async (conn) => {
    const [rows] = await conn.query(sql as any, params as any);
    return rows as T;
  }, options);
}
