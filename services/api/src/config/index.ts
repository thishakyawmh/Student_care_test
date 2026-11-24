import dotenv from 'dotenv';

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';

const requiredProductionVariables = [
  'CORS_ORIGIN',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
];

if (isProduction) {
  const missing = requiredProductionVariables.filter((name) => !process.env[name]?.trim());

  if (missing.includes('CORS_ORIGIN')) {
    throw new Error('CORS_ORIGIN must be set to an explicit trusted origin in production.');
  }
  if (missing.includes('DB_PASSWORD')) {
    throw new Error('DB_PASSWORD must be configured in production.');
  }
  if (missing.length > 0) {
    throw new Error(`Missing required production environment variables: ${missing.join(', ')}`);
  }
  if (process.env.CORS_ORIGIN?.trim() === '*') {
    throw new Error('CORS_ORIGIN must not be wildcard (*) in production.');
  }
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
  corsOrigin: process.env.CORS_ORIGIN || (isProduction ? '' : '*'),
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parsePort(process.env.DB_PORT, 5432, 'DB_PORT'),
    user: process.env.DB_USER || 'studentcare',
    password: process.env.DB_PASSWORD || (isProduction ? '' : 'studentcare_local_dev'),
    database: process.env.DB_NAME || 'studentcare_dev',
  },
};
