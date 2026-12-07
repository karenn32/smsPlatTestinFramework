import { test as base } from '@playwright/test';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { withMySqlConnection } from '../src/db/mysql';
import { mysqlQuery } from '../src/db/mysql';

type MySqlFixtures = {
  /** Execute a .sql file against MySQL (uses MYSQL_* env; supports SSH tunnel if configured). */
  mysqlExecSqlFile: (relativeOrAbsolutePath: string) => Promise<void>;

  /** Run a SQL query against MySQL (uses MYSQL_* env; supports SSH tunnel if configured). */
  mysqlQuery: <T = unknown>(sql: string, params?: unknown[]) => Promise<T>;
};

export const test = base.extend<{}, MySqlFixtures>({
  mysqlQuery: [
    async ({}, use) => {
      await use(async <T = unknown>(sql: string, params?: unknown[]) => {
        return (await mysqlQuery(sql, params)) as T;
      });
    },
    { scope: 'worker' },
  ],

  mysqlExecSqlFile: [
    async ({}, use) => {
      await use(async (relativeOrAbsolutePath: string) => {
        const filePath = path.isAbsolute(relativeOrAbsolutePath)
          ? relativeOrAbsolutePath
          : path.resolve(process.cwd(), relativeOrAbsolutePath);

        const sql = await fs.readFile(filePath, 'utf8');

        await withMySqlConnection(
          async (conn) => {
            // Important: MySQL dumps contain multiple statements separated by ';'
            await conn.query(sql);
          },
          {
            connectionOptions: {
              multipleStatements: true,
              connectTimeout: 30_000,
            },
          }
        );
      });
    },
    { scope: 'worker' },
  ],
});

export const expect = base.expect;

export type { Page } from '@playwright/test';
