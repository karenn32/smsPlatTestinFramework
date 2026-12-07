import * as dotenv from 'dotenv';

// Load .env file into process.env
dotenv.config();

/**
 * Helper function to get environment-specific URL or value
 */
const getEnvUrl = (devKey: string, stageKey: string, fallbackKey: string): string => {
  const env = process.env.ENV;
  return env === 'dev'
    ? process.env[devKey] || ''
    : env === 'stage'
    ? process.env[stageKey] || ''
    : process.env[fallbackKey] || '';
};

export const apiBaseUrl = getEnvUrl('DEV_API_BASE_URL', 'STAGE_API_BASE_URL', 'API_BASE_URL');
export const webBaseUrl = getEnvUrl('DEV_WEB_BASE_URL', 'STAGE_WEB_BASE_URL', 'WEB_BASE_URL');
export const adminBaseUrl = getEnvUrl('DEV_ADMIN_BASE_URL', 'STAGE_ADMIN_BASE_URL', 'ADMIN_BASE_URL');

// MySQL configuration
export const mysqlUser = getEnvUrl('DEV_MYSQL_USER', 'STAGE_MYSQL_USER', 'MYSQL_USER');
export const mysqlPassword = getEnvUrl('DEV_MYSQL_PASSWORD', 'STAGE_MYSQL_PASSWORD', 'MYSQL_PASSWORD');
export const mysqlDatabase = getEnvUrl('DEV_MYSQL_DATABASE', 'STAGE_MYSQL_DATABASE', 'MYSQL_DATABASE');


// ENV =dev