import dotenv from 'dotenv';

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const corsOrigin = process.env.CORS_ORIGIN || (nodeEnv === 'production' ? '' : '*');
const databasePassword = process.env.DB_PASSWORD || (nodeEnv === 'production' ? '' : 'studentcare_local_dev');

if (nodeEnv === 'production' && (!corsOrigin || corsOrigin === '*')) {
  throw new Error('CORS_ORIGIN must be set to an explicit trusted origin in production.');
}

if (nodeEnv === 'production' && !databasePassword) {
  throw new Error('DB_PASSWORD must be configured in production.');
}

const parsePort = (value: string | undefined, fallback: number, name: string): number => {
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`${name} must be a valid TCP port.`);
  }
  return parsed;
};

export interface AppConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  database: {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
  };
}

export const config: AppConfig = {
  port: parsePort(process.env.PORT, 4000, 'PORT'),
  nodeEnv,
  corsOrigin,
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parsePort(process.env.DB_PORT, 5432, 'DB_PORT'),
    user: process.env.DB_USER || 'studentcare',
    password: databasePassword,
    database: process.env.DB_NAME || 'studentcare_dev',
  },
};
